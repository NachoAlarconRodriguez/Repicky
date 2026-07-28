import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Wind, Menu, X, PhoneCall } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { to: '/', label: 'Inicio' },
    { to: '/empresa', label: 'Empresa' },
    { to: '/productos', label: 'Productos' },
    { to: '/servicios', label: 'Servicios y Soporte' },
    { to: '/contacto', label: 'Contacto' },
  ];

  return (
    <header className="sticky top-0 z-50 glass-header w-full text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-3">
            <NavLink to="/" className="flex items-center gap-3 group">
              <div className="bg-accent-yellow p-2 rounded-lg text-primary-navy group-hover:rotate-45 transition-transform duration-300">
                <Wind size={28} />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-2xl tracking-wider text-white">
                  REPICKY
                </span>
                <span className="text-xs text-accent-yellow font-medium uppercase tracking-widest -mt-1">
                  Chile
                </span>
              </div>
            </NavLink>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1 lg:space-x-4 items-center">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md font-display font-semibold text-sm transition-all duration-300 ${
                    isActive
                      ? 'text-accent-yellow border-b-2 border-accent-yellow rounded-none'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <NavLink
              to="/contacto"
              className="inline-flex items-center gap-2 bg-accent-yellow hover:bg-yellow-500 text-primary-navy font-display font-bold px-5 py-2.5 rounded-lg shadow-lg hover:shadow-yellow-500/20 transition-all duration-300 transform hover:-translate-y-0.5 text-sm"
            >
              <PhoneCall size={16} />
              Cotizar Equipos
            </NavLink>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-white/10 focus:outline-none transition-colors duration-300"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Abrir menú</span>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out bg-primary-navy/95 border-b border-white/10 ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-md font-display font-medium text-base transition-colors ${
                  isActive
                    ? 'text-accent-yellow bg-white/5 border-l-4 border-accent-yellow'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-4 pb-2 px-4">
            <NavLink
              to="/contacto"
              onClick={() => setIsOpen(false)}
              className="w-full flex justify-center items-center gap-2 bg-accent-yellow hover:bg-yellow-500 text-primary-navy font-display font-bold py-3 rounded-lg shadow-md transition-colors"
            >
              <PhoneCall size={18} />
              Cotizar Equipos
            </NavLink>
          </div>
        </div>
      </div>
    </header>
  );
};
