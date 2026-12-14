import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Brava from './components/brava.jsx'
import Tela2 from './components/Tela2.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Brava />
    <Tela2 />

  </StrictMode>,
)
