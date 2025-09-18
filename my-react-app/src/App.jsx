import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const currentDate = new Date().toLocaleString();

  return (
    <>
      <div>
        <h1>Current Date and Time</h1>
        <p>{currentDate}</p>
      </div>
    </>
  )
}

export default App
