import React, { useState, useEffect} from 'react';
import styles from './styles.module.css';
import TaskForm from '../task-form';
import TaskList from '../task-list';
import { supabase } from '../../supabaseClient';

export default function TaskManager() {

  const [tasks, setTasks] = useState([]);

  const [searchTerm, setSearchTerm] = useState('');

  const fetchTasks = async () => {
    const {data, error} = await supabase
    .from("Tasks")
    .select("*")
    .order("created_at", {ascending: true});
  if(error)
    {
    console.error("Error reading task: ", error.message);
    return;
    }
  setTasks(data);
  }
  
  useEffect(() => {
    fetchTasks();
  }, []);

  const deleteTask = async (id) => {
    const{error} = await supabase.from("Tasks").delete().eq("id", id)

    if(error){
      console.error("Error deleting task: ", error.message);
      return;
    }
   
  setTasks(tasks.filter(task => task.id !== id));
  }

   const updateTask = async (id, title, description ) => {
    const{error} = await supabase.from("Tasks").update({ title: title, description: description }).eq("id", id)

    if(error){
      console.error("Error updating task: ", error.message);
      return;
    }
      setTasks(tasks.map(task => task.id === id ? { ...task, title, description } : task));
   }

 const filteredTasks = tasks
  .filter((task) =>
    (task.title || "")
    .toLowerCase()
    .includes(searchTerm.toLowerCase())
  )
  .sort((a, b) => {
    const priorityOrder = { High: 3, Medium: 2, Low: 1 };
    return priorityOrder[b.priority] - priorityOrder[a.priority];
  });

  const toggleComplete = async (id, completed) => {
    const {error} = await supabase
    .from("Tasks")
    .update({completed: !completed})
    .eq("id", id);

    if (error) {
      console.error(error.message);
      return;
    }
    const  CompletedTask = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  setTasks(CompletedTask);
};

  
  return (
    <div className={styles["task-container"]}>
      <TaskForm fetchTasks={fetchTasks} />
      <TaskList
        tasks={filteredTasks}
        deleteTask={deleteTask}
        editTask={updateTask}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        toggleComplete ={toggleComplete }
      />
    </div>
  );
}
