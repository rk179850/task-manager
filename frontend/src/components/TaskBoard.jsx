import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/tasks';

export default function TaskBoard() {   // <-- ensure default export
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get(API_URL);
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!newTask) return;
    await axios.post(API_URL, { title: newTask });
    setNewTask('');
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchTasks();
  };

  const updateStatus = async (id, status) => {
    await axios.put(`${API_URL}/${id}`, { status });
    fetchTasks();
  };

  const statuses = ['todo', 'in-progress', 'done'];

  return (
    <div className="task-board">
      {statuses.map(status => (
        <div key={status} className="task-column">
          <h2>{status}</h2>
          {tasks.filter(task => task.status === status).map(task => (
            <div key={task._id} className={`task-card ${task.status}`}>
              <span>{task.title}</span>
              <div className="flex gap-1">
                {statuses.map(s => s !== status && (
                  <button key={s} onClick={() => updateStatus(task._id, s)}>{s}</button>
                ))}
                <button onClick={() => deleteTask(task._id)} className="delete-btn">x</button>
              </div>
            </div>
          ))}
          {status === 'todo' && (
            <div className="add-task">
              <input
                type="text"
                value={newTask}
                onChange={e => setNewTask(e.target.value)}
                placeholder="New task"
              />
              <button onClick={addTask}>Add</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
