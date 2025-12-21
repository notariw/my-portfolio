import React, { useMemo } from 'react';
import RotatingText from '../animations/RotatingText';

import fakeFaceImage from '../assets/fakeface.png'
import dataScienceImage from '../assets/data-science.png'
import technoImage from '../assets/techno.png'
import figmaImage from '../assets/figma.png'
import mlDiabetesImage from '../assets/ml-diabetes.png'
import nlpImage from '../assets/NLP.png'

const Projects = () => {
  const allProjectData = useMemo(() => [
    {
      id: 1,
      title: 'Fake Facial Image Detection (Deep Learning)',
      description: 'Proyek Deep Learning untuk mendeteksi keaslian citra wajah menggunakan 2 Pre-trained model Xception dan MobileNetV2. Proyek ini mampu membedakan antara wajah asli dan manipulasi (AI-generated/Deepfake) dengan menganalisis tekstur dan artefak visual pada tingkat piksel.',
      tech: ['Deep Learning', 'Xception', 'MobileNetV2', 'Computer Vision', 'Python'],
      githubLink: 'https://github.com/notariw/fake-face-detection',
      liveLink: 'https://deepcheck-zariq.vercel.app/',
      imageUrl: fakeFaceImage,
    },
    {
      id: 2,
      title: 'Peramalan Penjualan Ritel & Deteksi Anomali',
      description: 'Proyek Data Science end-to-end yang melibatkan analisis data historis, feature engineering, dan implementasi model Prophet (Meta) untuk meramalkan penjualan harian dan secara otomatis mendeteksi anomali dalam data penjualan ritel.',
      tech: ['Time Series Forecasting', 'Machine Learning', 'Prophet', 'Python'],
      githubLink: 'https://github.com/notariw/retail-sales-forecasting-project',
      liveLink: null,
      imageUrl: dataScienceImage,
    },
    {
      id: 3,
      title: 'TECHNO: HIMTI Welcoming Party',
      description: 'Kontribusi frontend pada website resmi acara penyambutan mahasiswa baru Himpunan Mahasiswa Teknik Informatika (HIMTI). Website ini dibangun menggunakan React.js untuk arsitektur komponen dan Tailwind CSS untuk styling yang cepat dan responsive.',
      tech: ['React', 'Tailwind CSS', 'Git/GitHub', 'Kolaborasi Tim'],
      githubLink: 'https://github.com/joshualarido/Techno-2025', 
      liveLink: 'https://techno.himtibinus.or.id/', 
      imageUrl: technoImage,
    },
    {
      id: 4,
      title: 'Lomba Desain Figma: Cabel Mobile App',
      description: 'Sebuah proyek desain UI/UX mobile application bertema e-commerce dalam lomba desain TECHFEST HIMTI.',
      tech: ['Figma', 'UI/UX Design', 'Prototyping', 'Visual Design'],
      githubLink: null,
      liveLink: 'https://www.figma.com/design/60bMWOkqk6AZoOzFyeUJAS/PROJECT-TECHFEST?node-id=0-1&p=f&t=DIF4plveVGZZDoxr-0',
      imageUrl: figmaImage, 
    },
    {
      id: 5,
      title: 'Prediksi Risiko Diabetes (Regresi Logistik)',
      description: 'Sebuah proyek Machine Learning untuk memprediksi risiko diabetes pada pasien wanita menggunakan delapan metrik klinis dan model klasifikasi Regresi Logistik.',
      tech: ['Machine Learning', 'Logistic Regression', 'Scikit-learn', 'Data Viz'],
      githubLink: 'https://github.com/ikanshifu/aol-ml-sem4/tree/main', 
      liveLink: 'https://ml-diabetes-testing.streamlit.app/',
      imageUrl: mlDiabetesImage,
    },
    {
      id: 6,
      title: 'Analisis Sentimen Multibahasa dengan mBERT',
      description: 'Sebuah proyek Natural Language Processing (NLP) yang bertujuan untuk mengklasifikasikan sentimen (positif, negatif, netral) dari teks yang berasal dari berbagai bahasa menggunakan model mBERT (Multilingual BERT).',
      tech: ['mBERT', 'Sentiment Analysis', 'NLP', 'Python', 'Torch', 'Transformer'],
      githubLink: 'https://github.com/notariw/predict-sentiment-nlp', 
      liveLink: 'https://predict-sentiment-nlp-kel15.streamlit.app/',
      imageUrl: nlpImage,
    },
  ], []);

  const rotatingTitles = [ "Machine-Learning", "Frontend", "Design",];

  return (
    <section id="proyek" className="bg-gradient-to-b from-gray-900 to-gray-950 py-20 relative z-20"> 
      <div className="container mx-auto px-6">
        
        <div className="text-3xl md:text-4xl font-bold mb-16 text-center h-12 md:h-16 flex justify-center items-center">
          <span className="text-indigo-400 mr-2 font-extrabold">Proyek:</span>
          <RotatingText 
            texts={rotatingTitles} 
            splitBy="words"
            rotationInterval={2500} 
            staggerDuration={0.05}
            staggerFrom="center"
            mainClassName="text-3xl md:text-4xl font-extrabold text-white" 
            elementLevelClassName="inline-block py-0.5 px-1.5 md:py-1 md:px-2 rounded-lg bg-indigo-600/70 shadow-lg text-white" 
            auto={true}
          />
        </div>
        
        <div className="space-y-16">
          {allProjectData.map((project, index) => (
            <div 
              key={project.id} 
              className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="w-full md:w-1/2">
                <a 
                  href={project.liveLink || project.githubLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="rounded-xl shadow-2xl object-cover w-full h-auto transition-transform duration-300 hover:scale-105"
                  />
                </a>
              </div>

              <div className="w-full md:w-1/2">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-gray-400 mb-4 text-sm md:text-base lg:text-lg">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, index) => (
                    <span key={index} className="px-3 py-1 text-xs md:text-sm font-medium bg-indigo-600/70 text-white rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4 mt-4">
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="text-sm md:text-base text-indigo-300 hover:text-indigo-200 font-semibold transition-colors cursor-pointer">
                      {project.githubLink === null ? 'Lihat Figma \u2192' : 'Lihat Demo \u2192'}
                    </a>
                  )}
                  {project.githubLink && (
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className={`text-sm md:text-base text-gray-400 hover:text-white font-semibold transition-colors cursor-pointer ${!project.liveLink ? 'ml-0' : ''}`}>
                      GitHub &rarr;
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;