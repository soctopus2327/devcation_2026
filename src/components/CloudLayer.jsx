import React from 'react';
import { motion, useTransform, useSpring } from 'framer-motion';

export default function CloudLayer({
  scrollYProgress,
  scrollRange = [0, 1],
  yRange = ["100vh", "-100vh"],
  opacityRange = [0, 1, 1, 0],
  scaleRange = [0.8, 1, 1.2, 1.5],
  xOffset = "0%",
  color = "rgba(255, 255, 255, 0.03)",
  blur = "", // Ignored to save performance
  children,
  className = "",
  style = {}
}) {
  
  // Spring the scroll progress for smoother parallax
  const springConfig = { stiffness: 400, damping: 90, restDelta: 0.001 };
  const sprungProgress = useSpring(scrollYProgress, springConfig);
  
  // Map the smoothed progress to positional properties
  const y = useTransform(sprungProgress, scrollRange, yRange);
  
  // Opacity transitions at the ends of the start and end scroll bounds
  const opacityBreakpoints = [
    scrollRange[0],
    scrollRange[0] + (scrollRange[1] - scrollRange[0]) * 0.15,
    scrollRange[1] - (scrollRange[1] - scrollRange[0]) * 0.15,
    scrollRange[1]
  ];
  const opacity = useTransform(sprungProgress, opacityBreakpoints, opacityRange);
  const scale = useTransform(sprungProgress, opacityBreakpoints, scaleRange);

  return (
    <motion.div
      style={{ 
        y, 
        opacity, 
        scale, 
        x: xOffset,
        position: 'absolute',
        willChange: 'transform, opacity',
        ...style 
      }}
      className={`pointer-events-none w-[600px] h-[300px] flex items-center justify-center ${className}`}
    >
      {/* Reduced visual complexity: Removed explicit DOM filters and mix-blend-modes */}
      <div className="absolute inset-0 rounded-[100px] pointer-events-none"
           style={{ backgroundColor: color }}>
      </div>
      
      {/* Cloud SVG Shape - A soft base mask without mix-blend-mode */}
      <svg
        className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
        viewBox="0 0 600 300"
        fill={color}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M 150 200 C 150 150 250 100 300 150 C 350 100 450 150 450 200 C 500 200 550 250 500 300 L 100 300 C 50 250 100 200 150 200 Z" />
      </svg>

      {/* Floating Content / Icons */}
      <div className="relative z-10 pointer-events-auto w-full h-full flex flex-col items-center justify-center">
        {children}
      </div>
    </motion.div>
  );
}
