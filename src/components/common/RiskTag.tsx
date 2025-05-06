import React from 'react';

interface RiskTagProps {
  label: string;
  level: 'low' | 'medium' | 'high' | 'neutral';
  className?: string;
}

const RiskTag: React.FC<RiskTagProps> = ({ label, level, className = '' }) => {
  const getTagColors = () => {
    switch (level) {
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'neutral':
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border ${getTagColors()} ${className}`}
    >
      {label}
    </span>
  );
};

export default RiskTag;