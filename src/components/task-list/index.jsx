import React, { useState } from "react";
import { FaTrash, FaEdit } from "react-icons/fa";
import styles from "./styles.module.css";

const initialState = {
  title: "",
  description: "",
};

export default function TaskList({
  tasks,
  deleteTask,
  editTask,
  searchTerm,
  setSearchTerm,
  toggleComplete,
}) {
  const [editingId, setEditingId] = useState(null);
  const [task, setTask] = useState(initialState);
  const { title, description } = task;

  const handleEdit = (id, title, description) => {
    setEditingId(id);
    setTask({ title, description });
  };

  const handleUpdate = (id) => {
    editTask(id, title, description);
    setEditingId(null);
  };

  const updateField = (key, value) => {
    setTask((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className={styles["task-list-container"]}>
      <input
        type="text"
        className={styles["search-box"]}
        placeholder="Search task"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div>
        {tasks.map((task) => (
          <div key={task.id} className={styles["task-item"]}>
            {editingId === task.id ? (
              <>
                <input
                  name="title"
                  value={title}
                  onChange={(e) => updateField(e.target.name, e.target.value)}
                  className={styles["edit-input"]}
                />
                <input
                  name="description"
                  value={description}
                  onChange={(e) => updateField(e.target.name, e.target.value)}
                  className={styles["edit-input"]}
                />
                <div className={styles["edit-buttons"]}>
                  <button
                    className={styles["save-btn"]}
                    onClick={() => handleUpdate(task.id)}
                  >
                    Save
                  </button>

                  <button
                    className={styles["cancel-btn"]}
                    onClick={() => setEditingId(null)} 
                  >
                    Cancel
                  </button>
              </div>

              </>
            ) : (
              <>
                <h4
                  className={`${styles["task-title"]} ${
                    task.completed ? styles["task-title-completed"] : ""
                  }`}
                  onClick={() => toggleComplete(task.id, task.completed)}
                >
                  {task.title}
                </h4>
                <p>{task.description}</p>
                <small>{task.date}</small>
                <p><strong>Priority:</strong>{task.priority}</p>
                <div className={styles["icons"]}>
                  <FaEdit
                    onClick={() =>
                      handleEdit(task.id, task.title, task.description)
                    }
                    className={styles["edit-icon"]}
                  />
                  <FaTrash
                    onClick={() => deleteTask(task.id)}
                    className={styles["delete-icon"]}
                  />
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
