import React from 'react';
import Icon from '../ui/Icon';
import logo from '../../assets/logotarma.png';

const Header = () => {
  return (
    // Header fijo con altura definida y alineación perfecta
    <header className="flex items-center justify-between px-6 h-[72px] bg-[#282b30] border-b border-gray-700/50 shadow-md">
      
      {/* 1. Branding (Frame 11) - Limitar tamaño máximo */}
      <div className="flex items-center gap-4 flex-none">
        <img src={logo} alt="Tarma Logo" className="h-10 w-auto object-contain" />
      </div>

      {/* 2. Barra de Búsqueda (Frame 6) - Ancho controlado y centrado */}
      <div className="relative w-full max-w-lg mx-6">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <Icon name="icon-search" className="w-5 h-5 text-gray-500" />
        </div>
        <input 
          type="text" 
          placeholder="Search..." 
          className="w-full bg-[#1e2124] border border-gray-600 rounded-md py-2.5 pl-11 pr-16 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all"
        />
        <kbd className="absolute right-3 top-3 text-[10px] text-gray-500 border border-gray-600 px-1.5 py-0.5 rounded font-mono">Ctrl K</kbd>
      </div>

      {/* 3. Controles (User/Dev y Tema) - Alineación derecha */}
      <div className="flex items-center gap-6 flex-none">
        {/* User/Dev Switcher (Frame 14) */}
        <div className="flex gap-1 border-r border-gray-700 pr-6">
          <button className="flex flex-col items-center justify-center text-blue-400 text-xs gap-1 group px-2 py-1 rounded-md hover:bg-gray-700/30">
            <Icon name="icon-documentation" className="w-6 h-6 transition-transform group-hover:scale-105" />
            <span className="font-medium">Usuario</span>
          </button>
          <button className="flex flex-col items-center justify-center text-gray-400 text-xs gap-1 group px-2 py-1 rounded-md hover:bg-gray-700/30 hover:text-white">
            <Icon name="icon-code" className="w-6 h-6" />
            <span className="font-medium">Técnico</span>
          </button>
        </div>
        
        {/* Theme Switcher (Frame 13) */}
        <button className="text-gray-400 hover:text-yellow-400 transition-colors p-2 rounded-full hover:bg-gray-700/30">
          <Icon name="icon-light-style" className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
};

export default Header;