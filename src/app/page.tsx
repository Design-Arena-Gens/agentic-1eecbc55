import TaskList from '@/components/TaskList';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold">Daily Routine</h1>
      <div className="w-full max-w-md mt-8">
        <TaskList />
      </div>
    </main>
  );
}