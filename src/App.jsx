import { useState } from 'react'
import "./App.css";
import InputBox from "./components/Input";
import TenureInput from "./components/TenureInput";
import EmiResult from "./components/EmiResult";


function App() {
  // Each value is null until its input is valid
  const [loanAmount, setLoanAmount] = useState(null)
  const [interestRate, setInterestRate] = useState(null)
  const [tenure, setTenure] = useState(12) // in months

  return (
    <>
      <header className="header">
        <span className="header__badge">Loan Planner</span>
        <h1 className="header__title">
          <span>EMI</span> Calculator
        </h1>
        <p className="header__sub">Know your monthly payment and total interest before you borrow.</p>
      </header>

      <div className="inputs">
        <InputBox
          label="Loan Amount"
          onChange={setLoanAmount}
          min={10000}
          max={100000000}
          step={10000}
          prefix="₹"
          placeholder="5,00,000"
        />

        <InputBox
          label="Interest Rate"
          onChange={setInterestRate}
          min={0}
          max={30}
          step={0.1}
          suffix="%"
          placeholder="8.5"
        />

        <TenureInput value={tenure} onChange={setTenure} />
      </div>

      <EmiResult loanAmount={loanAmount} rate={interestRate} months={tenure} />
    </>
  )
}

export default App
