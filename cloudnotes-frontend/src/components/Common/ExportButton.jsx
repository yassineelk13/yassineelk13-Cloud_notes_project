import React from 'react';
import { FiDownload } from 'react-icons/fi';

const ExportButton = ({ notes }) => {
  const handleExport = () => {
    // Pour l'instant, exporter en JSON
    // Plus tard, on ajoutera l'export PDF
    const dataStr = JSON.stringify(notes, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `cloudnotes_export_${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <button
      onClick={handleExport}
      className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
      title="Exporter les notes"
    >
      <FiDownload size={18} />
      <span className="hidden md:inline">Exporter</span>
    </button>
  );
};

export default ExportButton;
