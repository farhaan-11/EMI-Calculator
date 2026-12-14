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

// value is in months, or null when the input is not valid
function TenureInput({ value, onChange }) {
  const [unit, setUnit] = useState("years");
  const [count, setCount] = useState(String(value / 12));
  const showError = count !== "" && !isValid(count, unit);

  const update = (text, newUnit) => {
    setCount(text);
    setUnit(newUnit);
    onChange(isValid(text, newUnit) ? getMonths(Number(text), newUnit) : null);
  };

  const handleUnit = (e) => {
    const newUnit = e.target.value;
    // 24 months -> 2 years, 18 months -> 2 years (rounded)
    if (value === null) return update(count, newUnit);
    const newCount = newUnit === "years" ? Math.max(1, Math.round(value / 12)) : value;
    update(String(newCount), newUnit);
  };

  return (
    <div className="field">
      <label className="field__label" htmlFor="tenure">Tenure</label>
      <div className={showError ? "field__box field__box--error" : "field__box"}>
        <input
          id="tenure"
          type="number"
          step={1}
          placeholder="e.g. 5"
          value={count}
          onChange={(e) => update(e.target.value, unit)}
        />
        <select className="field__select" value={unit} onChange={handleUnit}>
          <option value="years">Years</option>
          <option value="months">Months</option>
        </select>
      </div>

      {showError && <p className="field__error">Whole numbers only, 3 months to 10 years. For 1.5 years, enter 18 months.</p>}
      {value !== null && (
        <p className="field__hint">
          {Math.floor(value / 12)} yr {value % 12} mo · {value} months
        </p>
      )}
    </div>
  );
}

export default TenureInput;
