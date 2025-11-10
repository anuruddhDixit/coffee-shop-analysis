import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Download, RefreshCw, Clock, TrendingUp } from 'lucide-react';
import { generateSchedule } from '../utils/aiEngine';
import { format } from 'date-fns';

export default function Scheduler() {
  const [days, setDays] = useState(7);
  const [schedule, setSchedule] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const newSchedule = generateSchedule(days);
      setSchedule(newSchedule);
      setIsGenerating(false);
      
      const stats = JSON.parse(localStorage.getItem('creatorMindStats') || '{"ideasGenerated":0,"scriptsCreated":0,"contentScheduled":0,"savedIdeas":0}');
      stats.contentScheduled += days;
      localStorage.setItem('creatorMindStats', JSON.stringify(stats));
    }, 1500);
  };

  const handleDownloadCSV = () => {
    if (schedule.length === 0) return;

    const headers = ['Date', 'Time', 'Title', 'Platform', 'Niche', 'Hook', 'Description', 'Hashtags', 'Predicted Engagement'];
    const rows = schedule.map(item => [
      item.dateFormatted,
      item.time,
      item.idea.title,
      item.idea.platform,
      item.idea.niche,
      item.idea.hook,
      item.idea.description,
      item.idea.hashtags.join(' '),
      `${item.engagement}%`
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `content-schedule-${Date.now()}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 rounded-3xl"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 bg-gradient-to-br from-green-600 to-blue-600 rounded-2xl flex items-center justify-center">
            <Calendar className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold gradient-text">Smart Scheduler</h1>
            <p className="text-gray-600 dark:text-gray-300">Plan your content calendar with AI</p>
          </div>
        </div>
      </motion.div>

      {/* Generator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-8 rounded-3xl"
      >
        <div className="flex flex-col md:flex-row items-end gap-4">
          <div className="flex-1 w-full">
            <label className="block text-sm font-semibold mb-2">Schedule Duration</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setDays(7)}
                className={`p-4 rounded-xl font-semibold transition-all duration-200 ${
                  days === 7
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                7 Days
              </button>
              <button
                onClick={() => setDays(30)}
                className={`p-4 rounded-xl font-semibold transition-all duration-200 ${
                  days === 30
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                30 Days
              </button>
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full md:w-auto btn-primary flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Calendar className="w-5 h-5" />
                Generate Schedule
              </>
            )}
          </button>
        </div>
      </motion.div>

      {/* Schedule Display */}
      {schedule.length > 0 && (
        <>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between"
          >
            <h2 className="text-2xl font-bold">Your Content Schedule</h2>
            <button
              onClick={handleDownloadCSV}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-blue-600 text-white hover:from-green-700 hover:to-blue-700 rounded-xl transition-all"
            >
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </motion.div>

          <div className="grid grid-cols-1 gap-4">
            {schedule.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="glass-card p-6 rounded-2xl hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Date Card */}
                  <div className="flex-shrink-0">
                    <div className={`w-24 h-24 rounded-2xl flex flex-col items-center justify-center ${
                      item.status === 'today'
                        ? 'bg-gradient-to-br from-green-500 to-emerald-500 text-white'
                        : 'bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 text-gray-700 dark:text-gray-300'
                    }`}>
                      <span className="text-3xl font-bold">{new Date(item.date).getDate()}</span>
                      <span className="text-sm">{format(new Date(item.date), 'MMM')}</span>
                      <span className="text-xs">{format(new Date(item.date), 'EEE')}</span>
                    </div>
                  </div>

                  {/* Content Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-3">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{item.time}</span>
                      {item.status === 'today' && (
                        <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300 rounded-full text-xs font-semibold">
                          Post Today
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-bold mb-3">{item.idea.title}</h3>

                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 rounded-full text-sm font-semibold">
                        {item.idea.platform}
                      </span>
                      <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-full text-sm font-semibold">
                        {item.idea.niche}
                      </span>
                    </div>

                    <div className="mb-3 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-xl border-l-4 border-orange-500">
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        <span className="font-semibold text-orange-600 dark:text-orange-400">Hook: </span>
                        {item.idea.hook}
                      </p>
                    </div>

                    <p className="text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{item.idea.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {item.idea.hashtags.slice(0, 4).map((tag, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-lg text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <TrendingUp className="w-4 h-4 text-green-500" />
                        <span className="font-semibold text-green-600 dark:text-green-400">
                          {item.engagement}% predicted
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </>
      )}

      {/* Empty State */}
      {schedule.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card p-12 rounded-3xl text-center"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900/30 dark:to-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <Calendar className="w-10 h-10 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="text-2xl font-bold mb-3">Ready to Plan Your Content?</h3>
          <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
            Choose your schedule duration and let AI create a complete content calendar with optimized posting times!
          </p>
        </motion.div>
      )}
    </div>
  );
}
