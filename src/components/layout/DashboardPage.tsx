import React, { useContext } from 'react'
import { TaskContext } from '../tasks/TaskContext'
import type { Task } from '../tasks/Task'
import { useNavigate } from 'react-router-dom'
import TaskCard from '../tasks/TaskCard'

const DashboardPage: React.FC = () => {
    const { tasks } = useContext(TaskContext)
    const navigate = useNavigate()

    return(
        <div className='dashboard'>
            <h2>Task Dashboard</h2>
            {tasks.length === 0 ? (
                <p>No tasks yet. Create one!</p>
            ) : (
                <ul>
                    {tasks.map((task: Task) => (
                        <TaskCard key={task.id} task={task} />
                    ))}
                </ul>
            )}
            <button onClick={() => navigate('/create')}>Add New Task</button>
        </div>
    )
}

export default DashboardPage