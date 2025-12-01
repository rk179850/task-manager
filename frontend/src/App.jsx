import React from 'react';
import TaskBoard from './components/TaskBoard';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <h1 className="text-3xl font-bold text-center mb-6">Task Manager</h1>
      <TaskBoard />
    </div>
  );
}

export default App;
