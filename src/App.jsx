import "./App.css";
import { useState } from "react";

function App() {
  const babyStep1SavingsGoal = 1000;
  const [savings, setSavings] = useState(0);
  const [contribution, setContribution] = useState("");
  const progress = (savings / babyStep1SavingsGoal) * 100;
  const roundedProgress = Math.round(progress);

  function addMoney() {
    setSavings((previousSavings) => previousSavings + contribution);
  }

  return (
    <>
      <h1>My Piggy Bank</h1>
      <h2>Goal: Save ${babyStep1SavingsGoal}</h2>
      <p>Current Savings: ${savings}</p>
      <p>Progress: {roundedProgress}%</p>
      <div className="target-bar">
        <div
          className="progress-bar"
          style={{
            width: `${roundedProgress}%`,
            height: "20px",
            backgroundColor: "blue",
          }}
        ></div>
      </div>
      <label>Current Contribution: ${contribution}</label>
      <button onClick={addMoney} disabled={contribution === ""}>
        Add Money
      </button>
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
