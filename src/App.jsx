
import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'

function App() {

  const [selectedArea, setSelectedArea] = useState('Visão geral')

  return (
    <div className="app-container">

      <Header />

      <div className="main-layout">

        <Sidebar
          selectedArea={selectedArea}
          setSelectedArea={setSelectedArea}
        />

        <Dashboard selectedArea={selectedArea} />

      </div>
    </div>
  )
}

export default App
