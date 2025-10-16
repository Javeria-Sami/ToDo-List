import React, { useState } from 'react';

export default function TaskForm({ addTask }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [error, setError] = useState(false); 

  const handleSubmit = () => {
    if (!title.trim() || !description.trim()) {
      setError(true);
      return;
    }
    addTask(title, description, date);
    setTitle('');
    setDescription('');
    setDate('');
    setError(false);
  };

  return (
    <div className="task-form">
      <input
        type="text"
        placeholder={
          error && !title ? 'Please enter title!' : 'Task Title'
        }
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className={error && !title ? 'error-input' : ''}
      />
      <input
        type="text"
        placeholder={
          error && !description
            ? 'Please enter description!'
            : 'Task Description'
        }
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className={error && !description ? 'error-input' : ''}
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <button onClick={handleSubmit}>Add Task</button>
    </div>
  );
}
