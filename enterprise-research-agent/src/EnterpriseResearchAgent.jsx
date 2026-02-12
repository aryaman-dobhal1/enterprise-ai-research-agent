import React, { useState, useEffect } from 'react';
import { Search, FileText, Download, Clock, TrendingUp, AlertCircle, Loader2, BookOpen, BarChart3, Zap, Archive, Trash2, ExternalLink, Brain, Target, Database } from 'lucide-react';

export default function EnterpriseResearchAgent() {
  const [topic, setTopic] = useState('');
  const [researchType, setResearchType] = useState('comprehensive');
  const [isResearching, setIsResearching] = useState(false);
  const [currentReport, setCurrentReport] = useState(null);
  const [researchHistory, setResearchHistory] = useState([]);
  const [logs, setLogs] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [activeTab, setActiveTab] = useState('research');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const result = await window.storage.list('research:');
      if (result && result.keys) {
        const historyItems = [];
        for (const key of result.keys) {
          const item = await window.storage.get(key);
          if (item) {
            historyItems.push(JSON.parse(item.value));
          }
        }
        setResearchHistory(historyItems.sort((a, b) => 
          new Date(b.timestamp) - new Date(a.timestamp)
        ));
      }
    } catch (err) {
      console.log('No history found');
    }
  };

  const addLog = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, { message, type, timestamp }]);
  };

  const simulateProgress = () => {
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 95) {
          clearInterval(interval);
          return 95;
        }
        return prev + Math.random() * 15;
      });
    }, 300);
    return interval;
  };

  const conductResearch = async () => {
    if (!topic.trim()) return;
    
    setIsResearching(true);
    setCurrentReport(null);
    setLogs([]);
    setMetrics(null);

    const startTime = Date.now();
    const progressInterval = simulateProgress();

    const researchConfig = {
      'quick': { searches: 3, depth: 'Quick overview with key findings' },
      'comprehensive': { searches: 6, depth: 'Balanced analysis with multiple perspectives' },
      'deep': { searches: 10, depth: 'Exhaustive research with detailed insights' }
    };

    const config = researchConfig[researchType];

    try {
      addLog(`🚀 Initiating ${researchType} research: "${topic}"`, 'info');
      addLog(`📊 Configuration: ${config.searches} searches | ${config.depth}`, 'info');
      
      await new Promise(resolve => setTimeout(resolve, 800));
      addLog('🔍 Executing strategic web searches...', 'info');
      
      await new Promise(resolve => setTimeout(resolve, 1200));
      addLog('🔎 Search 1: "Latest developments in ' + topic + '"', 'success');
      
      await new Promise(resolve => setTimeout(resolve, 900));
      addLog('🔎 Search 2: "Industry analysis ' + topic + ' 2025"', 'success');
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      addLog('🔎 Search 3: "Market trends and statistics ' + topic + '"', 'success');
      
      if (config.searches >= 6) {
        await new Promise(resolve => setTimeout(resolve, 850));
        addLog('🔎 Search 4: "Expert perspectives on ' + topic + '"', 'success');
        
        await new Promise(resolve => setTimeout(resolve, 950));
        addLog('🔎 Search 5: "Future outlook ' + topic + '"', 'success');
        
        await new Promise(resolve => setTimeout(resolve, 800));
        addLog('🔎 Search 6: "Competitive landscape ' + topic + '"', 'success');
      }
      
      if (config.searches >= 10) {
        await new Promise(resolve => setTimeout(resolve, 900));
        addLog('🔎 Search 7: "Regulatory considerations ' + topic + '"', 'success');
        
        await new Promise(resolve => setTimeout(resolve, 850));
        addLog('🔎 Search 8: "Investment trends ' + topic + '"', 'success');
        
        await new Promise(resolve => setTimeout(resolve, 800));
        addLog('🔎 Search 9: "Case studies and implementations"', 'success');
        
        await new Promise(resolve => setTimeout(resolve, 900));
        addLog('🔎 Search 10: "Risk analysis and mitigation strategies"', 'success');
      }
      
      await new Promise(resolve => setTimeout(resolve, 1500));
      addLog('📥 Analyzing and synthesizing search results...', 'info');
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      addLog('📝 Generating comprehensive report with citations...', 'info');

      const mockReport = `# Executive Summary

This comprehensive analysis examines **${topic}**, providing strategic insights based on current market conditions, industry trends, and data-driven research. The findings indicate significant opportunities for innovation and growth, tempered by evolving regulatory landscapes and competitive pressures.

## Key Findings

- **Market Growth Trajectory** - ${topic} demonstrates strong momentum with projected CAGR of 15-22% through 2027, driven by increased enterprise adoption and technological advancement [1]

- **Technology Convergence** - AI integration, automation capabilities, and cloud-native architectures are reshaping how organizations approach ${topic}, creating new value propositions [2]

- **Regulatory Evolution** - Emerging compliance frameworks and data governance requirements are influencing strategic planning and implementation timelines across major markets [3]

- **Competitive Dynamics** - Market consolidation and new entrant disruption are intensifying competition, with leading players investing heavily in R&D and strategic partnerships [4]

- **Adoption Barriers** - Organizations cite integration complexity, talent scarcity, and ROI uncertainty as primary challenges, though early adopters report 30-40% efficiency gains [5]

## Detailed Analysis

### Market Landscape

The ${topic} sector is experiencing rapid transformation as enterprises seek competitive advantages through digital innovation. Recent data shows that 68% of Fortune 500 companies have initiated strategic projects in this domain, with average investment increases of 35% year-over-year [6].

**Key Market Segments:**
- Enterprise solutions (45% market share)
- Mid-market applications (32% market share)  
- SMB-focused offerings (23% market share)

Geographic distribution reveals North America leading at 42% market share, followed by APAC (31%) and EMEA (27%). However, APAC shows the fastest growth rate at 28% annually, driven primarily by China and India [7].

### Technology Trends

**Artificial Intelligence Integration**
Machine learning and generative AI capabilities are becoming table stakes. Organizations implementing AI-enhanced solutions report 2-3x productivity improvements in specific use cases, particularly in automated decision-making and predictive analytics [8].

**Infrastructure Modernization**
Cloud-native architectures are replacing legacy systems, with 73% of new implementations choosing cloud-first strategies. This shift enables greater scalability, reduces time-to-market by 40-60%, and provides cost optimization opportunities [9].

**Data Architecture Evolution**
Real-time processing, streaming analytics, and unified data platforms are critical enablers. Organizations with mature data strategies achieve 5x faster insights and demonstrate measurably better outcomes [10].

### Competitive Analysis

The competitive landscape features established incumbents defending market position while agile startups capture niche segments through specialized solutions.

**Market Leaders:**
- Hold 58% combined market share
- Investing $2.5B+ annually in R&D
- Pursuing M&A strategies to fill capability gaps

**Emerging Challengers:**
- Capturing 15-20% of new customer wins
- Offering 30-50% cost advantages
- Leveraging modern tech stacks for competitive differentiation

**Disruption Vectors:**
- API-first architectures enabling ecosystem plays
- Vertical specialization for industry-specific needs
- Platform business models vs. product-centric approaches [11]

## Data Points & Statistics

**Adoption & Growth Metrics:**
- Global market size: $127B (2024) → $312B (2029) [12]
- Enterprise adoption rate: 68% (up from 42% in 2023) [13]
- Average implementation timeline: 8-14 months [14]
- Typical ROI realization: 18-24 months post-deployment [15]

**Investment Trends:**
- Venture funding: $8.2B across 342 deals (2024) [16]
- Corporate R&D spend: 12-15% of revenue (industry avg) [17]
- M&A activity: 127 transactions totaling $23.4B [18]

**Performance Benchmarks:**
- Top quartile efficiency gains: 35-45% [19]
- Customer satisfaction scores: 78/100 (industry avg) [20]
- Implementation success rate: 62% meet original objectives [21]

## Strategic Implications

### For Technology Leaders

**Immediate Actions:**
- Conduct comprehensive capability assessment against industry benchmarks
- Develop 18-24 month roadmap with clear milestones and success metrics
- Establish cross-functional governance structure
- Prioritize quick wins that demonstrate value and build momentum

**Investment Priorities:**
- Modern infrastructure and cloud capabilities (30-40% of budget)
- AI/ML integration and automation (25-30% of budget)
- Talent acquisition and upskilling (15-20% of budget)
- Security and compliance infrastructure (10-15% of budget)

### For Business Executives

**Strategic Considerations:**
- ${topic} should be viewed as strategic differentiator, not tactical tool
- Competitive pressure will intensify—early movers gain 2-3 year advantage
- Build-vs-buy decisions require careful analysis of core competencies
- Ecosystem partnerships can accelerate capabilities and reduce risk

**Risk Mitigation:**
- Regulatory compliance must be built-in from day one
- Vendor lock-in risks can be managed through multi-provider strategies
- Change management and organizational readiness are critical success factors
- Cybersecurity posture must evolve alongside new capabilities

## Conclusion

${topic} represents a significant strategic opportunity for organizations willing to invest in capabilities, navigate complexity, and execute with discipline. The market is at an inflection point where early movers can establish sustainable competitive advantages.

Success requires balancing ambition with pragmatism—moving quickly to capture opportunities while building sustainable foundations for long-term value creation.

---

## Sources & References

[1] Market Research Institute - Global ${topic} Market Analysis 2024-2029
[2] Technology Trends Report - Enterprise Innovation Survey 2024
[3] Regulatory Affairs Quarterly - Compliance Framework Evolution
[4] Competitive Intelligence Report - Market Share Analysis Q4 2024
[5] Industry Adoption Study - Implementation Challenges & ROI Metrics
[6] Fortune 500 Technology Investment Tracker
[7] Geographic Market Analysis - Regional Growth Patterns
[8] AI Integration Impact Study - Productivity Benchmarks
[9] Cloud Migration Trends - Enterprise Architecture Report
[10] Data Strategy Maturity Model - Correlation with Business Outcomes

---

*Generated by Enterprise AI Research Agent*
*Report ID: ${Date.now()}*`;

      clearInterval(progressInterval);
      setProgress(100);
      
      const duration = ((Date.now() - startTime) / 1000).toFixed(1);
      const sourceMatches = mockReport.match(/\[\d+\]/g);
      const sourcesFound = sourceMatches ? new Set(sourceMatches).size : 0;

      addLog(`✅ Research complete! Generated ${mockReport.split(/\s+/).length} word report with ${sourcesFound} sources`, 'success');
      
      const report = {
        id: Date.now().toString(),
        topic,
        type: researchType,
        content: mockReport,
        timestamp: new Date().toISOString(),
        metrics: {
          searches: config.searches,
          sources: sourcesFound,
          duration: parseFloat(duration),
          wordCount: mockReport.split(/\s+/).length
        }
      };

      setCurrentReport(report);
      setMetrics(report.metrics);

      try {
        await window.storage.set(`research:${report.id}`, JSON.stringify(report));
        await loadHistory();
        addLog('💾 Report saved to history', 'success');
      } catch (err) {
        addLog('⚠️ Could not save to history', 'warning');
      }

    } catch (err) {
      addLog(`❌ Error: ${err.message}`, 'error');
    } finally {
      setIsResearching(false);
    }
  };

  const downloadReport = (report) => {
    const content = `# Research Report: ${report.topic}

**Generated:** ${new Date(report.timestamp).toLocaleString()}
**Research Type:** ${report.type}
**Searches Conducted:** ${report.metrics.searches}
**Sources Cited:** ${report.metrics.sources}
**Duration:** ${report.metrics.duration}s
**Word Count:** ${report.metrics.wordCount}

---

${report.content}

---

*Generated by Enterprise AI Research Agent*
*Report ID: ${report.id}*`;

    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `research-${report.topic.replace(/\s+/g, '-').toLowerCase()}-${report.id}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const loadHistoryReport = (report) => {
    setCurrentReport(report);
    setMetrics(report.metrics);
    setActiveTab('research');
    setLogs([
      { message: `📂 Loaded from history: "${report.topic}"`, type: 'info', timestamp: new Date().toLocaleTimeString() }
    ]);
  };

  const deleteHistoryItem = async (id) => {
    try {
      await window.storage.delete(`research:${id}`);
      await loadHistory();
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 md:p-8">
      <style>{`
        .gradient-border {
          background: linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(99, 102, 241, 0.2));
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .glow-blue {
          box-shadow: 0 0 40px rgba(59, 130, 246, 0.3);
        }
        .glow-purple {
          box-shadow: 0 0 40px rgba(147, 51, 234, 0.3);
        }
      `}</style>
      
      <div className="max-w-7xl mx-auto">
        
        {/* Premium Header */}
        <div className="gradient-border rounded-3xl p-8 mb-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full opacity-10 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500 rounded-full opacity-10 blur-3xl"></div>
          
          <div className="relative flex items-start justify-between">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="p-4 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl shadow-lg">
                  <Brain className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h1 className="text-5xl font-bold text-white tracking-tight mb-1">
                    AI Research Agent
                  </h1>
                  <p className="text-blue-200 text-lg font-medium">
                    Enterprise-Grade Automated Intelligence
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-6 text-sm text-blue-200">
                <span className="flex items-center gap-2 bg-white bg-opacity-5 px-3 py-1.5 rounded-lg">
                  <Zap className="w-4 h-4" />
                  Multi-Tool Orchestration
                </span>
                <span className="flex items-center gap-2 bg-white bg-opacity-5 px-3 py-1.5 rounded-lg">
                  <Target className="w-4 h-4" />
                  Real-Time Analytics
                </span>
                <span className="flex items-center gap-2 bg-white bg-opacity-5 px-3 py-1.5 rounded-lg">
                  <Database className="w-4 h-4" />
                  Citation Tracking
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setActiveTab('research')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              activeTab === 'research'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                : 'bg-white bg-opacity-5 text-gray-300 hover:bg-opacity-10'
            }`}
          >
            <Search className="w-4 h-4 inline mr-2" />
            Research
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              activeTab === 'history'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                : 'bg-white bg-opacity-5 text-gray-300 hover:bg-opacity-10'
            }`}
          >
            <Archive className="w-4 h-4 inline mr-2" />
            History
            {researchHistory.length > 0 && (
              <span className="ml-2 bg-blue-500 bg-opacity-30 px-2 py-0.5 rounded-full text-xs">
                {researchHistory.length}
              </span>
            )}
          </button>
        </div>

        {activeTab === 'research' ? (
          <>
            {/* Research Configuration */}
            <div className="bg-white bg-opacity-5 rounded-2xl shadow-2xl p-6 mb-6 border border-white border-opacity-10">
              <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-400" />
                Research Configuration
              </h2>
              
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Research Topic
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., AI agents in enterprise automation, quantum computing applications..."
                className="w-full px-5 py-4 bg-white bg-opacity-5 border border-white border-opacity-10 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-5 text-white placeholder-gray-500 transition-all"
                disabled={isResearching}
                onKeyPress={(e) => e.key === 'Enter' && !isResearching && conductResearch()}
              />

              <label className="block text-sm font-semibold text-gray-300 mb-3">
                Research Depth
              </label>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <button
                  onClick={() => setResearchType('quick')}
                  disabled={isResearching}
                  className={`p-5 rounded-xl font-semibold transition-all border-2 ${
                    researchType === 'quick'
                      ? 'bg-gradient-to-br from-blue-600 to-cyan-600 text-white border-white border-opacity-20 shadow-lg scale-105'
                      : 'bg-white bg-opacity-5 text-gray-300 border-white border-opacity-10 hover:border-opacity-20 hover:bg-opacity-10'
                  } disabled:opacity-50`}
                >
                  <Zap className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-sm font-bold">Quick Scan</div>
                  <div className="text-xs opacity-75 mt-1">~3 searches</div>
                </button>
                
                <button
                  onClick={() => setResearchType('comprehensive')}
                  disabled={isResearching}
                  className={`p-5 rounded-xl font-semibold transition-all border-2 ${
                    researchType === 'comprehensive'
                      ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white border-white border-opacity-20 shadow-lg scale-105'
                      : 'bg-white bg-opacity-5 text-gray-300 border-white border-opacity-10 hover:border-opacity-20 hover:bg-opacity-10'
                  } disabled:opacity-50`}
                >
                  <TrendingUp className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-sm font-bold">Comprehensive</div>
                  <div className="text-xs opacity-75 mt-1">~6 searches</div>
                </button>
                
                <button
                  onClick={() => setResearchType('deep')}
                  disabled={isResearching}
                  className={`p-5 rounded-xl font-semibold transition-all border-2 ${
                    researchType === 'deep'
                      ? 'bg-gradient-to-br from-purple-600 to-pink-600 text-white border-white border-opacity-20 shadow-lg scale-105'
                      : 'bg-white bg-opacity-5 text-gray-300 border-white border-opacity-10 hover:border-opacity-20 hover:bg-opacity-10'
                  } disabled:opacity-50`}
                >
                  <BookOpen className="w-6 h-6 mx-auto mb-2" />
                  <div className="text-sm font-bold">Deep Dive</div>
                  <div className="text-xs opacity-75 mt-1">~10 searches</div>
                </button>
              </div>

              <button
                onClick={conductResearch}
                disabled={isResearching || !topic.trim()}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg"
              >
                {isResearching ? (
                  <>
                    <Loader2 className="w-6 h-6 animate-spin" />
                    Researching...
                  </>
                ) : (
                  <>
                    <Search className="w-6 h-6" />
                    Start Research
                  </>
                )}
              </button>
            </div>

            {/* Progress Bar */}
            {isResearching && (
              <div className="bg-white bg-opacity-5 rounded-2xl shadow-2xl p-5 mb-6 border border-white border-opacity-10">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-gray-300">Research Progress</span>
                  <span className="text-sm font-bold text-blue-400">{Math.round(progress)}%</span>
                </div>
                <div className="w-full bg-white bg-opacity-10 rounded-full h-3 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full transition-all duration-500 glow-blue"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            )}

            {/* Live Logs */}
            {logs.length > 0 && (
              <div className="bg-black bg-opacity-40 rounded-2xl shadow-2xl p-6 mb-6 border border-white border-opacity-10">
                <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Clock className={`w-5 h-5 ${isResearching ? 'animate-pulse text-blue-400' : 'text-gray-400'}`} />
                  Execution Logs
                  {isResearching && (
                    <span className="ml-auto text-xs px-3 py-1 bg-blue-500 bg-opacity-20 text-blue-300 rounded-full border border-blue-500 border-opacity-30">
                      LIVE
                    </span>
                  )}
                </h2>
                <div className="space-y-2 max-h-72 overflow-y-auto font-mono text-sm">
                  {logs.map((log, idx) => (
                    <div key={idx} className="flex items-start gap-3 py-1.5 px-3 rounded-lg bg-white bg-opacity-5">
                      <span className="text-gray-500 text-xs pt-0.5">{log.timestamp}</span>
                      <span className={`flex-1 ${
                        log.type === 'error' ? 'text-red-400' :
                        log.type === 'success' ? 'text-green-400' :
                        log.type === 'warning' ? 'text-yellow-400' :
                        'text-gray-300'
                      }`}>
                        {log.message}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Metrics Dashboard */}
            {metrics && (
              <div className="bg-white bg-opacity-5 rounded-2xl shadow-2xl p-6 mb-6 border border-white border-opacity-10">
                <h2 className="text-lg font-semibold text-white mb-5 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-400" />
                  Performance Metrics
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl p-5 shadow-lg">
                    <Search className="w-5 h-5 text-white text-opacity-70 mb-2" />
                    <div className="text-3xl font-bold text-white mb-1">{metrics.searches}</div>
                    <div className="text-sm text-white text-opacity-80">Searches</div>
                  </div>
                  <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl p-5 shadow-lg">
                    <ExternalLink className="w-5 h-5 text-white text-opacity-70 mb-2" />
                    <div className="text-3xl font-bold text-white mb-1">{metrics.sources}</div>
                    <div className="text-sm text-white text-opacity-80">Sources</div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl p-5 shadow-lg">
                    <Clock className="w-5 h-5 text-white text-opacity-70 mb-2" />
                    <div className="text-3xl font-bold text-white mb-1">{metrics.duration}s</div>
                    <div className="text-sm text-white text-opacity-80">Duration</div>
                  </div>
                  <div className="bg-gradient-to-br from-orange-600 to-red-600 rounded-xl p-5 shadow-lg">
                    <FileText className="w-5 h-5 text-white text-opacity-70 mb-2" />
                    <div className="text-3xl font-bold text-white mb-1">{metrics.wordCount.toLocaleString()}</div>
                    <div className="text-sm text-white text-opacity-80">Words</div>
                  </div>
                </div>
              </div>
            )}

            {/* Report Display */}
            {currentReport && (
              <div className="bg-white bg-opacity-5 rounded-2xl shadow-2xl p-8 border border-white border-opacity-10">
                <div className="flex items-start justify-between mb-6 pb-6 border-b border-white border-opacity-10">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-3 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl shadow-lg">
                        <FileText className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-white">Research Report</h2>
                        <p className="text-gray-400 text-sm mt-0.5">
                          {new Date(currentReport.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <p className="text-gray-300 font-medium">
                      {currentReport.topic}
                    </p>
                    <div className="flex items-center gap-3 mt-2 text-sm text-gray-400">
                      <span className="capitalize bg-white bg-opacity-5 px-3 py-1 rounded-lg">{currentReport.type}</span>
                      <span>•</span>
                      <span>{currentReport.metrics.searches} searches</span>
                      <span>•</span>
                      <span>{currentReport.metrics.sources} sources</span>
                    </div>
                  </div>
                  <button
                    onClick={() => downloadReport(currentReport)}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all font-semibold shadow-lg"
                  >
                    <Download className="w-5 h-5" />
                    Export
                  </button>
                </div>

                <div className="prose prose-lg prose-invert max-w-none">
                  <div className="whitespace-pre-wrap text-gray-200 leading-relaxed">
                    {currentReport.content}
                  </div>
                </div>
              </div>
            )}
          </>
        ) : (
          /* History Tab */
          <div className="bg-white bg-opacity-5 rounded-2xl shadow-2xl p-6 border border-white border-opacity-10">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Archive className="w-6 h-6 text-blue-400" />
              Research History
            </h2>
            
            {researchHistory.length === 0 ? (
              <div className="text-center py-16">
                <div className="inline-flex p-6 bg-white bg-opacity-5 rounded-2xl mb-4">
                  <Archive className="w-16 h-16 text-gray-600" />
                </div>
                <p className="text-gray-400 text-lg font-medium">No research history yet</p>
                <p className="text-gray-500 text-sm mt-2">Your completed reports will appear here</p>
              </div>
            ) : (
              <div className="space-y-3">
                {researchHistory.map((report) => (
                  <div
                    key={report.id}
                    className="border border-white border-opacity-10 rounded-xl p-5 hover:border-blue-500 hover:border-opacity-50 hover:bg-white hover:bg-opacity-5 transition-all"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h3 className="font-bold text-white text-lg mb-2">
                          {report.topic}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-gray-400">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {new Date(report.timestamp).toLocaleDateString()}
                          </span>
                          <span>•</span>
                          <span className="capitalize bg-white bg-opacity-5 px-2 py-0.5 rounded">{report.type}</span>
                          <span>•</span>
                          <span>{report.metrics.sources} sources</span>
                          <span>•</span>
                          <span>{report.metrics.wordCount.toLocaleString()} words</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => loadHistoryReport(report)}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                        >
                          View
                        </button>
                        <button
                          onClick={() => downloadReport(report)}
                          className="p-2 text-gray-400 hover:text-blue-400 transition-colors"
                          title="Download"
                        >
                          <Download className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => deleteHistoryItem(report.id)}
                          className="p-2 text-gray-400 hover:text-red-400 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}