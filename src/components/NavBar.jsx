import React, { useState } from 'react';

const NavBar = () => {
  // State untuk mengelola visibilitas menu di perangkat seluler
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    // ===== Bilah Navigasi Utama =====
    // Padding vertikal dikurangi sedikit di mobile (py-3)
    <nav className="p-4 sticky top-0 z-50 backdrop-blur-md bg-black/80">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo atau Nama Portofolio */}
        {/* Ukuran font dibuat lebih kecil di mobile (text-2xl) dan kembali besar di desktop (md:text-3xl) */}
        <a href="#" className="text-2xl md:text-3xl font-bold text-white hover:text-gray-300 transition-colors">
          Ariq 
        </a>

        {/* Tautan Navigasi untuk Desktop (Tidak perlu diubah karena sudah tersembunyi di mobile) */}
        <div className="hidden md:flex space-x-6">
          <a href="#tentang-saya" className="text-xl text-gray-300 hover:text-white transition-colors">
            Tentang Saya
          </a>
          <a href="#proyek" className="text-xl text-gray-300 hover:text-white transition-colors">
            Proyek
          </a>
          <a href="#kontak" className="text-xl text-gray-300 hover:text-white transition-colors">
            Kontak
          </a>
        </div>

        {/* Tombol Menu untuk Seluler */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-gray-300 hover:text-white focus:outline-none md:hidden"
          aria-label="Toggle navigation menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16m-7 6h7"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Tautan Navigasi untuk Mobile */}
      <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'} mt-4`}>
        <div className="flex flex-col space-y-2">
          {/* Ukuran font menu mobile dikecilkan menjadi text-lg agar tidak terlalu besar */}
          <a href="#tentang-saya" className="text-lg text-gray-300 hover:text-white transition-colors p-2 rounded">
            Tentang Saya
          </a>
          <a href="#proyek" className="text-lg text-gray-300 hover:text-white transition-colors p-2 rounded">
            Proyek
          </a>
          <a href="#kontak" className="text-lg text-gray-300 hover:text-white transition-colors p-2 rounded">
            Kontak
          </a>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;