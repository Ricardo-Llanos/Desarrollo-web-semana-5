import React, { useState } from 'react';
import Dashboard from './components/layout/Dashboard';
import MainContent from './components/layout/MainContent'; // <-- Importado
import MarkdownViewer from './components/MarkdownViewer'; // <-- Importado
import MetricCard from './components/ui/MetricCard';

function App() {
  const [activeContent, setActiveContent] = useState({
    title: "GET - Organic Unit",
    path: "src/docs/OrganicUnit/API/GET.md",
    body: "# Obtener Unidades Orgánicas\n\nEste endpoint retorna la lista completa..."
  });

  return (
    <Dashboard>
      <MainContent>
        {/* Grid de métricas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <MetricCard title="Endpoints" value="42" icon="icon-code" trend={12} />
          <MetricCard title="Archivos MD" value="18" icon="icon-documentation" trend={5} />
          <MetricCard title="Uptime API" value="99.9%" icon="icon-desplegable" />
        </div>

        {/* Visor de Documentación */}
        <MarkdownViewer 
          title={activeContent.title}
          content={activeContent.body}
          filePath={activeContent.path}
        />
      </MainContent>
    </Dashboard>
  );
}

export default App;