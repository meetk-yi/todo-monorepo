import { initTRPC } from '@trpc/server';

// Initialize tRPC
const t = initTRPC.create();

// Base router and procedure helpers
export const router = t.router;
export const publicProcedure = t.procedure;

// Context type (can be extended later)
export type Context = object;

// Helper to create context
export const createContext = (): Context => {
  return {};
};
