import React from 'react';
import { NavLink } from 'react-router-dom';

const navLinkClass = ({ isActive }) =>
  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
    isActive ? 'text-white bg-primary-600' : 'text-gray-700 hover:text-primary-700 hover:bg-primary-50'
  }`;

export default function Header() {
  return (
    <header className="border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
      <div className="container-responsive flex items-center justify-between h-16">
        <NavLink to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-primary-600 text-white flex items-center justify-center font-bold">P</div>
          <span className="font-semibold text-lg tracking-tight">Portfolio</span>
        </NavLink>
        <nav className="flex items-center gap-1">
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/projects" className={navLinkClass}>
            Projects
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}