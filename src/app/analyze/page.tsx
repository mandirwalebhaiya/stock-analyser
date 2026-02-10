'use client';

import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/Button';
import Input from '@/components/Input';
import Select from '@/components/Select';
import Card from '@/components/Card';
import Section from '@/components/Section';

export default function AnalyzePage() {
  const [stockSymbol, setStockSymbol] = useState('');
  const [market, setMarket] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    
    // Simulate analysis
    setTimeout(() => {
      setIsAnalyzing(false);
    }, 2000);
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'technical', label: 'Technical Analysis', icon: '📈' },
    { id: 'fundamental', label: 'Fundamental', icon: '💼' },
    { id: 'risk', label: 'Risk Level', icon: '⚠️' },
    { id: 'notes', label: 'Analyst Notes', icon: '📝' },
  ];

  return (
    <>
      {/* Page Header */}
      <Section className="gradient-primary p-2  from-primary-600 to-accent-500 pt-12 pb-0 text-white">
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-2 ">Stock Analysis</h1>
            <p className="text-lg">Get detailed technical, fundamental, and risk analysis in seconds.</p>
          </div>
        </div>
      </Section>

      {/* Main Content */}
      <Section className="bg-gray-50">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left: Input Form */}
          <div className="lg:col-span-1">
            <Card variant="elevated" padding="lg" className="sticky top-24">
              <h3 className="font-bold text-lg mb-4">Search Stock</h3>
              
              <form onSubmit={handleAnalyze} className="space-y-4">
                <Input
                  label="Stock Name / Symbol"
                  placeholder="e.g., RELIANCE, INFY"
                  value={stockSymbol}
                  onChange={(e) => setStockSymbol(e.target.value)}
                  helperText="Enter NSE or BSE symbol"
                />
                
                <Select
                  label="Market"
                  value={market}
                  onChange={(e) => setMarket(e.target.value)}
                  options={[
                    { value: 'nse', label: 'NSE' },
                    { value: 'bse', label: 'BSE' },
                  ]}
                />
                
                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  isLoading={isAnalyzing}
                >
                  {isAnalyzing ? 'Analyzing...' : 'Analyze Stock'}
                </Button>
              </form>

              {/* Example Stocks */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-xs text-gray-600 font-semibold mb-2 uppercase">Popular Stocks</p>
                <div className="space-y-2">
                  {['RELIANCE', 'TCS', 'INFY', 'IBN', 'HDFCBANK'].map((stock) => (
                    <button
                      key={stock}
                      onClick={() => setStockSymbol(stock)}
                      className="w-full px-3 py-2 text-left text-sm font-medium text-primary-700 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors"
                    >
                      {stock}
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Right: Results Area */}
          <div className="lg:col-span-3">
            {stockSymbol ? (
              <>
                {/* Stock Header */}
                <Card variant="elevated" padding="lg" className="mb-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900">Reliance Industries</h2>
                      <p className="text-lg text-gray-600 font-semibold">NSE: RELIANCE</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-gray-900">₹3,245.50</p>
                      <p className="text-lg font-semibold text-green-600">↑ 2.85% Today</p>
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
                    <div>
                      <p className="text-xs text-gray-600 font-medium mb-1">Market Cap</p>
                      <p className="text-lg font-bold text-gray-900">₹23.5L Cr</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-medium mb-1">52W High/Low</p>
                      <p className="text-lg font-bold text-gray-900">₹3,280 / ₹2,850</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-medium mb-1">Volume</p>
                      <p className="text-lg font-bold text-gray-900">2.5M</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 font-medium mb-1">P/E Ratio</p>
                      <p className="text-lg font-bold text-gray-900">28.5</p>
                    </div>
                  </div>
                </Card>

                {/* Tabs */}
                <div className="mb-6 flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 py-2 rounded-lg font-semibold text-sm whitespace-nowrap transition-all ${
                        activeTab === tab.id
                          ? 'bg-primary-700 text-white'
                          : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      {tab.icon} {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <Card variant="elevated" padding="lg">
                      <h3 className="text-xl font-bold mb-4">Overview</h3>
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">About Company</h4>
                          <p className="text-gray-600 leading-relaxed">
                            Reliance Industries Limited is a multinational conglomerate company headquartered in Mumbai. It's India's most valuable company and among the top 10 most valuable companies globally.
                          </p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Industry</h4>
                          <p className="text-gray-600">Oil & Gas, Petrochemicals, Refining</p>
                        </div>
                      </div>
                    </Card>
                  </div>
                )}

                {activeTab === 'technical' && (
                  <div className="space-y-6">
                    <Card variant="elevated" padding="lg">
                      <h3 className="text-xl font-bold mb-4">Technical Indicators</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                          <p className="text-sm text-gray-600 font-semibold mb-1">RSI (14)</p>
                          <p className="text-2xl font-bold text-green-600">65</p>
                          <p className="text-xs text-gray-600 mt-1">Momentum: Positive</p>
                        </div>
                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                          <p className="text-sm text-gray-600 font-semibold mb-1">MACD</p>
                          <p className="text-2xl font-bold text-blue-600">Bullish</p>
                          <p className="text-xs text-gray-600 mt-1">Signal: Positive</p>
                        </div>
                        <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                          <p className="text-sm text-gray-600 font-semibold mb-1">Bollinger Bands</p>
                          <p className="text-2xl font-bold text-orange-600">Upper</p>
                          <p className="text-xs text-gray-600 mt-1">Position: Buy Zone</p>
                        </div>
                        <div className="p-4 bg-teal-50 border border-teal-200 rounded-lg">
                          <p className="text-sm text-gray-600 font-semibold mb-1">Moving Avg (50)</p>
                          <p className="text-2xl font-bold text-teal-600">₹3,120</p>
                          <p className="text-xs text-gray-600 mt-1">Above: Strong Trend</p>
                        </div>
                      </div>
                    </Card>
                  </div>
                )}

                {activeTab === 'fundamental' && (
                  <div className="space-y-6">
                    <Card variant="elevated" padding="lg">
                      <h3 className="text-xl font-bold mb-4">Fundamental Metrics</h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {[
                          { label: 'P/E Ratio', value: '28.5', status: 'fair' },
                          { label: 'P/B Ratio', value: '4.2', status: 'fair' },
                          { label: 'ROE (%)', value: '18.5%', status: 'good' },
                          { label: 'Debt/Equity', value: '0.65', status: 'good' },
                          { label: 'Dividend Yield', value: '1.8%', status: 'good' },
                          { label: 'EPS Growth', value: '12.3%', status: 'good' },
                        ].map((metric, i) => (
                          <div key={i} className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
                            <p className="text-xs text-gray-600 font-semibold mb-1">{metric.label}</p>
                            <p className="text-xl font-bold text-gray-900">{metric.value}</p>
                          </div>
                        ))}
                      </div>
                    </Card>
                  </div>
                )}

                {activeTab === 'risk' && (
                  <div className="space-y-6">
                    <Card variant="elevated" padding="lg">
                      <h3 className="text-xl font-bold mb-4">Risk Assessment</h3>
                      <div className="space-y-4">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <p className="font-semibold text-gray-900">Overall Risk Level</p>
                            <span className="px-3 py-1 bg-yellow-100 text-yellow-700 font-semibold rounded-full text-sm">Medium</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '50%' }} />
                          </div>
                        </div>

                        <div className="pt-4 border-t border-gray-200 space-y-2">
                          <p className="font-semibold text-gray-900 mb-3">Risk Factors</p>
                          <div className="flex items-start gap-2">
                            <span className="text-orange-500 font-bold">⚠</span>
                            <p className="text-gray-700">Oil price sensitivity - Global crude oil fluctuations impact margins</p>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-green-500 font-bold">✓</span>
                            <p className="text-gray-700">Strong balance sheet - Solid debt management</p>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-green-500 font-bold">✓</span>
                            <p className="text-gray-700">Diversified portfolio - Revenue from multiple segments</p>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>
                )}

                {activeTab === 'notes' && (
                  <div className="space-y-6">
                    <Card variant="elevated" padding="lg">
                      <h3 className="text-xl font-bold mb-4">Analyst Notes</h3>
                      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded mb-4">
                        <p className="text-sm text-gray-700 leading-relaxed">
                          <strong>Recommendation:</strong> HOLD for long-term investors. The stock shows strong fundamentals but is currently trading near its 52-week high. Consider accumulating on any dips below ₹3,100.
                        </p>
                      </div>
                      <div className="space-y-3">
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Short-term Outlook (1-3 months)</h4>
                          <p className="text-gray-700">Positive. RSI indicates momentum room to the upside. Target: ₹3,400</p>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Long-term Outlook (6-12 months)</h4>
                          <p className="text-gray-700">Very Positive. Strong fundamentals and demand outlook for energy transition.</p>
                        </div>
                      </div>
                    </Card>
                  </div>
                )}
              </>
            ) : (
              <Card variant="elevated" padding="lg" className="text-center py-12">
                <p className="text-xl text-gray-600 mb-4">👈 Enter a stock symbol to begin analysis</p>
                <p className="text-gray-500">Try: RELIANCE, TCS, INFY, or any NSE/BSE stock</p>
              </Card>
            )}
          </div>
        </div>
      </Section>

      {/* CTA Banner */}
      <Section className="gradient-primary rounded-2xl mx-auto max-w-4xl py-12 text-center text-white">
        <h3 className="text-2xl md:text-3xl font-bold mb-3">Want Expert Opinion?</h3>
        <p className="text-blue-100 mb-6">Connect with SEBI-registered portfolio managers for personalized advice</p>
        <Link href="/consult">
          <Button size="lg" className="bg-gray-900 hover:bg-gray-800 border-0">
            Request Expert Consultation
          </Button>
        </Link>
      </Section>
    </>
  );
}
