# Utilisation d'une version légère de Node (Alpine Linux)
FROM node:18-alpine

# Définition du répertoire de travail dans le conteneur
WORKDIR /app

# Copie des fichiers de dépendances
COPY package*.json ./

# Installation des dépendances
RUN npm install

# Copie du reste du code source
COPY . .

# Exposition du port utilisé par Express
EXPOSE 5000

# Commande de démarrage en mode développement (avec nodemon)
CMD ["npm", "run", "dev"]