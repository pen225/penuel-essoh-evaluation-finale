import { useState, useEffect } from "react";
import { api } from "../api";

export default function Tasks({ user }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = async () => {
    const res = await api.get("/tasks", { params: { user_id: user.id } });
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!title) return;
    await api.post("/tasks", { title, user_id: user.id });
    setTitle("");
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
    <h1 data-cy="tasks-title">Tasks: Penuel Essoh</h1>
    <h2 data-cy="user-email">Liste des tâches de {user.email}</h2>

    <input
      data-cy="new-task"
      placeholder="Nouvelle tâche"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
    />

    <button data-cy="add-task" onClick={addTask}>
      Ajouter
    </button>

    <ul>
      {tasks.map((t) => (
        <li key={t.id} data-cy="task-item">
          {t.title}
        </li>
      ))}
    </ul>
  </div>
  );
}
