import React from 'react';
import Icon from './ui/Icon';

const MarkdownViewer = ({ title, content, filePath }) => {
  if (!content) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-500">
        <Icon name="icon-documentation" className="w-12 h-12 mb-4 opacity-20" />
        <p>Selecciona un documento para visualizar su contenido</p>
      </div>
    );
  }

  return (
    <article className="prose prose-invert max-w-none">
      {/* Header del Documento */}
      <div className="mb-10 border-b border-gray-800 pb-6">
        <div className="flex items-center gap-2 text-blue-400 text-sm font-medium mb-2">
          <Icon name="icon-code" className="w-4 h-4" />
          <span className="uppercase tracking-wider">Documentación Técnica</span>
        </div>
        <h1 className="text-4xl font-extrabold text-white mb-4">{title}</h1>
        <div className="flex items-center gap-3 text-gray-500 text-xs bg-[#282b30] w-fit px-3 py-1.5 rounded-full border border-gray-700">
          <Icon name="icon-documentation" className="w-3 h-3" />
          <span>Ruta: {filePath}</span>
        </div>
      </div>

      {/* Cuerpo del Markdown */}
      <div className="markdown-body text-gray-300">
        {/* Aquí es donde integrarás <ReactMarkdown children={content} /> */}
        <pre className="bg-[#0d1117] p-4 rounded-lg border border-gray-800 overflow-x-auto">
          <code>{content}</code>
        </pre>
      </div>
    </article>
  );
};

export default MarkdownViewer;