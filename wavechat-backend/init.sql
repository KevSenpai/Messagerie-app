-- init.sql

-- Activation de l'extension pour les UUID
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Création de la table Utilisateurs
CREATE TABLE IF NOT EXISTS Utilisateurs (
    user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    display_name VARCHAR(50) NOT NULL,
    pseudo VARCHAR(20) UNIQUE NOT NULL,
    bio VARCHAR(160),
    profile_picture_url VARCHAR(255),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index pour la recherche rapide
CREATE INDEX IF NOT EXISTS idx_utilisateurs_pseudo ON Utilisateurs(pseudo);