// C:\Users\Srivarshitha.narla\.gemini\antigravity\scratch\news-portal-audit\tests\performance\lighthouse-detail.test.js

const puppeteer = require('puppeteer');
const lighthouse = require('lighthouse');
const fs = require('fs');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const PORT = 3000;
const appUrl = `http://localhost:${PORT}/article/1`;

function checkPortInUse(port) {
  return new Promise((resolve) => {
    const server = http.createServer()
      .once('error', (err) => {
        if (err.code === 'EADDRINUSE') {
          resolve(true);
        } else {
          resolve(false);
        }
      })
      .once('listening', () => {
        server.close();
        resolve(false);
      })
      .listen(port);
  });
}

function startServer() {
  return new Promise((resolve, reject) => {
    console.log('Starting Express server for auditing...');
    const serverProc = spawn('node', ['server.js'], {
      cwd: path.join(__dirname, '../..'),
      stdio: 'pipe'
    });

    serverProc.stdout.on('data', (data) => {
      const output = data.toString();
      console.log(`[Server]: ${output.trim()}`);
      if (output.includes('Server is running')) {
        resolve(serverProc);
      }
    });

    serverProc.stderr.on('data', (data) => {
      console.error(`[Server Error]: ${data.toString().trim()}`);
    });

    serverProc.on('error', (err) => {
      reject(err);
    });

    // Timeout fallback after 3 seconds
    setTimeout(() => resolve(serverProc), 3000);
  });
}

(async () => {
  // Wait 2 seconds to let any previous server release the port on Windows
  await new Promise(resolve => setTimeout(resolve, 2000));

  let serverProcess = null;
  const portInUse = await checkPortInUse(PORT);
  
  if (!portInUse) {
    serverProcess = await startServer();
  } else {
    console.log(`Port ${PORT} is already in use. Using existing server instance.`);
  }

  // Find system Chrome if available (fallback)
  const candidatePaths = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    process.env.LOCALAPPDATA ? path.join(process.env.LOCALAPPDATA, 'Google\\Chrome\\Application\\chrome.exe') : ''
  ];
  let chromePath = null;
  for (const p of candidatePaths) {
    if (p && fs.existsSync(p)) {
      chromePath = p;
      console.log(`Using system Chrome executable: ${chromePath}`);
      break;
    }
  }

  const launchOptions = {
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  };
  if (chromePath) {
    launchOptions.executablePath = chromePath;
  }

  console.log('Launching Puppeteer...');
  const browser = await puppeteer.launch(launchOptions);
  
  try {
    const page = await browser.newPage();
    console.log(`Navigating to ${appUrl}...`);
    await page.goto(appUrl, { waitUntil: 'networkidle0' });

    console.log('Running Lighthouse performance audit...');
    const wsPort = (new URL(browser.wsEndpoint())).port;
    const lhFn = typeof lighthouse === 'function' ? lighthouse : lighthouse.default;
    
    const result = await lhFn(appUrl, {
      port: wsPort,
      output: 'json',
      logLevel: 'info',
    });

    // Ensure the reports directory exists
    const reportsDir = path.join(__dirname, '../../performance-reports');
    if (!fs.existsSync(reportsDir)) {
      fs.mkdirSync(reportsDir, { recursive: true });
    }

    // Save the report
    const reportPath = path.join(reportsDir, 'article-detail-lighthouse.json');
    fs.writeFileSync(reportPath, JSON.stringify(result.lhr, null, 2));
    console.log(`Lighthouse report saved to ${reportPath}`);

    const perfScore = result.lhr.categories.performance.score * 100;
    const accScore = result.lhr.categories.accessibility.score * 100;
    console.log(`Lighthouse Performance Score: ${perfScore}`);
    console.log(`Lighthouse Accessibility Score: ${accScore}`);

  } catch (error) {
    console.error('Audit failed with error:', error);
    process.exitCode = 1;
  } finally {
    console.log('Closing Puppeteer...');
    await browser.close();

    if (serverProcess) {
      console.log('Stopping Express server...');
      serverProcess.kill('SIGINT');
    }
  }
})();
