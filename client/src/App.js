import React, { useEffect, useState } from "react";
import {
  getTasks,
  addTask,
  updateTask,
  deleteTask,
  markTaskCompleted,
} from "./api";
import "./App.css";

function TaskForm({ onSave, editingTask, onCancel }) {
  const [title, setTitle] = useState(editingTask ? editingTask.title : "");
  const [description, setDescription] = useState(
    editingTask ? editingTask.description : ""
  );
  const [dueDate, setDueDate] = useState(
    editingTask && editingTask.dueDate
      ? editingTask.dueDate.slice(0, 10)
      : ""
  );

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description || "");
      setDueDate(editingTask.dueDate ? editingTask.dueDate.slice(0, 10) : "");
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({
      title: title.trim(),
      description: description.trim(),
      dueDate: dueDate ? new Date(dueDate).toISOString() : null,
    });
    setTitle("");
    setDescription("");
    setDueDate("");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title *"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />
      <button type="submit">{editingTask ? "Update" : "Add"} Task</button>
      {editingTask && (
        <button type="button" className="cancel-btn" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}

function TaskItem({ task, onEdit, onDelete, onComplete }) {
  return (
    <div className={`task-item${task.isCompleted ? " completed" : ""}`}>
      <div className="task-main">
        <input
          type="checkbox"
          checked={task.isCompleted}
          onChange={() => onComplete(task._id)}
        />
        <div className="task-info">
          <div className="task-title">{task.title}</div>
          {task.description && (
            <div className="task-desc-large">{task.description}</div>
          )}
          {task.dueDate && (
            <div className="task-date">
              Due: {new Date(task.dueDate).toLocaleDateString()}
            </div>
          )}
        </div>
      </div>
      <div className="task-actions">
        <button onClick={() => onEdit(task)}>Edit</button>
        <button className="delete-btn" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError("Failed to load tasks.");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAdd = async (task) => {
    setLoading(true);
    setError("");
    try {
      await addTask(task);
      fetchTasks();
    } catch (err) {
      setError("Failed to add task.");
    }
    setLoading(false);
  };

  const handleEdit = (task) => {
    setEditingTask(task);
  };

  const handleUpdate = async (updates) => {
    if (!editingTask) return;
    setLoading(true);
    setError("");
    try {
      await updateTask(editingTask._id, updates);
      setEditingTask(null);
      fetchTasks();
    } catch (err) {
      setError("Failed to update task.");
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    setLoading(true);
    setError("");
    try {
      await deleteTask(id);
      fetchTasks();
    } catch (err) {
      setError("Failed to delete task.");
    }
    setLoading(false);
  };

  const handleComplete = async (id) => {
    setLoading(true);
    setError("");
    try {
      await markTaskCompleted(id);
      fetchTasks();
    } catch (err) {
      setError("Failed to mark as completed.");
    }
    setLoading(false);
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  return (
    <div className="app-bg">
      <h1>To-Do List</h1>
      <div className="card add-task-card">
        <TaskForm
          onSave={editingTask ? handleUpdate : handleAdd}
          editingTask={editingTask}
          onCancel={handleCancelEdit}
        />
      </div>
      {loading && <div className="loading">Loading...</div>}
      {error && <div className="error">{error}</div>}
      <div className="card tasks-card">
        <div className="task-list">
          {tasks.length === 0 && !loading ? (
            <div className="no-tasks">No tasks yet.</div>
          ) : (
            tasks.map((task) => (
              <TaskItem
                key={task._id}
                task={task}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onComplete={handleComplete}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
