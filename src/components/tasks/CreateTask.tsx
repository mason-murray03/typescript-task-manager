import React, { useState, useContext } from "react";
import { TaskContext } from './TaskContext'
import type { Task } from './Task'
import { useNavigate } from "react-router-dom";

const CreateTaskPage: React.FC = () => {
    const { setTasks } = useContext(TaskContext)
    const navigate = useNavigate()

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [dueDate, setDueDate] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if(!title || !dueDate) {
            setError('Title and Due Date are required.')
            return;
        }

        const newTask: Task = {
            id: Date.now().toString(),
            title,
            description,
            dueDate,
            completed: false
        }

        setTasks(prev => [...prev, newTask])
        navigate('/dashboard')
    }

    return(
        <div className='create-task'>
            <h2>Create a New Task</h2>
            <form onSubmit={handleSubmit} style={{display:'flex', flexDirection:'column'}}>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <label>Title: <input type='text' value={title} onChange={(e) => setTitle(e.target.value)} /></label>
                <br />
                <label style={{ display:'block'}}>Description: <textarea value={description} onChange={(e) => setDescription(e.target.value)} /></label>
                <br />
                <label>Due Date: <input type='date' value={dueDate} onChange={(e) => setDueDate(e.target.value)} /></label>
                <br />
                <button type="submit">Create Task</button>
            </form>
        </div>
    )
}

export default CreateTaskPage