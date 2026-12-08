import { useState } from 'react';
import LoanForm from './components/LoanForm.jsx';
import ResultSummary from './components/ResultSummary.jsx';
import { calculateLoan } from './utils/emi.js';

export default function App() {
  const [result, setResult] = useState(null);

  function handleCalculate({ principal, annualRate, months }) {
    setResult({
      principal,
      annualRate,
      months,
      ...calculateLoan(principal, annualRate, months),
    });
  }

  return (
    <main className="page">
      <header className="page-header">
        <h1>Loan EMI Calculator</h1>
        <p>Find your monthly instalment and what the loan costs in total.</p>
      </header>

      <div className="calculator">
        <LoanForm onCalculate={handleCalculate} />
        <ResultSummary result={result} />
      </div>
    </main>
  );
}
