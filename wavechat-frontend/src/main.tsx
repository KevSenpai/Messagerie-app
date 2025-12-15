// src/main.tsx
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

// Notez l'absence de <React.StrictMode>
ReactDOM.createRoot(document.getElementById('root')!).render(
    <App />
)