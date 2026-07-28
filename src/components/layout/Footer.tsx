import React from 'react';
import { NavLink } from 'react-router-dom';
import { Wind, MapPin, Phone, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-navy text-gray-400 py-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pb-6 border-b border-white/5">
          {/* Logo & Contact Icons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="bg-accent-yellow p-1.5 rounded-md text-primary-navy">
                <Wind size={18} />
              </div>
              <span className="font-display font-extrabold text-lg tracking-wider text-white">
                REPICKY <span className="text-accent-yellow font-normal text-[10px] tracking-widest uppercase ml-1">Chile</span>
              </span>
            </div>

            {/* Vertical Separator (hidden on mobile) */}
            <div className="hidden sm:block h-6 w-px bg-white/10" />

            {/* Contact Icons next to Logo */}
            <div className="flex items-center gap-4 text-gray-400">
              <a 
                href="https://maps.google.com/?q=Av.+Irarrazaval+4888,+Nunoa,+Santiago,+Chile"
                target="_blank"
                rel="noopener noreferrer"
                title="Dirección: Av. Irarrázaval #4888 Of. 209, Ñuñoa, Santiago (Abrir en Google Maps)"
                className="hover:text-white transition-colors p-1 hover:bg-white/5 rounded-md"
              >
                <MapPin size={18} />
              </a>
              <a 
                href="tel:+56993333081" 
                title="Llamar: +56 9 9333 3081 / +56 2 2277 992"
                className="hover:text-white transition-colors p-1 hover:bg-white/5 rounded-md"
              >
                <Phone size={18} />
              </a>
              <a 
                href="mailto:sopladores_difusores@vtr.net" 
                title="Escribir: sopladores_difusores@vtr.net / rcuraz@gmail.com"
                className="hover:text-white transition-colors p-1 hover:bg-white/5 rounded-md"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Links Minimalists */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-semibold">
            <NavLink to="/" className="hover:text-white transition-colors">Inicio</NavLink>
            <NavLink to="/empresa" className="hover:text-white transition-colors">Empresa</NavLink>
            <NavLink to="/productos" className="hover:text-white transition-colors">Productos</NavLink>
            <NavLink to="/servicios" className="hover:text-white transition-colors">Servicios</NavLink>
            <NavLink to="/contacto" className="hover:text-white transition-colors">Contacto</NavLink>
          </nav>
        </div>

        {/* Minimalist Bottom Row */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-gray-500">
          <p>© {currentYear} Repicky Chile. Todos los derechos reservados.</p>
          <div className="flex items-center gap-2">
            <span>Diseñado y desarrollado por</span>
            <a 
              href="https://www.orangedesign.cl" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-orange-500 hover:text-orange-600 font-bold transition-colors"
            >
              <img 
                src="/images/orange-design-logo.png" 
                alt="Orange Design Logo" 
                className="w-4 h-4 object-contain"
              />
              Orange Design
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
