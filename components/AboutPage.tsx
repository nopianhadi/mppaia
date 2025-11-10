import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex flex-col">
      <Navbar />
      
      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in-up">
            <h1 className="text-4xl sm:text-5xl font-bold gradient-text mb-4">
              Tentang MPP Pandeglang
            </h1>
            <p className="text-lg text-gray-600">
              Melayani dengan Sepenuh Hati untuk Masyarakat Pandeglang
            </p>
          </div>

          {/* Content Cards */}
          <div className="space-y-8">
            {/* Visi */}
            <div className="bg-white rounded-2xl shadow-lg p-8 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-2xl">🎯</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Visi</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Menjadi pusat pelayanan publik terpadu yang modern, efisien, dan berorientasi pada kepuasan masyarakat Kabupaten Pandeglang.
              </p>
            </div>

            {/* Misi */}
            <div className="bg-white rounded-2xl shadow-lg p-8 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-2xl">🚀</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Misi</h2>
              </div>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">✓</span>
                  <span>Memberikan pelayanan publik yang cepat, mudah, dan transparan</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">✓</span>
                  <span>Mengintegrasikan berbagai layanan pemerintah dalam satu lokasi</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">✓</span>
                  <span>Meningkatkan kualitas pelayanan melalui teknologi digital</span>
                </li>
                <li className="flex items-start">
                  <span className="text-blue-500 mr-2">✓</span>
                  <span>Membangun kepercayaan masyarakat terhadap pelayanan publik</span>
                </li>
              </ul>
            </div>

            {/* Tentang Layanan */}
            <div className="bg-white rounded-2xl shadow-lg p-8 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-2xl">🏛️</span>
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Tentang Layanan Kami</h2>
              </div>
              <p className="text-gray-600 leading-relaxed mb-4">
                Mal Pelayanan Publik (MPP) Pandeglang adalah pusat layanan terpadu yang menyediakan berbagai jenis pelayanan publik dari berbagai instansi pemerintah dalam satu lokasi. Kami berkomitmen untuk memberikan pelayanan yang:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-xl">⚡</span>
                  </div>
                  <span className="text-gray-700 font-medium">Cepat & Efisien</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-xl">🎯</span>
                  </div>
                  <span className="text-gray-700 font-medium">Akurat & Tepat</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-xl">🤝</span>
                  </div>
                  <span className="text-gray-700 font-medium">Ramah & Profesional</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-xl">💻</span>
                  </div>
                  <span className="text-gray-700 font-medium">Digital & Modern</span>
                </div>
              </div>
            </div>

            {/* Asisten AI */}
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-8 text-white animate-fade-in-up" style={{ animationDelay: '400ms' }}>
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-2xl">🤖</span>
                </div>
                <h2 className="text-2xl font-bold">Asisten Virtual AI</h2>
              </div>
              <p className="leading-relaxed">
                Kami menghadirkan asisten virtual berbasis AI yang siap membantu Anda 24/7 untuk mendapatkan informasi tentang layanan, persyaratan dokumen, alur proses, dan biaya. Cukup ketik pertanyaan Anda, dan asisten kami akan memberikan jawaban yang akurat dan cepat!
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
