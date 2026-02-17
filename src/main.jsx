import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './index.css'
import Home from './pages/Home'
import Builder from './pages/Builder'
import Preview from './pages/Preview'
import ProofPage from './pages/ProofPage'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/builder" element={<Builder />} />
        <Route path="/preview" element={<Preview />} />
        <Route path="/proof" element={<ProofPage />} />
        <Route path="/rb/proof" element={<ProofPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
