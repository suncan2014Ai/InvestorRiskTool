import React from 'react';

interface ProgressBarProps {
  value: number;
  maxValue?: number;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  colorClass?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  maxValue = 100,
  label,
  size = 'md',
  colorClass = 'bg-gradient-to-r from-[#C084FC] to-[#7E22CE]',
}) => {
  const percentage = Math.min(Math.max((value / maxValue) * 100, 0), 100);
  
  const getHeightClass = () => {
    switch (size) {
      case 'sm':
        return 'h-1.5';
      case 'lg':
        return 'h-3';
      case 'md':
      default:
        return 'h-2';
    }
  };

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between mb-1">
          <span className="text-sm font-medium text-gray-700">{label}</span>
          <span className="text-sm font-medium text-gray-500">
            {value}/{maxValue}
          </span>
        </div>
      )}
      <div className={`w-full bg-gray-200 rounded-full ${getHeightClass()}`}>
        <div
          className={`${colorClass} rounded-full ${getHeightClass()}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar;