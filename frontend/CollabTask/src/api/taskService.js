import axios from 'axios';

// 1. GET ALL TASKS
// Flow: React asks -> Axios sends request to Backend -> MongoDB sends data back
export const fetchTasks = async () => {
    try {
        // We type the full address directly. This goes to our 'GET' route in Express.
        const response = await axios.get('http://localhost:5000/api/tasks');
        return response.data; 
    } catch (error) {
        console.error("The Frontend could not reach the Backend:", error);
    }
};

// 2. ADD A NEW TASK
// Flow: React sends Form Data -> Axios pushes to Backend -> Backend saves to MongoDB
export const createTask = async (newTaskData) => {
    try {
        // We send the 'newTaskData' object to our 'POST' route.
        const response = await axios.post('http://localhost:5000/api/tasks/add', newTaskData);
        return response.data;
    } catch (error) {
        console.error("The Backend refused to save the task:", error);
    }
};


export const deleteTask = async (id) => {
  try {
    const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: 'DELETE',
    });
    return await response.json();
  } catch (error) {
    console.error("Delete Error:", error);
  }
};


export const updateTaskStatus = async (id, status) => {
  try {
    const response = await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    return await response.json();
  } catch (error) {
    console.error("Error updating status:", error);
  }
};