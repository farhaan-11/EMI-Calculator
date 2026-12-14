import { useState } from 'react'
import InputBox from "./components/Input";
import TenureInput from "./components/TenureInput";
import EmiResult from "./components/EmiResult";


function App() {
  const [loanAmount, setLoanAmount] = useState(0)
  const [intrestRate, setIntrestRate] = useState(0)
  const [tenure, setTenure] = useState(12) // always in MONTHS (3 – 120)

  return (
    <>
      
      <h1>emi calc</h1>

      <div className="inputs">
        <InputBox
          label="Loan Amount"
          value={loanAmount}
          onChange={setLoanAmount}
          min={0}
          max={1000000}
          step={10000}
          prefix="₹"
          placeholder="5,00,000"
        />

        <InputBox
          label="Interest Rate"
          value={intrestRate}
          onChange={setIntrestRate}
          min={0}
          max={30}
          step={0.1}
          suffix="%"
          placeholder="8.5"
        />

        <TenureInput value={tenure} onChange={setTenure} />
      </div>

      <EmiResult loanAmount={loanAmount} rate={intrestRate} months={tenure} />
    </>
  )
}

export default App
