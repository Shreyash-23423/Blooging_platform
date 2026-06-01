# Blogging Platform — Frontend

This repository contains the **React-based single-page application** for the Blogging Platform.
The UI allows users to register/login, create and manage posts, follow other users, and leave comments.

---

## 🚀 Getting Started

### Prerequisites
- Node.js v16+ (LTS recommended)
- npm or yarn
- Backend service running at `http://localhost:5000` (see the `backend` folder)

### Setup
```bash
cd frontend
npm install          # or `yarn install`
```

### Development
```bash
npm run dev          # start development server (Vite)
```

The app will be available at `http://localhost:3000` by default. It assumes the backend API
is reachable at `http://localhost:5000/api`.

### Build for production
```bash
npm run build
```

Your production-ready files will be generated in the `dist` directory.

### Other useful commands
- `npm run lint` – run ESLint for code quality
- `npm run format` – format with Prettier (if configured)

---

## 🧱 Project Structure

```
frontend/
├─ src/
│  ├─ api.js              # Axios instance & API helpers
│  ├─ App.jsx             # Root component
│  ├─ main.jsx            # Entry point
│  ├─ styles.css          # Global styles
│  ├─ components/         # Reusable UI components
│  ├─ pages/              # Route-connected page components
│  └─ utils/              # Helper functions (auth, follow, etc.)
└─ public/                # Static assets (if any)
```

---

## 📁 Backend Integration
Make sure the backend is running and that the `API_BASE_URL` in `src/api.js`
points to the correct address. The frontend components rely on the auth context
and protected routes defined in `ProtectedRoute.jsx`.

---

## 📦 Dependencies
- React 18
- React Router
- Axios
- Vite

(See `package.json` for full list.)

---

## 👨‍💻 Contributing
Feel free to open issues or submit pull requests. Follow standard git
workflow: fork, create branch, commit, and open PR.

---

