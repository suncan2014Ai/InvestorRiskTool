import React from 'react';
import BentoCard from '../components/common/BentoCard';
import ScoreDisplay from '../components/common/ScoreDisplay';
import MetricCard from '../components/common/MetricCard';
import RiskTag from '../components/common/RiskTag';
import ProgressBar from '../components/common/ProgressBar';
import RadarChart from '../components/charts/RadarChart';
import { Download, Users, ShoppingCart, Activity, RefreshCw } from 'lucide-react';
import { useData } from '../context/DataContext';

// 定义后备图片URLs
const FALLBACK_IMAGES = [
  'https://placehold.co/150x150?text=TG',   // 备选1: placehold.co
  'https://dummyimage.com/150x150/cccccc/000000&text=TG', // 备选2: dummyimage.com
  'data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22150%22%20height%3D%22150%22%20viewBox%3D%220%200%20150%20150%22%20preserveAspectRatio%3D%22none%22%3E%3Crect%20width%3D%22150%22%20height%3D%22150%22%20fill%3D%22%23CCCCCC%22%2F%3E%3Ctext%20x%3D%2275%22%20y%3D%2275%22%20font-family%3D%22Arial%2C%20sans-serif%22%20font-size%3D%2220%22%20font-weight%3D%22bold%22%20text-anchor%3D%22middle%22%20alignment-baseline%3D%22middle%22%20fill%3D%22%23333333%22%3ETG%3C%2Ftext%3E%3C%2Fsvg%3E' // 内联SVG作为最终备选
];

const StaticSnapshotPage: React.FC = () => {
  const { loading, error, data } = useData();
  
  if (loading) {
    return <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-700"></div>
    </div>;
  }
  
  if (error) {
    return <div className="text-red-500 p-4 bg-red-50 rounded-md">
      获取数据失败: {error}
    </div>;
  }
  
  const { projectInfo, aiScores, operationalMetrics, riskTags, investorSentiment } = data;

  // 图片加载失败处理函数
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const imgElement = e.target as HTMLImageElement;
    const currentSrc = imgElement.src;
    
    // 根据当前src确定下一个要尝试的图片
    let nextFallbackIndex = 0;
    
    if (currentSrc.includes('via.placeholder.com')) {
      nextFallbackIndex = 0; // 尝试第一个备选
    } else if (currentSrc.includes('placehold.co')) {
      nextFallbackIndex = 1; // 尝试第二个备选
    } else if (currentSrc.includes('dummyimage.com')) {
      nextFallbackIndex = 2; // 尝试最后的内联SVG
    } else {
      // 已经尝试过所有备选,不再触发新的onerror事件
      imgElement.onerror = null;
      return;
    }
    
    console.log(`图片加载失败: ${currentSrc}, 尝试备选方案 ${nextFallbackIndex+1}`);
    imgElement.src = FALLBACK_IMAGES[nextFallbackIndex];
  };

  return (
    <div className="space-y-8">
      {/* Project header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-gray-200">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden">
            <img
              src={projectInfo.logo}
              alt={projectInfo.name}
              className="w-full h-full object-cover"
              onError={handleImageError}
            />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">{projectInfo.name}</h1>
            <p className="text-sm text-gray-500">
              {projectInfo.industry} • Founded {projectInfo.foundedYear} • {projectInfo.stage}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-1">
            <Download className="h-4 w-4" />
            <span>Export PDF</span>
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-[#C084FC] to-[#7E22CE] rounded-md text-sm font-medium text-white hover:opacity-90 transition-opacity">
            Subscribe to Updates
          </button>
        </div>
      </div>

      {/* Top row - large cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Overall score card */}
        <BentoCard className="flex flex-col items-center justify-center py-8">
          <h2 className="text-lg font-medium text-gray-600 mb-2">Overall Risk Score</h2>
          <ScoreDisplay score={aiScores.overall} size="lg" />
          <p className="mt-4 text-sm text-center text-gray-500 max-w-xs">
            A comprehensive evaluation based on financial, market, and operational factors
          </p>
        </BentoCard>

        {/* Project overview */}
        <BentoCard title="Project Overview" className="md:col-span-2">
          <p className="text-gray-700 mb-4">{projectInfo.description}</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <h4 className="text-sm font-medium text-gray-500">Strengths</h4>
              <ul className="mt-1 text-sm text-gray-700 list-disc list-inside">
                <li>Strong technical team</li>
                <li>Innovative AI technology</li>
                <li>Growing enterprise market</li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-medium text-gray-500">Challenges</h4>
              <ul className="mt-1 text-sm text-gray-700 list-disc list-inside">
                <li>Customer acquisition costs</li>
                <li>API adoption rate</li>
                <li>Competitive pressure</li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h4 className="text-sm font-medium text-gray-500">Key Differentiators</h4>
              <ul className="mt-1 text-sm text-gray-700 list-disc list-inside">
                <li>Proprietary ML algorithms</li>
                <li>Industry-specific solutions</li>
              </ul>
            </div>
          </div>
        </BentoCard>
      </div>

      {/* Middle row - operational metrics */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Operational Metrics</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <MetricCard
            title="GMV"
            value={operationalMetrics[0].value}
            change={operationalMetrics[0].change}
            icon={<ShoppingCart className="h-5 w-5" />}
          />
          <MetricCard
            title="New Customers"
            value={operationalMetrics[1].value}
            change={operationalMetrics[1].change}
            icon={<Users className="h-5 w-5" />}
          />
          <MetricCard
            title="API Calls"
            value={operationalMetrics[2].value}
            change={operationalMetrics[2].change}
            icon={<Activity className="h-5 w-5" />}
          />
          <MetricCard
            title="Active Users"
            value={operationalMetrics[3].value}
            change={operationalMetrics[3].change}
            icon={<Users className="h-5 w-5" />}
          />
          <MetricCard
            title="Return Rate"
            value={operationalMetrics[4].value}
            change={operationalMetrics[4].change}
            icon={<RefreshCw className="h-5 w-5" />}
          />
        </div>
      </div>

      {/* Bottom row - analysis cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Risk dimensions */}
        <BentoCard title="Risk Dimensions">
          <div className="space-y-4">
            {aiScores.dimensions.map((dimension, index) => (
              <div key={index}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">{dimension.name}</span>
                  <span className="text-sm font-medium text-gray-900">{dimension.score}</span>
                </div>
                <ProgressBar
                  value={dimension.score}
                  maxValue={dimension.maxScore}
                  size="sm"
                  colorClass={
                    dimension.score >= 80
                      ? 'bg-green-500'
                      : dimension.score >= 60
                      ? 'bg-yellow-500'
                      : 'bg-red-500'
                  }
                />
              </div>
            ))}
          </div>
        </BentoCard>

        {/* Radar Chart */}
        <BentoCard title="Performance Overview" className="flex flex-col items-center">
          <RadarChart
            data={aiScores.dimensions.map((dim) => ({
              category: dim.name,
              value: dim.score,
              maxValue: 100,
            }))}
            size={220}
            className="mt-2"
          />
        </BentoCard>

        {/* Risk tags and investor sentiment */}
        <BentoCard>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-3">AI Risk Tags</h3>
              <div className="flex flex-wrap gap-2">
                {riskTags.map((tag, index) => (
                  <RiskTag
                    key={index}
                    label={tag.label}
                    level={tag.level as 'low' | 'medium' | 'high' | 'neutral'}
                  />
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-3">Investor Sentiment</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Confidence</span>
                    <span className="text-sm font-medium text-gray-900">{investorSentiment.confidence}%</span>
                  </div>
                  <ProgressBar
                    value={investorSentiment.confidence}
                    size="sm"
                    colorClass="bg-blue-500"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Expectations</span>
                    <span className="text-sm font-medium text-gray-900">{investorSentiment.expectations}%</span>
                  </div>
                  <ProgressBar
                    value={investorSentiment.expectations}
                    size="sm"
                    colorClass="bg-purple-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </BentoCard>
      </div>

      {/* Data source footer */}
      <div className="mt-8 pt-4 border-t border-gray-200">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Data source: MCP+AI API</span>
            <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
              Updated: {new Date().toLocaleString()}
            </span>
          </div>
          <div className="text-xs text-gray-500">
            This is a static snapshot of the current project metrics. View the trends page for historical data.
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaticSnapshotPage;