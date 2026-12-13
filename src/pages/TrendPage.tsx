import React, { useState } from 'react';
import BentoCard from '../components/common/BentoCard';
import TrendChart from '../components/charts/TrendChart';
import MetricCard from '../components/common/MetricCard';
import { trendData, projectInfo, aiAnalysis } from '../data/mockData';
import { Brain, Calendar, ChevronDown, ChevronUp, TrendingDown, TrendingUp } from 'lucide-react';

const TrendPage: React.FC = () => {
  const [timeFrame, setTimeFrame] = useState<string>('90d');
  const [expandedInsight, setExpandedInsight] = useState<boolean>(false);

  const toggleInsight = () => {
    setExpandedInsight(!expandedInsight);
  };
  
  const timeFrameOptions = [
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' },
    { value: '90d', label: 'Last 90 Days' },
  ];

  const determineIssues = () => {
    // Filter metrics with negative change
    return trendData.metrics.filter(metric => metric.change < 0);
  };

  const determineGrowth = () => {
    // Filter metrics with positive change
    return trendData.metrics.filter(metric => metric.change > 0);
  };

  const negativeMetrics = determineIssues();
  const positiveMetrics = determineGrowth();

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-gray-200">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Trend Analysis</h1>
          <p className="text-sm text-gray-500">
            Tracking changes and identifying patterns for {projectInfo.name}
          </p>
        </div>
        <div className="flex items-center bg-white border border-gray-300 rounded-md overflow-hidden">
          <Calendar className="ml-3 h-4 w-4 text-gray-500" />
          <select
            value={timeFrame}
            onChange={(e) => setTimeFrame(e.target.value)}
            className="border-0 px-3 py-2 text-sm focus:ring-0 focus:outline-none"
          >
            {timeFrameOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      {/* AI Insight */}
      <BentoCard hoverable={false} className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-100">
        <div className="flex justify-between items-start">
          <div className="flex items-start gap-3">
            <div className="mt-1 p-2 bg-purple-100 rounded-full">
              <Brain className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-1">AI Insight</h3>
              <p className="text-gray-700">
                {expandedInsight ? aiAnalysis.summary : aiAnalysis.summary.substring(0, 100) + '...'}
              </p>
              {expandedInsight && (
                <div className="mt-4 space-y-3">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-1">Areas of Concern:</h4>
                    <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                      {aiAnalysis.risks.slice(0, 2).map((risk, index) => (
                        <li key={index}>{risk}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-1">Recommended Actions:</h4>
                    <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                      {aiAnalysis.opportunities.slice(0, 2).map((opportunity, index) => (
                        <li key={index}>{opportunity}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
          <button onClick={toggleInsight} className="text-purple-700">
            {expandedInsight ? (
              <ChevronUp className="h-5 w-5" />
            ) : (
              <ChevronDown className="h-5 w-5" />
            )}
          </button>
        </div>
      </BentoCard>
      
      {/* Metrics Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {trendData.metrics.map((metric, index) => (
          <MetricCard
            key={index}
            title={metric.label}
            value={typeof metric.values[metric.values.length - 1] === 'number' 
              ? metric.values[metric.values.length - 1].toLocaleString()
              : metric.values[metric.values.length - 1]}
            change={metric.change}
          />
        ))}
      </div>
      
      {/* Trend Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <BentoCard title="GMV Trend">
          <TrendChart
            data={[
              {
                label: 'GMV ($M)',
                values: trendData.metrics[0].values,
              }
            ]}
            labels={trendData.periods}
            className="h-64"
          />
        </BentoCard>
        
        <BentoCard title="User Metrics">
          <TrendChart
            data={[
              {
                label: 'New Customers',
                values: trendData.metrics[1].values,
              },
              {
                label: 'Active Users',
                values: trendData.metrics[3].values,
              }
            ]}
            labels={trendData.periods}
            className="h-64"
          />
        </BentoCard>
      </div>
      
      {/* Growth & Issues */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Areas of Growth */}
        <BentoCard>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="h-5 w-5 text-green-500" />
            <h3 className="text-lg font-medium text-gray-900">Areas of Growth</h3>
          </div>
          
          {positiveMetrics.length > 0 ? (
            <div className="space-y-4">
              {positiveMetrics.map((metric, index) => (
                <div key={index} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-900">{metric.label}</span>
                    <span className="text-green-500 font-medium">+{metric.change}%</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {metric.label === 'GMV' 
                      ? 'Consistent revenue growth showing product-market traction.'
                      : 'Growing user base indicates improved retention and engagement.'}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No growth areas detected in the current time period.</p>
          )}
        </BentoCard>
        
        {/* Areas of Concern */}
        <BentoCard>
          <div className="flex items-center gap-2 mb-4">
            <TrendingDown className="h-5 w-5 text-red-500" />
            <h3 className="text-lg font-medium text-gray-900">Areas of Concern</h3>
          </div>
          
          {negativeMetrics.length > 0 ? (
            <div className="space-y-4">
              {negativeMetrics.map((metric, index) => (
                <div key={index} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-900">{metric.label}</span>
                    <span className="text-red-500 font-medium">{metric.change}%</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {metric.label === 'New Customers' 
                      ? 'Declining customer acquisition may indicate market saturation or increasing CAC.'
                      : 'Decreasing API usage suggests potential product-market fit issues.'}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No concerning metrics detected in the current time period.</p>
          )}
        </BentoCard>
      </div>
      
      {/* Comparison with Industry Benchmarks */}
      <BentoCard title="Industry Benchmark Comparison">
        <div className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-medium text-gray-900 mb-3">Key Performance Indicators vs. Industry</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">Customer Growth Rate</span>
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-900">-5%</span>
                    <span className="text-xs text-red-500 ml-2">(Industry: +8%)</span>
                  </div>
                </div>
                <div className="w-full flex">
                  <div className="w-2/3 bg-gray-200 rounded-l-full h-2">
                    <div className="bg-red-500 rounded-l-full h-2" style={{ width: '40%' }}></div>
                  </div>
                  <div className="w-1/3 bg-gray-200 rounded-r-full h-2">
                    <div className="bg-green-500 rounded-r-full h-2 ml-auto" style={{ width: '80%' }}></div>
                  </div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">Revenue Growth</span>
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-900">+12%</span>
                    <span className="text-xs text-green-500 ml-2">(Industry: +10%)</span>
                  </div>
                </div>
                <div className="w-full flex">
                  <div className="w-1/2 bg-gray-200 rounded-l-full h-2">
                    <div className="bg-green-500 rounded-l-full h-2" style={{ width: '95%' }}></div>
                  </div>
                  <div className="w-1/2 bg-gray-200 rounded-r-full h-2">
                    <div className="bg-green-500 rounded-r-full h-2 ml-auto" style={{ width: '85%' }}></div>
                  </div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">API Usage Rates</span>
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-900">-20%</span>
                    <span className="text-xs text-red-500 ml-2">(Industry: +15%)</span>
                  </div>
                </div>
                <div className="w-full flex">
                  <div className="w-1/3 bg-gray-200 rounded-l-full h-2">
                    <div className="bg-red-500 rounded-l-full h-2" style={{ width: '20%' }}></div>
                  </div>
                  <div className="w-2/3 bg-gray-200 rounded-r-full h-2">
                    <div className="bg-green-500 rounded-r-full h-2 ml-auto" style={{ width: '70%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <p className="text-sm text-gray-600">
            Compared to industry averages for AI-powered business platforms, TechGrow AI is 
            outperforming in revenue growth but shows concerning trends in customer acquisition 
            and API usage that may impact long-term sustainability.
          </p>
        </div>
      </BentoCard>
    </div>
  );
};

export default TrendPage;