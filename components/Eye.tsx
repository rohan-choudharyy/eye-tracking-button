import React, { useEffect, useRef, useState } from 'react';

interface EyeProps {
  size?: number;
}

export const Eye: React.FC<EyeProps> = ({ size = 60 }) => {
  const eyeRef = useRef<HTMLDivElement>(null);
  const pupilRef = useRef<HTMLDivElement>(null);
  
  const [pupilTransform, setPupilTransform] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!eyeRef.current) return;

      const rect = eyeRef.current.getBoundingClientRect();
      const eyeCenterX = rect.left + rect.width / 2;
      const eyeCenterY = rect.top + rect.height / 2;

      const dx = e.clientX - eyeCenterX;
      const dy = e.clientY - eyeCenterY;
      
      const angle = Math.atan2(dy, dx);
      
      const maxMove = size * 0.25; 
      
      const distanceToMouse = Math.hypot(dx, dy);
      
      const moveDistance = Math.min(distanceToMouse, maxMove);

      const x = Math.cos(angle) * moveDistance;
      const y = Math.sin(angle) * moveDistance;

      if (pupilRef.current) {
        pupilRef.current.style.transform = `translate(${x}px, ${y}px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [size]);

  const eyeStyle = { width: size, height: size };
  const pupilSize = size * 0.45;
  const pupilStyle = { width: pupilSize, height: pupilSize };

  return (
    <div 
      ref={eyeRef}
      className="bg-white rounded-full flex items-center justify-center relative shadow-inner overflow-hidden"
      style={eyeStyle}
    >
      <div 
        ref={pupilRef}
        className="bg-black rounded-full absolute"
        style={pupilStyle}
      />
    </div>
  );
};