import { X, Download, ExternalLink } from 'lucide-react';

interface PDFModalProps {
  fileUrl: string;
  fileName: string;
  onClose: () => void;
}

export default function PDFModal({ fileUrl, fileName, onClose }: PDFModalProps) {
  return (
    // Fond sombre (Overlay)
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      
      {/* Conteneur de la modale */}
      <div className="bg-white w-full max-w-5xl h-[85vh] rounded-2xl flex flex-col shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        
        {/* En-tête */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-white">
          <div className="flex items-center gap-3">
            <div className="bg-red-100 p-2 rounded-lg">
              <span className="text-red-600 font-bold text-xs">PDF</span>
            </div>
            <h3 className="font-semibold text-gray-800 truncate max-w-md" title={fileName}>
              {fileName}
            </h3>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Bouton Télécharger */}
            <a 
              href={fileUrl} 
              download={fileName}
              className="p-2 text-gray-500 hover:text-accent hover:bg-accent/10 rounded-lg transition-colors"
              title="Télécharger"
            >
              <Download size={20} />
            </a>
            
            {/* Bouton Ouvrir nouvel onglet */}
            <a 
              href={fileUrl} 
              target="_blank" 
              rel="noreferrer"
              className="p-2 text-gray-500 hover:text-accent hover:bg-accent/10 rounded-lg transition-colors"
              title="Ouvrir dans un nouvel onglet"
            >
              <ExternalLink size={20} />
            </a>

            {/* Séparateur */}
            <div className="h-6 w-px bg-gray-200 mx-2"></div>

            {/* Bouton Fermer */}
            <button 
              onClick={onClose}
              className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              title="Fermer (Échap)"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Corps : Le Viewer PDF */}
        <div className="flex-1 bg-gray-100 relative">
          <iframe 
            src={fileUrl} 
            className="w-full h-full border-none"
            title="PDF Viewer"
          />
        </div>
      </div>
    </div>
  );
}