import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import IntroScreen from './pages/IntroScreen'
import HomePage from './pages/HomePage'
import MemoriesPage from './pages/MemoriesPage'
import CakePage from './pages/CakePage'
import StarsBg from './components/StarsBg'
import './App.css'

function App() {
  const location = useLocation()
  const [introFinished, setIntroFinished] = useState(false)

  return (
    <>
      <StarsBg />
      <AnimatePresence mode="wait">
        {!introFinished ? (
          <IntroScreen key="intro" onFinish={() => setIntroFinished(true)} />
        ) : (
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/memories" element={<MemoriesPage />} />
            <Route path="/cake" element={<CakePage />} />
          </Routes>
        )}
      </AnimatePresence>
    </>
  )
}

export default App
