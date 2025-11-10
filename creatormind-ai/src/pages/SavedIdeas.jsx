import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bookmark, Trash2, Copy, Check, Sparkles } from 'lucide-react';

export default function SavedIdeas() {
  const [savedIdeas, setSavedIdeas] = useState([]);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('savedIdeas');
    if (saved) {
      setSavedIdeas(JSON.parse(saved));
    }
  }, []);

  const handleDelete = (id) => {
    const filtered = savedIdeas.filter(idea => idea.id !== id);
    setSavedIdeas(filtered);
    localStorage.setItem('savedIdeas', JSON.stringify(filtered));
    
    const stats = JSON.parse(localStorage.getItem('creatorMindStats') || '{"ideasGenerated":0,"scriptsCreated":0,"contentScheduled":0,"savedIdeas":0}');
    stats.savedIdeas = Math.max(0, stats.savedIdeas - 1);
    localStorage.setItem('creatorMindStats', JSON.stringify(stats));
  };

  const handleCopy = (idea) => {
    const text = `Title: ${idea.title}\n\nDescription: ${idea.description}\n\nHook: ${idea.hook}\n\nHashtags: ${idea.hashtags.join(' ')}`;
    navigator.clipboard.writeText(text);
    setCopiedId(idea.id);
    setTimeout(() => setCopiedId(null), 2000);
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
          <div className="w-14 h-14 bg-gradient-to-br from-yellow-600 to-orange-600 rounded-2xl flex items-center justify-center">
            <Bookmark className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold gradient-text">Saved Ideas</h1>
            <p className="text-gray-600 dark:text-gray-300">
              {savedIdeas.length} {savedIdeas.length === 1 ? 'idea' : 'ideas'} saved
            </p>
          </div>
        </div>
      </motion.div>

      {/* Saved Ideas List */}
      {savedIdeas.length > 0 ? (
        <div className="space-y-4">
          <AnimatePresence>
            {savedIdeas.map((idea, index) => (
              <motion.div
                key={idea.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
                className="glass-card p-6 rounded-2xl hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 rounded-full text-sm font-semibold">
                      {idea.niche}
                    </span>
                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-full text-sm font-semibold">
                      {idea.platform}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopy(idea)}
                      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                      title="Copy to clipboard"
                    >
                      {copiedId === idea.id ? (
                        <Check className="w-5 h-5 text-green-500" />
                      ) : (
                        <Copy className="w-5 h-5" />
                      )}
                    </button>
                    <button
                      onClick={() => handleDelete(idea.id)}
                      className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-3">{idea.title}</h3>

                <div className="mb-4 p-4 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-xl border-l-4 border-orange-500">
                  <p className="text-sm font-semibold text-orange-600 dark:text-orange-400 mb-1">🎯 Hook Idea</p>
                  <p className="text-gray-700 dark:text-gray-300">{idea.hook}</p>
                </div>

                <p className="text-gray-600 dark:text-gray-300 mb-4">{idea.description}</p>

                <div className="flex flex-wrap gap-2">
                  {idea.hashtags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-xs text-gray-500">
                    Saved on {new Date(idea.createdAt).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card p-12 rounded-3xl text-center"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-yellow-100 to-orange-100 dark:from-yellow-900/30 dark:to-orange-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <Bookmark className="w-10 h-10 text-yellow-600 dark:text-yellow-400" />
          </div>
          <h3 className="text-2xl font-bold mb-3">No Saved Ideas Yet</h3>
          <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto mb-6">
            Start saving your favorite content ideas from the Idea Engine to access them anytime!
          </p>
          <a href="/idea-engine">
            <button className="btn-primary inline-flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Generate Ideas
            </button>
          </a>
        </motion.div>
      )}
    </div>
  );
}
