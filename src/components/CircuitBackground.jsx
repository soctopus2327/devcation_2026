import React from 'react';

const CircuitBackground = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-20 overflow-hidden">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1440 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        className="absolute w-full h-full text-[#FBBC05]/20 animate-pulse-slow"
      >
        <g stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.6">
          {/* Subtle Deer Antler / Circuit Hybrid Patterns */}
          <path d="M120 400 L200 450 L300 420 L350 350 L420 380 L500 300" />
          <path d="M350 350 L380 250 L450 200" />
          <path d="M300 420 L280 500 L350 550" />
          
          <path d="M1100 200 L1000 250 L950 350 L850 380 L800 450" />
          <path d="M950 350 L980 450 L1050 500" />
          <path d="M850 380 L800 300 L720 280" />

          {/* Geometric Tech Nodes */}
          <circle cx="200" cy="450" r="4" fill="currentColor" />
          <circle cx="350" cy="350" r="6" fill="#4285F4" className="glow-blue" />
          <circle cx="500" cy="300" r="4" fill="currentColor" />
          <circle cx="380" cy="250" r="4" fill="#34A853" />
          <circle cx="280" cy="500" r="5" fill="#EA4335" />

          <circle cx="1000" cy="250" r="4" fill="currentColor" />
          <circle cx="950" cy="350" r="6" fill="#FBBC05" className="glow-yellow" />
          <circle cx="800" cy="450" r="4" fill="currentColor" />
          <circle cx="980" cy="450" r="5" fill="#4285F4" />
          <circle cx="720" cy="280" r="4" fill="#EA4335" />
          
          <circle cx="120" cy="400" r="3" fill="currentColor" />
          <circle cx="1100" cy="200" r="3" fill="currentColor" />
        </g>
        
        {/* Subtle scattered floating tech shapes */}
        <g stroke="currentColor" strokeWidth="1" fill="none" opacity="0.3">
          <rect x="150" y="100" width="20" height="20" transform="rotate(45 150 100)" />
          <rect x="800" y="600" width="15" height="15" transform="rotate(15 800 600)" />
          <polygon points="1200,100 1220,130 1180,130" />
          <polygon points="50,650 70,680 30,680" />
        </g>
      </svg>
    </div>
  );
};

export default CircuitBackground;
