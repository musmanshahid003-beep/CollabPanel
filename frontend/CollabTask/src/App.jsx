import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// ADD updateTaskStatus to your imports!
import { fetchTasks, deleteTask, updateTaskStatus } from "./api/taskService.js";
import Board from "./components/Board.jsx";
import TaskForm from "./components/TaskForm.jsx";
import { io } from "socket.io-client";

// Initialize socket outside the component to prevent multiple connections
const socket = io("http://localhost:5000");

function App() {
  const [tasks, setTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);

// --- SOCKET LISTENER ---
useEffect(() => {
    // 1. Task Moved
    socket.on("task_updated", (updatedTask) => {
      setTasks((prev) => prev.map((t) => (t._id === updatedTask._id ? updatedTask : t)));
    });

    // 2. Task Created (This handles adding cards for EVERYONE)
    socket.on("task_created", (newTask) => {
      setTasks((prev) => {
        if (prev.find(t => t._id === newTask._id)) return prev;
        return [...prev, newTask];
      });
    });

    // 3. Task Deleted
    socket.on("task_deleted", (deletedId) => {
      setTasks((prev) => prev.filter(t => t._id !== deletedId));
    });

    return () => {
      socket.off("task_updated");
      socket.off("task_created");
      socket.off("task_deleted");
    };
  }, []);
  // --- DRAG AND DROP LOGIC ---
  const handleDragEnd = async (event) => {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id;
    const newStatus = over.id; // Landed in 'todo', 'in-progress', or 'done'

    // 1. Update UI immediately (Optimistic Update)
    setTasks((prev) =>
      prev.map((t) => (t._id === taskId ? { ...t, status: newStatus } : t))
    );

    // 2. Tell the Backend
    try {
      await updateTaskStatus(taskId, newStatus);
    } catch (error) {
      console.error("Failed to update status on server:", error);
      // Optional: if server fails, refresh tasks to sync back
    }
  };

  // --- DELETE LOGIC ---
  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter(task => task._id !== id));
    } catch (error) {
      console.error("Failed to delete:", error);
    }
  };

  // --- INITIAL LOAD ---
  useEffect(() => {
    const loadTasks = async () => {
      const data = await fetchTasks();
      if (data) setTasks(data);
    };
    loadTasks();
  }, []);

  return (
    <Router>
      <div className="relative">
        <Routes>
          <Route 
            path="/" 
            element={
              <Board 
                tasks={tasks} 
                setShowModal={setShowModal} 
                onDelete={handleDelete} 
                onDragEnd={handleDragEnd} // PASS THIS PROP!
              />
            } 
          />
        </Routes>

        {showModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-slate-800 p-8 rounded-2xl w-full max-w-md border border-slate-700">
              <h2 className="text-2xl font-bold mb-4 text-white">Add New Task</h2>
              <TaskForm setShowModal={setShowModal} setTasks={setTasks} />
            </div>
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;