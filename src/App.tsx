
import './App.css'
import DashboardPage from './components/layout/DashboardPage'
import { Routes, Route } from 'react-router-dom'
import CreateTaskPage from './components/tasks/CreateTask'
import TaskDetailsPage from './components/tasks/TaskDetailsPage'
import EditTaskPage from './components/tasks/EditTaskPage'
import Login from './components/auth/Login'
import Logout from './components/auth/Logout'
import { useAuth0 } from '@auth0/auth0-react'
import AuthGuard from './components/auth/AuthGuard'
import HomePage from './components/layout/HomePage'

function App() {
  const { isAuthenticated, isLoading } = useAuth0()
  if (isLoading) return <p>Loading...</p>
   
  return (
    <>
      <header style={{ padding: '1rem', borderBottom:'1px solid #ccc'}}>
        {isAuthenticated ? <Logout /> : <Login />}
      </header>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/dashboard' element={<AuthGuard><DashboardPage /></AuthGuard>} />
        <Route path='/create' element={<AuthGuard><CreateTaskPage /></AuthGuard>} />
        <Route path='/tasks/:id' element={<AuthGuard><TaskDetailsPage /></AuthGuard>} />
        <Route path='/edit/:id' element={<AuthGuard><EditTaskPage /></AuthGuard>} />
      </Routes>
    </>
  )
}

export default App
