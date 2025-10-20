
'use client';

export interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export interface TaskProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function Task({ task, onToggle, onDelete }: TaskProps) {
  return (
    <div className="flex items-center justify-between p-4 my-2 bg-gray-100 rounded-lg">
      <div className="flex items-center">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="w-6 h-6 mr-4"
        />
        <span className={task.completed ? 'line-through' : ''}>{task.text}</span>
      </div>
      <button
        onClick={() => onDelete(task.id)}
        className="px-4 py-2 text-white bg-red-500 rounded-lg"
      >
        Delete
      </button>
    </div>
  );
}
