// Mock data for the investor risk control tool

// Project information
export const projectInfo = {
  id: 'p001',
  name: 'TechGrow AI',
  industry: 'Artificial Intelligence',
  description: 'AI-powered business growth platform for SMEs',
  logo: 'https://placehold.co/150x150?text=TG',
  foundedYear: 2023,
  stage: 'Series A',
};

// AI model scores
export const aiScores = {
  overall: 78,
  grok: 75,
  chatgpt: 83,
  gemini: 81,
  dimensions: [
    { name: 'Financial Health', score: 82, maxScore: 100 },
    { name: 'Market Position', score: 76, maxScore: 100 },
    { name: 'Team Strength', score: 91, maxScore: 100 },
    { name: 'Technology', score: 85, maxScore: 100 },
    { name: 'Growth Potential', score: 73, maxScore: 100 },
    { name: 'Risk Factors', score: 64, maxScore: 100 },
  ],
};

// Operational metrics
export const operationalMetrics = [
  { name: 'GMV', value: '$2.4M', change: 12 },
  { name: 'New Customers', value: '5,621', change: -5 },
  { name: 'API Calls', value: '1.2M', change: -20 },
  { name: 'Active Users', value: '18,340', change: 8 },
  { name: 'Return Rate', value: '2.3%', change: -15 },
];

// Risk tags
export const riskTags = [
  { label: 'Customer Churn', level: 'high' },
  { label: 'Cash Runway', level: 'medium' },
  { label: 'Competition', level: 'medium' },
  { label: 'Technical Debt', level: 'low' },
  { label: 'Market Fit', level: 'low' },
];

// Trend data
export const trendData = {
  metrics: [
    {
      label: 'GMV',
      values: [1.8, 2.0, 2.2, 2.4],
      change: 12,
    },
    {
      label: 'New Customers',
      values: [6200, 6100, 5800, 5621],
      change: -5,
    },
    {
      label: 'API Calls',
      values: [1.5, 1.4, 1.3, 1.2],
      change: -20,
    },
    {
      label: 'Active Users',
      values: [15200, 16400, 17800, 18340],
      change: 8,
    },
  ],
  periods: ['90d', '60d', '30d', 'Now'],
};

// Investor sentiment
export const investorSentiment = {
  confidence: 72,
  expectations: 80,
  comments: [
    {
      investor: 'Jane Smith',
      comment: 'Strong team but concerned about customer acquisition costs.',
      rating: 4,
    },
    {
      investor: 'Mike Johnson',
      comment: 'Innovative product, market is challenging.',
      rating: 3,
    },
  ],
};

// AI analysis and recommendations
export const aiAnalysis = {
  summary: 'TechGrow AI shows promising growth potential with strong team execution, but faces challenges in customer acquisition and retention that require attention.',
  risks: [
    'Customer acquisition costs are rising faster than revenue',
    'API usage decline indicates potential product-market fit issues',
    'Competitive landscape is intensifying with 3 new market entrants',
  ],
  opportunities: [
    'Expand enterprise customer segment where retention is 3x higher',
    'Optimize pricing structure to improve margins',
    'Enhance API functionality based on customer feedback',
  ],
  recommendedMetrics: ['CLV/CAC ratio', 'NPS score', 'Feature adoption rate'],
};