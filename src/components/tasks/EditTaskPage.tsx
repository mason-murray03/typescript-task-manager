import React, { useState, useContext, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { TaskContext } from "./TaskContext";
import type { Task } from "./Task";

const EditTaskPage: React.FC = () => {
    const { id } = useParams()
    const { tasks, setTasks } = useContext(TaskContext)
    const navigate = useNavigate()

    const taskToEdit = tasks.find((t: Task) => t.id === id)

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [dueDate, setDueDate] = useState('')
    const [error, setError] = useState('')

    useEffect(() => {
        if (taskToEdit) {
            setTitle(taskToEdit.title)
            setDescription(taskToEdit.description)
            setDueDate(taskToEdit.dueDate)
        }
    }, [taskToEdit])

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if(!title || !dueDate) {
            setError('Title and Due Date are required')
            return;
        }

        const updateTask: Task = {
            ...taskToEdit!,
            title,
            description,
            dueDate,
        }

        setTasks(prev =>
            prev.map(task => (task.id === id ? updateTask : task))
        )
        navigate('/dashboard')
    }

    if (!taskToEdit) return <p>Task not found.</p>

    return(
        <div className="edit-task">
            <h2>Edit Task</h2>
            <form onSubmit={handleSubmit}>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <label>Title: <input type="text" value={title} onChange={e => setTitle(e.target.value)} /></label>
                <br />
                <label>Description: <textarea value={description} onChange={e => setDescription(e.target.value)} /></label>
                <br />
                <label>Due Date: <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} /></label>
                <br />
                <button type="submit">Save Changes</button>
                <button type="button" onClick={() => navigate(`/tasks/${id}`)}>Cancel</button>
            </form>
        </div>
    )
}

export default EditTaskPage