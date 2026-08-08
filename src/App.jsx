import './App.css'
import { useState } from 'react'

function App() {
  const [savings, setSavings] = useState(0)
  const [amount] = useState(100)

  function addMoney() {
    setSavings(previousSavings => previousSavings + amount)
    
  }

  return (
    <>
          <h1>My Piggy Bank</h1>
          <h2>
            Goal: Save $1,000
          </h2>
          <p>Current Savings: ${savings}</p>
          <button onClick={addMoney}>Add Money</button>
          <button>Add $25</button>
          <button>Add $100</button>

    </>
  )
}

export default App
