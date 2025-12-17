# Taskify – Full-Stack Task Management App with RBAC

A modern, production-ready task management application featuring role-based access control (RBAC), dark mode, and a beautiful UI. Built with NestJS, MongoDB, React, and Tailwind CSS.

## 🌟 Features

### 🔐 Authentication & RBAC

- JWT-based authentication
- Two roles: **USER** and **ADMIN**
- Role-specific permissions enforced at both backend and frontend
- Secure password hashing with bcrypt

### 👤 USER Role Permissions

- ✅ Create tasks
- ✅ Edit their own tasks
- ✅ Mark tasks as completed/uncompleted
- ✅ View their own tasks

### 🛡️ ADMIN Role Permissions

- ✅ View all tasks (from all users)
- ✅ Delete any task
- ❌ Cannot create or edit tasks

### 📝 Task Management

- Create, read, update, and delete tasks
- Task properties:
  - Title and description
  - Due date with date picker
  - Completion status
  - Owner tracking
- Filter tasks by status (all, pending, completed, overdue)
- Overdue task highlighting
- Real-time task status updates

### 🎨 UI/UX Features

- Beautiful, modern UI with Tailwind CSS
- 🌗 Dark mode with localStorage persistence
- Responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- Color-coded task cards based on due date
- Visual indicators for overdue and due-soon tasks

## 🧰 Tech Stack

### Backend

- **NestJS** - Progressive Node.js framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **Passport** - Authentication middleware
- **bcrypt** - Password hashing
- **class-validator** - Request validation

### Frontend

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework
- **jwt-decode** - JWT token decoding
- **date-fns** - Date utility library

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MongoDB** (v6 or higher)
  - You can use MongoDB locally or MongoDB Atlas (cloud)

## 🚀 Quick Start

### 1. Clone the Repository

```bash
cd task-management
```

### 2. Set Up MongoDB

#### Option A: Local MongoDB

Make sure MongoDB is running on your machine:

```bash
# On Windows (if MongoDB is installed as a service)
net start MongoDB

# On macOS/Linux
brew services start mongodb-community
# or
sudo systemctl start mongod
```

#### Option B: MongoDB Atlas (Cloud)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Update the `MONGODB_URI` in `backend/.env`

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Configure Backend Environment

The `.env` file is already created in `backend/.env`. Update if needed:

```env
MONGODB_URI=mongodb://localhost:27017/taskify
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d
PORT=3000
```

### 5. Start Backend Server

```bash
npm run start:dev
```

The backend will be running at `http://localhost:3000`

### 6. Install Frontend Dependencies

Open a new terminal:

```bash
cd frontend
npm install
```

### 7. Start Frontend Development Server

```bash
npm run dev
```

The frontend will be running at `http://localhost:5173`

## 🎯 Usage

### 1. Register an Account

1. Navigate to `http://localhost:5173`
2. Click "Register"
3. Fill in your details:
   - Name
   - Email
   - Password (min 6 characters)
   - **Role** (USER or ADMIN)
4. Click "Register"

### 2. Login

1. Enter your email and password
2. Click "Login"

### 3. As a USER

- **Create Task**: Click "+ Create Task" button
  - Enter title, description, and due date
  - Click "Create"
- **Edit Task**: Click "✎ Edit" on any task card
  - Modify fields as needed
  - Click "Update"
- **Complete Task**: Click "✓ Complete" to mark as done
- **Undo Completion**: Click "↶ Undo" to revert
- **Filter Tasks**: Use tabs (All, Pending, Completed, Overdue)

### 4. As an ADMIN

- View all tasks from all users
- Click "🗑️ Delete" to remove any task
- Cannot create or edit tasks

### 5. Dark Mode

- Click the 🌙/☀️ button in the header to toggle dark mode
- Your preference is saved automatically

## 🏗️ Project Structure

```
task-management/
├── backend/                    # NestJS Backend
│   ├── src/
│   │   ├── auth/              # Authentication module
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.module.ts
│   │   │   ├── dto/           # Data transfer objects
│   │   │   └── strategies/    # Passport strategies
│   │   ├── users/             # Users module
│   │   │   ├── users.service.ts
│   │   │   ├── users.module.ts
│   │   │   └── schemas/       # User schema
│   │   ├── tasks/             # Tasks module
│   │   │   ├── tasks.controller.ts
│   │   │   ├── tasks.service.ts
│   │   │   ├── tasks.module.ts
│   │   │   ├── dto/           # Task DTOs
│   │   │   └── schemas/       # Task schema
│   │   ├── common/            # Shared code
│   │   │   ├── decorators/    # Custom decorators (Roles)
│   │   │   ├── guards/        # Guards (JWT, Roles)
│   │   │   └── enums/         # Enums (Role)
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/                   # React Frontend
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

## 🔒 RBAC Implementation

### Backend (NestJS)

#### Role Enum

```typescript
export enum Role {
  USER = "USER",
  ADMIN = "ADMIN",
}
```

#### Roles Decorator

```typescript
export const Roles = (...roles: Role[]) => SetMetadata("roles", roles);
```

#### Roles Guard

```typescript
@Injectable()
export class RolesGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.get<Role[]>("roles", context.getHandler());
    const user = context.switchToHttp().getRequest().user;
    return roles.includes(user.role);
  }
}
```

#### Controller Usage

```typescript
@Roles(Role.ADMIN)
@Delete(':id')
deleteTask(@Param('id') id: string) {
  return this.taskService.deleteTask(id);
}
```

### Frontend (React)

Role-based UI rendering:

```javascript
const { role } = jwtDecode(token);

{
  role === "USER" && <CreateTaskButton />;
}
{
  role === "ADMIN" && <DeleteButton />;
}
```

## 📊 API Endpoints

### Authentication

- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user (protected)

### Tasks

- `POST /tasks` - Create task (USER only)
- `GET /tasks` - Get tasks (filtered by role)
- `GET /tasks/:id` - Get single task
- `PATCH /tasks/:id` - Update task (USER only, own tasks)
- `PATCH /tasks/:id/toggle` - Toggle completion (USER only, own tasks)
- `DELETE /tasks/:id` - Delete task (ADMIN only)

## 🎨 Color Scheme

### Light Mode

- Primary: Blue (#0ea5e9)
- Background: Gray (#f9fafb)
- Cards: White (#ffffff)

### Dark Mode

- Primary: Light Blue (#38bdf8)
- Background: Dark Gray (#111827)
- Cards: Gray (#1f2937)

## 🧪 Testing the Application

### Test USER Role

1. Register as USER
2. Create multiple tasks with different due dates
3. Edit a task
4. Mark tasks as complete
5. Try filtering tasks
6. Verify you cannot delete tasks

### Test ADMIN Role

1. Register as ADMIN
2. Verify you see all tasks from all users
3. Delete any task
4. Verify you cannot create or edit tasks

### Test Dark Mode

1. Toggle dark mode
2. Refresh the page
3. Verify dark mode persists

## 🔧 Development

### Backend Development

```bash
cd backend
npm run start:dev  # Watch mode
```

### Frontend Development

```bash
cd frontend
npm run dev  # Vite dev server
```

### Build for Production

#### Backend

```bash
cd backend
npm run build
npm run start:prod
```

#### Frontend

```bash
cd frontend
npm run build
npm run preview  # Preview production build
```

## 🐛 Troubleshooting

### MongoDB Connection Error

- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env`
- Verify MongoDB port (default: 27017)

### Port Already in Use

- Backend: Change `PORT` in `backend/.env`
- Frontend: Vite will prompt to use a different port

### CORS Issues

- Verify frontend URL in `backend/src/main.ts`
- Default: `http://localhost:5173`

### JWT Token Errors

- Check `JWT_SECRET` in `.env`
- Ensure token is not expired
- Clear localStorage and login again

## 📄 License

MIT

## 🤝 Contributing

This is a portfolio project, but feel free to fork and customize!

---

**Built for learning**
