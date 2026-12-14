import { useState } from "react";
import "./Input.css";

function isValid(text, min, max) {
  const num = Number(text);
  return text !== "" && num >= min && num <= max;
}

// Sends the number up when it is valid, and null when it is not
function InputBox({ label, onChange, min, max, step, prefix = "", suffix = "", placeholder }) {
  const [text, setText] = useState("");
  const id = label.toLowerCase().replace(" ", "-");
  const showError = text !== "" && !isValid(text, min, max);
  const format = (n) => prefix + n.toLocaleString("en-IN") + suffix;

  const handleChange = (e) => {
    const newText = e.target.value;
    setText(newText);
    onChange(isValid(newText, min, max) ? Number(newText) : null);
  };

  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>{label}</label>
      <div className={showError ? "field__box field__box--error" : "field__box"}>
        {prefix && <span className="field__affix">{prefix}</span>}
        <input id={id} type="number" step={step} placeholder={placeholder} value={text} onChange={handleChange} />
        {suffix && <span className="field__affix">{suffix}</span>}
      </div>

      {showError && (
        <p className="field__error">
          Enter between {format(min)} and {format(max)}
        </p>
      )}
    </div>
  );
}

export default InputBox;
