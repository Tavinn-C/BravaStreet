import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Tela1 from './sections/Tela1.jsx'
import Tela2 from './sections/Tela2.jsx'
import Tela3 from './sections/Tela3.jsx'
import Tela4 from './sections/Tela4.jsx'
import Tela5 from './sections/Tela5.jsx'
import Tela6 from './sections/Tela6.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Tela1 />
    <Tela2 />
    <Tela3 />
    <Tela4 />
    <Tela5 />
    <Tela6 />
  </StrictMode>,
)
