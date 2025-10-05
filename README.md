# AIAGENTSMCP - Rahul Shetty Academy Registration Test# AIAGENTSMCP



This project contains automated tests for registering on Rahul Shetty Academy using Playwright.This project contains Playwright tests for AI agents and web automation, including automated testing for food delivery services.



## Test Overview## UberEats McDonald's Order Test



The test automates the complete registration process:This test automates the complete process of:

1. 🌐 Navigate to Rahul Shetty Academy login page1. 🌐 Navigating to UberEats website

2. 📋 Click on "Don't have an account? Register here"2. 📍 Setting delivery address to "Monaco Estate Function Hall"

3. 📝 Fill all registration form fields:3. 🔍 Searching for McDonald's restaurant

   - First Name: Priya4. 🍔 Selecting the first available burger

   - Last Name: Nandini5. 🛒 Adding the burger to cart

   - Email: letsmailpriyanandhini@gmail.com

   - Mobile: 9876543210### Prerequisites

   - Occupation: Engineer

   - Gender: Female1. Install dependencies:

   - Password: Test@123456   ```bash

   - Confirm Password: Test@123456   npm install

4. ☑️ Accept terms and conditions   ```

5. 🚀 Submit registration

2. Install Playwright browsers:

## Prerequisites   ```bash

   npx playwright install

1. Install dependencies:   ```

   ```bash

   npm install### Running the UberEats Tests

   ```

#### Quick Start - Run UberEats test with browser visible:

2. Install Playwright browsers:```bash

   ```bashnpm run test:ubereats

   npx playwright install```

   ```

#### Debug mode with step-by-step execution:

## Running the Test```bash

npm run test:ubereats:debug

### Quick Start - Run registration test with browser visible:```

```bash

npm run test:register#### Run the optimized clean version:

``````bash

npx playwright test --config=playwright-ubereats.config.js --headed tests/ubereats-mcdonalds-clean.spec.js

### Debug mode with step-by-step execution:```

```bash

npm run test:register:debug### General Test Commands

```

- **Run all tests**: `npm test`

### Run all tests:- **Run tests in headed mode**: `npm run test:headed`

```bash- **Run tests with UI mode**: `npm run test:ui`

npm test- **Debug tests**: `npm run test:debug`

```- **Show test report**: `npm run test:report`

- **Generate tests with codegen**: `npm run test:codegen`

### Run in different browsers:

```bash## Test Features

# Chrome

npx playwright test --project=chromium --headed- **🔍 Robust Element Detection**: Uses multiple selector strategies to handle UI variations

- **🛡️ Error Handling**: Comprehensive error handling with automatic debug screenshots

# Firefox  - **🧰 Helper Utilities**: Reusable helper functions for food delivery site testing

npx playwright test --project=firefox --headed- **♿ Accessibility Checks**: Basic accessibility validation included

- **📸 Debug Screenshots**: Automatic screenshots on failures saved to `screenshots/` folder

# Safari- **🐌 Slow Motion**: Tests run with slower actions for better reliability on real websites

npx playwright test --project=webkit --headed- **🌍 Geolocation**: Configured with Hyderabad coordinates for location-based services

```

## Project Structure

## Test Features

```

- **🔍 Robust Element Detection**: Uses multiple selector strategies for form fieldsAIAGENTSMCP/

- **🛡️ Error Handling**: Comprehensive error handling with debug screenshots├── tests/

- **📸 Debug Screenshots**: Automatic screenshots saved to `screenshots/` folder│   ├── helpers/

- **🐌 Slow Motion**: Tests run with slower actions for better reliability│   │   └── food-delivery-helper.js    # Reusable utilities

- **📝 Detailed Logging**: Step-by-step console output for easy debugging│   ├── global-setup.js                # Global test setup

- **✅ Result Verification**: Checks for success/error messages after registration│   ├── ubereats-mcdonalds.spec.js     # Comprehensive test

│   └── ubereats-mcdonalds-clean.spec.js # Optimized version

## Project Structure├── screenshots/                       # Debug screenshots

├── playwright-report/                 # HTML test reports

```├── playwright.config.js              # Default configuration

AIAGENTSMCP/├── playwright-ubereats.config.js     # UberEats-specific config

├── tests/└── package.json

│   └── rahul-shetty-register.spec.js  # Registration test```

├── screenshots/                       # Debug screenshots

├── playwright-report/                 # HTML test reports  ## Configuration

├── global-setup.js                   # Global test setup

├── playwright.config.js              # Playwright configurationThe project includes two configurations:

└── package.json                      # Project dependencies- **`playwright.config.js`**: Default configuration for general testing

```- **`playwright-ubereats.config.js`**: Specialized config for food delivery site testing with:

  - Extended timeouts for complex e-commerce interactions

## Troubleshooting  - Geolocation permissions

  - Human-like slow motion

1. **🔍 Test fails to find elements**: Check screenshots in `screenshots/` folder  - Enhanced error handling and retries

2. **📧 Email already exists**: The test might fail if the email is already registered

3. **🎯 Site changes**: Update selectors if Rahul Shetty Academy changes their UI## Troubleshooting

4. **🐌 Test runs too fast**: Increase `slowMo` value in playwright.config.js

1. **🔍 Test fails to find elements**: Check the screenshots in `screenshots/` folder for debugging

## Expected Results2. **🎯 Site UI changes**: Update selectors in helper functions if UberEats changes their interface

3. **📍 Geolocation issues**: Test includes location permissions for Hyderabad area

The test will:4. **⏱️ Rate limiting**: Tests run with delays to avoid triggering rate limits

- ✅ Successfully fill all form fields5. **🍪 Cookie banners**: Helper automatically handles common cookie consent popups

- ✅ Submit the registration form  

- ✅ Check for success/error messages## Advanced Usage

- ✅ Take screenshots at key points for debugging

### Creating New Food Delivery Tests

## Notes

Use the `FoodDeliveryHelper` class for consistent testing across different food delivery platforms:

- The test uses realistic user data for registration

- Multiple selector strategies ensure reliability across UI changes```javascript

- Automatic screenshot capture helps with debugging failuresconst { FoodDeliveryHelper } = require('./helpers/food-delivery-helper');

- The test handles both success and error scenarios
test('Your food delivery test', async ({ page }) => {
  const helper = new FoodDeliveryHelper(page);
  
  await page.goto('https://your-food-site.com');
  await helper.handleInitialPopups();
  await helper.enterDeliveryAddress('Your Address');
  await helper.searchRestaurant('Restaurant Name');
  // ... more helper methods
});
```

### Debug Mode Features

When running in debug mode, you can:
- Step through each action manually
- Inspect elements in real-time
- Modify selectors on the fly
- Take screenshots at any point