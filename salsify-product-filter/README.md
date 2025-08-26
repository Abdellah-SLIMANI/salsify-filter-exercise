# Salsify Product Filter

A React + TypeScript implementation of a product filtering interface. This was built for the Salsify coding exercise.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

## What it does

This app lets you filter a list of products using different criteria. You can:

- Select a product property (name, color, weight, etc.)
- Choose how you want to filter (equals, contains, greater than, etc.)
- Enter a value to filter by
- See the results update in real time

## How to use it

1. Pick a property from the dropdown
2. Choose an operator (the available options depend on the property type)
3. Enter a value in the input field
4. Click "Apply Filter" to see the results
5. Click "Clear Filter" to reset everything

## Project Structure

```
src/
├── components/
│   ├── PropertySelect.tsx    # Property dropdown
│   ├── OperatorSelect.tsx    # Operator dropdown  
│   ├── ValueInput.tsx        # Value input field
│   ├── ProductList.tsx       # Shows filtered products
│   └── FilterDisplay.tsx     # Shows active filter
├── hooks/
│   └── useFilter.ts          # Main filtering logic
├── utils/
│   └── filterUtils.ts        # Helper functions
├── types/
│   └── index.ts              # TypeScript types
├── data/
│   └── datastore.ts          # Sample product data
├── App.tsx
└── App.css
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production  
- `npm run preview` - Preview production build

## How filtering works

The app supports different operators depending on the property type:

**String properties** (like Product Name):
- Equals - exact match
- Contains - substring search (case insensitive)
- Has any value / Has no value
- Is any of - matches any value from a comma-separated list

**Number properties** (like weight):
- Equals - exact number match
- Greater than / Less than - numeric comparison
- Has any value / Has no value
- Is any of - matches any number from a comma-separated list

**Enumerated properties** (like category):
- Equals - exact match
- Has any value / Has no value  
- Is any of - matches any value from a list

## Technical details

Built with:
- React 19 with TypeScript
- Vite for build tooling
- Custom hooks for state management
- CSS for styling (no external UI libraries)

The filtering logic is separated into utility functions to keep components clean. The main state management happens in the `useFilter` hook.

## Sample data

The app includes sample product data with properties like:
- Product Name (string)
- color (enumerated: red, blue, green)
- weight (oz) (number)
- category (enumerated: tools, electronics, kitchen)
- wireless (enumerated: true, false)

## Notes

This is a coding exercise focused on demonstrating React/TypeScript skills and clean code architecture. The UI is intentionally simple to focus on functionality rather than visual design.
