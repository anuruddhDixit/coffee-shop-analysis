import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import IdeaEngine from './pages/IdeaEngine';
import ScriptGenerator from './pages/ScriptGenerator';
import Scheduler from './pages/Scheduler';
import AICoach from './pages/AICoach';
import SavedIdeas from './pages/SavedIdeas';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <Router>
      <Layout darkMode={darkMode} setDarkMode={setDarkMode}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/idea-engine" element={<IdeaEngine />} />
          <Route path="/script-generator" element={<ScriptGenerator />} />
          <Route path="/scheduler" element={<Scheduler />} />
          <Route path="/ai-coach" element={<AICoach />} />
          <Route path="/saved-ideas" element={<SavedIdeas />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
