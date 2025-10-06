import { createContext } from 'react';
import type { Task } from './Task';

interface TaskContextType {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  deleteTask: (id: string) => void;
}

export const TaskContext = createContext<TaskContextType>({
  tasks: [],
  setTasks: () => {},
  deleteTask: () => {},
});