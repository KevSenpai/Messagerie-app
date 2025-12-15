import { useEffect, useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { io, Socket } from 'socket.io-client';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import MessageArea from '../components/MessageArea';
import PDFModal from '../components/PDFModal';
import VideoCallModal from '../components/VideoCallModal'; // <--- Import

interface Message {
  user: string;
  text?: string;
  fileUrl?: string;
  fileName?: string;
  isMine: boolean;
  timestamp: number;
  type: 'text' | 'file';
}

export default function Chat() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  
  // Modale PDF
  const [selectedPdf, setSelectedPdf] = useState<{url: string, name: string} | null>(null);
  
  // Modale VIDÉO
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [receivingCall, setReceivingCall] = useState(false);
  const [callerSignal, setCallerSignal] = useState(null);

  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    const socket = io('http://localhost:5001');
    socketRef.current = socket;

    socket.on('connect', () => setIsConnected(true));
    socket.on('disconnect', () => setIsConnected(false));

    socket.on('receive_message', (data: any) => {
      setMessages((prev) => [...prev, { ...data, isMine: data.user === user?.pseudo }]);
    });

    // --- ÉCOUTEURS VIDÉO ---
    socket.on("callUser", (data: any) => {
      setReceivingCall(true);
      setCallerSignal(data.signal);
      setIsVideoModalOpen(true); // Ouvre la modale en mode réception
    });

    socket.on("callEnded", () => {
      setIsVideoModalOpen(false);
      setReceivingCall(false);
    });

    return () => {
      socket.disconnect();
    };
  }, [user]);

  const handleSendMessage = (text: string) => {
    if (socketRef.current) {
      socketRef.current.emit('send_message', {
        user: user?.pseudo,
        text: text,
        type: 'text',
        timestamp: Date.now()
      });
    }
  };

  const handleSendFile = async (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    try {
      const response = await axios.post('http://localhost:5001/api/files/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (socketRef.current) {
        socketRef.current.emit('send_message', {
          user: user?.pseudo,
          fileUrl: response.data.fileUrl,
          fileName: response.data.filename,
          type: 'file',
          timestamp: Date.now()
        });
      }
    } catch (error) {
      console.error("Erreur upload", error);
    }
  };

  return (
    <div className="flex h-screen bg-primary overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col relative">
        {!isConnected && (
          <div className="absolute top-4 right-4 bg-status-error text-white text-xs px-2 py-1 rounded shadow z-50">Déconnecté</div>
        )}

        <MessageArea 
          messages={messages} 
          onSendMessage={handleSendMessage}
          onSendFile={handleSendFile}
          onFileClick={(url, name) => setSelectedPdf({ url, name })}
          onVideoCall={() => {
            setReceivingCall(false); // On est l'appelant
            setIsVideoModalOpen(true);
          }}
        />
      </div>

      {selectedPdf && (
        <PDFModal fileUrl={selectedPdf.url} fileName={selectedPdf.name} onClose={() => setSelectedPdf(null)} />
      )}

      {/* MODALE VIDÉO */}
      {isVideoModalOpen && socketRef.current && (
        <VideoCallModal 
          socket={socketRef.current}
          user={user}
          callerSignal={callerSignal}
          isIncomingCall={receivingCall}
          onClose={() => setIsVideoModalOpen(false)}
        />
      )}
    </div>
  );
}