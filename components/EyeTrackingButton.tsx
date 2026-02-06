import React from 'react';
import { Eye } from './Eye';

export const EyeTrackingButton: React.FC = () => {
  return (
    <button 
      className="group relative flex items-center bg-black rounded-full p-3 pr-4 shadow-xl hover:scale-105 transition-transform duration-300 cursor-pointer"
      onClick={() => alert("Hello! You clicked the button.")}
    >
      <span className="text-white text-4xl font-semibold px-8 tracking-tight whitespace-nowrap select-none">
        Get in touch
      </span>

      <div className="flex items-center gap-1 bg-transparent">
        <Eye size={64} />
        <Eye size={64} />
      </div>
    </button>
  );
};