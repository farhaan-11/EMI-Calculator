import { useState } from 'react'
import InputBox from "./components/Input";


function App() {
  const [loanAmount, setLoanAmount] = useState(0)
  const [intrestRate, setIntrestRate] = useState(0)
  const [tenure, setTenure] = useState(0)

  return (
    <>
      
 <h1>emi calc</h1>
 <InputBox/>
    </>
  )
}

export default App
