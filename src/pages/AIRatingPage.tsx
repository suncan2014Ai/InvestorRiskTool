import React, { useState } from 'react';
import BentoCard from '../components/common/BentoCard';
import ScoreDisplay from '../components/common/ScoreDisplay';
import { useData } from '../context/DataContext';
import { Brain, AlertTriangle, Lightbulb, ChevronDown, ChevronUp, Activity } from 'lucide-react';

const AIRatingPage: React.FC = () => {
  const { data } = useData();
  const aiScores = data?.aiScores;
  const aiAnalysis = data?.aiAnalysis;
  const projectInfo = data?.projectInfo;
  const [activeSection, setActiveSection] = useState<string>('summary');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    risks: false,
    opportunities: false,
    metrics: false,
  });

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const reportSections = [
    { id: 'summary', label: 'Executive Summary' },
    { id: 'financial', label: 'Financial Health' },
    { id: 'market', label: 'Market Position' },
    { id: 'team', label: 'Team Analysis' },
    { id: 'technology', label: 'Technology Assessment' },
    { id: 'growth', label: 'Growth Potential' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-gray-200">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">AI Analysis Report</h1>
          <p className="text-sm text-gray-500">
            Comprehensive AI-driven analysis for {projectInfo?.name}
          </p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-gradient-to-r from-[#C084FC] to-[#7E22CE] rounded-md text-sm font-medium text-white hover:opacity-90 transition-opacity">
            Generate Full Report
          </button>
        </div>
      </div>

      {/* AI model scores */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <BentoCard className="flex flex-col items-center justify-center py-6">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="h-5 w-5 text-purple-600" />
            <h3 className="text-lg font-medium text-gray-900">Grok Score</h3>
          </div>
          <ScoreDisplay score={aiScores?.grok} size="lg" />
        </BentoCard>

        <BentoCard className="flex flex-col items-center justify-center py-6">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="h-5 w-5 text-green-600" />
            <h3 className="text-lg font-medium text-gray-900">ChatGPT Score</h3>
          </div>
          <ScoreDisplay score={aiScores?.chatgpt} size="lg" />
        </BentoCard>

        <BentoCard className="flex flex-col items-center justify-center py-6">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-medium text-gray-900">Gemini Score</h3>
          </div>
          <ScoreDisplay score={aiScores?.gemini} size="lg" />
        </BentoCard>
      </div>

      {/* Report content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Navigation sidebar */}
        <div className="md:col-span-1">
          <BentoCard className="md:sticky md:top-4" hoverable={false}>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Report Sections</h3>
            <nav className="space-y-1">
              {reportSections.map((section) => (
                <button
                  key={section.id}
                  className={`w-full px-3 py-2 text-left rounded-md text-sm font-medium transition-colors flex items-center ${
                    activeSection === section.id
                      ? 'bg-purple-100 text-purple-700'
                      : 'text-gray-600 hover:bg-purple-50 hover:text-purple-700'
                  }`}
                  onClick={() => setActiveSection(section.id)}
                >
                  <span className="mr-2">{section.id === activeSection ? '→' : ''}</span>
                  {section.label}
                </button>
              ))}
            </nav>
          </BentoCard>
        </div>

        {/* Report content */}
        <div className="md:col-span-2">
          <BentoCard hoverable={false}>
            {activeSection === 'summary' && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Executive Summary</h2>
                <p className="text-gray-700 mb-6">{aiAnalysis?.summary}</p>
                
                <div className="space-y-4">
                  {/* Risks section */}
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <div
                      className="flex justify-between items-center p-4 bg-gray-50 cursor-pointer"
                      onClick={() => toggleSection('risks')}
                    >
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="h-5 w-5 text-amber-500" />
                        <h3 className="font-medium text-gray-900">Key Risk Factors</h3>
                      </div>
                      {expandedSections.risks ? (
                        <ChevronUp className="h-5 w-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-500" />
                      )}
                    </div>
                    
                    {expandedSections.risks && (
                      <div className="p-4 border-t border-gray-200">
                        <ul className="space-y-2">
                          {aiAnalysis?.risks.map((risk, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="text-amber-500 mt-1">•</span>
                              <span className="text-gray-700">{risk}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                  
                  {/* Opportunities section */}
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <div
                      className="flex justify-between items-center p-4 bg-gray-50 cursor-pointer"
                      onClick={() => toggleSection('opportunities')}
                    >
                      <div className="flex items-center gap-2">
                        <Lightbulb className="h-5 w-5 text-blue-500" />
                        <h3 className="font-medium text-gray-900">Growth Opportunities</h3>
                      </div>
                      {expandedSections.opportunities ? (
                        <ChevronUp className="h-5 w-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-500" />
                      )}
                    </div>
                    
                    {expandedSections.opportunities && (
                      <div className="p-4 border-t border-gray-200">
                        <ul className="space-y-2">
                          {aiAnalysis?.opportunities.map((opportunity, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="text-blue-500 mt-1">•</span>
                              <span className="text-gray-700">{opportunity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                  
                  {/* Metrics section */}
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <div
                      className="flex justify-between items-center p-4 bg-gray-50 cursor-pointer"
                      onClick={() => toggleSection('metrics')}
                    >
                      <div className="flex items-center gap-2">
                        <Activity className="h-5 w-5 text-purple-500" />
                        <h3 className="font-medium text-gray-900">Recommended Metrics to Track</h3>
                      </div>
                      {expandedSections.metrics ? (
                        <ChevronUp className="h-5 w-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-500" />
                      )}
                    </div>
                    
                    {expandedSections.metrics && (
                      <div className="p-4 border-t border-gray-200">
                        <ul className="space-y-2">
                          {aiAnalysis?.recommendedMetrics.map((metric, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <span className="text-purple-500 mt-1">•</span>
                              <span className="text-gray-700">{metric}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
            
            {activeSection === 'financial' && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Financial Health</h2>
                <p className="text-gray-700 mb-4">
                  TechGrow AI demonstrates solid financial fundamentals with a sustainable burn rate of $120k/month 
                  and a cash runway of 16 months based on the current Series A funding of $5.2M raised in Q1 2024.
                </p>
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-medium text-gray-900 mb-2">Key Financial Indicators</h3>
                    <ul className="space-y-2">
                      <li className="flex justify-between">
                        <span className="text-gray-600">Monthly Revenue</span>
                        <span className="font-medium text-gray-900">$210,000</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-600">Monthly Burn Rate</span>
                        <span className="font-medium text-gray-900">$120,000</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-600">CAC</span>
                        <span className="font-medium text-gray-900">$850</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-600">LTV</span>
                        <span className="font-medium text-gray-900">$3,400</span>
                      </li>
                      <li className="flex justify-between">
                        <span className="text-gray-600">LTV:CAC Ratio</span>
                        <span className="font-medium text-gray-900">4.0</span>
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Analysis</h3>
                    <p className="text-gray-700">
                      While the LTV:CAC ratio of 4.0 is healthy, the increasing customer acquisition cost 
                      trend requires monitoring. Revenue growth is steady at 15% quarter-over-quarter, 
                      but enterprise customer conversion rates need improvement to maintain current trajectory.
                    </p>
                  </div>
                </div>
              </div>
            )}
            
            {activeSection === 'market' && (
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Market Position</h2>
                <p className="text-gray-700 mb-4">
                  TechGrow AI currently holds approximately 8% market share in the SME AI assistance space, 
                  positioning it as a growing challenger against established competitors like BusinessAI (23% share) 
                  and GrowthGenius (17% share).
                </p>
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h3 className="font-medium text-gray-900 mb-2">Competitive Landscape</h3>
                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium text-gray-700">BusinessAI</span>
                          <span className="text-sm font-medium text-gray-900">23%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-gray-500 rounded-full h-2" style={{ width: '23%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium text-gray-700">GrowthGenius</span>
                          <span className="text-sm font-medium text-gray-900">17%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-gray-500 rounded-full h-2" style={{ width: '17%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium text-gray-700">TechGrow AI</span>
                          <span className="text-sm font-medium text-gray-900">8%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-purple-500 rounded-full h-2" style={{ width: '8%' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Market Dynamics</h3>
                    <p className="text-gray-700">
                      The SME AI assistance market is growing at 32% annually with increasing demand for 
                      specialized vertical solutions. TechGrow's industry-specific approach for retail and 
                      e-commerce businesses provides a differentiated position, though the entry of three new 
                      competitors in Q2 2024 will likely increase customer acquisition costs further.
                    </p>
                  </div>
                </div>
              </div>
            )}
            
            {(activeSection !== 'summary' && activeSection !== 'financial' && activeSection !== 'market') && (
              <div className="flex flex-col items-center justify-center py-8">
                <Brain className="h-12 w-12 text-purple-300 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">AI Analysis in Progress</h3>
                <p className="text-gray-500 text-center max-w-md">
                  The AI is currently analyzing this section of the report. 
                  Check back soon or generate a complete report for full insights.
                </p>
              </div>
            )}
          </BentoCard>
        </div>
      </div>
    </div>
  );
};

export default AIRatingPage;