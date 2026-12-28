function Select({
  label,
  name,
  value,
  onChange,
  options,
  error,
  required = false
}) {
  return (
    <div className="form-group">
      <label htmlFor={name}>
        {label} {required && '*'}
      </label>

      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className={error ? 'form-input input-error' : 'form-input'}
      >
        <option value="">선택해 주세요</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      {error && <span className="error-message">{error}</span>}
    </div>
  )
}

export default Select