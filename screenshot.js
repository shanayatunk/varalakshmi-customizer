import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs';

const ARTIFACTS_DIR = 'c:\\Users\\hp\\.gemini\\antigravity\\brain\\f944b1f5-74ed-4b32-8c2c-66fb8e01e79c';
const PAYLOAD_FILE = path.join(ARTIFACTS_DIR, 'cart_payload.log');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  // Set window size for good screenshot boundaries
  await page.setViewport({ width: 1200, height: 800 });
  
  // Capture console logs for the payload
  const cartLogs = [];
  page.on('console', msg => {
    cartLogs.push(msg.text());
  });

  // Handle Javascript alert unconditionally
  page.on('dialog', async dialog => {
    await dialog.accept();
  });

  console.log("Navigating to dev server...");
  await page.goto('http://localhost:5173', { waitUntil: 'networkidle2' });

  // 1: Click Body
  console.log("Selecting Body...");
  const bodyCards = await page.$$('.section:nth-of-type(1) .option-card');
  if (bodyCards[0]) await bodyCards[0].click();
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, '1_body_only.png') });

  // 2: Click Face
  console.log("Selecting Face...");
  const faceCards = await page.$$('.section:nth-of-type(2) .option-card');
  // Face Y is silver
  if (faceCards[1]) await faceCards[1].click();
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, '2_body_face.png') });

  // 3: Click Crown
  console.log("Selecting Crown...");
  const crownCards = await page.$$('.section:nth-of-type(3) .option-card');
  // Crown Beta is Stone Crown
  if (crownCards[1]) await crownCards[1].click();
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, '3_body_face_crown.png') });

  // 4: Incompatible Face
  console.log("Selecting incompatible Face (Gold-plated)...");
  // Face Z is Gold
  if (faceCards[2]) await faceCards[2].click();
  await new Promise(r => setTimeout(r, 500));
  // This should clear the crown visually
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, '4_incompatible_selection.png') });

  // Click Add to Cart
  console.log("Generating Cart Payload...");
  const addBtn = await page.$('.add-to-cart-btn');
  if (addBtn) await addBtn.click();
  await new Promise(r => setTimeout(r, 1000));
  
  // Save logs
  fs.writeFileSync(PAYLOAD_FILE, cartLogs.join('\n'));
  console.log("Saved payload log");

  await browser.close();
})();
