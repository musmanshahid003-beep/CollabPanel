import express from 'express';
import { getAllTask,createTask,deleteTask,updateTaskStatus } from '../controllers/taskController.js';
const router=express.Router();

router.get("/",getAllTask);

router.post("/add",createTask);


router.delete('/:id',deleteTask);

router.patch('/:id', updateTaskStatus);


export default router;