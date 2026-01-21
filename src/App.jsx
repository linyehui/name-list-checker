import { useState } from 'react'
import NameListChecker from './components/NameListChecker'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>📋 Name List Checker</h1>
        <p>Check if names from List A exist in List B</p>
      </header>
      <NameListChecker />
    </div>
  )
}

export default App
