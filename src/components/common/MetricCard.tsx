import React from 'react';
import { ArrowDown, ArrowUp, Minus } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon?: React.ReactNode;
  className?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  icon,
  className = '',
}) => {
  const getChangeColor = (change?: number) => {
    if (!change || change === 0) return 'bg-gray-100 text-gray-600';
    return change > 0
      ? 'bg-green-100 text-green-700'
      : 'bg-red-100 text-red-700';
  };

  const getChangeIcon = (change?: number) => {
    if (!change || change === 0) return <Minus className="h-3 w-3" />;
    return change > 0 ? (
      <ArrowUp className="h-3 w-3" />
    ) : (
      <ArrowDown className="h-3 w-3" />
    );
  };

  return (
    <div
      className={`bg-white rounded-[20px] shadow-sm p-5 hover:shadow-md transition-all duration-300 hover:scale-[1.02] ${className}`}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-sm font-medium text-gray-500">{title}</h3>
          <p className="mt-1 text-2xl font-semibold text-gray-900">{value}</p>
        </div>
        {icon && <div className="text-gray-400">{icon}</div>}
      </div>
      {typeof change !== 'undefined' && (
        <div className="mt-3">
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getChangeColor(
              change
            )}`}
          >
            {getChangeIcon(change)}
            <span className="ml-1">{Math.abs(change)}%</span>
          </span>
        </div>
      )}
    </div>
  );
};

export default MetricCard;