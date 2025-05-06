import React from 'react';

interface BentoCardProps {
  title?: string;
  className?: string;
  children: React.ReactNode;
  hoverable?: boolean;
}

const BentoCard: React.FC<BentoCardProps> = ({
  title,
  className = '',
  children,
  hoverable = true,
}) => {
  return (
    <div
      className={`bg-white rounded-[20px] shadow-sm overflow-hidden ${
        hoverable ? 'hover:shadow-md hover:scale-[1.02] transition-all duration-300' : ''
      } ${className}`}
    >
      {title && (
        <div className="px-6 pt-5 pb-3">
          <h3 className="text-lg font-medium text-gray-900">{title}</h3>
        </div>
      )}
      <div className={`${title ? 'px-6 pb-5' : 'p-6'}`}>{children}</div>
    </div>
  );
};

export default BentoCard;