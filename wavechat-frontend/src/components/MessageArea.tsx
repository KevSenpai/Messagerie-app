import { Send, Paperclip, Smile, FileText, Download, Video } from 'lucide-react'; // Ajout import Video
import { useState, useRef } from 'react';

interface Message {
  user: string;
  text?: string;
  fileUrl?: string;
  fileName?: string;
  isMine: boolean;
  timestamp: number;
  type: 'text' | 'file';
}

interface MessageAreaProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  onSendFile: (file: File) => void;
  onFileClick: (url: string, name: string) => void;
  onVideoCall: () => void; // <--- NOUVELLE PROP
}

export default function MessageArea({ messages, onSendMessage, onSendFile, onFileClick, onVideoCall }: MessageAreaProps) {
  const [text, setText] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSendMessage(text);
    setText('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onSendFile(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-primary">
      {/* Header */}
      <div className="p-4 bg-secondary border-b border-subtle flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-bold">G</div>
          <h2 className="font-bold">Groupe de discussion</h2>
        </div>
        
        {/* BOUTON APPEL VIDÉO */}
        <button 
          onClick={onVideoCall}
          className="p-2 bg-accent/10 text-accent hover:bg-accent hover:text-white rounded-full transition-all"
          title="Lancer un appel vidéo"
        >
          <Video size={20} />
        </button>
      </div>

      {/* Zone Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.isMine ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[70%] p-3 rounded-2xl text-sm shadow-sm ${
              msg.isMine ? 'bg-accent text-white rounded-tr-none' : 'bg-secondary text-text-primary rounded-tl-none border border-subtle'
            }`}>
              <p className="font-bold text-[10px] opacity-70 mb-1">{msg.user}</p>
              {msg.type === 'text' ? (
                <p>{msg.text}</p>
              ) : (
                <div 
                  onClick={() => msg.fileUrl && onFileClick(msg.fileUrl, msg.fileName || 'Document')}
                  className="flex items-center gap-3 bg-black/10 p-2 rounded-lg cursor-pointer hover:bg-black/20 transition-colors"
                >
                  <div className="bg-white/20 p-2 rounded"><FileText size={24} /></div>
                  <div className="flex-1 overflow-hidden">
                    <p className="font-bold truncate">{msg.fileName}</p>
                    <p className="text-xs opacity-80">Document PDF</p>
                  </div>
                  <a href={msg.fileUrl} onClick={(e) => e.stopPropagation()} download className="p-2 hover:bg-white/20 rounded-full transition-colors"><Download size={20} /></a>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSend} className="p-4 bg-secondary border-t border-subtle flex items-center gap-3">
        <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="application/pdf" className="hidden" />
        <button type="button" onClick={() => fileInputRef.current?.click()} className="p-2 text-text-secondary hover:text-accent transition-colors"><Paperclip size={24} /></button>
        <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder="Écrivez votre message..." className="flex-1 bg-primary px-4 py-3 rounded-2xl focus:outline-none border border-transparent focus:border-accent/30" />
        <button type="button" className="p-2 text-text-secondary hover:text-accent transition-colors"><Smile size={24} /></button>
        <button type="submit" className="p-3 bg-accent text-white rounded-xl hover:bg-accent-hover transition-colors shadow-lg shadow-accent/20"><Send size={20} /></button>
      </form>
    </div>
  );
}