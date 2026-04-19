import React from 'react';
import { NavLink } from 'react-router-dom';

const navLinks = [
  { to: '/',     label: 'Generate' },
  { to: '/csv',  label: 'CSV Upload' },
];

const Navbar = () => (
  <header className="sticky top-0 z-50 glass border-b border-slate-200">
    <nav className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow-sm">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <span className="font-bold text-slate-900 text-base tracking-tight">Moxsend</span>
        <span className="hidden sm:inline-block text-xs font-medium bg-violet-100 text-violet-700 px-1.5 py-0.5 rounded-full ml-0.5">Beta</span>
      </div>

      {/* Nav Links */}
      <div className="flex items-center gap-1">
        {navLinks.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              [
                'px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150',
                isActive
                  ? 'bg-violet-100 text-violet-700'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
              ].join(' ')
            }
          >
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  </header>
);

export default Navbar;
