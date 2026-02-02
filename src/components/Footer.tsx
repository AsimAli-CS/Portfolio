import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p className="text-xl font-bold text-white">
            Asim<span className="text-blue-500">Ali</span>
          </p>
          <p className="text-sm text-gray-400 mt-1">Software Engineer</p>
        </div>
        
        <div className="flex flex-col items-center md:items-end">
          <p className="text-gray-400 text-sm mb-2 flex items-center">
            Made with <Heart size={16} className="mx-1 text-red-500 fill-current" /> by Asim Ali
          </p>
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
