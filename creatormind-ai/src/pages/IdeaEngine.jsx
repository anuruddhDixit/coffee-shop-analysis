import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Bookmark, Copy, Check, RefreshCw } from 'lucide-react';
import { generateIdea, niches, platforms } from '../utils/aiEngine';

export default function IdeaEngine() {
  const [selectedNiche, setSelectedNiche] = useState('Tech & Gadgets');
  const [selectedPlatform, setSelectedPlatform] = useState('YouTube Video');
  const [generatedIdeas, setGeneratedIdeas] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [savedIds, setSavedIds] = useState(() => {
    const saved = localStorage.getItem('savedIdeas');
    return saved ? JSON.parse(saved).map(idea => idea.id) : [];
  });

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const ideas = Array.from({ length: 5 }, () => generateIdea(selectedNiche, selectedPlatform));
      setGeneratedIdeas(ideas);
      setIsGenerating(false);
      
      const stats = JSON.parse(localStorage.getItem('creatorMindStats') || '{"ideasGenerated":0,"scriptsCreated":0,"contentScheduled":0,"savedIdeas":0}');
      stats.ideasGenerated += 5;
      localStorage.setItem('creatorMindStats', JSON.stringify(stats));
    }, 1500);
  };

  const handleCopy = (idea) => {
    const text = `Title: ${idea.title}\n\nDescription: ${idea.description}\n\nHook: ${idea.hook}\n\nHashtags: ${idea.hashtags.join(' ')}`;
    navigator.clipboard.writeText(text);
    setCopiedId(idea.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSave = (idea) => {
    const saved = JSON.parse(localStorage.getItem('savedIdeas') || '[]');
    const isAlreadySaved = saved.some(s => s.id === idea.id);
    
    if (isAlreadySaved) {
      const filtered = saved.filter(s => s.id !== idea.id);
      localStorage.setItem('savedIdeas', JSON.stringify(filtered));
      setSavedIds(filtered.map(i => i.id));
      
      const stats = JSON.parse(localStorage.getItem('creatorMindStats') || '{"ideasGenerated":0,"scriptsCreated":0,"contentScheduled":0,"savedIdeas":0}');
      stats.savedIdeas = Math.max(0, stats.savedIdeas - 1);
      localStorage.setItem('creatorMindStats', JSON.stringify(stats));
    } else {
      saved.push(idea);
      localStorage.setItem('savedIdeas', JSON.stringify(saved));
      setSavedIds(saved.map(i => i.id));
      
      const stats = JSON.parse(localStorage.getItem('creatorMindStats') || '{"ideasGenerated":0,"scriptsCreated":0,"contentScheduled":0,"savedIdeas":0}');
      stats.savedIdeas += 1;
      localStorage.setItem('creatorMindStats', JSON.stringify(stats));
    }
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
          <div className="w-14 h-14 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold gradient-text">AI Idea Engine</h1>
            <p className="text-gray-600 dark:text-gray-300">Generate viral content ideas instantly</p>
          </div>
        </div>
      </motion.div>

      {/* Generator Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-8 rounded-3xl"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Niche Selection */}
          <div>
            <label className="block text-sm font-semibold mb-3">Select Your Niche</label>
            <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto p-2">
              {niches.map((niche) => (
                <button
                  key={niche}
                  onClick={() => setSelectedNiche(niche)}
                  className={`p-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    selectedNiche === niche
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg scale-105'
                      : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {niche}
                </button>
              ))}
            </div>
          </div>

          {/* Platform Selection */}
          <div>
            <label className="block text-sm font-semibold mb-3">Content Platform</label>
            <div className="space-y-2">
              {platforms.map((platform) => (
                <button
                  key={platform}
                  onClick={() => setSelectedPlatform(platform)}
                  className={`w-full p-4 rounded-xl text-left font-medium transition-all duration-200 ${
                    selectedPlatform === platform
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {platform}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full btn-primary flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin" />
              Generating Ideas...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Generate 5 Ideas
            </>
          )}
        </button>
      </motion.div>

      {/* Generated Ideas */}
      <AnimatePresence>
        {generatedIdeas.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold">Your Generated Ideas</h2>
            {generatedIdeas.map((idea, index) => (
              <motion.div
                key={idea.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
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
                      onClick={() => handleSave(idea)}
                      className={`p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors ${
                        savedIds.includes(idea.id) ? 'text-yellow-500' : ''
                      }`}
                      title={savedIds.includes(idea.id) ? 'Remove from saved' : 'Save idea'}
                    >
                      <Bookmark className={`w-5 h-5 ${savedIds.includes(idea.id) ? 'fill-current' : ''}`} />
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
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty State */}
      {generatedIdeas.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass-card p-12 rounded-3xl text-center"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <Sparkles className="w-10 h-10 text-purple-600 dark:text-purple-400" />
          </div>
          <h3 className="text-2xl font-bold mb-3">Ready to Generate Ideas?</h3>
          <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
            Select your niche and platform above, then click "Generate 5 Ideas" to get started with viral content ideas!
          </p>
        </motion.div>
      )}
    </div>
  );
}
