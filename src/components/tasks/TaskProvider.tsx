import React, { useState } from 'react'
import { TaskContext } from './TaskContext';
import type { Task } from './Task'

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [tasks, setTasks] = useState<Task[]>([])

    const deleteTask = (id: string) => {
        setTasks(prev => prev.filter(task => task.id !== id))
    }

    return (
        <TaskContext.Provider value={{ tasks, setTasks, deleteTask}}>
            {children}
        </TaskContext.Provider>
    )
}