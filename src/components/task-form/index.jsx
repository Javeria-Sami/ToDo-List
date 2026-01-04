import React, { useEffect, useState } from "react";
import styles from "./styles.module.css";
import { supabase } from "../../supabaseClient";

const initialState = {
  title: "",
  description: "",
  date: "",
  priority:"Low",
  error: false,
};

export default function TaskForm({fetchTasks}) {
  const [task, setTask] = useState(initialState);
  const { title, description, date, error } = task;

const handleChange = (e) => {
  const{name, value} = e.target;
  setTask((prev) => ({...prev, [name]: value}));
}

const updateField = (key, value) => {
  setTask((prev) => ({ ...prev, [key]: value }));
};

const handleSubmit = async (e) => {
e.preventDefault();

if (!title.trim() || !description.trim()) {
  updateField("error", true);
  return;
}

const {data, error} = await supabase.from("Tasks").insert([{
  title: task.title,
  description:task.description,
  date: task.date,
  priority: task.priority,
}]).single();

if(error)
{
  console.error("Error adding task: ", error.message);
}

if(data)
{
  console.log("Inserted data:", data);
}

if (!error) {

fetchTasks();
setTask(initialState);
}

};


  return (
    <form className={styles["task-form"]}  onSubmit={handleSubmit}>
      <input
        name="title"
        type="text"
        placeholder={error && !title ? "Please enter title!" : "Task Title"}
        value={title}
        onChange={handleChange}
        // onChange={(e) => updateField(e.target.name, e.target.value)}
        className={error && !title ? styles["error-input"] : ""}
      />
      <input
        name="description"
        type="text"
        placeholder={
          error && !description
            ? "Please enter description!"
            : "Task Description"
        }
        value={description}
        onChange={handleChange}
        // onChange={(e) => updateField(e.target.name, e.target.value)}
        className={error && !description ? styles["error-input"] : ""}
      />
      <input
        name="date"
        type="date"
        value={date}
        onChange={handleChange}
        // onChange={(e) => updateField(e.target.name, e.target.value)}
      />
      <select
        name="priority"
        value={task.priority}
        // onChange={(e) => updateField(e.target.name, e.target.value)}
        onChange={handleChange}
      >
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
      <button >Add Task</button>
    </form>
  );
}
