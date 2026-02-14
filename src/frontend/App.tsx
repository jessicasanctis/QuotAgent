import React, { useState } from 'react';
import { 
  Search, 
  ShieldAlert, 
  DollarSign, 
  FileText, 
  Mail, 
  BrainCircuit, 
  CheckCircle2, 
  ChevronRight, 
  AlertTriangle,
  Package,
  ArrowRightLeft
} from 'lucide-react';

const App = () => {
  const [rfqText, setRfqText] = useState('');
  const [clientName, setClientName] = useState('');
  const [industry, setIndustry] = useState('Manufacturing');
  const [results, setResults] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState('summary');

  const handleProcess = async () => {
    setIsProcessing(true);
    setResults(null);
    try {
      const formData = new FormData();
      formData.append('clientName', clientName);
      formData.append('industry', industry);
      formData.append('rfqText', rfqText);
      // You can add file upload logic here if needed
      const response = await fetch('/rfq/process', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      setResults(data.response);
    } catch (e) {
      setResults({ error: 'Failed to process RFQ.' });
    } finally {
      setIsProcessing(false);
    }
  };

  const agentIcons: any = {
    ingestion: <Search size={18} />,
    analytical: <FileText size={18} />,
    risk: <ShieldAlert size={18} />,
    predictive: <DollarSign size={18} />,
    recommendation: <Package size={18} />,
    negotiation: <ArrowRightLeft size={18} />,
    email: <Mail size={18} />,
    memory: <BrainCircuit size={18} />
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-900">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
              <BrainCircuit className="text-blue-600" />
              RFQ Agent Orchestrator
            </h1>
            <p className="text-slate-500">Autonomous Multi-Agent RFQ Analysis & Response Pipeline</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-sm font-medium text-slate-600 uppercase tracking-wider">System Live</span>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN: INPUT */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <FileText className="text-slate-400" size={20} />
                Input Parameters
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Client Name</label>
                  <input 
                    type="text" 
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Industry</label>
                  <select 
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option>Manufacturing</option>
                    <option>Technology</option>
                    <option>Healthcare</option>
                    <option>Retail</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">RFQ Content</label>
                  <textarea 
                    rows={8}
                    value={rfqText}
                    onChange={(e) => setRfqText(e.target.value)}
                    className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-mono text-sm"
                    placeholder="Paste RFQ text here..."
                  />
                </div>
                <button 
                  onClick={handleProcess}
                  disabled={isProcessing}
                  className={`w-full py-3 rounded-lg font-bold text-white transition-all flex items-center justify-center gap-2 ${
                    isProcessing ? 'bg-slate-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.98]'
                  }`}
                >
                  {isProcessing ? (
                    <>Processing Pipeline...</>
                  ) : (
                    <>Run Agents <ChevronRight size={18} /></>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: RESULTS */}
          <div className="lg:col-span-2">
            {!results && !isProcessing && (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-xl bg-white/50 text-slate-400 text-center p-8">
                <BrainCircuit size={64} className="mb-4 opacity-20" />
                <h3 className="text-xl font-semibold text-slate-600">No Data Processed</h3>
                <p className="max-w-xs mx-auto">Input RFQ details and run the agent pipeline to generate a response.</p>
              </div>
            )}

            {isProcessing && (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center border-2 border-dashed border-blue-200 rounded-xl bg-blue-50/30 text-center p-8">
                <div className="relative w-20 h-20 mb-6">
                   <div className="absolute inset-0 border-4 border-blue-200 rounded-full"></div>
                   <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
                </div>
                <h3 className="text-xl font-semibold text-blue-700">Agents are Analyzing...</h3>
                <p className="text-blue-500 animate-pulse">Running Sequential Optimization Loop</p>
              </div>
            )}

            {results && (
              <div className="space-y-6">
                {/* TOP SCORE CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                    <p className="text-xs font-bold text-slate-400 uppercase">Risk Level</p>
                    <div className="flex items-end gap-2">
                      <span className={`text-3xl font-bold ${results.risk?.riskScore > 50 ? 'text-red-600' : 'text-green-600'}`}>
                        {results.risk?.riskScore ?? 'n/a'}/100
                      </span>
                      {results.risk?.riskScore > 50 && <AlertTriangle size={20} className="text-red-500 mb-1.5" />}
                    </div>
                  </div>
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                    <p className="text-xs font-bold text-slate-400 uppercase">Safe Total (USD)</p>
                    <p className="text-3xl font-bold text-slate-900">${results.predictive?.safePrice?.toLocaleString() ?? 'n/a'}</p>
                  </div>
                  <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                    <p className="text-xs font-bold text-slate-400 uppercase">Action Required</p>
                    <p className="text-lg font-bold text-blue-600 mt-2 leading-tight">{results.email?.status ?? 'n/a'}</p>
                  </div>
                </div>

                {/* TABS FOR DETAILS */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="flex border-b border-slate-200 bg-slate-50/50">
                    {['summary', 'pricing', 'negotiation', 'learning'].map((tab) => (
                      <button 
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-4 text-sm font-bold uppercase tracking-wider transition-all ${
                          activeTab === tab ? 'border-b-2 border-blue-600 text-blue-600 bg-white' : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <div className="p-6">
                    {activeTab === 'summary' && (
                      <div className="space-y-6">
                        <div>
                          <h4 className="font-bold text-slate-900 flex items-center gap-2 mb-3">
                            <ShieldAlert className="text-red-500" size={18} /> Risk Analysis
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {(results.risk?.redFlags || []).map((flag: string, i: number) => (
                              <span key={i} className="px-3 py-1 bg-red-50 text-red-700 text-xs font-bold rounded-full border border-red-100 uppercase">
                                {flag}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-bold text-slate-900 mb-2">Detected Requirements</h4>
                            <ul className="text-sm space-y-1">
                              {(results.analytical?.mandatory || []).map((m: string, i: number) => (
                                <li key={i} className="flex items-center gap-2 text-slate-600">
                                  <CheckCircle2 size={14} className="text-green-500" /> Mandatory: "{m}"
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-900 mb-2">Recommendations</h4>
                            <ul className="text-sm space-y-1">
                              {(results.recommendation?.bundles || []).map((c: string, i: number) => (
                                <li key={i} className="text-slate-600 flex items-center gap-2">
                                  <Package size={14} className="text-blue-500" /> Bundle: {c}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'pricing' && (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                          <thead>
                            <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                              <th className="pb-3 px-2">Product</th>
                              <th className="pb-3 px-2">Qty</th>
                              <th className="pb-3 px-2">Base Unit</th>
                              <th className="pb-3 px-2 text-green-600">Win Total</th>
                              <th className="pb-3 px-2 text-blue-600 text-right">Safe Total</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-50">
                            {(results.predictive?.suggestedProducts || []).map((item: any, i: number) => (
                              <tr key={i} className="hover:bg-slate-50 transition-colors">
                                <td className="py-4 px-2 font-medium text-slate-900">{item.name}</td>
                                <td className="py-4 px-2">{item.qty ?? 1}</td>
                                <td className="py-4 px-2">${item.basePrice ?? item.cost}</td>
                                <td className="py-4 px-2 text-green-600 font-bold">${item.winPrice?.toLocaleString() ?? 'n/a'}</td>
                                <td className="py-4 px-2 text-blue-600 font-bold text-right">${item.riskAdjustedPrice?.toLocaleString() ?? 'n/a'}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {activeTab === 'negotiation' && (
                      <div className="space-y-4">
                        <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
                          <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Suggested Tactical Response</h4>
                          <p className="text-sm text-slate-700 italic leading-relaxed">
                            "{results.client?.proposalSummary ?? ''}"
                          </p>
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-400 uppercase mb-3">Key Tactics</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {(results.analytical?.optional || []).map((t: string, i: number) => (
                              <div key={i} className="flex items-center gap-2 p-3 bg-white border border-slate-200 rounded-lg text-sm font-medium">
                                <ArrowRightLeft size={14} className="text-blue-500" /> {t}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'learning' && (
                      <div className="grid grid-cols-2 gap-8 py-4">
                        <div className="text-center p-6 border border-slate-100 rounded-xl bg-slate-50/50">
                          <p className="text-slate-400 font-bold uppercase text-xs mb-1">Global History</p>
                          <p className="text-4xl font-bold text-slate-900">{results.memory?.totalProcessed ?? 0}</p>
                          <p className="text-xs text-slate-500 mt-1">Total RFQs Optimized</p>
                        </div>
                        <div className="text-center p-6 border border-slate-100 rounded-xl bg-slate-50/50">
                          <p className="text-slate-400 font-bold uppercase text-xs mb-1">Portfolio Risk</p>
                          <p className="text-4xl font-bold text-slate-900">{results.memory?.avgRiskScore ?? 0}%</p>
                          <p className="text-xs text-slate-500 mt-1">Average Deal Vulnerability</p>
                        </div>
                        <div className="col-span-2 text-center text-[10px] text-slate-300 uppercase font-bold tracking-widest">
                          Memory last synced: {results.memory?.lastProcessed ?? '-'}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
