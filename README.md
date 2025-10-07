# NutriQuest — Frontend (Vite + React + TypeScript + Tailwind)

This repository contains a starter frontend implementation for the NutriQuest experience (landing, dashboard, plate builder). It focuses on a futuristic, dynamic UI and is ready to connect to Firebase and nutrition APIs.

Getting started (Windows PowerShell):

1. Install dependencies

```powershell
cd "c:\Users\Shakthi Sri I\Desktop\google_hackathon"
npm install
```

2. Run dev server

```powershell
npm run dev
```

3. Build for production

```powershell
npm run build
npm run preview
```

Next steps / Integration:
- Add Firebase config in `src/firebaseConfig.ts` then initialize Firebase in a small module.
- Wire Google Sign-In and Firestore reads/writes for scores, badges and leaderboard.
- Replace placeholder UI items with dynamic data from APIs (Open Food Facts / Knowledge Graph).
- Optional: add Phaser game scenes and Framer Motion animations for polish.

Deploy: Use Firebase Hosting or Vercel. For Firebase Hosting, follow `firebase init` then `firebase deploy`.
