import React from 'react';
import DarkVeil from '../animations/DarkVeil'; 

const Hero = () => {
  return (
    // Wadah utama Hero Section.
    <section 
      id="hero" 
      className="relative overflow-hidden h-screen pt-20 pb-40"
    >
      
      {/* 1. KONTEN LATAR BELAKANG */}
      <div className="fixed inset-0 w-full h-full -z-10">
          <DarkVeil />
      </div>

      {/* 2. KONTEN UTAMA HERO */}
      <div className="fixed inset-0 flex items-center justify-center z-10">
        
        <div className="container mx-auto px-4">
            <div className="text-center">
                <h2 className="text-3xl md:text-6xl font-extrabold text-white drop-shadow-xl leading-tight">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 to-purple-500">
                        Muhammad Ariq A.
                    </span>
                    <br />
                    MERANCANG SISTEM CERDAS, MENCIPTAKAN PENGALAMAN
                </h2>

                <p className="mt-6 text-lg md:text-2xl text-gray-200 drop-shadow-md">
                    Intelligent Systems Analyst | Machine Learning & Frontend Enthusiast
                </p>

                <div className="mt-10 flex flex-col items-center space-y-4 md:flex-row md:justify-center md:space-y-0 md:space-x-4">
                    <a 
                        href="#proyek" 
                        className="px-6 py-2 text-base md:px-8 md:py-3 md:text-lg font-semibold text-white bg-indigo-600 rounded-full hover:bg-indigo-700 transition duration-300 shadow-xl"
                    >
                        Lihat Proyek Saya
                    </a>
                    <a 
                        href="#kontak" 
                        className="px-6 py-2 text-base md:px-8 md:py-3 md:text-lg font-semibold text-indigo-300 border-2 border-indigo-300 rounded-full hover:bg-indigo-300 hover:text-gray-900 transition duration-300"
                    >
                        Hubungi Saya
                    </a>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;