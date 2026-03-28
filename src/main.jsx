import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { CatalogGate } from './components/CatalogGate.jsx'
import { CatalogProvider } from './context/CatalogContext.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <CatalogProvider>
        <CatalogGate />
      </CatalogProvider>
    </BrowserRouter>
  </StrictMode>,
)
