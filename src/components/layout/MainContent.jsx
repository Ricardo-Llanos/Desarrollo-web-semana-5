import React from 'react';

const MainContent = ({ children }) => {
  return (
    <main className="flex-1 overflow-y-auto bg-[#1e2124] custom-scrollbar">
      <div className="max-w-5xl mx-auto p-8 md:p-12">
        {/* Usamos una transición suave para cuando cambie el contenido */}
        <div className="animate-fade-in">
          {children}
        </div>
      </div>
    </main>
  );
};

export default MainContent;