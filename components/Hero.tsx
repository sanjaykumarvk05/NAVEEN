
import React from 'react';
import { ChevronRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/1920/1080?grayscale&blur=2" 
            alt="College Mess Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#007ea3]/80 to-[#00a3c8]/60 mix-blend-multiply"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <span className="inline-block py-1 px-3 rounded-full bg-white/20 border border-white/40 text-white text-sm font-semibold mb-6 backdrop-blur-md">
             Nutritious · Hygienic · Tasty
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
            Welcome to <span className="text-[#a6eeff]">JIT Mess</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-50 mb-10 max-w-3xl mx-auto leading-relaxed font-light">
            Our mess provides hygienic, nutritious, and tasty food for all students and faculty members, 
            with separate dining areas for vegetarian and non-vegetarian food.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="#menu" 
              className="inline-flex items-center justify-center px-8 py-3 text-base font-semibold text-[#007ea3] bg-white rounded-md hover:bg-gray-100 transition-all duration-300 shadow-lg"
            >
              View Menu
              <ChevronRight className="ml-2 w-5 h-5" />
            </a>
            <a 
              href="#about" 
              className="inline-flex items-center justify-center px-8 py-3 text-base font-semibold text-white border-2 border-white rounded-md hover:bg-white/20 transition-all duration-300"
            >
              About Mess
            </a>
          </div>
        </div>
    </section>
  );
};
