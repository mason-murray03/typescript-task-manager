import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { TaskProvider } from './components/tasks/TaskProvider.tsx'
import Auth0Provider from './components/auth/Auth0Provider.tsx'
import { BrowserRouter } from 'react-router-dom'
import type { AppState } from '@auth0/auth0-react'

const onRedirectCallback = (appState?: AppState) => {
  window.history.replaceState({}, document.title, appState?.returnTo || '/dashboard')
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Auth0Provider onRedirectCallback={onRedirectCallback}>
        <TaskProvider>
          <App />
        </TaskProvider>
      </Auth0Provider>
    </BrowserRouter>
  </StrictMode>
)
