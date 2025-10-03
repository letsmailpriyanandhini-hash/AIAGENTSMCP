# Playwright Testing Project

This is a Playwright testing project set up for automated browser testing.

## Getting Started

### Installation
The project is already set up with Playwright. If you need to reinstall:
```bash
npm install
npx playwright install
```

### Running Tests

- **Run all tests**: `npm test`
- **Run tests in headed mode**: `npm run test:headed`
- **Run tests with UI mode**: `npm run test:ui`
- **Debug tests**: `npm run test:debug`
- **Show test report**: `npm run test:report`
- **Generate tests with codegen**: `npm run test:codegen`

### Test Files

- `tests/example.spec.js` - Basic Playwright demo tests
- `tests/google-search.spec.js` - Google search and navigation tests

### Configuration

The project is configured via `playwright.config.js` with:
- Support for Chromium, Firefox, and WebKit browsers
- HTML reporting
- Screenshot and video capture on failures
- Trace collection for debugging

### Useful Commands

```bash
# Run tests in a specific browser
npx playwright test --project=chromium

# Run a specific test file
npx playwright test tests/example.spec.js

# Run tests in debug mode
npx playwright test --debug

# Generate new tests interactively
npx playwright codegen https://example.com
```

## Project Structure

```
AIAGENTSMCP/
├── tests/
│   ├── example.spec.js
│   └── google-search.spec.js
├── playwright.config.js
├── package.json
└── README.md
```