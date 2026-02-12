import Task from "../models/Task.js";


export const getAllTask=async (req,resp)=>{
    try {
        const task=await Task.find();
        resp.status(200).json(task);
    } catch (error) {
        resp.status(500).json({messgae:error.messgae})
    }
};


export const createTask = async (req, res) => {
  try {
    // 1. Create the task in the database
    const newTask = await Task.create(req.body);

    // 2. Grab the Socket.io instance we attached in server.js
    const io = req.app.get("io");

    // 3. Emit the "task_created" event to all connected clients
    // This sends the brand new task data to every open tab
    if (io) {
      io.emit("task_created", newTask);
    }

    // 4. Send the response back to the person who created it
    res.status(201).json(newTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// export const deleteTask=async (req,resp)=>{
//   try {
//     const {id}=req.params;
//     const deleteTask=await Task.findByIdAndDelete(id);
//     resp.status(200).json({ message: "Task not found" });
//     if (!deleteTask) {
//       return resp.status(404).json({ message: "Task not found" });
//     }
//   } catch (error) {
//     resp.status(400).json({ message: error.message });
//   }
// }

export const deleteTask = async (req, resp) => {
  try {
    const { id } = req.params;
    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      return resp.status(404).json({ message: "Task not found" });
    }

    // SHOUT to other tabs that a task was deleted so they remove it too!
    const io = req.app.get("io");
    if (io) io.emit("task_deleted", id);

    resp.status(200).json({ message: "Deleted successfully" });
  } catch (error) {
    resp.status(400).json({ message: error.message });
  }
};

export const updateTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    // 1. Update the database
    const updatedTask = await Task.findByIdAndUpdate(
      id, 
      { status }, 
      { new: true }
    );

    if (!updatedTask) return res.status(404).json({ message: "Task not found" });

    // 2. Tell every OTHER open tab to move this card too
    const io = req.app.get("io");
    io.emit("task_updated", updatedTask);

    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};