import { useEffect, useRef, useState } from 'react';
import Peer from 'simple-peer';
import { PhoneOff, Mic, MicOff, Video, VideoOff } from 'lucide-react';

interface VideoCallModalProps {
  socket: any;
  user: any;
  callerSignal?: any;
  isIncomingCall: boolean;
  onClose: () => void;
}

export default function VideoCallModal({ socket, user, callerSignal, isIncomingCall, onClose }: VideoCallModalProps) {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [callAccepted, setCallAccepted] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);

  const myVideo = useRef<HTMLVideoElement>(null);
  const userVideo = useRef<HTMLVideoElement>(null);
  const connectionRef = useRef<Peer.Instance | null>(null);

  // 1. Démarrage Caméra (Indépendant de l'appel)
  useEffect(() => {
    console.log("🎥 Tentative d'accès caméra...");
    
    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      .then((currentStream) => {
        console.log("✅ Caméra active !");
        setStream(currentStream);
        
        // Attacher le flux à ma vidéo locale immédiatement
        if (myVideo.current) {
          myVideo.current.srcObject = currentStream;
        }
      })
      .catch(err => {
        console.error("❌ Erreur Webcam:", err);
        alert("Impossible d'accéder à la caméra");
        onClose();
      });

    // Nettoyage à la fermeture SEULEMENT
    return () => {
      console.log("🧹 Nettoyage du composant Vidéo");
      socket.off("callAccepted");
      socket.off("callEnded");
      // On ne coupe pas le stream ici pour éviter le clignotement en dev, 
      // mais en prod il faudrait le faire.
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 2. Gestion de l'appel (Une fois que le stream est là)
  useEffect(() => {
    if (!stream) return; // On attend que la caméra soit prête

    console.log("📞 Stream prêt, initialisation Peer...");

    // Si on est l'appelant (pas d'appel entrant)
    if (!isIncomingCall) {
      const peer = new Peer({
        initiator: true,
        trickle: false,
        stream: stream,
      });

      peer.on("signal", (data) => {
        socket.emit("callUser", {
          userToCall: "all",
          signalData: data,
          from: user.pseudo,
          name: user.pseudo,
        });
      });

      peer.on("stream", (remoteStream) => {
        if (userVideo.current) userVideo.current.srcObject = remoteStream;
      });

      socket.on("callAccepted", (signal: any) => {
        setCallAccepted(true);
        peer.signal(signal);
      });

      connectionRef.current = peer;
    }

    socket.on("callEnded", () => {
      onClose();
    });

  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stream]); // Se déclenche quand 'stream' change

  // --- Fonctions ---

  const answerCall = () => {
    setCallAccepted(true);
    const peer = new Peer({
      initiator: false,
      trickle: false,
      stream: stream!,
    });

    peer.on("signal", (data) => {
      socket.emit("answerCall", { signal: data, to: "all" });
    });

    peer.on("stream", (remoteStream) => {
      if (userVideo.current) userVideo.current.srcObject = remoteStream;
    });

    peer.signal(callerSignal);
    connectionRef.current = peer;
  };

  const leaveCall = () => {
    socket.emit("endCall");
    // Arrêt propre du flux
    if(stream) stream.getTracks().forEach(track => track.stop());
    if(connectionRef.current) connectionRef.current.destroy();
    onClose();
  };

  const toggleMic = () => {
    if (stream) {
      stream.getAudioTracks()[0].enabled = !micOn;
      setMicOn(!micOn);
    }
  };

  const toggleCam = () => {
    if (stream) {
      stream.getVideoTracks()[0].enabled = !camOn;
      setCamOn(!camOn);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] bg-black/95 flex flex-col items-center justify-center p-4">
      <div className="flex flex-col md:flex-row gap-4 w-full max-w-6xl h-full md:h-3/4 items-center justify-center">
        
        {/* MA VIDÉO LOCALE */}
        <div className="relative bg-gray-800 rounded-2xl overflow-hidden aspect-video w-full md:w-1/3 border border-gray-700">
          {/* muted est CRUCIAL pour éviter l'écho local */}
          <video playsInline muted ref={myVideo} autoPlay className="w-full h-full object-cover scale-x-[-1]" />
          <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded">Moi</div>
        </div>

        {/* VIDÉO DISTANTE */}
        <div className="relative bg-gray-800 rounded-2xl overflow-hidden aspect-video w-full md:w-2/3 border-2 border-accent shadow-2xl flex items-center justify-center">
          {callAccepted && !isIncomingCall ? (
            <video playsInline ref={userVideo} autoPlay className="w-full h-full object-cover" />
          ) : callAccepted && isIncomingCall ? (
             <video playsInline ref={userVideo} autoPlay className="w-full h-full object-cover" />
          ) : (
            <div className="text-center text-white animate-pulse">
              <div className="text-4xl mb-4">📞</div>
              <h2 className="text-2xl font-bold">
                {isIncomingCall ? "Appel Entrant..." : "Appel en cours..."}
              </h2>
              {isIncomingCall && (
                <button onClick={answerCall} className="mt-6 bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-full font-bold shadow-lg transition-all transform hover:scale-105">
                  Décrocher
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="mt-8 flex items-center gap-6 bg-gray-800/80 p-4 rounded-full border border-white/10 backdrop-blur-md">
        <button onClick={toggleMic} className={`p-4 rounded-full ${micOn ? 'bg-gray-600 hover:bg-gray-500' : 'bg-red-500 hover:bg-red-600'} text-white transition-all`}>{micOn ? <Mic /> : <MicOff />}</button>
        <button onClick={leaveCall} className="p-4 rounded-full bg-red-600 hover:bg-red-700 text-white transition-all transform hover:scale-110 shadow-lg shadow-red-600/30"><PhoneOff size={28} /></button>
        <button onClick={toggleCam} className={`p-4 rounded-full ${camOn ? 'bg-gray-600 hover:bg-gray-500' : 'bg-red-500 hover:bg-red-600'} text-white transition-all`}>{camOn ? <Video /> : <VideoOff />}</button>
      </div>
    </div>
  );
}