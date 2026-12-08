export default function InputField({ name, label, error, children, ...inputProps }) {
  const errorId = `${name}-error`;

  return (
    <div className={error ? 'field field-invalid' : 'field'}>
      <label htmlFor={name}>{label}</label>

      <div className="input-row">
        <input
          id={name}
          name={name}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          maxLength={20}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          {...inputProps}
        />
        {children}
      </div>

      {error && (
        <p id={errorId} className="error">
          {error}
        </p>
      )}
    </div>
  );
}
