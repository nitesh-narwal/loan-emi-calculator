# Loan EMI Calculator

A small React app that works out the monthly EMI (Equated Monthly Instalment) for a loan, along with the total interest and the total amount repaid. All amounts are shown in rupees with Indian digit grouping.

![Calculator showing the EMI for a ₹10,00,000 loan at 8.5% over 20 years](screenshots/calculator.png)

## Features

- Inputs for loan amount, annual interest rate and tenure
- Tenure can be entered in years or months
- Shows monthly EMI, total interest and total repayment
- Handles 0% interest loans
- Validation messages next to the field that needs fixing
- Results change only after a successful calculation
- Rupee formatting with lakh and crore grouping, e.g. ₹10,00,000.00
- Layout adapts to mobile and desktop screens

## Technologies used

- React 19 (function components and hooks)
- Vite
- Plain CSS
- Node's built-in test runner (`node:test`)

## Running locally

You need Node.js 20.19 or later in the 20.x line, or 22.12 and above.

```bash
git clone https://github.com/nitesh-narwal/loan-emi-calculator.git
cd loan-emi-calculator
npm install
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Starts the development server             |
| `npm test`        | Runs the calculation and validation tests |
| `npm run build`   | Creates a production build in `dist/`     |
| `npm run preview` | Serves the production build locally       |

## How the EMI is calculated

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

| Symbol | Meaning                                              |
| ------ | ---------------------------------------------------- |
| `P`    | Principal, the amount borrowed                       |
| `r`    | Monthly interest rate: annual rate ÷ 12 ÷ 100        |
| `n`    | Number of monthly instalments (years × 12 or months) |

The totals follow from the EMI:

```
Total repayment = EMI × n
Total interest  = Total repayment − P
```

**Worked example:** ₹1,00,000 at 12% a year for 12 months.

1. `r = 12 / 12 / 100 = 0.01`
2. `(1 + r)^n = 1.01^12 ≈ 1.126825`
3. `EMI = 100000 × 0.01 × 1.126825 / 0.126825 ≈ ₹8,884.88`

**0% interest:** when `r` is 0 the denominator `(1 + r)^n − 1` is also 0, so the formula cannot be used. The EMI is simply `P / n`.

**Rounding:** the app keeps full precision while calculating and rounds only the values it displays, to two decimal places. Because of this, multiplying the displayed EMI by the number of months can differ slightly from the displayed total. For the 20-year example below the difference is ₹0.56. Lenders usually adjust this in the final instalment.

## Example calculations

| Loan amount | Annual rate | Tenure    | Monthly EMI | Total interest | Total repayment |
| ----------- | ----------- | --------- | ----------- | -------------- | --------------- |
| ₹1,00,000   | 12%         | 12 months | ₹8,884.88   | ₹6,618.55      | ₹1,06,618.55    |
| ₹5,00,000   | 10%         | 5 years   | ₹10,623.52  | ₹1,37,411.34   | ₹6,37,411.34    |
| ₹10,00,000  | 8.5%        | 20 years  | ₹8,678.23   | ₹10,82,775.76  | ₹20,82,775.76   |
| ₹25,00,000  | 9%          | 15 years  | ₹25,356.66  | ₹20,64,199.63  | ₹45,64,199.63   |
| ₹60,000     | 0%          | 12 months | ₹5,000.00   | ₹0.00          | ₹60,000.00      |

Each of these is checked in `tests/emi.test.js`.

## Input rules

| Field         | Accepted                                            | Rejected                                                  |
| ------------- | --------------------------------------------------- | --------------------------------------------------------- |
| Loan amount   | ₹1 to ₹100 crore; decimals and commas are fine      | Empty, text, negative, zero, above ₹100 crore             |
| Interest rate | 0% to 100%, up to 2 decimal places                  | Empty, text, negative, above 100%, more than 2 decimals   |
| Tenure        | Up to 40 years (480 months), adding to whole months | Empty, text, zero, negative, part months, over 40 years   |

A tenure of 1.5 years is accepted because it is 18 months. 1.3 years is not, because it is 15.6 months.

## Project structure

```
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
├── screenshots/
│   └── calculator.png
├── src/
│   ├── main.jsx                React entry point
│   ├── App.jsx                 Holds the latest result
│   ├── index.css               All styles
│   ├── components/
│   │   ├── LoanForm.jsx        Form state, validation and submit
│   │   ├── InputField.jsx      Label, input and error message
│   │   └── ResultSummary.jsx   EMI and repayment breakdown
│   └── utils/
│       ├── emi.js              EMI formula and totals
│       ├── validation.js       Parsing and input rules
│       └── format.js           Rupee formatting
└── tests/
    ├── emi.test.js
    └── validation.test.js
```

## Assumptions and limitations

- The interest rate stays the same for the whole tenure.
- Interest is charged monthly on the reducing balance.
- Processing fees, insurance and prepayments are not included.
- A lender's figures may differ a little because of their own rounding rules.
