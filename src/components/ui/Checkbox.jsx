export default function Checkbox({
  name,
  children,
  disabled,
  id,
  checked,
  onChange,
  onBlur,
  error,
}) {
  const inputId = id || name;
  const errorId = `${inputId}-error`;
  const invalid = Boolean(error);

  return (
    <div>
      <label
        className={`ui-check${invalid ? " is-invalid" : ""}`}
        htmlFor={inputId}
      >
        <input
          id={inputId}
          name={name}
          type="checkbox"
          className="ui-check__box"
          checked={checked}
          onChange={onChange}
          onBlur={onBlur}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? errorId : undefined}
        />

        <span className="ui-check__label">{children}</span>
      </label>

      {invalid && (
        <p id={errorId} className="ui-check__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
