const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

// Configuration du stockage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Dossier de destination (à la racine du conteneur)
  },
  filename: (req, file, cb) => {
    // Nom unique : timestamp + extension originale
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

// Filtre pour n'accepter que les PDF
const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Seuls les fichiers PDF sont autorisés !'), false);
  }
};

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 25 * 1024 * 1024 }, // Limite 25 Mo
  fileFilter: fileFilter
});

// Route POST /api/files/upload
router.post('/upload', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).send('Aucun fichier uploadé.');
  }
  
  // On renvoie l'URL du fichier au frontend
  const fileUrl = `http://localhost:5001/uploads/${req.file.filename}`;
  
  res.json({
    message: 'Fichier uploadé avec succès',
    fileUrl: fileUrl,
    filename: req.file.originalname,
    size: req.file.size
  });
});

module.exports = router;