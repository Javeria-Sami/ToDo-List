import React, { useState } from "react";
import styles from "./styles.module.css";

const initialState = {
  title: "",
  description: "",
  date: "",
  error: false,
};

export default function TaskForm({ addTask }) {
  const [task, setTask] = useState(initialState);
  const { title, description, date, error } = task;

  console.log(initialState);

  const handleSubmit = () => {
    if (!title.trim() || !description.trim()) {
      updateField("error", true);
      return;
    }
    addTask(title, description, date);
    setTask(initialState);
  };

  const updateField = (key, value) => {
    setTask((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className={styles["task-form"]}>
      <input
        name="title"
        type="text"
        placeholder={error && !title ? "Please enter title!" : "Task Title"}
        value={title}
        onChange={(e) => updateField(e.target.name, e.target.value)}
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
        onChange={(e) => updateField(e.target.name, e.target.value)}
        className={error && !description ? styles["error-input"] : ""}
      />
      <input
        name="date"
        type="date"
        value={date}
        onChange={(e) => updateField(e.target.name, e.target.value)}
      />
      <button onClick={handleSubmit}>Add Task</button>
    </div>
  );
}
