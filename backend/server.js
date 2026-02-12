import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import http from 'http'; // Move this up
import { Server } from "socket.io";
import connectDB from './config/db.js';
import taskRoutes from './routes/taskRoutes.js';

dotenv.config();
connectDB();

const app = express(); // 1. Create app FIRST

// Middleware
app.use(cors());
app.use(express.json());

// 2. Create the HTTP server using the app
const server = http.createServer(app); 

// 3. Initialize Socket.io
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});
app.set("io", io);

// 4. Socket Connection Logic
io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);
  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

// 5. Routes
app.use('/api/tasks', taskRoutes);

app.get('/', (req, res) => {
  res.send("Task Board Server is running... 🚀");
});

// 6. START THE SERVER (Use 'server', not 'app')
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} ⚡`);
});

// We export 'io' so we can use it inside our controllers later!
