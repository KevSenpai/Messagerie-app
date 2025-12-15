
```markdown
# WaveChat - Application de Messagerie Temps Réel Sécurisée

## Vue d'ensemble

WaveChat est une application web de messagerie instantanée qui permet aux utilisateurs d'échanger des messages texte et de partager des fichiers PDF en temps réel, tout en assurant la sécurité des communications et la confidentialité des données.

## Fonctionnalités Clés

*   **Authentification Sécurisée :** Inscription et connexion via email/mot de passe avec hachage Bcrypt et sessions JWT.
*   **Messagerie Instantanée :** Échange de messages texte en temps réel via WebSockets (Socket.io).
*   **Partage de Fichiers PDF :** Upload de fichiers PDF (max. 25 Mo) et affichage direct dans le navigateur.
*   **Appels Vidéo :** Communication vidéo en pair-à-pair (WebRTC).
*   **Interface Utilisateur Moderne :** Design épuré et responsive avec Tailwind CSS.

## Démo en Ligne

*(Si vous déployez l'application sur un serveur public, ajoutez le lien ici).*

## Architecture Technique

L'application est construite sur une architecture Full-Stack JavaScript avec les technologies suivantes :

*   **Frontend :** React (avec TypeScript) + Vite
*   **Backend :** Node.js (avec Express)
*   **Base de Données :** PostgreSQL
*   **Temps Réel :** Socket.io
*   **Streaming Vidéo :** WebRTC (via Simple-Peer)

### Diagramme

```mermaid
graph LR
    A[Navigateur Utilisateur] -- HTTPS/WebSocket --> B(Serveur Backend Node.js);
    B -- Requêtes SQL --> C(Base de Données PostgreSQL);
    B -- Envoi d'événements --> D(Socket.io);
    style A fill:#f9f,stroke:#333,stroke-width:2px
    style B fill:#ccf,stroke:#333,stroke-width:2px
    style C fill:#f9f,stroke:#333,stroke-width:2px
    style D fill:#f9f,stroke:#333,stroke-width:2px
```

## Prérequis

Avant de commencer, assurez-vous d'avoir installé :

*   [Node.js](https://nodejs.org/) (version 18 ou supérieure)
*   [Docker Desktop](https://www.docker.com/products/docker-desktop/)

## Installation et Lancement (5 minutes)

Suivez ces étapes pour lancer l'application en local :

1.  **Clonez le dépôt :**
    ```bash
    git clone [URL de votre dépôt]
    cd wavechat
    ```

2.  **Configurez les variables d'environnement :**
    *   Créez un fichier `.env` à la racine du dossier `wavechat-backend` et renseignez les informations de connexion à votre base de données PostgreSQL (vous pouvez utiliser les valeurs par défaut).
    *   *(Exemple de `.env`)*

    ```
    PORT=5000
    DB_USER=postgres
    DB_PASSWORD=docker
    DB_HOST=postgres
    DB_PORT=5432
    DB_NAME=wavechat
    JWT_ACCESS_SECRET=UnSecretTrèsLongEtAléatoire
    JWT_REFRESH_SECRET=UnAutreSecretTrèsLongEtAléatoire
    JWT_ACCESS_EXPIRES_IN=15m
    JWT_REFRESH_EXPIRES_IN=7d
    ```

3.  **Lancez l'environnement Docker :**
    ```bash
    cd wavechat-backend
    docker-compose up --build
    ```
    *(Attendez que le message `Serveur démarré sur le port 5000` s'affiche dans le terminal).*

4.  **Lancez le Frontend :**
    Ouvrez un **nouveau terminal**, allez dans le dossier `wavechat-frontend` et lancez :
    ```bash
    cd ../wavechat-frontend
    npm install
    npm run dev
    ```

5.  **Ouvrez votre navigateur :**
    L'application sera accessible à l'adresse [http://localhost:5173](http://localhost:5173).

## Guide de Développement

### Arborescence des fichiers

```
wavechat/
├── backend/           # Code du serveur Node.js
│   ├── src/
│   │   ├── index.js   # Point d'entrée principal
│   │   ├── routes/    # Définition des routes API
│   │   ├── models/    # Interaction avec la base de données
│   │   └── config/    # Configuration (BDD, etc.)
│   ├── Dockerfile     # Instructions pour Docker
│   └── docker-compose.yml # Orchestration Docker
├── frontend/          # Code de l'interface React
│   ├── src/
│   │   ├── App.tsx    # Composant racine
│   │   ├── pages/     # Composants pour chaque page
│   │   ├── components/ # Composants réutilisables
│   │   └── context/   # Gestion d'état global (Auth)
│   ├── index.html   # Page HTML principale
│   └── vite.config.ts # Configuration de Vite
└── README.md          # Ce fichier
```

### Technologies Clés

*   **Vite :** Un outil de build ultra-rapide pour React.
*   **Tailwind CSS :** Un framework CSS "utility-first" pour un design rapide et cohérent.
*   **Axios :** Un client HTTP pour faire des requêtes vers le backend.
*   **Socket.io :** Une librairie pour gérer les connexions WebSocket en temps réel.
*   **Simple-Peer :** Une abstraction simple de WebRTC pour les appels vidéo P2P.

### Points d'Attention

*   Le Backend Docker expose le port `5000` en interne, mais le port externe peut être différent (ex: `5001` sur Windows).
*   Le Frontend communique avec le Backend via `http://localhost:5001/api/...`.
*   WebRTC (appels vidéo) nécessite une connexion HTTPS en production (non géré ici).

## Tests

Des tests unitaires et d'intégration sont prévus dans une prochaine version.

## Licence

[MIT](https://opensource.org/license/mit/)

## Contributions

Les contributions sont les bienvenues. N'hésitez pas à soumettre des "Pull Requests" pour améliorer ce projet.

---
