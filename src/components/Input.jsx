function Input({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  required = false,
  min,
  max,
  step,
  disabled = false
}) {
  return (
    <div className="form-group">
      <label htmlFor={name}>
        {label} {required && '*'}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        className={
          error ? 'form-input input-error' : 'form-input'
        }
      />

      {error && (
        <span className="error-message">{error}</span>
      )}
    </div>
  )
}

export default Input