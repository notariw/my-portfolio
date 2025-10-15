import React from 'react';

// GANTI DENGAN ENDPOINT FORMSPREE UNIK ANDA!
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xvgwrvnb"; 

const Contact = () => {
  return (
    // Latar belakang bg-gray-950 menyambung dari Projects Section
    <section id="kontak" className="bg-gray-950 py-20 relative z-20">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-4xl font-bold text-indigo-400 mb-12 text-center">
          Hubungi Saya
        </h2>

        <p className="text-center text-gray-300 mb-8 text-lg">
          Tertarik dengan perpaduan Machine Learning dan Frontend? Jangan ragu untuk mengirimkan pesan atau terhubung melalui media sosial!
        </p>

        {/* Formulir Kontak dengan Efek Glare */}
        <form 
          action={FORMSPREE_ENDPOINT}
          method="POST"
          className="relative overflow-hidden group bg-gray-800 p-8 rounded-xl shadow-2xl border border-gray-700"
        >
          {/* Lapisan Efek Glare */}
          <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent 
                         transform -skew-x-12 
                         group-hover:left-full transition-all duration-700 ease-in-out">
          </div>

          {/* Wrapper untuk konten formulir agar berada di atas efek glare */}
          <div className="relative z-10">
            {/* Bagian Nama - Tambahkan mb-6 di sini */}
            <div className="mb-6">
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Nama</label>
              <input 
                type="text" 
                id="name" 
                name="name"
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-indigo-500 focus:border-indigo-500" 
                placeholder="Nama Anda"
                required 
              />
            </div>
            
            {/* Bagian Email - Tambahkan mb-6 di sini */}
            <div className="mb-6">
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input 
                type="email" 
                id="email" 
                name="_replyto"
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-indigo-500 focus:border-indigo-500" 
                placeholder="alamat@email.com"
                required 
              />
            </div>
            
            {/* Bagian Pesan - Tambahkan mb-6 di sini */}
            <div className="mb-6">
              <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Pesan</label>
              <textarea 
                id="message" 
                name="message" 
                rows="4" 
                className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:ring-indigo-500 focus:border-indigo-500" 
                placeholder="Pesan yang ingin disampaikan..."
                required 
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-semibold shadow-md transition duration-300"
            >
              Kirim Pesan
            </button>
          </div>
        </form>

        {/* Tautan Sosial Media */}
        <div className="mt-10 text-center text-gray-500">
          <p className="mb-4">Atau temukan saya di:</p>
          <div className="flex justify-center space-x-6">
            <a href="https://www.linkedin.com/in/muhammad-ariq-al-hakim-70848a387/" className="text-indigo-400 hover:text-indigo-300 transition-colors">LinkedIn</a>
            <a href="https://github.com/notariw" className="text-indigo-400 hover:text-indigo-300 transition-colors">GitHub</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;