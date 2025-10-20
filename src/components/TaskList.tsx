
'use client';

import { useState } from 'react';
import Task, { Task as TaskType } from './Task';

export default function TaskList() {
  const [tasks, setTasks] = useState<TaskType[]>([
    { id: 1, text: 'Learn Next.js', completed: false },
    { id: 2, text: 'Build a cool app', completed: false },
  ]);

  const handleToggle = (id: number) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDelete = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleAddTask = (text: string) => {
    const newTask: TaskType = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  return (
    <div>
      <AddTask onAddTask={handleAddTask} />
      {tasks.map((task) => (
        <Task
          key={task.id}
          task={task}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
}

function AddTask({ onAddTask }: { onAddTask: (text: string) => void }) {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAddTask(text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center mt-4">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task"
        className="w-full px-4 py-2 mr-2 text-gray-900 bg-white border border-gray-300 rounded-lg"
      />
      <button type="submit" className="px-4 py-2 text-white bg-blue-500 rounded-lg">
        Add
      </button>
    </form>
  );
}
