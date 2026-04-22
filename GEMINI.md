# Documentation Projet : EduConnect AI (Next.js 16)

## 🎯 Vision du Projet
Une plateforme d'apprentissage collaborative permettant aux élèves d'accéder aux ressources pédagogiques, de débattre et d'interagir avec une IA via un système de gamification.

## 🛠 Stack Technique
- **Framework:** Next.js 16 (App Router)
- **Langage:** TypeScript
- **Auth:** Clerk ou NextAuth.js
- **Base de données:** Prisma + PostgreSQL (ou MongoDB)
- **IA:** Google Gemini Pro API
- **Styling:** Tailwind CSS + Shadcn/UI
- **Temps Réel:** Pusher ou Socket.io (pour les groupes de discussion)

## 🚀 Fonctionnalités Clés
1. **Gestion des Cours :** Dashboard avec accès aux PDF/Vidéos et exercices.
2. **Flux d'Actualité :** Tendances des sujets discutés en classe (basé sur l'activité).
3. **Espaces de Discussion :** - Un salon général.
   - Système de création de "Mini-groupes" de travail.
4. **Chatbot IA (Gemini) :**
   - Intégration de l'API Key.
   - **Système de Points :** Chaque question coûte X points. Les points se rechargent via la complétion d'exercices ou quotidiennement.

## 🗂 Structure des Données (Schema)
- `User`: id, email, role (student/teacher), points.
- `Course`: id, title, content, exercises[].
- `Message`: id, content, userId, groupId.
- `Group`: id, name, members[], isPrivate.

## 🔐 Sécurité & Règles
- Seuls les élèves authentifiés accèdent au Chatbot.
- Validation côté serveur pour le débit de points avant l'appel API Gemini.