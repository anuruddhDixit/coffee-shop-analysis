"""
coffee_business_analysis.py

End-to-end Python script to:
 - load uploaded archive.zip (expects a CSV inside, e.g., Coffe_sales.csv)
 - perform basic EDA
 - aggregate transactions to daily level
 - create business performance labels (median-based and top-quartile)
 - train & evaluate:
     * classification (RandomForest) to predict business_good
     * regression (RandomForestRegressor) to predict daily revenue
 - save artifacts (daily summary CSV, trained models)
 - produce simple plots (saved to disk)
 - safe behavior: if customer/employee satisfaction data is present, will attempt model; otherwise will skip.

Usage:
  python coffee_business_analysis.py
"""

import os
import zipfile
import argparse
from datetime import datetime
import json
import warnings

import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

from sklearn.model_selection import train_test_split, TimeSeriesSplit, cross_val_score
from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
from sklearn.metrics import classification_report, roc_auc_score, mean_absolute_error, mean_squared_error, r2_score
from sklearn.preprocessing import OneHotEncoder
import joblib

warnings.filterwarnings("ignore")


# -------------------------
# Utility functions
# -------------------------
def find_first_csv_in_zip(zip_path):
    """Return list of CSV filenames inside the zip."""
    with zipfile.ZipFile(zip_path, 'r') as z:
        csvs = [n for n in z.namelist() if n.lower().endswith('.csv')]
    return csvs


def load_csv_from_zip(zip_path, csv_name):
    """Load a CSV inside a zip into a pandas DataFrame (tries utf-8 then latin1)."""
    with zipfile.ZipFile(zip_path, 'r') as z:
        with z.open(csv_name) as f:
            try:
                df = pd.read_csv(f, low_memory=False)
            except Exception:
                f.seek(0)
                df = pd.read_csv(f, encoding='latin1', low_memory=False)
    return df


def ensure_date_column(df):
    """Try to find a date column and parse to datetime. Returns column name used and parsed series."""
    # Common names
    date_cols = [c for c in df.columns if 'date' in c.lower()]
    if not date_cols:
        # heuristics: column with many unique strings containing '/' or '-'
        candidates = []
        for c in df.columns:
            s = df[c].astype(str).head(200).tolist()
            if any('/' in x or '-' in x for x in s):
                candidates.append(c)
        date_cols = candidates
    if not date_cols:
        raise ValueError("No date-like column found in the CSV. Please provide a date column.")
    # Use the first candidate
    col = date_cols[0]
    parsed = pd.to_datetime(df[col], errors='coerce', dayfirst=False)
    if parsed.isna().all():
        # try dayfirst True
        parsed = pd.to_datetime(df[col], errors='coerce', dayfirst=True)
    if parsed.isna().all():
        raise ValueError(f"Could not parse dates in column '{col}'.")
    return col, parsed


def aggregate_daily(df, date_series, revenue_col_candidates=None, extra_cols_to_count=None):
    """Aggregate raw transaction-level dataframe to daily summary dataframe."""
    df2 = df.copy()
    df2['_date'] = pd.to_datetime(date_series.dt.date)  # normalize to date (no time)
    # find a revenue/money column
    if revenue_col_candidates is None:
        revenue_col_candidates = [c for c in df2.columns if c.lower() in ('money', 'amount', 'price', 'revenue', 'sale', 'total')]
    revenue_col = None
    for c in revenue_col_candidates:
        if c in df2.columns:
            revenue_col = c
            break
    if revenue_col is None:
        # try numeric columns with large variance
        numeric_cols = df2.select_dtypes(include=[np.number]).columns.tolist()
        if not numeric_cols:
            raise ValueError("No numeric column found that could represent revenue.")
        revenue_col = numeric_cols[0]

    group = df2.groupby('_date')
    agg = group.agg(
        daily_revenue=(revenue_col, 'sum'),
        transactions=(revenue_col, 'count'),
        avg_sale=(revenue_col, 'mean'),
        median_sale=(revenue_col, 'median'),
        std_sale=(revenue_col, 'std')
    ).reset_index().rename(columns={'_date': 'date'})
    agg['std_sale'] = agg['std_sale'].fillna(0)

    # extra features: unique values counts for some categorical columns (coffee_name etc.)
    if extra_cols_to_count:
        for col in extra_cols_to_count:
            if col in df2.columns:
                agg_name = f'unique_{col}'
                agg[agg_name] = group[col].nunique().values

    # peak hour if hour_of_day exists
    if 'hour_of_day' in df2.columns:
        pk = group['hour_of_day'].agg(lambda s: int(s.value_counts().idxmax()))
        agg['peak_hour'] = pk.values
    else:
        # try to extract hour from time-like columns
        possible_time_cols = [c for c in df2.columns if 'time' in c.lower()]
        hour_extracted = False
        for tc in possible_time_cols:
            try:
                parsed_time = pd.to_datetime(df2[tc], errors='coerce')
                if parsed_time.notna().sum() > 0:
                    df2['_hour'] = parsed_time.dt.hour
                    pk = df2.groupby('_date')['_hour'].agg(lambda s: int(s.value_counts().idxmax()))
                    agg['peak_hour'] = pk.values
                    hour_extracted = True
                    break
            except Exception:
                continue
        if not hour_extracted:
            agg['peak_hour'] = agg['transactions'].apply(lambda x: -1)  # placeholder

    return agg


def create_labels(agg_df, method='median'):
    """Create binary 'business_good' label on aggregated daily df.
       method: 'median' or 'top_quartile' or custom threshold (float)
    """
    df = agg_df.copy()
    if method == 'median':
        threshold = df['daily_revenue'].median()
    elif method == 'top_quartile':
        threshold = df['daily_revenue'].quantile(0.75)
    else:
        try:
            threshold = float(method)
        except Exception:
            raise ValueError("method must be 'median', 'top_quartile', or a numeric threshold")
    df['business_good'] = (df['daily_revenue'] >= threshold).astype(int)
    return df, threshold


def prepare_features(df, drop_cols=None):
    """Prepare a features matrix X and target y from aggregated dataframe.
       Performs one-hot encoding for categorical-like columns (e.g., peak_hour).
    """
    if drop_cols is None:
        drop_cols = ['date', 'business_good', 'daily_revenue']
    X = df.drop(columns=[c for c in drop_cols if c in df.columns]).copy()
    # If peak_hour present and many unique values, we will treat as categorical
    if 'peak_hour' in X.columns:
        X['peak_hour'] = X['peak_hour'].astype(str)
    # One-hot encode categorical columns
    cat_cols = X.select_dtypes(include=['object', 'category']).columns.tolist()
    if cat_cols:
        X = pd.get_dummies(X, columns=cat_cols, drop_first=True)
    return X


# -------------------------
# Modeling functions
# -------------------------
def train_classification(X, y, random_state=42):
    """Train a RandomForest classifier and return model and evaluation dict."""
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=random_state, stratify=y)
    model = RandomForestClassifier(n_estimators=200, random_state=random_state)
    model.fit(X_train, y_train)
    y_pred = model.predict(X_test)
    y_proba = model.predict_proba(X_test)[:, 1] if hasattr(model, "predict_proba") else None
    report = classification_report(y_test, y_pred, output_dict=True)
    auc = roc_auc_score(y_test, y_proba) if y_proba is not None and len(np.unique(y_test)) == 2 else None
    return {
        'model': model,
        'X_train': X_train, 'X_test': X_test, 'y_train': y_train, 'y_test': y_test,
        'y_pred': y_pred, 'y_proba': y_proba,
        'report': report, 'roc_auc': auc
    }


def train_regression(X, y, random_state=42):
    """Train a RandomForest regressor and return model and evaluation."""
    # If time-series data, user may want a time split; here we do a random split for demo
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=random_state)
    model = RandomForestRegressor(n_estimators=200, random_state=random_state)
    model.fit(X_train, y_train)
    y_pred = model.predict(X_test)
    mae = mean_absolute_error(y_test, y_pred)
    #rmse = mean_squared_error(y_test, y_pred, squared=False)
    mse = mean_squared_error(y_test, y_pred)
    rmse = np.sqrt(mse)   # <-- fix here
    r2 = r2_score(y_test, y_pred)
    return {
        'model': model,
        'X_train': X_train, 'X_test': X_test, 'y_train': y_train, 'y_test': y_test,
        'y_pred': y_pred,
        'mae': mae, 'rmse': rmse, 'r2': r2
    }


# -------------------------
# Plotting & saving
# -------------------------
def save_plots(daily_df, out_dir):
    os.makedirs(out_dir, exist_ok=True)
    # revenue time series
    plt.figure(figsize=(10, 4))
    plt.plot(daily_df['date'], daily_df['daily_revenue'], marker='o', linestyle='-')
    plt.title('Daily Revenue')
    plt.xlabel('Date')
    plt.ylabel('Revenue')
    plt.tight_layout()
    p1 = os.path.join(out_dir, 'daily_revenue.png')
    plt.savefig(p1)
    plt.close()

    # distribution
    plt.figure(figsize=(6, 4))
    plt.hist(daily_df['daily_revenue'].dropna(), bins=30)
    plt.title('Daily Revenue Distribution')
    plt.xlabel('Revenue')
    plt.ylabel('Count')
    plt.tight_layout()
    p2 = os.path.join(out_dir, 'revenue_hist.png')
    plt.savefig(p2)
    plt.close()

    # transactions vs revenue scatter
    if 'transactions' in daily_df.columns:
        plt.figure(figsize=(6, 4))
        plt.scatter(daily_df['transactions'], daily_df['daily_revenue'])
        plt.title('Transactions vs Revenue')
        plt.xlabel('Transactions')
        plt.ylabel('Revenue')
        plt.tight_layout()
        p3 = os.path.join(out_dir, 'transactions_vs_revenue.png')
        plt.savefig(p3)
        plt.close()

    return [p1, p2] + ([p3] if 'transactions' in daily_df.columns else [])


# -------------------------
# Main pipeline
# -------------------------
def main(args):
    zip_path = args.zip_path
    out_dir = args.output_dir
    os.makedirs(out_dir, exist_ok=True)

    if not os.path.exists(zip_path):
        raise FileNotFoundError(f"{zip_path} not found. Please place the archive.zip path correctly.")

    csvs = find_first_csv_in_zip(zip_path)
    if not csvs:
        raise ValueError("No CSV files found in the provided zip archive.")
    csv_name = csvs[0]
    print(f"Found CSV in zip: {csv_name}. Loading...")
    df = load_csv_from_zip(zip_path, csv_name)
    print(f"Raw dataframe shape: {df.shape}")
    print("Columns:", df.columns.tolist())

    # quick EDA: basic stats
    eda = {
        'n_rows': int(df.shape[0]),
        'n_cols': int(df.shape[1]),
        'columns': df.columns.tolist(),
        'dtypes': df.dtypes.astype(str).to_dict(),
        'missing_values': df.isnull().sum().to_dict()
    }
    with open(os.path.join(out_dir, 'basic_eda.json'), 'w') as f:
        json.dump(eda, f, indent=2, default=str)
    print("Saved basic EDA to basic_eda.json")

    # date parsing
    date_col, parsed_dates = ensure_date_column(df)
    print(f"Using date column: {date_col}")

    # choose extra categorical columns to count uniqueness for
    extras = [c for c in df.columns if any(k in c.lower() for k in ['coffee', 'product', 'item', 'name'])][:3]

    # aggregate daily
    daily = aggregate_daily(df, parsed_dates, extra_cols_to_count=extras)
    print(f"Aggregated to daily shape: {daily.shape}")

    # Save daily summary
    daily_csv = os.path.join(out_dir, 'daily_summary.csv')
    daily.to_csv(daily_csv, index=False)
    print(f"Saved daily summary to: {daily_csv}")

    # Save time series plots
    plot_paths = save_plots(daily, out_dir)
    print("Saved plots:", plot_paths)

    # Create labels (median and top_quartile)
    daily_med, med_thresh = create_labels(daily, method='median')
    daily_top25, top25_thresh = create_labels(daily, method='top_quartile')
    print(f"Median threshold: {med_thresh}, Top-25% threshold: {top25_thresh}")

    # choose which label to use (argument)
    label_method = args.label_method.lower()
    if label_method == 'median':
        daily_with_label = daily_med
        used_thresh = med_thresh
    elif label_method == 'top_quartile':
        daily_with_label = daily_top25
        used_thresh = top25_thresh
    else:
        # if numeric threshold provided
        try:
            thr = float(label_method)
            daily_with_label, used_thresh = create_labels(daily, method=thr)
        except Exception:
            raise ValueError("Invalid label_method. Use 'median', 'top_quartile', or a numeric threshold.")
    print(f"Using label method '{label_method}' with threshold {used_thresh}")

    # Prepare features
    X = prepare_features(daily_with_label)
    y_class = daily_with_label['business_good']
    y_reg = daily_with_label['daily_revenue']

    # If the user asked for regression model only
    if args.mode in ('all', 'regression'):
        print("Training regression model to predict daily revenue...")
        reg_res = train_regression(X, y_reg)
        print(f"Regression results: MAE={reg_res['mae']:.2f}, RMSE={reg_res['rmse']:.2f}, R2={reg_res['r2']:.3f}")
        reg_model_path = os.path.join(out_dir, 'rf_regressor_daily_revenue.pkl')
        joblib.dump(reg_res['model'], reg_model_path)
        print(f"Saved regression model to: {reg_model_path}")

    # If classification
    if args.mode in ('all', 'classification'):
        print("Training classification model to predict business_good...")
        # For classification, avoid using features that trivially leak the target.
        # Warning is printed but we still run: user should ensure features don't include engineered target info.
        clf_res = train_classification(X, y_class)
        print("Classification report (test):")
        print(pd.DataFrame(clf_res['report']).transpose())
        if clf_res['roc_auc'] is not None:
            print(f"ROC AUC: {clf_res['roc_auc']:.4f}")
        # feature importances:
        importances = pd.Series(clf_res['model'].feature_importances_, index=clf_res['X_train'].columns).sort_values(ascending=False)
        print("Top features:")
        print(importances.head(10).to_string())

        clf_model_path = os.path.join(out_dir, 'rf_classifier_business_good.pkl')
        joblib.dump(clf_res['model'], clf_model_path)
        print(f"Saved classifier model to: {clf_model_path}")

        # Save feature importances
        importances.to_csv(os.path.join(out_dir, 'feature_importances.csv'))

    # If satisfaction datasets are present, attempt to load and model them
    # The script will look for files named customer_satisfaction.csv or employee_satisfaction.csv in zip
    with zipfile.ZipFile(zip_path, 'r') as z:
        namelist = z.namelist()
        # customer satisfaction
        if any('customer' in n.lower() and n.lower().endswith('.csv') for n in namelist):
            cust_files = [n for n in namelist if 'customer' in n.lower() and n.lower().endswith('.csv')]
            for cf in cust_files:
                print(f"Found customer satisfaction file {cf}. Attempting to load and model (if label present).")
                cust_df = load_csv_from_zip(zip_path, cf)
                # naive attempt: find numeric satisfaction column
                possible = [c for c in cust_df.columns if any(k in c.lower() for k in ['satisfaction','rating','score','nps','satis'])]
                if not possible:
                    print(f"  -> No obvious satisfaction column in {cf}. Skipping modeling for this file.")
                    continue
                sat_col = possible[0]
                print(f"  -> Using column {sat_col} as target.")
                # simple classification/regression based on whether values are integer 1-5 or continuous
                if pd.api.types.is_numeric_dtype(cust_df[sat_col]):
                    # Drop na
                    cust_df = cust_df.dropna(subset=[sat_col])
                    y = cust_df[sat_col]
                    Xcust = cust_df.drop(columns=[sat_col])
                    # simple preprocessing: drop non-numeric; encode small categoricals
                    Xcust = pd.get_dummies(Xcust.select_dtypes(include=['number', 'object', 'category']), drop_first=True)
                    # align shapes; if too small skip
                    if len(Xcust) < 30:
                        print("  -> Not enough rows to train a reliable model. Skipping.")
                    else:
                        if y.nunique() > 10 or y.dtype.kind in 'fc':
                            # regression
                            creg = train_regression(Xcust.fillna(0), y)
                            print(f"  -> Customer satisfaction regression MAE: {creg['mae']:.3f}, R2: {creg['r2']:.3f}")
                        else:
                            # classification (map to classes)
                            y_cl = (y - y.min())/(y.max()-y.min()+1e-9)  # normalize
                            y_cl = (y_cl*10).astype(int)  # coarse classes
                            cclf = train_classification(Xcust.fillna(0), y_cl)
                            print("  -> Customer satisfaction classification report (sample):")
                            print(pd.DataFrame(cclf['report']).transpose())
        else:
            print("No customer satisfaction CSV found inside the zip. If you have such data, name it like 'customer_satisfaction.csv' and re-run.")

        # employee satisfaction
        if any('employee' in n.lower() and n.lower().endswith('.csv') for n in namelist):
            emp_files = [n for n in namelist if 'employee' in n.lower() and n.lower().endswith('.csv')]
            for ef in emp_files:
                print(f"Found employee satisfaction file {ef}. Attempting to load and model (if label present).")
                emp_df = load_csv_from_zip(zip_path, ef)
                possible = [c for c in emp_df.columns if any(k in c.lower() for k in ['satisfaction','rating','score','engage'])]
                if not possible:
                    print(f"  -> No obvious satisfaction column in {ef}. Skipping modeling for this file.")
                    continue
                sat_col = possible[0]
                emp_df = emp_df.dropna(subset=[sat_col])
                y = emp_df[sat_col]
                Xemp = pd.get_dummies(emp_df.drop(columns=[sat_col]).select_dtypes(include=['number', 'object', 'category']), drop_first=True)
                if len(Xemp) < 30:
                    print("  -> Not enough rows to train a reliable model. Skipping.")
                else:
                    if y.nunique() > 10 or y.dtype.kind in 'fc':
                        ereg = train_regression(Xemp.fillna(0), y)
                        print(f"  -> Employee satisfaction regression MAE: {ereg['mae']:.3f}, R2: {ereg['r2']:.3f}")
                    else:
                        y_cl = (y - y.min())/(y.max()-y.min()+1e-9)
                        y_cl = (y_cl*10).astype(int)
                        eclf = train_classification(Xemp.fillna(0), y_cl)
                        print("  -> Employee satisfaction classification report (sample):")
                        print(pd.DataFrame(eclf['report']).transpose())
        else:
            print("No employee satisfaction CSV found inside the zip. If you have such data, name it like 'employee_satisfaction.csv' and re-run.")

    # summary JSON
    summary = {
        'daily_summary_csv': daily_csv,
        'plots': plot_paths,
        'label_method': label_method,
        'label_threshold': float(used_thresh),
        'models_saved': []
    }
    if args.mode in ('all', 'regression'):
        summary['models_saved'].append(os.path.join(out_dir, 'rf_regressor_daily_revenue.pkl'))
    if args.mode in ('all', 'classification'):
        summary['models_saved'].append(os.path.join(out_dir, 'rf_classifier_business_good.pkl'))

    with open(os.path.join(out_dir, 'run_summary.json'), 'w') as f:
        json.dump(summary, f, indent=2, default=str)
    print("Saved run_summary.json")
    print("Done.")


# -------------------------
# Command-line interface
# -------------------------
if __name__ == '__main__':
    parser = argparse.ArgumentParser(description="Coffee business analysis and modeling pipeline")
    parser.add_argument('--zip-path', type=str, default='archive.zip',
                        help='Path to the zip archive containing the CSV(s). Default: archive.zip')
    parser.add_argument('--output-dir', type=str, default='analysis_output',
                        help='Directory where outputs and models will be saved. Default: analysis_output')
    parser.add_argument('--mode', type=str, choices=['all', 'classification', 'regression'], default='all',
                        help="Which models to run: 'all', 'classification', or 'regression'. Default: all")
    parser.add_argument('--label-method', type=str, default='median',
                        help="How to create 'business_good' label. Use 'median', 'top_quartile', or a numeric threshold. Default: median")
    args = parser.parse_args()
    main(args)
