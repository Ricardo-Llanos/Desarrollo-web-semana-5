import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

const Dashboard = ({ children }) => {
  return (
    // Contenedor principal: ocupa toda la ventana y no scrollea
    <div className="flex flex-col w-screen h-screen overflow-hidden bg-[#1e2124]">
      
      {/* El Header es estático arriba (su altura está definida internamente) */}
      <Header />
      
      {/* Cuerpo del Layout: Flex-1 toma el resto de la altura */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* Sidebar: Ancho fijo, scroll propio */}
        <Sidebar className="w-64 flex-none border-r border-gray-700/50 bg-[#282b30] overflow-y-auto custom-scrollbar" />
        
        {/* Área de Contenido Principal: Toma el ancho restante, scroll propio */}
        <main className="flex-1 overflow-y-auto bg-[#1e2124]">
          {/* Un envoltorio interno para el padding, manteniendo el scroll a la derecha */}
          <div className="p-8 md:p-12">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;