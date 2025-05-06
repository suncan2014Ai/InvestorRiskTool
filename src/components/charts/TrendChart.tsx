import React from 'react';

interface TrendChartProps {
  data: {
    label: string;
    values: number[];
  }[];
  labels?: string[];
  className?: string;
}

// A simple line chart implementation
// In a production app, you would use recharts or chart.js
const TrendChart: React.FC<TrendChartProps> = ({ 
  data, 
  labels = [], 
  className = '' 
}) => {
  // Use a fixed size chart for simplicity
  const width = 300;
  const height = 150;
  const padding = { top: 10, right: 10, bottom: 20, left: 25 };
  
  // Calculate chart dimensions
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  
  // Find max value for scaling
  const maxValue = Math.max(
    ...data.flatMap(series => series.values),
    0
  ) * 1.1; // Add 10% padding
  
  // Generate x-axis points
  const pointCount = data.length > 0 ? data[0].values.length : 0;
  const xStep = chartWidth / (pointCount > 1 ? pointCount - 1 : 1);
  
  // Generate paths for each data series
  const generatePath = (values: number[]) => {
    return values.map((value, i) => {
      const x = padding.left + i * xStep;
      const y = padding.top + chartHeight - (value / maxValue) * chartHeight;
      return `${i === 0 ? 'M' : 'L'}${x},${y}`;
    }).join(' ');
  };
  
  // Use displayed labels or generate default ones
  const displayLabels = labels.length > 0 ? labels : 
    Array.from({ length: pointCount }, (_, i) => `${i + 1}`);
  
  return (
    <div className={`${className}`}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        {/* Y-axis line */}
        <line
          x1={padding.left}
          y1={padding.top}
          x2={padding.left}
          y2={padding.top + chartHeight}
          stroke="#e5e7eb"
          strokeWidth="1"
        />
        
        {/* X-axis line */}
        <line
          x1={padding.left}
          y1={padding.top + chartHeight}
          x2={padding.left + chartWidth}
          y2={padding.top + chartHeight}
          stroke="#e5e7eb"
          strokeWidth="1"
        />
        
        {/* Y-axis grid lines */}
        {[0.25, 0.5, 0.75, 1].map((ratio, i) => {
          const y = padding.top + chartHeight - (ratio * chartHeight);
          return (
            <React.Fragment key={i}>
              <line
                x1={padding.left}
                y1={y}
                x2={padding.left + chartWidth}
                y2={y}
                stroke="#f3f4f6"
                strokeWidth="1"
              />
              <text
                x={padding.left - 5}
                y={y + 4}
                textAnchor="end"
                fontSize="8"
                fill="#6b7280"
              >
                {Math.round(maxValue * ratio)}
              </text>
            </React.Fragment>
          );
        })}
        
        {/* X-axis labels */}
        {displayLabels.map((label, i) => {
          const x = padding.left + i * xStep;
          return (
            <text
              key={i}
              x={x}
              y={padding.top + chartHeight + 15}
              textAnchor="middle"
              fontSize="8"
              fill="#6b7280"
            >
              {label}
            </text>
          );
        })}
        
        {/* Data lines */}
        {data.map((series, seriesIndex) => {
          const colors = ['#7E22CE', '#3B82F6', '#10B981', '#F59E0B'];
          const color = colors[seriesIndex % colors.length];
          
          return (
            <g key={seriesIndex}>
              <path
                d={generatePath(series.values)}
                fill="none"
                stroke={color}
                strokeWidth="2"
              />
              
              {/* Data points */}
              {series.values.map((value, i) => {
                const x = padding.left + i * xStep;
                const y = padding.top + chartHeight - (value / maxValue) * chartHeight;
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r="3"
                    fill="white"
                    stroke={color}
                    strokeWidth="1.5"
                  />
                );
              })}
            </g>
          );
        })}
      </svg>
      
      {/* Legend */}
      <div className="flex flex-wrap gap-3 mt-2">
        {data.map((series, i) => {
          const colors = ['bg-purple-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500'];
          const color = colors[i % colors.length];
          
          return (
            <div key={i} className="flex items-center text-xs">
              <span className={`w-2 h-2 rounded-full ${color} mr-1`}></span>
              <span className="text-gray-700">{series.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TrendChart;