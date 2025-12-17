# Taskify Backend

NestJS backend with MongoDB, JWT authentication, and RBAC.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Update `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/taskify
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d
PORT=3000
```

### 3. Start MongoDB
```bash
# Windows
net start MongoDB

# macOS/Linux
brew services start mongodb-community
```

### 4. Run Development Server
```bash
npm run start:dev
```

Server runs at: `http://localhost:3000`

## 📚 API Documentation

### Auth Endpoints
- `POST /auth/register` - Register user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user

### Task Endpoints
- `POST /tasks` - Create task (USER)
- `GET /tasks` - Get tasks
- `GET /tasks/:id` - Get task by ID
- `PATCH /tasks/:id` - Update task (USER, own)
- `PATCH /tasks/:id/toggle` - Toggle complete (USER, own)
- `DELETE /tasks/:id` - Delete task (ADMIN)

## 🔒 RBAC Rules

| Action | USER | ADMIN |
|--------|------|-------|
| Create Task | ✅ | ❌ |
| Edit Task | ✅ (own) | ❌ |
| Mark Complete | ✅ (own) | ❌ |
| Delete Task | ❌ | ✅ |
| View Tasks | Own | All |

## 🏗️ Project Structure

```
backend/
├── src/
│   ├── auth/              # Authentication
│   ├── users/             # User management
│   ├── tasks/             # Task management
│   ├── common/            # Shared (guards, decorators, enums)
│   ├── app.module.ts
│   └── main.ts
├── package.json
└── tsconfig.json
```

## 🛠️ Available Scripts

- `npm run start` - Start server
- `npm run start:dev` - Start with watch mode
- `npm run build` - Build for production
- `npm run start:prod` - Start production server

