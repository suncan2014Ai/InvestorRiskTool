import React from 'react';

interface RadarChartProps {
  data: {
    category: string;
    value: number;
    maxValue?: number;
  }[];
  size?: number;
  className?: string;
}

// A simple radar chart implementation
// Note: In a production app, you would use a library like recharts or chart.js
const RadarChart: React.FC<RadarChartProps> = ({ 
  data, 
  size = 200, 
  className = '' 
}) => {
  const centerX = size / 2;
  const centerY = size / 2;
  const radius = size * 0.4;
  
  // Calculate points on the radar
  const getPoint = (index: number, value: number, maxValue: number = 100) => {
    const angle = (Math.PI * 2 * index) / data.length - Math.PI / 2;
    const normalizedValue = value / maxValue;
    const distance = radius * normalizedValue;
    const x = centerX + distance * Math.cos(angle);
    const y = centerY + distance * Math.sin(angle);
    return { x, y };
  };
  
  // Generate paths
  const points = data.map((item, i) => 
    getPoint(i, item.value, item.maxValue || 100)
  );
  
  const pathData = points.map((point, i) => 
    (i === 0 ? 'M' : 'L') + `${point.x},${point.y}`
  ).join(' ') + ' Z';
  
  return (
    <div className={`${className}`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Background grid circles */}
        {[0.2, 0.4, 0.6, 0.8, 1].map((scale, i) => (
          <circle
            key={i}
            cx={centerX}
            cy={centerY}
            r={radius * scale}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="1"
          />
        ))}
        
        {/* Axis lines */}
        {data.map((_, i) => {
          const angle = (Math.PI * 2 * i) / data.length - Math.PI / 2;
          const x = centerX + radius * Math.cos(angle);
          const y = centerY + radius * Math.sin(angle);
          
          return (
            <line
              key={i}
              x1={centerX}
              y1={centerY}
              x2={x}
              y2={y}
              stroke="#e5e7eb"
              strokeWidth="1"
            />
          );
        })}
        
        {/* Data area */}
        <path
          d={pathData}
          fill="rgba(192, 132, 252, 0.2)"
          stroke="#C084FC"
          strokeWidth="2"
        />
        
        {/* Data points */}
        {points.map((point, i) => (
          <circle
            key={i}
            cx={point.x}
            cy={point.y}
            r={3}
            fill="#7E22CE"
          />
        ))}
      </svg>
      
      {/* Labels */}
      <div className="grid grid-cols-2 gap-1 mt-2">
        {data.map((item, i) => (
          <div key={i} className="flex items-center text-xs">
            <span className="w-2 h-2 rounded-full bg-purple-500 mr-1"></span>
            <span className="text-gray-700 truncate">{item.category}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RadarChart;