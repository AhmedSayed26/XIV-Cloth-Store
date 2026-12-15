export default function Input({
  name,
  label,
  type = "text",
  autoComplete,
  disabled,
  id,
  error,
  ...rest
}) {
  const inputId = id || name;
  const errorId = `${inputId}-error`;
  const invalid = Boolean(error);

  return (
    <div className={`ui-input${invalid ? " is-invalid" : ""}`}>
      <label className="visually-hidden" htmlFor={inputId}>
        {label}
      </label>
      <input
        id={inputId}
        type={type}
        className="ui-input__control"
        placeholder={label}
        autoComplete={autoComplete}
        disabled={disabled}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? errorId : undefined}
        {...rest}
      />
      {invalid && (
        <p id={errorId} className="ui-input__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
