import { useState, useEffect } from 'react';
import fetchData from '../scripts/app.js';
import '../styles/app.css';


export default function Main({ userData, loading }) {
    const [userTask, setUserTask] = useState({ task: '', isCompleted: false });
    const [tasks, setTasks] = useState([]);
    const [taskId, setTaskId] = useState(null);
    const [editingTask, setNewTask] = useState({ task: '' });
    const [error, setError] = useState(null);

    async function getTask() {
        try {
            const data = await fetchData('/todo/gettask');
            setTasks(data.result || []);
        } catch (error) {
            console.error(error);
            setTasks([]);
        }
    }

    useEffect(() => {
        setError(null)
        if (loading || !userData) {
            setTasks([]);
            return;
        }
        getTask();
    }, [userData, loading]);

    if (loading) {
        return <p>loading...</p>
    }
    function handleChangeTask(e) {
        const { name, value } = e.target;
        setUserTask((prev) => {
            return { ...prev, [name]: value };
        })

    }

    async function handleSubmitTask() {
        if (!userData) {
            return setError('please login or singup')
        }
        if (!userTask.task.trim()) {
            setUserTask({ task: '', isCompleted: false })
            return setError('please enter a task')
        }
        try {
            await fetchData('/todo/addtask', 'POST', userTask);
            setUserTask({ task: '', isCompleted: false });
            setError(null);
            await getTask();
        } catch (error) {
            console.error(error);
            setError(error.message);
        }
    }

    function editTask(id, task) {
        setTaskId(id);
        setNewTask({ task: task });
    }

    function cancelEdit() {
        setTaskId(null);
    }

    function changeNewTask(e) {
        setNewTask({ task: e.target.value })
    }

    async function submitNewTask() {
        try {
            await fetchData(`/todo/edittask/${taskId}`, 'PUT', editingTask);
            setTaskId(null);
            await getTask();
        } catch (error) {
            console.error(error);
            setError(error.message);
        }
    }

    async function deleteTask(todoid) {
        try {
            await fetchData(`/todo/deletetask/${todoid}`, 'DELETE');
            await getTask();
        } catch (error) {
            console.error(error);
            setError(error.message);
        }
    }

    async function completeTask(todoid) {
        try {
            await fetchData(`/todo/completetask/${todoid}`, 'POST');
            getTask();
        } catch (error) {
            console.error(error);
            setError(error.message);
        }
    }
    return (
        <main>
            <p className={error && 'error-task'}>{error}</p>
            <section className="add-task">
                <input type="text" name='task' id='task' value={userTask.task} onChange={(e) => handleChangeTask(e)} />
                <button onClick={handleSubmitTask}><i className="fa-solid fa-circle-arrow-down"></i></button>
            </section>
            <section className='task-container'>
                {userData && tasks.map((todo) => {
                    return (
                        <div key={todo.task_id} className="task-card" title={todo.created_at}>
                            {taskId === todo.task_id ? <div className='edit-input'><input type='text' value={editingTask.task} onChange={(e) => { changeNewTask(e) }} name="edittask" className='edit-class-input'
                                placeholder='edit task'></input><i className="fa-solid fa-upload" onClick={submitNewTask}></i><i className="fa-solid fa-xmark" onClick={cancelEdit}></i></div> :
                                <p className={todo.is_completed ? 'clear-task' : ''}>{todo.task}</p>}
                            <div className='task-btn'>
                                {!todo.is_completed && <i className="fa-solid fa-pen" onClick={() => editTask(todo.task_id, todo.task)}></i>}
                                <i className={todo.is_completed ? "fa-regular fa-circle-check completed" : "fa-regular fa-circle-check notcompleted"} onClick={() => { if (!todo.is_completed) completeTask(todo.task_id) }}></i>
                                <i className="fa-solid fa-trash" onClick={() => deleteTask(todo.task_id)}></i>
                            </div>
                        </div>
                    )
                })}
            </section>
            <section className='add-task'>
                {tasks.length <= 0 && <p>no data to fetch</p>}
            </section>
        </main>
    );
}