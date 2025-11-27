
import React from 'react';

export const CollegeHeader: React.FC = () => {
  return (
    <header className="bg-white border-b-[3px] border-[#00a3c8] py-5 px-4 shadow-sm">
      <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row justify-between items-center gap-6">
        
        {/* Left Logo - JIT Shield */}
        <div className="flex-shrink-0">
          <img 
            src="https://upload.wikimedia.org/wikipedia/en/8/87/Jeppiaar_Institute_of_Technology_logo.png" 
            alt="JIT Shield Logo" 
            className="h-[100px] md:h-[130px] w-auto object-contain"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/130x130?text=JIT+Logo';
            }}
          />
        </div>

        {/* Center Title Section */}
        <div className="text-center flex-grow flex flex-col items-center justify-center space-y-2">
          {/* Requested Image above text */}
          <img 
            src="https://images.shiksha.com/mediadata/images/1591921345php6DjKbe.jpeg" 
            alt="Header Emblem" 
            className="h-[80px] w-auto object-contain mb-2"
          />
          <h1 className="text-2xl md:text-4xl lg:text-[42px] font-bold text-[#00a3c8] leading-tight font-sans text-center">
            JEPPIAAR INSTITUTE OF TECHNOLOGY
          </h1>
          <p className="text-lg md:text-[22px] text-black font-serif text-center italic">
            “Self Belief, Self Discipline, Self Respect”
          </p>
          <p className="text-base md:text-[20px] font-bold text-[#d38b2f] tracking-wide text-center uppercase">
            ( AN AUTONOMOUS INSTITUTION )
          </p>
        </div>
      </div>
    </header>
  );
};
