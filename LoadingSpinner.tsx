import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex justify-center items-center py-12">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-stone-200 border-t-stone-500 rounded-full animate-spin"></div>
        <span className="text-stone-400 font-serif text-sm italic">Digging through the archives...</span>
      </div>
    </div>
  );
};

export default LoadingSpinner;
