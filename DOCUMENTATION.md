# Todo Monorepo Documentation

A full-stack TypeScript todo application built with Nx monorepo, React frontend, Express backend, and tRPC for type-safe API communication.

## 🏗️ Architecture

This project uses a monorepo structure managed by Nx with the following applications and libraries:

- **Frontend**: React application with TypeScript
- **Backend**: Express server with TypeScript  
- **Shared**: Common types and tRPC configuration
- **tRPC**: End-to-end type safety between frontend and backend

## 📁 Project Structure

```
todo-monorepo/
├── apps/
│   ├── frontend/          # React frontend application
│   └── backend/           # Express backend application
├── libs/
│   └── shared/            # Shared types and tRPC configuration
├── package.json           # Root package.json with all dependencies
├── nx.json               # Nx workspace configuration
└── tsconfig.base.json    # Base TypeScript configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd todo-monorepo
```

2. Install dependencies:
```bash
npm install
```

### Development

#### Start the Backend Server

```bash
npx nx serve backend
```

The backend will be available at `http://localhost:3333`
- API endpoint: `http://localhost:3333/api`
- tRPC endpoint: `http://localhost:3333/trpc`

#### Start the Frontend Application

```bash
npx nx serve frontend
```

The frontend will be available at `http://localhost:4200`

#### Run Both Applications

```bash
npx nx run-many --target=serve --projects=frontend,backend
```

## 🛠️ Available Scripts

### Build Applications

```bash
# Build frontend
npx nx build frontend

# Build backend
npx nx build backend

# Build all applications
npx nx run-many --target=build --projects=frontend,backend
```

### Testing

```bash
# Test frontend
npx nx test frontend

# Test backend
npx nx test backend

# Test all applications
npx nx run-many --target=test --projects=frontend,backend
```

### Linting

```bash
# Lint frontend
npx nx lint frontend

# Lint backend
npx nx lint backend

# Lint all applications
npx nx run-many --target=lint --projects=frontend,backend
```

## 🔧 Technology Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **tRPC** - Type-safe API client
- **React Query** - Data fetching and caching
- **React Router** - Client-side routing

### Backend
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **tRPC** - Type-safe API server
- **Zod** - Schema validation
- **CORS** - Cross-origin resource sharing

### Development Tools
- **Nx** - Monorepo management
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Jest** - Testing framework
- **Webpack** - Module bundling

## 📡 API Documentation

### tRPC Router

The application uses tRPC for type-safe API communication. The main router is located in `shared/src/lib/app-router.ts`.

#### Todo Operations

All todo operations are available under the `todo` namespace:

##### Get All Todos
```typescript
trpc.todo.getAll.useQuery()
```

##### Get Todo by ID
```typescript
trpc.todo.getById.useQuery({ id: string })
```

##### Create Todo
```typescript
trpc.todo.create.useMutation({
  input: {
    title: string,
    description?: string
  }
})
```

##### Update Todo
```typescript
trpc.todo.update.useMutation({
  input: {
    id: string,
    title?: string,
    description?: string,
    completed?: boolean
  }
})
```

##### Delete Todo
```typescript
trpc.todo.delete.useMutation({
  input: { id: string }
})
```

##### Toggle Todo Completion
```typescript
trpc.todo.toggle.useMutation({
  input: { id: string }
})
```

## 🎨 Features

### Todo Management
- ✅ Create new todos with title and optional description
- ✅ View all todos in a clean, organized list
- ✅ Edit existing todos inline
- ✅ Mark todos as complete/incomplete
- ✅ Delete todos with confirmation
- ✅ Real-time updates using React Query

### User Experience
- 🎨 Modern, responsive design
- ⚡ Fast, type-safe API communication
- 🔄 Optimistic updates
- 📱 Mobile-friendly interface
- 🎯 Intuitive user interface

## 🏗️ Development Guidelines

### Adding New Features

1. **Define Types**: Add new types to `shared/src/lib/types.ts`
2. **Create tRPC Procedures**: Add new procedures to `shared/src/lib/todo-router.ts`
3. **Update Frontend**: Use the new procedures in React components
4. **Test**: Write tests for new functionality

### Code Style

- Use TypeScript for all new code
- Follow ESLint and Prettier configurations
- Write meaningful commit messages
- Add JSDoc comments for complex functions

### File Naming Conventions

- Components: PascalCase (e.g., `TodoItem.tsx`)
- Utilities: camelCase (e.g., `trpc.ts`)
- Types: PascalCase (e.g., `types.ts`)

## 🧪 Testing

The project includes Jest for unit testing. Test files should be placed alongside the code they test with a `.spec.ts` or `.test.ts` extension.

### Running Tests

```bash
# Run all tests
npx nx run-many --target=test

# Run tests for specific project
npx nx test frontend
npx nx test backend
```

## 🚀 Deployment

### Building for Production

```bash
# Build all applications
npx nx run-many --target=build --projects=frontend,backend --configuration=production
```

### Environment Variables

Create environment files for different environments:

- `.env.development` - Development environment
- `.env.production` - Production environment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Troubleshooting

### Common Issues

1. **Port already in use**: Change the port in the respective `project.json` files
2. **Type errors**: Ensure all dependencies are installed and TypeScript is properly configured
3. **CORS issues**: Check that the backend CORS configuration allows the frontend origin

### Getting Help

- Check the [Nx documentation](https://nx.dev)
- Review the [tRPC documentation](https://trpc.io)
- Open an issue in the repository

## 🔮 Future Enhancements

- [ ] User authentication and authorization
- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] Real-time updates with WebSockets
- [ ] Todo categories and tags
- [ ] Due dates and reminders
- [ ] File attachments
- [ ] Search and filtering
- [ ] Dark mode theme
- [ ] PWA support
- [ ] Unit and integration tests
