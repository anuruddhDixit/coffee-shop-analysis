import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Copy, Check, Sparkles } from 'lucide-react';
import { generateScript, tones, niches, platforms } from '../utils/aiEngine';
import jsPDF from 'jspdf';

export default function ScriptGenerator() {
  const [formData, setFormData] = useState({
    title: '',
    niche: 'Tech & Gadgets',
    platform: 'YouTube Video',
    tone: 'Educational',
    duration: 'medium'
  });
  const [generatedScript, setGeneratedScript] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = () => {
    if (!formData.title.trim()) {
      alert('Please enter a video title');
      return;
    }

    setIsGenerating(true);
    setTimeout(() => {
      const idea = {
        title: formData.title,
        niche: formData.niche,
        platform: formData.platform,
        hook: 'This is going to change everything!'
      };
      const script = generateScript(idea, formData.tone, formData.duration);
      setGeneratedScript(script);
      setIsGenerating(false);
      
      const stats = JSON.parse(localStorage.getItem('creatorMindStats') || '{"ideasGenerated":0,"scriptsCreated":0,"contentScheduled":0,"savedIdeas":0}');
      stats.scriptsCreated += 1;
      localStorage.setItem('creatorMindStats', JSON.stringify(stats));
    }, 2000);
  };

  const handleCopy = () => {
    if (!generatedScript) return;
    
    const text = `${generatedScript.title}\n\nDuration: ${generatedScript.duration} minutes\nTone: ${generatedScript.tone}\n\n🎯 HOOK\n${generatedScript.hook}\n\n📝 INTRO\n${generatedScript.intro}\n\n💡 MAIN CONTENT\n${generatedScript.mainContent.map((point, i) => `${i + 1}. ${point}`).join('\n\n')}\n\n👋 OUTRO\n${generatedScript.outro}\n\n💡 PRODUCTION TIPS\n${generatedScript.tips.map((tip, i) => `• ${tip}`).join('\n')}`;
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPDF = () => {
    if (!generatedScript) return;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const maxWidth = pageWidth - 2 * margin;
    let yPosition = 20;

    doc.setFontSize(20);
    doc.setFont(undefined, 'bold');
    const titleLines = doc.splitTextToSize(generatedScript.title, maxWidth);
    doc.text(titleLines, margin, yPosition);
    yPosition += titleLines.length * 10 + 10;

    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(`Duration: ${generatedScript.duration} minutes | Tone: ${generatedScript.tone}`, margin, yPosition);
    yPosition += 15;

    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('HOOK', margin, yPosition);
    yPosition += 8;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    const hookLines = doc.splitTextToSize(generatedScript.hook, maxWidth);
    doc.text(hookLines, margin, yPosition);
    yPosition += hookLines.length * 6 + 10;

    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('INTRO', margin, yPosition);
    yPosition += 8;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    const introLines = doc.splitTextToSize(generatedScript.intro, maxWidth);
    doc.text(introLines, margin, yPosition);
    yPosition += introLines.length * 6 + 10;

    if (yPosition > 250) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('MAIN CONTENT', margin, yPosition);
    yPosition += 8;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');

    generatedScript.mainContent.forEach((point, index) => {
      if (yPosition > 270) {
        doc.addPage();
        yPosition = 20;
      }
      const pointLines = doc.splitTextToSize(`${index + 1}. ${point}`, maxWidth);
      doc.text(pointLines, margin, yPosition);
      yPosition += pointLines.length * 6 + 8;
    });

    if (yPosition > 250) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('OUTRO', margin, yPosition);
    yPosition += 8;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    const outroLines = doc.splitTextToSize(generatedScript.outro, maxWidth);
    doc.text(outroLines, margin, yPosition);
    yPosition += outroLines.length * 6 + 10;

    if (yPosition > 250) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFontSize(14);
    doc.setFont(undefined, 'bold');
    doc.text('PRODUCTION TIPS', margin, yPosition);
    yPosition += 8;
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');

    generatedScript.tips.forEach((tip) => {
      if (yPosition > 270) {
        doc.addPage();
        yPosition = 20;
      }
      const tipLines = doc.splitTextToSize(`• ${tip}`, maxWidth);
      doc.text(tipLines, margin, yPosition);
      yPosition += tipLines.length * 6 + 5;
    });

    doc.save(`script-${Date.now()}.pdf`);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 rounded-3xl"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold gradient-text">Script Generator</h1>
            <p className="text-gray-600 dark:text-gray-300">Create complete video scripts with AI</p>
          </div>
        </div>
      </motion.div>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-8 rounded-3xl space-y-6"
      >
        <div>
          <label className="block text-sm font-semibold mb-2">Video Title *</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g., 5 Hidden iPhone Features You Never Knew Existed"
            className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none transition-all"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold mb-2">Niche</label>
            <select
              value={formData.niche}
              onChange={(e) => setFormData({ ...formData, niche: e.target.value })}
              className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none transition-all"
            >
              {niches.map(niche => (
                <option key={niche} value={niche}>{niche}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Platform</label>
            <select
              value={formData.platform}
              onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
              className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none transition-all"
            >
              {platforms.map(platform => (
                <option key={platform} value={platform}>{platform}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold mb-2">Tone</label>
            <select
              value={formData.tone}
              onChange={(e) => setFormData({ ...formData, tone: e.target.value })}
              className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none transition-all"
            >
              {tones.map(tone => (
                <option key={tone} value={tone}>{tone}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Duration</label>
            <select
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none transition-all"
            >
              <option value="short">Short (1-3 min)</option>
              <option value="medium">Medium (5-10 min)</option>
              <option value="long">Long (15-20 min)</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          disabled={isGenerating}
          className="w-full btn-primary flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? (
            <>
              <Sparkles className="w-5 h-5 animate-pulse" />
              Generating Script...
            </>
          ) : (
            <>
              <FileText className="w-5 h-5" />
              Generate Script
            </>
          )}
        </button>
      </motion.div>

      {/* Generated Script */}
      {generatedScript && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 rounded-3xl space-y-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Your Script</h2>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-xl transition-all"
              >
                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
              <button
                onClick={handleDownloadPDF}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 rounded-xl transition-all"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">{generatedScript.title}</h3>
              <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                <span>Duration: {generatedScript.duration} minutes</span>
                <span>•</span>
                <span>Tone: {generatedScript.tone}</span>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-2xl border-l-4 border-orange-500">
              <h4 className="font-bold text-orange-600 dark:text-orange-400 mb-2 flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                HOOK (First 3 seconds)
              </h4>
              <p className="text-gray-700 dark:text-gray-300">{generatedScript.hook}</p>
            </div>

            <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl">
              <h4 className="font-bold mb-3">📝 INTRO</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{generatedScript.intro}</p>
            </div>

            <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl">
              <h4 className="font-bold mb-4">💡 MAIN CONTENT</h4>
              <div className="space-y-4">
                {generatedScript.mainContent.map((point, index) => (
                  <div key={index} className="flex gap-3">
                    <span className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-lg flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </span>
                    <p className="flex-1 text-gray-700 dark:text-gray-300 leading-relaxed pt-1">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl">
              <h4 className="font-bold mb-3">👋 OUTRO</h4>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{generatedScript.outro}</p>
            </div>

            <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl">
              <h4 className="font-bold mb-3">💡 PRODUCTION TIPS</h4>
              <ul className="space-y-2">
                {generatedScript.tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                    <span className="text-purple-600 dark:text-purple-400 mt-1">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
