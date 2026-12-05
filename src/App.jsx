import { useState } from "react";
import "./App.css";

export default function App() {
  const [loanAmount, setLoanAmount] = useState("");
  const [interestRate, setInterestState] = useState("");
  const [loanTenure, setLoanTenure] = useState("");
  const [emiResult, setEmiResult] = useState(null);
  const [interestResult, setInterestResult] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    const principal = Number(loanAmount);
    const annualRate = Number(interestRate);
    const years = Number(loanTenure);
    const months = years * 12;
    const monthlyRate = annualRate / 12 / 100;
    let emi;

    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      emi =
        (principal * monthlyRate * (1 + monthlyRate) ** months) /
        ((1 + monthlyRate) ** months - 1);
    }
    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;
    setEmiResult(emi);
    setInterestResult(totalInterest);
  }
  return (
    <div className="container">
      <div className="header">
        <h1>Loan EMI Calculator</h1>
        <p>Calculate your monthly loan payment</p>
      </div>
      <form onSubmit={handleSubmit} className="calculator-card">
        <div className="input-container">
          <label htmlFor="loanAmount">Loan Amount (₹) : </label>
          <input
            type="number"
            min={1}
            id="loanAmount"
            placeholder="Enter Loan Amount"
            value={loanAmount}
            onChange={(e) => setLoanAmount(e.target.value)}
            required
          />
        </div>
        <div className="input-container">
          <label htmlFor="interestRate">Annual Interest Rate (%) : </label>
          <input
            value={interestRate}
            min={0}
            type="number"
            placeholder="Enter Interest Rate"
            id="interestRate"
            onChange={(e) => setInterestState(e.target.value)}
            required
          />
        </div>
        <div className="input-container">
          <label htmlFor="loanTenure">Loan Tenure (Years) : </label>
          <input
            value={loanTenure}
            min={1}
            type="number"
            placeholder="Enter Loan Tenure"
            id="loanTenure"
            onChange={(e) => setLoanTenure(e.target.value)}
            required
          />
        </div>
        <button type="submit">Calculate EMI</button>
      </form>
      {emiResult !== null && (
        <div className="result-card">
          <h2>Calculation Results</h2>

          <p>Monthly EMI: ₹{emiResult.toFixed(2)}</p>

          <p>Total Interest: ₹{interestResult.toFixed(2)}</p>
        </div>
      )}
    </div>
  );
}
