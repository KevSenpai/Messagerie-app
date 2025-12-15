// src/pages/Register.tsx
import { useState } from 'react';
import axios from 'axios';
import { MessageSquare, User, Mail, Lock, Loader2 } from 'lucide-react';

export default function Register() {
  // États pour stocker les données du formulaire
  const [formData, setFormData] = useState({
    email: '',
    pseudo: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Gestion des changements dans les champs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Soumission du formulaire
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // 🚀 APPEL AU BACKEND (Port 5001)
      const response = await axios.post('http://localhost:5001/api/auth/register', formData);
      
      console.log('Succès:', response.data);
      setSuccess(true);
      // Ici, on redirigera plus tard vers le Chat
    } catch (err: any) {
      console.error('Erreur:', err);
      // Gestion des erreurs (ex: Email déjà pris)
      setError(err.response?.data?.message || "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center p-4">
      <div className="bg-secondary p-8 rounded-2xl shadow-xl w-full max-w-md border border-subtle">
        
        {/* En-tête avec Logo */}
        <div className="text-center mb-8">
          <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="w-8 h-8 text-accent" />
          </div>
          <h1 className="text-2xl font-bold text-text-primary">Créer un compte</h1>
          <p className="text-text-secondary mt-2">Rejoignez WaveChat aujourd'hui</p>
        </div>

        {/* Message d'erreur ou succès */}
        {error && (
          <div className="mb-4 p-3 bg-status-error/10 text-status-error rounded-lg text-sm font-medium">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 p-3 bg-status-online/10 text-status-online rounded-lg text-sm font-medium">
            Compte créé avec succès ! 🎉
          </div>
        )}

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Champ Email */}
          <div className="relative">
            <Mail className="absolute left-3 top-3 w-5 h-5 text-text-secondary" />
            <input
              type="email"
              name="email"
              placeholder="Votre email"
              required
              className="w-full pl-10 pr-4 py-3 bg-primary border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all text-text-primary placeholder:text-text-secondary/50"
              onChange={handleChange}
            />
          </div>

          {/* Champ Pseudo */}
          <div className="relative">
            <User className="absolute left-3 top-3 w-5 h-5 text-text-secondary" />
            <input
              type="text"
              name="pseudo"
              placeholder="Votre pseudo (ex: Neo)"
              required
              minLength={3}
              className="w-full pl-10 pr-4 py-3 bg-primary border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all text-text-primary placeholder:text-text-secondary/50"
              onChange={handleChange}
            />
          </div>

          {/* Champ Mot de Passe */}
          <div className="relative">
            <Lock className="absolute left-3 top-3 w-5 h-5 text-text-secondary" />
            <input
              type="password"
              name="password"
              placeholder="Mot de passe secret"
              required
              minLength={6}
              className="w-full pl-10 pr-4 py-3 bg-primary border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all text-text-primary placeholder:text-text-secondary/50"
              onChange={handleChange}
            />
          </div>

          {/* Bouton d'action */}
          <button
            type="submit"
            disabled={loading || success}
            className="w-full bg-accent hover:bg-accent-hover text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "S'inscrire"}
          </button>
        </form>

      </div>
    </div>
  );
}