import { connection } from '../database/db.js';
import { sendErrorResponse, sendResponse } from './authValidation.js';

//get todo
const getTasks = async (req, res) => {

    try {
        const [getData] = await connection.query('SELECT task_id, user_id, task, is_completed, created_at FROM tasks WHERE user_id = ? ORDER BY created_at DESC', [req.user_id]);
        if (getData.length === 0) {
            return sendResponse(res, 200, false, 'no data to fetch',[]);
        }
        sendResponse(res, 200, true, 'data fetched', getData);
    } catch (error) {
        console.log(error);
        sendErrorResponse(res, 500, false, 'internal server error');

    }
}

//create task
const createTask = async (req, res) => {
    const { task, isCompleted=false } = req.body;
    if (typeof task !== 'string' || task.trim() === '') {
        return sendErrorResponse(res, 400, false, 'enter a valid task');
    }
    try {
        const values = [req.user_id, task, isCompleted];
        const [insertedTask] = await connection.query('INSERT INTO tasks(user_id, task, is_completed) VALUES (?)', [values]);
        sendResponse(res, 201, true, 'task created', { task_id: insertedTask.insertId, user_id: req.user_id, isCompleted: isCompleted });
    } catch (error) {
        sendErrorResponse(res, 500, false, 'internal server error');
    }
}

//edit task
const editTask = async (req, res) => {
    const { task } = req.body;
    if (typeof task !== 'string' || task.trim() === '') {
        return sendErrorResponse(res, 400, false, 'enter a valid task');
    }
    try {
        const [result] = await connection.query('UPDATE tasks SET task = ? WHERE task_id = ? AND user_id = ?', [task.trim(), req.params.todoid, req.user_id]);
        if (result.affectedRows === 0) {
            return sendErrorResponse(res, 404, false, 'task not found');
        }
        return sendResponse(res, 200, true, 'task updated');
    } catch (error) {
        console.log(error);
        return sendErrorResponse(res, 500, false, 'internal server error');
    }
}

//delete task
const deleteTask = async (req, res) => {
    try {
        const [deleted] = await connection.query('DELETE FROM tasks WHERE task_id = ? AND user_id=?', [req.params.todoid, req.user_id]);
        if (deleted.affectedRows === 0) {
            return sendErrorResponse(res, 404, false, 'task not found');
        }
        return sendResponse(res, 200, true, 'task deleted');
    } catch (error) {
        console.log(error);
        return sendErrorResponse(res, 500, false, 'internal server error');
    }
}
//complete task
const completeTask = async (req, res) => {
    try {
        const [updatedrow] = await connection.query('UPDATE tasks SET is_completed = ? WHERE task_id = ? AND user_id = ?', [true, req.params.todoid, req.user_id]);
        if (updatedrow.affectedRows === 0) {
            return sendErrorResponse(res, 404, false, 'task not found');
        }
        return sendResponse(res, 200, true, 'task completed');
    } catch (error) {
        console.error(error);
        return sendErrorResponse(res, 500, false, 'internal server error');
    }
}


export { getTasks, createTask, editTask, deleteTask, completeTask };
