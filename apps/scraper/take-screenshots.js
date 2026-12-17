const { exec, spawn } = require('child_process');
const { chromium } = require('playwright');
const path = require('path');

const SERVER_DIR = 'Z:\\Travelu\\travelu\\apps\\mobile';
const SCREENSHOT_DIR = 'Z:\\Travelu';

async function waitForServer(url, maxWait = 60000) {
  const start = Date.now();
  while (Date.now() - start < maxWait) {
    try {
      const http = require('http');
      await new Promise((resolve, reject) => {
        http.get(url, (res) => {
          resolve(res.statusCode);
        }).on('error', reject);
      });
      return true;
    } catch {
      await new Promise(r => setTimeout(r, 1000));
    }
  }
  return false;
}

async function main() {
  console.log('Starting Expo server...');
  
  const server = spawn('npx', ['expo', 'start', '--web', '--port', '8081'], {
    cwd: SERVER_DIR,
    shell: true,
    stdio: 'pipe',
  });

  server.stdout.on('data', (data) => {
    const msg = data.toString();
    if (msg.includes('Web Bundled')) console.log('Server bundled!');
    if (msg.includes('error') || msg.includes('Error')) console.log('ERROR:', msg);
  });

  console.log('Waiting for server to start...');
  const ready = await waitForServer('http://localhost:8081', 60000);
  
  if (!ready) {
    console.log('Server did not start in time');
    server.kill();
    process.exit(1);
  }

  console.log('Server is ready! Taking screenshots...');
  
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  
  try {
    await page.goto('http://localhost:8081', { waitUntil: 'domcontentloaded', timeout: 15000 });
    await page.waitForTimeout(5000);
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'screenshot-planner.png') });
    console.log('1/6 Planner screenshot saved');
    
    const tabs = [
      { name: 'Maps', file: 'maps' },
      { name: 'AI Chat', file: 'assistant' },
      { name: 'Budget', file: 'budget' },
      { name: 'Discover', file: 'discover' },
      { name: 'Settings', file: 'settings' },
    ];
    
    for (let i = 0; i < tabs.length; i++) {
      try {
        await page.click(`text=${tabs[i].name}`, { timeout: 3000 });
        await page.waitForTimeout(2000);
        await page.screenshot({ path: path.join(SCREENSHOT_DIR, `screenshot-${tabs[i].file}.png`) });
        console.log(`${i+2}/6 ${tabs[i].name} screenshot saved`);
      } catch(e) {
        console.log(`Skip ${tabs[i].name}: ${e.message.substring(0, 50)}`);
      }
    }
    
    console.log('\nAll screenshots saved to Z:\\Travelu\\');
  } finally {
    await browser.close();
    server.kill();
  }
}

main().catch(console.error);
