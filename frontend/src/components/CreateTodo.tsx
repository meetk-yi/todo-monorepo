import React, { useState } from 'react';
import { trpc } from '../lib/trpc';

export const CreateTodo: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const utils = trpc.useUtils();

  const createTodo = trpc.todo.create.useMutation({
    onSuccess: () => {
      utils.todo.getAll.invalidate();
      setTitle('');
      setDescription('');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      createTodo.mutate({
        title: title.trim(),
        description: description.trim() || undefined,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="create-todo-form">
      <h2>Add New Todo</h2>
      <div className="form-group">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Todo title"
          className="form-input"
          required
        />
      </div>
      <div className="form-group">
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description (optional)"
          className="form-textarea"
        />
      </div>
      <button 
        type="submit" 
        className="submit-btn"
        disabled={createTodo.isPending}
      >
        {createTodo.isPending ? 'Adding...' : 'Add Todo'}
      </button>
    </form>
  );
};
