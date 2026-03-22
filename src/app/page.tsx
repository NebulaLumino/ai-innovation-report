'use client';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

export default function InnovationReportPage() {
  const [form, setForm] = useState({ industry: '', horizon: '', focusAreas: '', depth: '' });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: `Generate a technology and innovation trend report:

**Industry:** ${form.industry}
**Time Horizon:** ${form.horizon}
**Focus Areas:** ${form.focusAreas}
**Depth Level:** ${form.depth}

Include:
1. Executive summary of top innovation trends
2. Emerging technology trends with maturity assessment
3. Market and competitive innovation landscape
4. Company spotlights (2-3 innovative players)
5. Impact assessment per trend (disruption level, timeline)
6. Strategic recommendations for this industry
7. Key reading and resources`,
      }),
    });
    const data = await res.json();
    setOutput(data.result || 'Error generating report.');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-fuchsia-950 via-slate-900 to-slate-950 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-fuchsia-400 to-purple-400 bg-clip-text text-transparent mb-2">AI Innovation Report Generator</h1>
        <p className="text-slate-400 mb-8">Generate technology trend reports with impact assessment and strategic recommendations</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-800/60 backdrop-blur rounded-xl p-6 border border-slate-700">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Industry</label>
                <input className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm" placeholder="e.g., Healthcare, Financial Services, Retail, Manufacturing" value={form.industry} onChange={e => setForm({ ...form, industry: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Time Horizon</label>
                <select className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm" value={form.horizon} onChange={e => setForm({ ...form, horizon: e.target.value })}>
                  <option value="">Select horizon</option>
                  <option value="1 year">1 Year (Near-term)</option>
                  <option value="3 years">3 Years (Medium-term)</option>
                  <option value="5 years">5 Years (Long-term)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Focus Areas</label>
                <input className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm" placeholder="e.g., AI/ML, Blockchain, IoT, Sustainability, XR" value={form.focusAreas} onChange={e => setForm({ ...form, focusAreas: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Depth Level</label>
                <select className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm" value={form.depth} onChange={e => setForm({ ...form, depth: e.target.value })}>
                  <option value="">Select depth</option>
                  <option value="executive">Executive Summary (high-level)</option>
                  <option value="detailed">Detailed Analysis (comprehensive)</option>
                </select>
              </div>
              <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-500 hover:to-purple-500 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition-all">
                {loading ? 'Generating Report...' : 'Generate Innovation Report'}
              </button>
            </form>
          </div>
          <div className="bg-slate-800/60 backdrop-blur rounded-xl p-6 border border-slate-700">
            <h2 className="text-lg font-semibold mb-4 text-fuchsia-300">Innovation Report</h2>
            <div className="h-[500px] overflow-y-auto">
              {output ? <div className="text-slate-200 leading-relaxed"><ReactMarkdown>{output}</ReactMarkdown></div> : <p className="text-slate-500 italic">Your innovation report will appear here...</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
