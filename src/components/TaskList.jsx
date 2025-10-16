import React, { useState } from 'react';
import { FaTrash, FaEdit } from 'react-icons/fa';

export default function TaskList({
  tasks,
  deleteTask,
  editTask,
  searchTerm,
  setSearchTerm,
  toggleComplete ,
}) {
  const [editingId, setEditingId] = useState(null);
  const [editedTitle, setEditedTitle] = useState('');
  const [editedDescription, setEditedDescription] = useState('');

  const handleEdit = (id, title, description) => {
    setEditingId(id);
    setEditedTitle(title);
    setEditedDescription(description);
  };

  const handleUpdate = (id) => {
    editTask(id, editedTitle, editedDescription);
    setEditingId(null);
  };

  return (
    <div className="task-list-container">
      <input
        type="text"
        className="search-box"
        placeholder="Search task"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="task-list">
        {tasks.map((task) => (
          <div key={task.id} className="task-item">
            {editingId === task.id ? (
              <>
                <input
                  value={editedTitle}
                  onChange={(e) => setEditedTitle(e.target.value)}
                  className="edit-input"
                />
                <input
                  value={editedDescription}
                  onChange={(e) => setEditedDescription(e.target.value)}
                  className="edit-input"
                />
                <button
                  className="save-btn"
                  onClick={() => handleUpdate(task.id)}
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <h4 onClick={() => toggleComplete(task.id)} style={{textDecoration: task.completed ? "line-through" : "none", cursor:'pointer'}} >{task.title}</h4>
                <p>{task.description}</p>
                <small>{task.date}</small>
                <div className="icons">
                  <FaEdit
                    onClick={() =>
                      handleEdit(task.id, task.title, task.description)
                    }
                    className="edit-icon"
                  />
                  <FaTrash
                    onClick={() => deleteTask(task.id)}
                    className="delete-icon"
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
