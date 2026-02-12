import React, { useState } from 'react';
import { createTask } from '../api/taskService.js';

const TaskForm = ({ setShowModal, setTasks }) => {
  const [formData, setFormData] = useState({ title: '', description: '', status: 'todo' });

 const handleSubmit = async (e) => {
    e.preventDefault();
    const newTask = await createTask(formData); // This triggers the Server Shout
    if (newTask) {
      // DELETE THE LINE BELOW:
      // setTasks((prev) => [...prev, newTask]); 
      
      setShowModal(false); 
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input 
        type="text" 
        placeholder="Task Title"
        className="w-full text-white bg-slate-900 p-3 rounded border border-slate-700 focus:border-blue-500 outline-none"
        onChange={(e) => setFormData({...formData, title: e.target.value})}
        required
      />
      <textarea 
        placeholder="Description"
        className="w-full text-white bg-slate-900 p-3 rounded border border-slate-700 h-24"
        onChange={(e) => setFormData({...formData, description: e.target.value})}
      />
      <div className="flex justify-end gap-3">
        <button type="button" onClick={() => setShowModal(false)} className="text-slate-400">Cancel</button>
        <button type="submit" className="bg-blue-600 px-6 py-2 rounded font-bold">Create</button>
      </div>
    </form>
  );
};

export default TaskForm;