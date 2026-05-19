import React, { useState } from 'react';
import '../styles/task.css';

function TaskList({ tasks, onUpdate, onDelete, currentPage, totalPages, onPageChange }) {
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState(null);

  const handleEditStart = (task) => {
    setEditingId(task.id);
    setEditData({ ...task });
  };

  const handleEditChange = (e) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEditSubmit = async (taskId) => {
    await onUpdate(taskId, editData);
    setEditingId(null);
  };

  const getPriorityClass = (priority) => {
    return `priority-${priority}`;
  };

  const getStatusClass = (status) => {
    return `status-${status}`;
  };

  return (
    <div className="task-list-container">
      <h2>Your Tasks</h2>
      {tasks.length === 0 ? (
        <p className="no-tasks">No tasks yet. Create one to get started!</p>
      ) : (
        <>
          <div className="tasks-grid">
            {tasks.map((task) => (
              <div key={task.id} className="task-card">
                {editingId === task.id ? (
                  <div className="edit-form">
                    <input
                      type="text"
                      name="title"
                      value={editData.title}
                      onChange={handleEditChange}
                    />
                    <textarea
                      name="description"
                      value={editData.description || ''}
                      onChange={handleEditChange}
                    />
                    <select
                      name="status"
                      value={editData.status}
                      onChange={handleEditChange}
                    >
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                    <select
                      name="priority"
                      value={editData.priority}
                      onChange={handleEditChange}
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                    <div className="edit-actions">
                      <button
                        className="btn-save"
                        onClick={() => handleEditSubmit(task.id)}
                      >
                        Save
                      </button>
                      <button
                        className="btn-cancel"
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="task-header">
                      <h3>{task.title}</h3>
                      <span className={`badge ${getPriorityClass(task.priority)}`}>
                        {task.priority}
                      </span>
                    </div>
                    {task.description && <p className="task-description">{task.description}</p>}
                    <div className="task-meta">
                      <span className={`status ${getStatusClass(task.status)}`}>
                        {task.status.replace('_', ' ')}
                      </span>
                      <span className="date">
                        {new Date(task.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="task-actions">
                      <button
                        className="btn-edit"
                        onClick={() => handleEditStart(task)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => onDelete(task.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
          <div className="pagination">
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <span>
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TaskList;
