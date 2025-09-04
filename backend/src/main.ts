import express from 'express';
import cors from 'cors';
import * as path from 'path';
import { createExpressMiddleware } from '@trpc/server/adapters/express';
import { appRouter, createContext } from '@todo-monorepo/shared';

const app = express();

// Enable CORS for frontend
app.use(cors({
  origin: 'http://localhost:4200',
  credentials: true,
}));

app.use('/assets', express.static(path.join(__dirname, 'assets')));

// Create tRPC middleware
app.use(
  '/trpc',
  createExpressMiddleware({
    router: appRouter,
    createContext,
  })
);

app.get('/api', (_, res) => {
  res.send({ message: 'Welcome to backend!' });
});

const port = process.env.PORT || 3333;

const server = app.listen(port, () => {
  console.log(`Listening at http://localhost:${port}/api`);
  console.log(`tRPC endpoint: http://localhost:${port}/trpc`);
});

server.on('error', console.error);
