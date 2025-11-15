import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <div className="w-32 h-32 mx-auto mb-8 bg-primary-500 rounded-2xl flex items-center justify-center quantum-hover">
          <span className="text-6xl">404</span>
        </div>
        
        <h1 className="text-4xl font-bold text-white mb-4">
          Halaman Tidak Ditemukan
        </h1>
        
        <p className="text-gray-400 mb-8 max-w-md mx-auto">
          Maaf, halaman yang Anda cari tidak ditemukan. 
          Mungkin halaman telah dipindahkan atau dihapus.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary-500 text-dark-50 rounded-lg font-semibold hover:bg-primary-600 transition-all duration-300 quantum-hover"
          >
            <Home className="h-4 w-4" />
            Kembali ke Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-primary-500 text-primary-400 rounded-lg font-semibold hover:bg-primary-500/10 transition-all duration-300 quantum-hover"
          >
            <ArrowLeft className="h-4 w-4" />
            Kembali
          </button>
        </div>
      </div>
    </div>
  );
}