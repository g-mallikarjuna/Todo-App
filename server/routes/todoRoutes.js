import express from 'express';
import { getTasks, createTask, editTask, deleteTask, completeTask } from '../controller/todoController.js';
import verifyUser from '../middleware/authMiddleware.js'
const todoRoutes = express.Router();

todoRoutes.get('/gettask', verifyUser, getTasks);

todoRoutes.post('/addtask', verifyUser, createTask);

todoRoutes.post('/completetask/:todoid', verifyUser, completeTask);

todoRoutes.put('/edittask/:todoid', verifyUser, editTask);

todoRoutes.delete('/deletetask/:todoid', verifyUser, deleteTask);
export { todoRoutes };