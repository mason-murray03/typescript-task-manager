import React, { useContext } from "react";
import { useParams, useNavigate } from 'react-router-dom'
import { TaskContext } from "./TaskContext";
import type { Task } from "./Task";

const TaskDetailsPage: React.FC = () => {
    const { id } = useParams()
    const { tasks, deleteTask } = useContext(TaskContext)
    const navigate = useNavigate()

    const task =tasks.find((t: Task) => t.id === id)

    if(!task) {
        return <p>Task not found.</p>
    }

    return(
        <div className="task-details">
            <h2>Task Details</h2>
            <h3>{task.title}</h3>
            <p><strong>Description:</strong> {task.description || 'No description provided'}</p>
            <p><strong>Due Date:</strong> {task.dueDate}</p>
            <p><strong>Status:</strong> {task.completed ? 'Completed' : 'Pending'}</p>
            <button onClick={() => navigate(`/edit/${task.id}`)}>Edit</button>
            <button onClick={() => {
                deleteTask(task.id)
                navigate('/dashboard')
            }}>Delete
            </button>
            <button onClick={() => navigate('/dashboard')}>Back</button>
        </div>
    )
}

export default TaskDetailsPage