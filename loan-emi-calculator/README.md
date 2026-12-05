# Loan EMI Calculator

A responsive Loan EMI Calculator built using Angular and TypeScript.
The application helps users estimate monthly loan repayments,
total interest and total payable amounts.

## Features

- Loan amount, interest rate and tenure inputs
- Reactive Forms and input validation
- Real-time EMI calculation
- Interactive range sliders
- Dynamic doughnut chart
- Indian currency formatting
- Zero-interest loan support
- Responsive design
- Reset functionality

## Technology Stack

- Angular
- TypeScript
- HTML5
- CSS3
- RxJS
- Angular Reactive Forms

## Installation

1. Clone or download the repository.
2. Open the project directory.
3. Install dependencies:

   npm install

4. Start the development server:

   ng serve

5. Open http://localhost:4200 in your browser.

## EMI Formula

EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)

Where:

- P = Principal loan amount
- R = Monthly interest rate
- N = Loan tenure in months

For zero-interest loans:

EMI = Principal / Total Months

Total Payment = EMI × Total Months

Total Interest = Total Payment - Principal

## Input Validation

- Loan amount: INR 1,000 to INR 10 crore
- Annual interest rate: 0% to 100%
- Loan tenure: 1 to 40 whole years

## Disclaimer

The results are estimates based on a fixed interest rate
and do not include lender-specific fees or additional charges.

## Purpose

Technical sample assignment for Credit Samadhaan.