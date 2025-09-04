# Quick Start Guide

## 🚀 Getting Started in 5 Minutes

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Backend

```bash
npx nx serve backend
```

The backend will start on `http://localhost:3333`

### 3. Start the Frontend (in a new terminal)

```bash
npx nx serve frontend
```

The frontend will start on `http://localhost:4200`

### 4. Open Your Browser

Navigate to `http://localhost:4200` to see the todo application in action!

## 🎯 What You Can Do

- ✅ Create new todos
- ✅ Edit existing todos
- ✅ Mark todos as complete/incomplete
- ✅ Delete todos
- ✅ All changes are automatically saved

## 🛠️ Development Commands

```bash
# Build both applications
npx nx run-many --target=build --projects=frontend,backend

# Test both applications
npx nx run-many --target=test --projects=frontend,backend

# Lint both applications
npx nx run-many --target=lint --projects=frontend,backend
```

## 📁 Key Files

- `apps/frontend/src/components/` - React components
- `apps/backend/src/main.ts` - Express server setup
- `libs/shared/src/lib/` - Shared types and tRPC configuration
- `libs/shared/src/lib/todo-router.ts` - Todo API endpoints

## 🔧 Technology Stack

- **Frontend**: React + TypeScript + tRPC
- **Backend**: Express + TypeScript + tRPC
- **Monorepo**: Nx
- **Styling**: CSS (no framework dependencies)

## 📖 Full Documentation

See `DOCUMENTATION.md` for comprehensive documentation including:
- Detailed API documentation
- Development guidelines
- Deployment instructions
- Troubleshooting guide
