# Taskify Frontend

React frontend with Vite, Tailwind CSS, and dark mode.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Frontend runs at: `http://localhost:5173`

## 🎨 Features

- ⚡ **Vite** - Lightning fast HMR
- ⚛️ **React 18** - Latest React features
- 🎨 **Tailwind CSS** - Utility-first styling
- 🌗 **Dark Mode** - Persistent theme switching
- 🔐 **JWT Auth** - Token-based authentication
- 🎯 **React Router** - Client-side routing
- 📱 **Responsive** - Mobile-first design

## 🏗️ Project Structure

```
frontend/
├── src/
│   ├── components/        # Reusable components
│   │   ├── Layout.jsx
│   │   ├── TaskCard.jsx
│   │   └── TaskForm.jsx
│   ├── context/           # React Context
│   │   ├── AuthContext.jsx
│   │   └── ThemeContext.jsx
│   ├── pages/             # Page components
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Dashboard.jsx
│   ├── services/          # API services
│   │   └── api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

## 🛠️ Available Scripts

- `npm run dev` - Start dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🎨 Customization

### Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: { /* your colors */ }
    }
  }
}
```

### API URL
Edit `src/services/api.js`:
```javascript
baseURL: 'http://localhost:3000'
```

