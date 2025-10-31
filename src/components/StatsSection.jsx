import React from 'react';

const StatCard = ({ value, label, arcPosition }) => {
  const radius = 85;
  const strokeWidth = 20;
  const circumference = Math.PI * radius;
  
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-156 h-156">
        <svg className="w-full h-full" viewBox="0 0 200 200">
          {/* White circle with shadow effect */}
          <defs>
            <filter id={`shadow-${arcPosition}`} x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
              <feOffset dx="0" dy="2" result="offsetblur"/>
              <feComponentTransfer>
                <feFuncA type="linear" slope="0.15"/>
              </feComponentTransfer>
              <feMerge>
                <feMergeNode/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="white"
            filter={`url(#shadow-${arcPosition})`}
          />
          
          {/* Red arc - top or bottom */}
          {arcPosition === 'top' ? (
            <path
              d={`M ${100 - radius} 100 A ${radius} ${radius} 0 0 1 ${100 + radius} 100`}
              fill="none"
              stroke="#dc2626"
              strokeWidth={strokeWidth}
            />
          ) : (
            <path
              d={`M ${100 + radius} 100 A ${radius} ${radius} 0 0 1 ${100 - radius} 100`}
              fill="none"
              stroke="#dc2626"
              strokeWidth={strokeWidth}
            />
          )}
        </svg>
        
        {/* Center text content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-5xl font-bold text-gray-900">{value}</div>
          <div className="text-base font-semibold text-gray-900 text-center mt-3 px-6 leading-tight">
            {label}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatsSection = () => {
  return (
    <div className="w-full bg-white py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 items-center justify-items-center">
          <StatCard 
            value="300" 
            label="Completed Projects" 
            arcPosition="top" 
          />
          <StatCard 
            value="10+" 
            label="Upcoming Projects" 
            arcPosition="bottom" 
          />
          <StatCard 
            value="03+" 
            label="Cities in Tamilnadu" 
            arcPosition="top" 
          />
        </div>
      </div>
    </div>
  );
};

export default StatsSection;