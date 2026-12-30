import express from 'express';
import { signup, login, logout, getCurrentUser, editprofile, deleteaccount } from "../controller/authController.js";
import verifyUser from '../middleware/authMiddleware.js';
const authRouter = express.Router();

authRouter.get('/profile', verifyUser, getCurrentUser);

authRouter.post('/signup', signup);

authRouter.post('/login', login);

authRouter.post('/logout', verifyUser ,logout);

authRouter.put('/editprofile', verifyUser, editprofile);

authRouter.delete('/deleteaccount', verifyUser, deleteaccount);

export { authRouter };