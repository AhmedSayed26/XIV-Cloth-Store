import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "../Icons.jsx";

export default function PasswordInput({
  name,
  label,
  value,
  onChange,
  onBlur,
  error,
  disabled,
  autoComplete,
  id,
}) {
  const [visible, setVisible] = useState(false);

  const invalid = Boolean(error);
  const inputId = id || name;
  const errorId = `${inputId}-error`;

  return (
    <div className={`ui-input${invalid ? " is-invalid" : ""}`}>
      <label className="visually-hidden" htmlFor={inputId}>
        {label}
      </label>

      <input
        id={inputId}
        name={name}
        type={visible ? "text" : "password"}
        className="ui-input__control ui-input__control--password"
        placeholder={label}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        autoComplete={autoComplete}
        disabled={disabled}
        spellCheck={false}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? errorId : undefined}
      />

      <button
        type="button"
        className="ui-input__toggle"
        onClick={() => setVisible((prev) => !prev)}
        disabled={disabled}
        aria-pressed={visible}
        aria-label={visible ? "Hide password" : "Show password"}
      >
        {visible ? <EyeOffIcon /> : <EyeIcon />}
        {visible ? "Hide" : "Show"}
      </button>

      {invalid && (
        <p id={errorId} className="ui-input__error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
