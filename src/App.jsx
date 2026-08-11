import "./App.css";
import { useState } from "react";

function App() {
  const [savings, setSavings] = useState(0);
  const [contribution, setContribution] = useState("");

  function addMoney() {
    setSavings((previousSavings) => previousSavings + contribution);
  }

  return (
    <>
      <h1>My Piggy Bank</h1>
      <h2>Goal: Save $1,000</h2>
      <p>Current Savings: ${savings}</p>
      <label>Current Contribution: ${contribution}</label>
      <button onClick={addMoney}>Add Money</button>
      <button onClick={() => setContribution(25)}>Add $25</button>
      <button onClick={() => setContribution(100)}>Add $100</button>
      <input
        type="number"
        value={contribution}
        onChange={(event) =>
          setContribution(
            event.target.value === "" ? "" : Number(event.target.value), //If the input is empty keep it empty, otherwise, convert to a number
          )
        }
      />
    </>
  );
}

export default App;
