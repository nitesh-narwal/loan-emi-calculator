import { formatRupees } from '../utils/format.js';

export default function ResultSummary({ result }) {
  return (
    <section className="result" aria-live="polite" aria-atomic="true">
      <h2>Monthly EMI</h2>

      {result === null ? (
        <p className="muted">Enter your loan details and press Calculate EMI.</p>
      ) : (
        <>
          <p className="emi">{formatRupees(result.emi)}</p>
          <p className="muted">
            {result.months} monthly {result.months === 1 ? 'instalment' : 'instalments'} at{' '}
            {result.annualRate}% a year
          </p>

          <dl className="breakdown">
            <div>
              <dt>Principal</dt>
              <dd>{formatRupees(result.principal)}</dd>
            </div>
            <div>
              <dt>Total interest</dt>
              <dd>{formatRupees(result.totalInterest)}</dd>
            </div>
            <div className="breakdown-total">
              <dt>Total repayment</dt>
              <dd>{formatRupees(result.totalPayment)}</dd>
            </div>
          </dl>
        </>
      )}
    </section>
  );
}
