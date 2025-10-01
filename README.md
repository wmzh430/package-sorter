# Package Sorter

## Objective
Function to classify packages into STANDARD, SPECIAL, or REJECTED stacks based on volume, dimensions, and mass.

## Rules
- Bulky if volume >= 1,000,000 cm³ OR any dimension >= 150 cm.
- Heavy if mass >= 20 kg.
- STANDARD: not bulky and not heavy.
- SPECIAL: bulky OR heavy.
- REJECTED: both bulky AND heavy.

## Files
- `sort.ts`: Contains the sorting logic.
- `sort.test.ts`: Jest test cases.
- `package.json`: Project dependencies and scripts.

## Run Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run tests:
   ```bash
   npm test
   ```
