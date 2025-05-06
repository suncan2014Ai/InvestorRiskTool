import React from 'react';

interface BarChartProps {
  data: {
    label: string;
    value: number;
    maxValue?: number;
    color?: string;
  }[];
  className?: string;
}

const BarChart: React.FC<BarChartProps> = ({ data, className = '' }) => {
  return (
    <div className={`space-y-4 ${className}`}>
      {data.map((item, index) => {
        const maxValue = item.maxValue || 100;
        const percentage = Math.min((item.value / maxValue) * 100, 100);
        const barColor = item.color || 'bg-purple-500';
        
        return (
          <div key={index} className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">{item.label}</span>
              <span className="text-sm font-medium text-gray-900">{item.value}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`${barColor} rounded-full h-2`}
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default BarChart;