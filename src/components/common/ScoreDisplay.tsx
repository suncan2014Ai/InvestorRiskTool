import React from 'react';

interface ScoreDisplayProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  className?: string;
}

const ScoreDisplay: React.FC<ScoreDisplayProps> = ({
  score,
  size = 'md',
  label,
  className = '',
}) => {
  // Determine text color based on score
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'from-green-400 to-green-600';
    if (score >= 60) return 'from-yellow-400 to-yellow-600';
    return 'from-red-400 to-red-600';
  };

  // Size classes
  const sizeClasses = {
    sm: 'text-3xl',
    md: 'text-5xl',
    lg: 'text-7xl',
  };

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <span
        className={`${sizeClasses[size]} font-bold text-transparent bg-clip-text bg-gradient-to-r ${getScoreColor(score)}`}
      >
        {score}
      </span>
      {label && <span className="text-sm text-gray-500 mt-1">{label}</span>}
    </div>
  );
};

export default ScoreDisplay;