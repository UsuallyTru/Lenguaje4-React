import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

import Home from './pages/Home.jsx'
import Contacto from './pages/Contacto.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename="/Lenguaje4-React">
      <Routes>
        {/* App es tu layout (navbar, etc.) */}
        <Route element={<App />}>
          <Route index element={<Home />} />           {/* "/" */}
          <Route path="contacto" element={<Contacto />} /> {/* "/contacto" */}
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
)

