import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import CinematicNavigation from './components/CinematicNavigation.jsx'
import '../../assets/css/global.css'
import './DetailLayouts.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <CinematicNavigation>
        <App />
      </CinematicNavigation>
    </BrowserRouter>
  </StrictMode>,
)