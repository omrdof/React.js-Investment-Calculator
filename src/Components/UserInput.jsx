import { useState } from "react"



export default function UserInput({inputs, setInputs}) {
    
    function handelTextChange(event, inputType) {
        const inputValue = event.target.value;
        setInputs((prev) => ({
            ...prev ,
            [inputType] : +inputValue
        }))
    }

    return(
        <div id="user-input">
            <div className="input-group">
                <p>
                    <label>Initial investment</label>
                    <input type="number" required value={inputs.initialInvestment} onChange={(event)=>handelTextChange(event, "initialInvestment")}/>
                </p>
                <p>
                    <label>Anual investment</label>
                    <input type="number" required value={inputs.annualInvestment} onChange={(event)=>handelTextChange(event, "annualInvestment")}/>
                </p>
                <p>
                    <label>yearly Expected return rate</label>
                    <input type="number" required value={inputs.expectedReturn} onChange={(event)=>handelTextChange(event, "expectedReturn")} />
                </p>
                <p>
                    <label>Annual Expenses</label>
                    <input type="number" min = "0" required value={inputs.expenses} onChange={(event)=>handelTextChange(event, "expenses")} />
                </p>
                <p>
                    <label>Annual Expenses increase rate</label>
                    <input type="number" min = "0" required value={inputs.expensesAnnualIncrease} onChange={(event)=>handelTextChange(event, "expensesAnnualIncrease")} />
                </p>
                <p>
                    <label>Duration</label>
                    <input type="number" min = "0" required value={inputs.duration} onChange={(event)=>handelTextChange(event, "duration")} />
                </p>
            </div>            
        </div>
    )
}