import React from 'react';
import { trpc } from '../lib/trpc';
import { TodoItem } from './TodoItem';
import { CreateTodo } from './CreateTodo';

export const TodoList: React.FC = () => {
  const { data: todos, isLoading, error } = trpc.todo.getAll.useQuery();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="todo-container">
      <h1>Todo App</h1>
      <CreateTodo />
      <div className="todo-list">
        {todos?.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </div>
    </div>
  );
};
