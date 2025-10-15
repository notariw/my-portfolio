import React from 'react';
import ScrollReveal from '../animations/ScrollReveal'; // Pastikan Anda sudah mengimpor ScrollReveal

const About = () => {
  const aboutText = `Saya adalah mahasiswa semester 5 Ilmu Komputer di Binus University, dengan fokus pada Intelligent Systems. Latar belakang akademis saya kuat dalam Machine Learning, Natural Language Processing (NLP), dan Speech Recognition. Namun, minat saya terletak di Frontend Development, di mana saya menggabungkan keahlian logika ML dengan desain UI/UX yang imersif. Saat ini, saya fokus membangun antarmuka canggih menggunakan React dan Tailwind CSS, melatih keahlian teknis dan perhatian terhadap detail dalam setiap proyek digital.`;
  
  return (
    // Mengganti kelas bg-gray-900 dengan gradient vertikal
    <section 
      id="tentang-saya" 
      className="bg-gradient-to-b from-gray-800 to-gray-900 py-20 min-h-screen rounded-t-3xl shadow-2xl relative z-20"
    >
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-extrabold text-indigo-400 mb-12 text-center">
          Kisah Saya: Logika & Desain
        </h2>
        
        <div className="max-w-4xl mx-auto text-center space-y-6 text-lg">
          
          <ScrollReveal 
            enableBlur={true} 
            baseRotation={3} 
            blurStrength={4} 
            baseOpacity={0} 
            textClassName="text-xl md:text-2xl text-gray-300 leading-relaxed font-normal"
          >
            {aboutText}
          </ScrollReveal>

          {/* Bagian Penekanan Keterampilan */}
          <div className="mt-12 pt-8 border-t border-gray-700">
             <h3 className="text-3xl font-semibold text-white mb-6">Keahlian Inti</h3>
             <div className="flex flex-wrap justify-center gap-4">
                
                {/* PIL KEAHILAN DENGAN EFEK HOVER:scale-110 */}
                <span className="px-4 py-2 bg-purple-600 rounded-full text-m font-medium shadow-md transition-transform duration-300 hover:scale-110 cursor-pointer">
                  Machine Learning
                </span>
                <span className="px-4 py-2 bg-teal-600 rounded-full text-m font-medium shadow-md transition-transform duration-300 hover:scale-110 cursor-pointer">
                  Intelligent Systems
                </span>
                <span className="px-4 py-2 bg-yellow-600 rounded-full text-m font-medium shadow-md transition-transform duration-300 hover:scale-110 cursor-pointer">
                  React.js
                </span>
                <span className="px-4 py-2 bg-indigo-600 rounded-full text-m font-medium shadow-md transition-transform duration-300 hover:scale-110 cursor-pointer">
                  Tailwind CSS
                </span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;