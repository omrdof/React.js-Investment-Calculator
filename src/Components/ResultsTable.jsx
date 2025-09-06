import {formatter} from "../util/investment.js"


export default function ResultsTable({results}){
    let totalInterest = 0;
    return(
        <table id="result">
            <thead>
                <tr>
                    <th>Year</th>
                    <th>investment value</th>
                    <th>interest</th>
                    <th>total interest</th>
                    <th>investment capital</th>
                    <th>expenses</th>

                </tr>
            </thead>
            <tbody>
                {
                    results.map((element, index) => {
                        totalInterest += element.interest;
                        let investmentCapital = element.valueEndOfYear - totalInterest;
                        return(
                            <tr key={index}>
                                <td>{element.year}</td>
                                <td>{formatter.format(element.valueEndOfYear)}</td>
                                <td>{formatter.format(element.interest)}</td>
                                <td>{formatter.format(totalInterest)}</td>
                                <td>{formatter.format(investmentCapital)}</td>
                                <td>{formatter.format(element.expenses)}</td>

                            </tr>
                        )
                    })
                }
                
            </tbody>
        </table>
    )
}