# EMI Calculator

A small loan EMI calculator I built with React and Vite.
You enter the loan amount, interest rate and tenure, and it shows your
monthly EMI, total interest and total amount payable.

**Live demo:** https://emi-calculator-woad.vercel.app/

## How to run

```bash
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

## Features

- Three inputs: loan amount, interest rate and tenure
- Tenure can be entered in years or months
- Shows monthly EMI, total interest and total payable
- A bar that shows how much of your payment is principal and how much is interest
- Results update as you type, so there is no "Calculate" button

## Validation

| Field         | Rule                                      |
|---------------|-------------------------------------------|
| Loan amount   | ₹10,000 to ₹10,00,00,000 (10 crore)       |
| Interest rate | 0% to 30%, decimals allowed (like 8.5)    |
| Tenure        | Whole numbers only, 3 months to 10 years  |

- If a value is wrong, the box turns red and a short message explains the rule.
- I don't show an error on an empty box. The error only shows after you type something wrong.
- If any field is wrong, I hide the EMI and show a message instead.
  I don't want to show a result based on bad input.

## How the EMI is calculated

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

- P = loan amount
- r = monthly interest rate (yearly rate ÷ 12 ÷ 100)
- n = tenure in months

Total payable = EMI × n
Total interest = Total payable − P

## Some decisions I made

- **The loan limit goes up to 10 crore.** I wanted the calculator to work for
  big loans like home loans too, not just small personal loans.
- **I store tenure in months.** The user can pick years or months,
  but inside the app it is always months. The formula needs months anyway,
  so this keeps things simple.
- **Whole numbers only for tenure.** If someone wants 1.5 years,
  they can pick "Months" and enter 18. The error message tells them this.
- **0% interest is allowed.** Some loans are "no-cost EMI".
  The normal formula breaks at 0%, so in that case I just divide the loan
  by the number of months.
- **I don't keep the EMI in state.** I calculate it from the three inputs
  every time. This way it can never go out of sync with the inputs.
- **An invalid input sends `null` to the parent.** That is how the result
  section knows when to hide the EMI.

## Project structure

```
src/
├── App.jsx                  # holds the three values and puts everything together
└── components/
    ├── Input.jsx            # reusable input for loan amount and interest rate
    ├── TenureInput.jsx      # tenure input with the years/months dropdown
    └── EmiResult.jsx        # calculates and shows the EMI, interest and total
```
