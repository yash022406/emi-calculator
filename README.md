# EMI Calculator

A small, responsive loan EMI calculator built with **React 19**, **Vite** and **Tailwind CSS v4**.

Enter a loan amount, an annual interest rate and a tenure. You get the monthly EMI, the total interest and the total amount payable as you type, with a chart showing how much of the total is principal and how much is interest.

## Features

- Live calculation, with no submit button
- A text box plus a slider for every input
- A two-part loan amount slider (see [Loan amount slider](#loan-amount-slider))
- Loan amount shown with Indian-style commas (e.g. 10,00,00,000)
- Tenure in **years or months**: switching units converts the value
- Input validation with inline, accessible error messages
- Results: monthly EMI, principal, total interest, total payable, and a principal vs. interest donut chart
- Dark, glassy theme that works on mobile and desktop


## Project structure

```
src/
├── components/
│   ├── EmiCalculator.jsx   # Puts the form and results together
│   ├── InputField.jsx      # Labelled input + range slider + error message
│   ├── UnitToggle.jsx      # Years / months switch
│   ├── ResultPanel.jsx     # EMI and summary rows
│   └── DonutChart.jsx      # SVG principal vs. interest chart
├── hooks/
│   └── useEmiCalculator.js # State, validation and computed result
├── utils/
│   ├── emi.js              # EMI formula, validation, input limits
│   ├── format.js           # INR currency formatting
│   └── sliderScale.js      # Two-part slider scale for the loan amount
├── App.jsx                 # Page layout
├── main.jsx
└── index.css               # Tailwind import + slider styles
```

The business logic in `utils/` is made of pure functions with no React in them. `useEmiCalculator` holds the state, and the components only display it.

## Formula

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

- `P`: principal (the loan amount)
- `r`: monthly interest rate (annual rate ÷ 12 ÷ 100)
- `n`: number of monthly instalments

When the rate is 0%, EMI is simply `P / n`.

Total interest = `EMI × n − P`.

## Loan amount slider

A plain slider from ₹1,000 to ₹10 Cr moves in lakhs with every small drag, which makes typical loan amounts hard to pick. So the slider is split into two equal halves:

| Slider part  | Range         | Rounds to nearest |
| ------------ | ------------- | ----------------- |
| Left half    | ₹1K – ₹1Cr    | ₹1,000            |
| Right half   | ₹1Cr – ₹10Cr  | ₹1 lakh           |

- A notch marks the middle of the track, and the labels **₹1K · ₹1Cr · ₹10Cr** sit under it.
- The ₹1Cr label turns violet once the amount passes ₹1Cr, so it's clear which half you're in.
- Typing an amount in the box moves the slider to the matching spot.

The conversion between slider position and amount is in `utils/sliderScale.js`. The split point and step sizes are set in `AMOUNT_SCALE` in `components/EmiCalculator.jsx`.

## Validation rules

| Field         | Allowed range                    |
| ------------- | -------------------------------- |
| Loan amount   | ₹1,000 – ₹10,00,00,000           |
| Interest rate | 0% – 50% per year                |
| Tenure        | 1 – 30 years (or 1 – 360 months), whole numbers only |

Empty fields, text that isn't a number, negative numbers and values outside these ranges are rejected. Each bad field shows an error message, and the results stay hidden until every field is valid.
