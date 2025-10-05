// Global setup for ensuring screenshots directory exists
const fs = require('fs');
const path = require('path');

async function globalSetup() {
  const screenshotsDir = path.join(__dirname, 'screenshots');
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir, { recursive: true });
  }
  console.log('Screenshots directory prepared:', screenshotsDir);
}

module.exports = globalSetup;