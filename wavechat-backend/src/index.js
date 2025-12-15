require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

require('./config/db');
const authRoutes = require('./routes/authRoutes');
const fileRoutes = require('./routes/fileRoutes');
const path = require('path');
const fs = require('fs');

const app = express();

// Configuration des dossiers
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir);
}

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(uploadDir));

app.use('/api/auth', authRoutes);
app.use('/api/files', fileRoutes);

app.get('/', (req, res) => {
  res.send('API WaveChat est en ligne !');
});

// --- SOCKET.IO & WEBRTC ---
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

io.on('connection', (socket) => {
  console.log(`⚡ Utilisateur connecté : ${socket.id}`);

  // Messagerie classique
  socket.on('send_message', (data) => {
    io.emit('receive_message', data);
  });

  // --- WEBRTC SIGNALING (NOUVEAU) ---
  
  // 1. Quelqu'un appelle
  socket.on("callUser", (data) => {
    // data = { userToCall, signalData, from, name }
    // On broadcast à tout le monde (dans une vraie app, on ciblerait un ID précis)
    socket.broadcast.emit("callUser", { 
      signal: data.signalData, 
      from: data.from, 
      name: data.name 
    });
  });

  // 2. Quelqu'un répond
  socket.on("answerCall", (data) => {
    socket.broadcast.emit("callAccepted", data.signal);
  });

  // 3. Fin d'appel
  socket.on("endCall", () => {
    socket.broadcast.emit("callEnded");
  });

  socket.on('disconnect', () => {
    console.log(`❌ Déconnexion : ${socket.id}`);
    socket.broadcast.emit("callEnded"); // Coupe l'appel si déconnexion
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});