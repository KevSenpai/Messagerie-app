import { User, MessageSquare, Search } from 'lucide-react';

export default function Sidebar() {
  return (
    <div className="w-80 bg-secondary border-r border-subtle flex flex-col h-full">
      <div className="p-4 border-b border-subtle">
        <div className="flex items-center gap-2 mb-4">
          <MessageSquare className="text-accent" />
          <h2 className="font-bold text-lg">Conversations</h2>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-2.5 text-text-secondary" size={18} />
          <input 
            type="text" 
            placeholder="Rechercher..." 
            className="w-full bg-primary pl-10 pr-4 py-2 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        {/* Liste factice pour l'instant */}
        <div className="flex items-center gap-3 p-3 hover:bg-primary rounded-xl cursor-pointer transition-colors bg-accent/5">
          <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center text-accent font-bold">
            GR
          </div>
          <div className="flex-1 overflow-hidden">
            <h3 className="font-semibold text-sm">Groupe de test</h3>
            <p className="text-xs text-text-secondary truncate">Dernier message ici...</p>
          </div>
        </div>
      </div>
    </div>
  );
}