// src/pages/Login.tsx
import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext'; // On importe notre cerveau
import { useNavigate, Link } from 'react-router-dom';
import { LogIn, Mail, Lock, Loader2 } from 'lucide-react';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const { login } = useAuth(); // On récupère la fonction login du contexte
  const navigate = useNavigate(); // Pour changer de page

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Appel au Backend
      const response = await axios.post('http://localhost:5001/api/auth/login', formData);
      
      // Si succès : on informe le contexte et on redirige vers le Chat
      const { user, tokens } = response.data;
      login(tokens.accessToken, user);
      
      navigate('/chat'); // Redirection immédiate
    } catch (err: any) {
      setError(err.response?.data?.message || "Erreur de connexion");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-primary flex items-center justify-center p-4">
      <div className="bg-secondary p-8 rounded-2xl shadow-xl w-full max-w-md border border-subtle">
        
        <div className="text-center mb-8">
          <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <LogIn className="w-8 h-8 text-accent" />
          </div>
          <h1 className="text-2xl font-bold text-text-primary">Bon retour !</h1>
          <p className="text-text-secondary mt-2">Connectez-vous pour continuer</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-status-error/10 text-status-error rounded-lg text-sm font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-3 top-3 w-5 h-5 text-text-secondary" />
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="Votre email"
              required
              className="w-full pl-10 pr-4 py-3 bg-primary border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 w-5 h-5 text-text-secondary" />
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              placeholder="Votre mot de passe"
              required
              className="w-full pl-10 pr-4 py-3 bg-primary border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-accent hover:bg-accent-hover text-white font-semibold py-3 rounded-xl transition-colors flex items-center justify-center"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Se connecter"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-text-secondary">
          Pas encore de compte ?{' '}
          <Link to="/register" className="text-accent font-semibold hover:underline">
            S'inscrire
          </Link>
        </div>
      </div>
    </div>
  );
}