import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Brava from './components/brava.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Brava />
  </StrictMode>,
)
