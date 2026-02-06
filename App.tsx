import React from 'react';
import { EyeTrackingButton } from './components/EyeTrackingButton';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gray-50 relative overflow-hidden">
      
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-64 h-64 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="z-10 flex flex-col items-center gap-8">
        <EyeTrackingButton />
        
        <p className="text-gray-400 text-sm font-medium mt-12 animate-pulse">
          Move your cursor around
        </p>
      </div>

    </div>
  );
};

export default App;