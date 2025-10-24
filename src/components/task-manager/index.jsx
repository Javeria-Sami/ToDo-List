import React, { useState, useEffect} from 'react';
import styles from './styles.module.css';
import TaskForm from '../task-form';
import TaskList from '../task-list';

export default function TaskManager() {
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");
  return savedTasks ? JSON.parse(savedTasks) : [];
});

  const [searchTerm, setSearchTerm] = useState('');

  const addTask = (title, description, date, priority) => {
    const newTask = {
      id: Date.now(),
      title,
      description,
      date,
      priority,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const editTask = (id, updatedTitle, updatedDescription) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id
        ? { ...task, title: updatedTitle, description: updatedDescription }
        : task
    );
    setTasks(updatedTasks);
  };

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleComplete = (id) => {
    const  CompletedTask = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  setTasks(CompletedTask);
};

useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  
  return (
    <div className={styles["task-container"]}>
      <TaskForm addTask={addTask} />
      <TaskList
        tasks={filteredTasks}
        deleteTask={deleteTask}
        editTask={editTask}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        toggleComplete ={toggleComplete }
      />
    </div>
  );
}
