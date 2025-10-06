import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { Task } from './Task';

interface TaskCardProps {
  task: Task;
}

const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  const navigate = useNavigate();

  return (
    <li className="task-card" style={{marginRight:'2.5rem'}}>
        <h3 className="task-title">{task.title}</h3>
        <p className="task-due">Due: {task.dueDate}</p>
        <p className="task-status">
            {task.completed ? '✅ Completed' : '⏳ Pending'}
        </p>
        <button onClick={() => navigate(`/tasks/${task.id}`)}>
          View
        </button>
    </li>
  );
};

export default TaskCard;
