import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Home } from './Home'
import { BrowserRouter } from 'react-router-dom'
import { ContadorProvider } from './client/logic/ContadorContext'

createRoot(document.getElementById('root')).render(
  <ContadorProvider>
  <BrowserRouter>
    <Home />
  </BrowserRouter>
  </ContadorProvider>
)
