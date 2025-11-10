import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, Calendar, Lightbulb, Zap, 
  ArrowRight, Sparkles, Target, Clock 
} from 'lucide-react';
import { generateIdea, generateSchedule, niches } from '../utils/aiEngine';

export default function Dashboard() {
  const [trendingIdeas, setTrendingIdeas] = useState([]);
  const [upcomingContent, setUpcomingContent] = useState([]);
  const [stats, setStats] = useState({
    ideasGenerated: 0,
    scriptsCreated: 0,
    contentScheduled: 0,
    savedIdeas: 0
  });

  useEffect(() => {
    const randomNiches = [...niches].sort(() => 0.5 - Math.random()).slice(0, 3);
    const ideas = randomNiches.map(niche => generateIdea(niche, 'YouTube Video'));
    setTrendingIdeas(ideas);

    const schedule = generateSchedule(3);
    setUpcomingContent(schedule);

    const savedStats = localStorage.getItem('creatorMindStats');
    if (savedStats) {
      setStats(JSON.parse(savedStats));
    }
  }, []);

  const statCards = [
    { label: 'Ideas Generated', value: stats.ideasGenerated, icon: Lightbulb, color: 'from-purple-500 to-purple-600' },
    { label: 'Scripts Created', value: stats.scriptsCreated, icon: Target, color: 'from-blue-500 to-blue-600' },
    { label: 'Content Scheduled', value: stats.contentScheduled, icon: Calendar, color: 'from-green-500 to-green-600' },
    { label: 'Saved Ideas', value: stats.savedIdeas, icon: Sparkles, color: 'from-orange-500 to-orange-600' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 rounded-3xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-full blur-3xl" />
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Hey Creator 👋
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
            Ready to make something viral today?
          </p>
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl">
            Your ideas don't run out — they evolve. Let's create content that resonates with your audience and grows your brand.
          </p>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 rounded-2xl hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-500" />
              </div>
              <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Trending Ideas */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 rounded-3xl"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold">Trending Ideas</h2>
            </div>
            <Link to="/idea-engine" className="text-purple-600 dark:text-purple-400 hover:underline text-sm font-medium">
              View All
            </Link>
          </div>

          <div className="space-y-4">
            {trendingIdeas.map((idea, index) => (
              <motion.div
                key={idea.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-xl hover:shadow-lg transition-all duration-200 cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-2">
                  <span className="text-xs font-semibold px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 rounded-full">
                    {idea.niche}
                  </span>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-semibold mb-2 line-clamp-2">{idea.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{idea.description}</p>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Sparkles className="w-3 h-3" />
                  <span>{idea.hook}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <Link to="/idea-engine">
            <button className="w-full mt-6 btn-primary">
              Generate More Ideas
            </button>
          </Link>
        </motion.div>

        {/* Upcoming Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 rounded-3xl"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold">Upcoming Content</h2>
            </div>
            <Link to="/scheduler" className="text-purple-600 dark:text-purple-400 hover:underline text-sm font-medium">
              View All
            </Link>
          </div>

          <div className="space-y-4">
            {upcomingContent.map((content, index) => (
              <motion.div
                key={content.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-xl hover:shadow-lg transition-all duration-200"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className={`w-12 h-12 rounded-xl flex flex-col items-center justify-center ${
                      content.status === 'today' 
                        ? 'bg-gradient-to-br from-green-500 to-emerald-500 text-white' 
                        : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
                    }`}>
                      <span className="text-xs font-semibold">{new Date(content.date).getDate()}</span>
                      <span className="text-[10px]">{new Date(content.date).toLocaleDateString('en-US', { month: 'short' })}</span>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className="w-3 h-3 text-gray-500" />
                      <span className="text-xs text-gray-500">{content.time}</span>
                      {content.status === 'today' && (
                        <span className="text-xs font-semibold px-2 py-0.5 bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300 rounded-full">
                          Today
                        </span>
                      )}
                    </div>
                    <h3 className="font-semibold mb-1 line-clamp-1">{content.idea.title}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 rounded-full">
                        {content.idea.platform}
                      </span>
                      <span className="text-xs text-gray-500">
                        {content.engagement}% predicted engagement
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <Link to="/scheduler">
            <button className="w-full mt-6 btn-secondary">
              Plan Your Schedule
            </button>
          </Link>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-8 rounded-3xl"
      >
        <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/script-generator" className="group">
            <div className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-2xl hover:shadow-lg transition-all duration-200 border-2 border-transparent hover:border-purple-300 dark:hover:border-purple-700">
              <Target className="w-8 h-8 text-purple-600 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-bold mb-2">Create Script</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Generate a complete video script with AI</p>
            </div>
          </Link>
          <Link to="/ai-coach" className="group">
            <div className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl hover:shadow-lg transition-all duration-200 border-2 border-transparent hover:border-blue-300 dark:hover:border-blue-700">
              <Sparkles className="w-8 h-8 text-blue-600 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-bold mb-2">Ask AI Coach</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Get personalized content advice</p>
            </div>
          </Link>
          <Link to="/saved-ideas" className="group">
            <div className="p-6 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-2xl hover:shadow-lg transition-all duration-200 border-2 border-transparent hover:border-orange-300 dark:hover:border-orange-700">
              <Lightbulb className="w-8 h-8 text-orange-600 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-bold mb-2">View Saved Ideas</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Access your saved content ideas</p>
            </div>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
