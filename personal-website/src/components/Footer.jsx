import React from 'react';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t bg-white">
      <div className="container-responsive py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-600">© {year} Your Name. All rights reserved.</p>
        <div className="flex items-center gap-4 text-sm">
          <a href="#" className="text-gray-600 hover:text-primary-700 transition-colors">LinkedIn</a>
          <a href="#" className="text-gray-600 hover:text-primary-700 transition-colors">GitHub</a>
          <a href="#" className="text-gray-600 hover:text-primary-700 transition-colors">Twitter</a>
        </div>
      </div>
    </footer>
  );
}