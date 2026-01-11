import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Dashboard from './components/Dashboard'

function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/database/:id" element={<Dashboard />} />
      </Routes>
    </AppProvider>
  )
}

export default App