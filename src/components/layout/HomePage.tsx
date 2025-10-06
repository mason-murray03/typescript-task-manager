import React from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

const HomePage: React.FC = () => {
    const { isAuthenticated } = useAuth0()
    const navigate = useNavigate()

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/dashboard')
        }
    }, [isAuthenticated, navigate])

    return (

        <div style={{textAlign: 'center', marginTop:'4rem'}}>
            <h1><strong>Welcome</strong> to your Task Manager!</h1>
            <p>Log in to start organizing your tasks.</p>
        </div>
    )
}

export default HomePage