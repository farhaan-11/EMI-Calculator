import "./EmiResult.css";

const rupees = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

function getEmi(loan, rate, months) {
  const r = rate / 12 / 100;
  // At 0% interest, just split the loan into equal parts
  if (r === 0) return loan / months;
  const x = Math.pow(1 + r, months);
  return (loan * r * x) / (x - 1);
}

function EmiResult({ loanAmount, rate, months }) {
  if (loanAmount === null || rate === null || months === null) {
    return <p className="result__empty">Fill all three fields correctly to see your EMI</p>;
  }

  const emi = getEmi(loanAmount, rate, months);
  const total = emi * months;
  const interest = total - loanAmount;
  const principalPct = Math.round((loanAmount / total) * 100);

  return (
    <div className="result">
      <div className="result__tiles">
        <div className="tile tile--main">
          <p className="tile__label">Monthly EMI</p>
          <p className="tile__value">{rupees(emi)}</p>
          <p className="tile__sub">per month</p>
        </div>

        <div className="tile">
          <p className="tile__label">Total Interest</p>
          <p className="tile__value">{rupees(interest)}</p>
          <p className="tile__sub">extra you pay</p>
        </div>

        <div className="tile">
          <p className="tile__label">Total Payable</p>
          <p className="tile__value">{rupees(total)}</p>
          <p className="tile__sub">in {months} months</p>
        </div>
      </div>

      <div className="bar">
        <div className="bar__principal" style={{ width: `${principalPct}%` }} />
      </div>
      <div className="bar__legend">
        <span><i className="dot dot--principal" /> Principal {principalPct}%</span>
        <span><i className="dot dot--interest" /> Interest {100 - principalPct}%</span>
      </div>
    </div>
  );
}

export default EmiResult;
