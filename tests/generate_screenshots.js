import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs';

const ARTIFACTS_DIR = 'C:\\Users\\hp\\.gemini\\antigravity\\brain\\9af8537c-5bda-4d5d-b23d-1747b0d2672b';
const PAYLOAD_FILE = path.join(ARTIFACTS_DIR, 'cart_payload.log');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 900 });

  const cartLogs = [];
  page.on('console', msg => cartLogs.push(msg.text()));
  page.on('dialog', async dialog => {
    cartLogs.push("ALERT: " + dialog.message());
    await dialog.accept();
  });

  await page.goto('http://localhost:5173', { waitUntil: 'networkidle2' });

  // Wait for 500ms for animations
  const wait = () => new Promise(r => setTimeout(r, 500));

  // 1: Body Only (3 bodies)
  console.log("Capturing 3 Bodies...");
  const bodies = await page.$$('.section:nth-of-type(1) .option-card');
  for (let i = 0; i < 3; i++) {
    if (bodies[i]) {
      await bodies[i].click();
      await wait();
      await page.screenshot({ path: path.join(ARTIFACTS_DIR, `body_only_${i+1}.png`) });
    }
  }

  // 2: Body + Face (3 combinations)
  // Combination 1: Body 1 + Face 1
  console.log("Capturing Body+Face combinations...");
  await bodies[0].click(); await wait();
  const faces = await page.$$('.section:nth-of-type(2) .option-card');
  await faces[0].click(); await wait();
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, `body1_face1.png`) });
  
  // Combination 2: Body 2 + Face 2
  await bodies[1].click(); await wait();
  const facesNew1 = await page.$$('.section:nth-of-type(2) .option-card');
  await facesNew1[1].click(); await wait();
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, `body2_face2.png`) });

  // Combination 3: Body 3 + Face 3
  await bodies[2].click(); await wait();
  const facesNew2 = await page.$$('.section:nth-of-type(2) .option-card');
  await facesNew2[2].click(); await wait();
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, `body3_face3.png`) });

  // 3: Body + Face + Crown (3 combinations)
  console.log("Capturing Body+Face+Crown combinations...");
  // Combo 1: Body 1 + Face 1 + Crown 1
  await bodies[0].click(); await wait();
  const f1 = await page.$$('.section:nth-of-type(2) .option-card');
  await f1[0].click(); await wait();
  const crowns = await page.$$('.section:nth-of-type(3) .option-card');
  await crowns[0].click(); await wait();
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, `body1_face1_crown1.png`) });

  // Combo 2: Body 2 + Face 1 + Crown 2
  await bodies[1].click(); await wait();
  const f2 = await page.$$('.section:nth-of-type(2) .option-card');
  await f2[0].click(); await wait();
  const c2 = await page.$$('.section:nth-of-type(3) .option-card');
  await c2[1].click(); await wait();
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, `body2_face1_crown2.png`) });

  // Combo 3: Body 1 + Face 2 + Crown 3
  await bodies[0].click(); await wait();
  const f3 = await page.$$('.section:nth-of-type(2) .option-card');
  await f3[1].click(); await wait();
  const c3 = await page.$$('.section:nth-of-type(3) .option-card');
  await c3[2].click(); await wait();
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, `body1_face2_crown3.png`) });

  // 4: Incompatible Case
  // We are currently on Body 1 + Face 2 + Crown 3
  // Rule: Face 3 (Gold-Plated) is incompatible with Crown 2 (Stone). Let's test this cascade.
  console.log("Testing incompatibility cascade...");
  await bodies[0].click(); await wait();
  const f4 = await page.$$('.section:nth-of-type(2) .option-card');
  await f4[0].click(); await wait(); // Face 1
  const c4 = await page.$$('.section:nth-of-type(3) .option-card');
  await c4[1].click(); await wait(); // Select Stone Crown (Crown 2)
  
  // Now select Face 3 (Gold-Plated). It should CLEAR the Stone Crown.
  await f4[2].click(); await wait(); 
  await page.screenshot({ path: path.join(ARTIFACTS_DIR, `incompatible_cascade_cleared.png`) });

  // 5: Cart Payload
  console.log("Generating cart payload...");
  const addBtn = await page.$('.add-to-cart-btn');
  if (addBtn) await addBtn.click();
  await wait();
  
  fs.writeFileSync(PAYLOAD_FILE, cartLogs.join('\\n'));
  console.log("Saved payload log");

  await browser.close();
})();
