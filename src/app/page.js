"use client";
import { useState } from "react";

export default function TodoListApp() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Sleep", done: false },
    { id: 2, text: "Join React class", done: true },
    { id: 3, text: "Do react homework", done: false },
  ]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: newTask, done: false }]);
    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  return (
    <div style={{ margin: "40px" }}>
      <h1><b>Todo List App</b></h1>

      <input
        type="text"
        placeholder="Enter a new task.."
        value={newTask}
        onChange={e => setNewTask(e.target.value)}
      />
      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
            />
            <span style={{
              textDecoration: task.done ? "line-through" : "none"
            }}>
              {task.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}