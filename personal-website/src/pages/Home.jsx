import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="py-16 md:py-24">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="mb-4 text-sm uppercase tracking-wider text-primary-700 font-semibold">Hello, I'm</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Your Name</h1>
          <p className="text-gray-700 mb-6">
            Frontend developer specializing in building exceptional digital experiences with React and Tailwind CSS.
          </p>
          <div className="flex gap-3">
            <Link to="/projects" className="px-4 py-2 rounded bg-primary-600 text-white hover:bg-primary-700">
              View Projects
            </Link>
            <Link to="/contact" className="px-4 py-2 rounded border border-gray-300 text-gray-800 hover:bg-gray-100">
              Contact Me
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/3] rounded-lg bg-gradient-to-br from-primary-100 to-primary-200" />
        </div>
      </div>
    </section>
  );
}