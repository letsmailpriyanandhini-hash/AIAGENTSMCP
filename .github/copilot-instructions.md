# AI Agent Instructions for AIAGENTSMCP

## Project Overview
This is a Playwright-based test automation project focused on web application testing, specifically for registration flows and e-commerce interactions. The project is designed for AI agents to understand and extend automated testing scenarios.

## Architecture & Key Components

### Core Structure
- **Configuration**: `playwright.config.js` - Main Playwright configuration with 90s timeout, single worker mode, and slowMo for reliability
- **Global Setup**: `global-setup.js` - Ensures screenshots directory exists before test runs
- **Test Organization**: Tests are organized in the `tests/` directory (currently being set up)
- **Artifacts**: `screenshots/` for debug images, `playwright-report/` for HTML reports

### Critical NPM Scripts
The project uses specialized test commands defined in `package.json`:
- `npm run test:register` - Run registration tests in headed mode
- `npm run test:register:debug` - Debug registration with step-by-step execution
- `npm run test:signin` - Target specific sign-in scenarios
- `npm run test:complete` - Full e-commerce flow testing
- All debug variants use `--debug --headed` for interactive debugging

## Testing Patterns & Conventions

### Reliability-First Approach
- **Slow Motion**: Tests run with 500ms `slowMo` for stability on real websites
- **Extended Timeouts**: 90s test timeout, 30s navigation, 10s actions
- **Single Worker**: Sequential execution (`workers: 1`) to avoid race conditions
- **Comprehensive Debugging**: Screenshots on failure, video retention, trace on retry

### Test Scenarios Focus
Based on README analysis, tests target:
1. **User Registration Flows** - Multi-step form filling with validation
2. **E-commerce Interactions** - Cart operations, restaurant selection
3. **Location-Based Services** - Geolocation handling for delivery apps
4. **Error Handling** - Both success and error path validation

### Debug & Troubleshooting Workflow
When tests fail:
1. Check `screenshots/` directory for visual debugging
2. Use debug mode (`npm run test:*:debug`) for step-by-step execution
3. Review `playwright-report/` for detailed test reports
4. Tests automatically capture failure artifacts (screenshots, videos, traces)

## Development Guidelines

### Adding New Tests
- Place test files in `tests/` directory with `.spec.js` extension
- Use descriptive test names that match the npm script patterns
- Include both normal and debug script variants in `package.json`
- Follow the established timeout and slowMo patterns for consistency

### Helper Utilities Pattern
The project emphasizes reusable helper functions for:
- Element detection with multiple selector strategies
- Popup and cookie banner handling
- Form filling with robust error handling
- Screenshot capture for debugging

### Configuration Customization
- Primary config: `playwright.config.js` for general testing
- Specialized configs can be created for specific test suites (e.g., `playwright-ubereats.config.js` mentioned in README)
- Always include global setup for directory preparation

## Key Dependencies & Tools
- **@playwright/test**: Core testing framework (v1.55.1+)
- **@types/node**: TypeScript support for Node.js APIs
- **Built-in reporters**: List and HTML reporting enabled by default

## Common Patterns to Follow
- Use `fullyParallel: false` and `workers: 1` for sequential execution
- Include screenshot and video capture on failures
- Implement global setup for test environment preparation
- Structure npm scripts with both normal and debug variants
- Focus on real-world scenarios with appropriate delays and timeouts

## Troubleshooting Notes
- If elements aren't found, check the `screenshots/` folder for visual debugging
- Rate limiting: Built-in delays prevent triggering website rate limits  
- UI changes: Update selectors when target websites modify their interfaces
- Geolocation: Tests may require location permissions for delivery service testing