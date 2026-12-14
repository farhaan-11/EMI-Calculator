import "./Input.css";

function InputBox({ label, value, onChange, min, max, step, prefix, suffix, placeholder }) {
  const id = label.toLowerCase().replace(" ", "-");

  // Keep the number between min and max
  const handleChange = (e) => {
    const num = Number(e.target.value);
    onChange(Math.min(Math.max(num, min), max));
  };

  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>{label}</label>
      <div className="field__box">
        {prefix && <span className="field__affix">{prefix}</span>}
        <input
          id={id}
          type="number"
          step={step}
          placeholder={placeholder}
          value={value || ""}
          onChange={handleChange}
        />
        {suffix && <span className="field__affix">{suffix}</span>}
      </div>
    </div>
  );
}

export default InputBox;
