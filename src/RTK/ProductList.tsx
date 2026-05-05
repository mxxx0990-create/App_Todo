// src/components/TodoList.tsx
import React, { useState } from 'react';
import {
  useGetTodosQuery,
  useAddTodoMutation,
  useUpdateTodoMutation,
  useDeleteTodoMutation,
} from './APISlice';

export const TodoList = () => {
  const [newTodoTitle, setNewTodoTitle] = useState('');

  // Достаем данные, статус загрузки и ошибки из Query хука
  const { data: todos = [], isLoading, isError } = useGetTodosQuery();
  
  // Достаем функции для вызова мутаций
  const [addTodo, { isLoading: isAdding }] = useAddTodoMutation();
  const [updateTodo] = useUpdateTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodoTitle.trim()) return;
    
    // Вызываем мутацию. Мы передаем только title, id сгенерит сервер
    await addTodo({ title: newTodoTitle, completed: false });
    setNewTodoTitle('');
  };

  if (isLoading) return <div className="text-slate-300 text-center mt-10">Загрузка интерфейса...</div>;
  if (isError) return <div className="text-rose-500 text-center mt-10">Ошибка при загрузке данных!</div>;

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl shadow-2xl p-6">
        <h1 className="text-2xl font-bold text-slate-100 mb-6 tracking-tight">
          Задачи <span className="text-rose-600">.</span>
        </h1>

        <form onSubmit={handleAdd} className="flex gap-2 mb-6">
          <input
            type="text"
            value={newTodoTitle}
            onChange={(e) => setNewTodoTitle(e.target.value)}
            placeholder="Что нужно сделать?"
            className="flex-1 bg-slate-950 border border-slate-800 text-slate-200 rounded-lg px-4 py-2 focus:outline-none focus:border-rose-600 transition-colors"
          />
          <button
            type="submit"
            disabled={isAdding}
            className="bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white px-5 py-2 rounded-lg font-medium transition-colors"
          >
            {isAdding ? '...' : 'Добавить'}
          </button>
        </form>

        <ul className="space-y-3">
          {todos.map((todo) => (
            <li 
              key={todo.id} 
              className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg border border-slate-800/50 hover:border-slate-700 transition-colors"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => updateTodo({ ...todo, completed: !todo.completed })}
                  className="w-5 h-5 accent-rose-600 cursor-pointer"
                />
                <span className={`${todo.completed ? 'line-through text-slate-500' : 'text-slate-200'} transition-all`}>
                  {todo.title}
                </span>
              </div>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="text-slate-500 hover:text-rose-500 transition-colors p-1"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};