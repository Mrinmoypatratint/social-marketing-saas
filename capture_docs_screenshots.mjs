import puppeteer from 'puppeteer';
import fs from 'node:fs';
import path from 'node:path';

const SCREENSHOT_DIR = 'd:\\Projects\\social-marketing-saas\\docs\\screenshots';

async function capture() {
  if (!fs.existsSync(SCREENSHOT_DIR)) {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
    console.log(`Created directory: ${SCREENSHOT_DIR}`);
  }

  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: true,
    defaultViewport: { width: 1280, height: 800 }
  });

  const page = await browser.newPage();

  try {
    // 1. Navigate to Login
    console.log('Navigating to login page...');
    await page.goto('http://localhost:5173/login', { waitUntil: 'networkidle2' });
    await new Promise(r => setTimeout(r, 1000));

    // Fill in credentials
    console.log('Logging in...');
    await page.type('input[type="email"]', 'test@example.com');
    await page.type('input[type="password"]', 'Password123');
    
    // Click submit button and wait for navigation
    await Promise.all([
      page.click('button[type="submit"]'),
      page.waitForNavigation({ waitUntil: 'networkidle2' })
    ]);
    console.log('Successfully logged in!');
    await new Promise(r => setTimeout(r, 2000)); // wait for charts/animations

    // 2. Capture Dashboard
    console.log('Capturing Dashboard...');
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'dashboard.png') });

    // 3. Brand Voice
    console.log('Navigating to Brand Voice...');
    await page.goto('http://localhost:5173/brand-voice', { waitUntil: 'networkidle2' });
    await new Promise(r => setTimeout(r, 1500));
    // Click "Generate Sample" to populate voice preview
    console.log('Generating voice preview sample...');
    const buttons = await page.$$('button');
    for (const button of buttons) {
      const text = await page.evaluate(el => el.textContent, button);
      if (text.includes('Generate Sample')) {
        await button.click();
        break;
      }
    }
    await new Promise(r => setTimeout(r, 3000)); // wait for preview to generate
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'brand_voice.png') });

    // 4. Capture AI Copilot (Blog Generator)
    console.log('Navigating to AI Copilot...');
    await page.goto('http://localhost:5173/generate', { waitUntil: 'networkidle2' });
    await new Promise(r => setTimeout(r, 1500));
    
    // Fill the generator fields
    console.log('Filling AI Generator form...');
    await page.type('input[placeholder*="ops"]', 'Building B2B SaaS Demand Gen Engines');
    await page.type('input[placeholder*="comma separated"]', 'AI, marketing automation, SaaS');
    await page.type('input[placeholder*="CTOs"]', 'CMOs and Product Managers');
    await page.type('input[placeholder*="Lead generation"]', 'Free trial signups');
    
    // Click "Generate Article"
    console.log('Clicking Generate...');
    await page.click('button[type="submit"]');
    
    // Wait for generation (status: completed) - wait 8 seconds
    console.log('Waiting for AI generation task to complete...');
    await new Promise(r => setTimeout(r, 8000));
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'copilot.png') });

    // 5. Capture Campaign Calendar
    console.log('Navigating to Campaign Calendar...');
    await page.goto('http://localhost:5173/calendar', { waitUntil: 'networkidle2' });
    await new Promise(r => setTimeout(r, 1500));
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'calendar.png') });

    // 6. Capture Unified Social Inbox
    console.log('Navigating to Social Inbox...');
    await page.goto('http://localhost:5173/inbox', { waitUntil: 'networkidle2' });
    await new Promise(r => setTimeout(r, 1500));
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'social_inbox.png') });

    // 7. Capture Content Remixer
    console.log('Navigating to Content Remixer...');
    await page.goto('http://localhost:5173/remix', { waitUntil: 'networkidle2' });
    await new Promise(r => setTimeout(r, 1500));
    await page.type('textarea[placeholder*="Paste your"]', 'We are thrilled to launch SocialGen today! It is an AI-powered campaign planner and manager designed to make social media marketing seamless and fun. Optimize your brand voice and write blogs instantly.');
    
    // Click Remix
    console.log('Clicking Remix...');
    await page.click('button.btn-primary');
    await new Promise(r => setTimeout(r, 4000)); // wait for remix
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'remixer.png') });

    // 8. Capture Hashtag Lab
    console.log('Navigating to Hashtag Lab...');
    await page.goto('http://localhost:5173/hashtags', { waitUntil: 'networkidle2' });
    await new Promise(r => setTimeout(r, 1500));
    await page.type('input[placeholder*="AI marketing"]', 'SaaS Growth Hacking');
    
    // Click Generate
    console.log('Clicking Generate Hashtags...');
    await page.click('button.btn-primary');
    await new Promise(r => setTimeout(r, 4000)); // wait for hashtags
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, 'hashtag_lab.png') });

    console.log('All screenshots captured successfully!');
  } catch (err) {
    console.error('Error during screenshot capture:', err);
  } finally {
    await browser.close();
  }
}

capture();
