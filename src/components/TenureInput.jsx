import { useState } from "react";
import "./Input.css";

function getMonths(count, unit) {
  return unit === "years" ? count * 12 : count;
}

// Tenure must be a whole number, between 3 months and 10 years
function isValid(text, unit) {
  const count = Number(text);
  const months = getMonths(count, unit);
  return text !== "" && Number.isInteger(count) && months >= 3 && months <= 120;
}

// value is always in months
function TenureInput({ value, onChange }) {
  const [unit, setUnit] = useState("years");
  const [count, setCount] = useState(String(value / 12));

  const handleCount = (e) => {
    const text = e.target.value;
    setCount(text);
    if (isValid(text, unit)) onChange(getMonths(Number(text), unit));
  };

  const handleUnit = (e) => {
    const newUnit = e.target.value;
    // 24 months -> 2 years, 18 months -> 2 years (rounded)
    const newCount = newUnit === "years" ? Math.max(1, Math.round(value / 12)) : value;
    setUnit(newUnit);
    setCount(String(newCount));
    onChange(getMonths(newCount, newUnit));
  };

  const valid = isValid(count, unit);

  return (
    <div className="field">
      <label className="field__label" htmlFor="tenure">Tenure</label>
      <div className={valid ? "field__box" : "field__box field__box--error"}>
        <input id="tenure" type="number" step={1} placeholder="e.g. 5" value={count} onChange={handleCount} />
        <select className="field__select" value={unit} onChange={handleUnit}>
          <option value="years">Years</option>
          <option value="months">Months</option>
        </select>
      </div>

      {valid ? (
        <p className="field__hint">
          {Math.floor(value / 12)} yr {value % 12} mo · {value} months
        </p>
      ) : (
        <p className="field__error">3 months to 10 years only. For 1.5 years, enter 18 months.</p>
      )}
    </div>
  );
}

export default TenureInput;
