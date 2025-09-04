/* eslint-disable prefer-const */
import { z } from 'zod';
import { router, publicProcedure } from './trpc';
import { CreateTodoSchema, UpdateTodoSchema } from './types';

// In-memory storage for demo purposes
// In a real app, this would be a database
let todos: Array<{
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}> = [
  {
    id: '1',
    title: 'Learn tRPC',
    description: 'Understand how tRPC works with React and Express',
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Build Todo App',
    description: 'Create a full-stack todo application',
    completed: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const todoRouter = router({
  // Get all todos
  getAll: publicProcedure.query(() => {
    return todos;
  }),

  // Get todo by ID
  getById: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(({ input }) => {
      const todo = todos.find(t => t.id === input.id);
      if (!todo) {
        throw new Error('Todo not found');
      }
      return todo;
    }),

  // Create a new todo
  create: publicProcedure
    .input(CreateTodoSchema)
    .mutation(({ input }) => {
      const newTodo = {
        id: Date.now().toString(),
        title: input.title,
        description: input.description,
        completed: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      todos.push(newTodo);
      return newTodo;
    }),

  // Update a todo
  update: publicProcedure
    .input(UpdateTodoSchema)
    .mutation(({ input }) => {
      const todoIndex = todos.findIndex(t => t.id === input.id);
      if (todoIndex === -1) {
        throw new Error('Todo not found');
      }

      const updatedTodo = {
        ...todos[todoIndex],
        ...input,
        updatedAt: new Date().toISOString(),
      };
      todos[todoIndex] = updatedTodo;
      return updatedTodo;
    }),

  // Delete a todo
  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(({ input }) => {
      const todoIndex = todos.findIndex(t => t.id === input.id);
      if (todoIndex === -1) {
        throw new Error('Todo not found');
      }

      const deletedTodo = todos[todoIndex];
      todos.splice(todoIndex, 1);
      return deletedTodo;
    }),

  // Toggle todo completion
  toggle: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(({ input }) => {
      const todoIndex = todos.findIndex(t => t.id === input.id);
      if (todoIndex === -1) {
        throw new Error('Todo not found');
      }

      todos[todoIndex] = {
        ...todos[todoIndex],
        completed: !todos[todoIndex].completed,
        updatedAt: new Date().toISOString(),
      };
      return todos[todoIndex];
    }),
});
