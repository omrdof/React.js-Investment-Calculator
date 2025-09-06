import Header from "./Components/Header.jsx";
import UserInput from "./Components/UserInput.jsx";
import ResultsTable from "./Components/ResultsTable.jsx"
import { useState } from "react";
import calculateInvestmentResults from "./util/investment.js"


function App() {
  const [inputs, setInputs] = useState({
    initialInvestment:15000,
    annualInvestment:1200,
    expectedReturn:10,
    duration: 5,
    expenses: 1200,
    expensesAnnualIncrease: 10
  })

  const results = calculateInvestmentResults(inputs)
  console.log(results);
  
  return (
    <>
        <Header />
        <UserInput inputs = {inputs} setInputs = {setInputs} />
        {inputs.duration > 0 ? <ResultsTable results = {results} /> : <p className="center">Enter Valid Input</p>}
        
    </>

  )
}

export default App
