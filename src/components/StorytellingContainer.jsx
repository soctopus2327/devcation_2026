import React, { useRef } from 'react';
import { useScroll } from 'framer-motion';
import CloudLayer from './CloudLayer';

export default function StorytellingContainer({ children }) {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <div ref={containerRef} className="relative w-full">
      {/* 
        Fixed Parallax Cloud Layers 
        We position them fixed to the viewport so they drift behind/between our relatively positioned content sections.
      */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden flex justify-center">
        
        {/* === Background Clouds (Slow) === */}
        <CloudLayer
          scrollYProgress={scrollYProgress}
          scrollRange={[0, 0.4]}
          yRange={["80vh", "-40vh"]}
          xOffset="-35%"
          scaleRange={[0.6, 0.8, 1, 1]}
          color="rgba(66, 133, 244, 0.05)" // GDG Blue
        >
          {/* Cloud specific content, softly glowing */}
          <div className="text-blue-500/30 font-bold text-4xl">GDG Delhi</div>
        </CloudLayer>

        <CloudLayer
          scrollYProgress={scrollYProgress}
          scrollRange={[0.2, 0.7]}
          yRange={["90vh", "-50vh"]}
          xOffset="40%"
          scaleRange={[0.5, 0.7, 0.9, 1]}
          color="rgba(251, 188, 5, 0.05)" // GDG Yellow
        />

        {/* === Midground Clouds (Medium speed) === */}
        <CloudLayer
          scrollYProgress={scrollYProgress}
          scrollRange={[0.4, 0.9]}
          yRange={["100vh", "-60vh"]}
          xOffset="-20%"
          scaleRange={[1, 1.2, 1.4, 1.5]}
          color="rgba(180, 60, 220, 0.08)" // GDG Purple
        >
          <div className="text-white/80 p-6 rounded-2xl border border-white/10 card-glass backdrop-blur-sm glow-purple">
            <h3 className="text-2xl font-bold text-gray-200">
              Innovate. Build. Inspire.
            </h3>
            <p className="mt-2 text-sm text-gray-400 max-w-xs text-center">
              Join thousands of developers in crafting the future.
            </p>
          </div>
        </CloudLayer>

        <CloudLayer
           scrollYProgress={scrollYProgress}
           scrollRange={[0.6, 1]}
           yRange={["110vh", "-40vh"]}
           xOffset="25%"
           scaleRange={[0.8, 1, 1.2, 1.3]}
           color="rgba(52, 168, 83, 0.06)" // GDG Green
         >
           <div className="grid grid-cols-2 gap-4">
             <div className="p-4 card-glass rounded-lg text-center"><span className="text-xl font-bold text-green-400 text-gdg-green-solid">{'<Code/>'}</span></div>
             <div className="p-4 card-glass rounded-lg text-center"><span className="text-xl font-bold text-blue-400 text-gdg-blue-solid">{'Design'}</span></div>
             <div className="p-4 card-glass rounded-lg text-center"><span className="text-xl font-bold text-yellow-400 text-gdg-yellow-solid">{'Pitch'}</span></div>
             <div className="p-4 card-glass rounded-lg text-center"><span className="text-xl font-bold text-red-500 text-gdg-red-solid">{'Win'}</span></div>
           </div>
         </CloudLayer>

      </div>

      {/* The actual page content layers (Sections) that sit on top of the fixed background loop */}
      <div className="relative z-10 w-full transform-gpu">
        {children}
      </div>
    </div>
  );
}
