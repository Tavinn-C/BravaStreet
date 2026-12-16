import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Brava from './components/brava.jsx'
import Tela2 from './components/Tela2.jsx'
import Tela3 from './components/Tela3.jsx'
import Tela4 from './components/Tela4.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Brava />
    <Tela2 />
    <Tela3 />
    <Tela4 />
  </StrictMode>,
)
