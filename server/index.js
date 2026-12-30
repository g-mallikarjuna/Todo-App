import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { authRouter } from './routes/authRoutes.js';
import { todoRoutes } from './routes/todoRoutes.js';
const app = express();

//cors which lets to 2 different ports permission to request
app.use(cors(
    {
        origin: 'http://localhost:5173',
        credentials: true
    }
))

//body parser to convert a body string in json body
app.use(express.json());

//cookie parser to parse incoming cookie data(string)
app.use(cookieParser());

//router for all authentication
app.use('/api/auth', authRouter);

//router for all todo tasks
app.use('/api/todo', todoRoutes);

app.listen(process.env.PORT, () => {
    console.log('server is running on 5000');
})

