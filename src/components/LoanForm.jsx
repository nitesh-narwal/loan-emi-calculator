import { useState } from 'react';
import InputField from './InputField.jsx';
import { parseAmount, parseNumber, toMonths, validateLoan } from '../utils/validation.js';

const emptyForm = { amount: '', rate: '', tenure: '', tenureUnit: 'years' };

export default function LoanForm({ onCalculate }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    const errorKey = name === 'tenureUnit' ? 'tenure' : name;

    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [errorKey]: '' });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validateLoan(form);
    setErrors(nextErrors);

    const [firstInvalidField] = Object.keys(nextErrors);
    if (firstInvalidField) {
      event.target.elements[firstInvalidField].focus();
      return;
    }

    onCalculate({
      principal: parseAmount(form.amount),
      annualRate: parseNumber(form.rate),
      months: toMonths(parseNumber(form.tenure), form.tenureUnit),
    });
  }

  return (
    <form className="loan-form" onSubmit={handleSubmit}>
      <InputField
        name="amount"
        label="Loan amount (₹)"
        placeholder="e.g. 5,00,000"
        value={form.amount}
        error={errors.amount}
        onChange={handleChange}
      />

      <InputField
        name="rate"
        label="Interest rate (% per year)"
        placeholder="e.g. 8.5"
        value={form.rate}
        error={errors.rate}
        onChange={handleChange}
      />

      <InputField
        name="tenure"
        label="Loan tenure"
        placeholder={form.tenureUnit === 'years' ? 'e.g. 5' : 'e.g. 60'}
        value={form.tenure}
        error={errors.tenure}
        onChange={handleChange}
      >
        <select
          name="tenureUnit"
          aria-label="Tenure unit"
          value={form.tenureUnit}
          onChange={handleChange}
        >
          <option value="years">Years</option>
          <option value="months">Months</option>
        </select>
      </InputField>

      <button type="submit">Calculate EMI</button>
    </form>
  );
}
