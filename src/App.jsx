import React from 'react'
import HomePage from './pages/HomePage'
import GeneratorPage from './pages/GeneratorPage'
import { Route, Routes, BrowserRouter } from 'react-router-dom'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/generate" element={<GeneratorPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
