import React from 'react';

interface CloudProps {
  number: number;
  hasQuestion: boolean;
  onClick: () => void;
  color: string;
}

const Cloud: React.FC<CloudProps> = ({ number, hasQuestion, onClick, color }) => {
  const stateClasses = hasQuestion
    ? "cursor-pointer group transition-transform duration-300 hover:scale-110 hover:-translate-y-1"
    : "cursor-not-allowed filter grayscale opacity-60";
  
  const textClass = hasQuestion ? 'fill-slate-900' : 'fill-slate-500';

  return (
    <div
      className={`relative w-full aspect-[1.6/1] ${stateClasses}`}
      onClick={hasQuestion ? onClick : undefined}
      aria-label={`غيمة رقم ${number}`}
      role="button"
    >
      <svg
        viewBox="0 0 160 100"
        className="w-full h-full drop-shadow-lg transition-all duration-300"
        style={{ filter: hasQuestion ? 'url(#glow)' : 'none' }}
      >
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor={color} floodOpacity="0.7" />
          </filter>
        </defs>
        <path
          style={{ fill: color }}
          className="transition-colors duration-300 group-hover:brightness-110"
          d="M135.5,60.5c14.2,0,25.8-11.5,25.8-25.8c0-14.2-11.5-25.8-25.8-25.8c-3.6,0-7,0.8-10.1,2.1 C119.8,5.4,111.9,0,102.5,0c-13.8,0-25.1,11.3-25.1,25.1c0,1.3,0.1,2.6,0.3,3.9c-4.4-4.8-10.6-7.8-17.5-7.8 c-12.8,0-23.2,10.4-23.2,23.2c0,1.5,0.1,3,0.4,4.4C32.1,43.2,26.5,40.1,20,40.1C9,40.1,0,49.1,0,60.1s9,20,20,20h115.5 C135.5,80.1,135.5,60.5,135.5,60.5z"
        />
        <text
          x="50%"
          y="55%"
          dominantBaseline="middle"
          textAnchor="middle"
          className={`text-2xl font-bold ${textClass} select-none`}
          style={{ mixBlendMode: 'luminosity', opacity: 0.8 }}
        >
          {number}
        </text>
      </svg>
    </div>
  );
};

export default Cloud;