// backend/scanner.js
const puppeteer = require("puppeteer");
const axeCore = require("axe-core");

async function scanAccessibility(url) {
 const browser = await puppeteer.launch({
  headless: "new", // Or true if "new" doesn't work
  args: ["--no-sandbox", "--disable-setuid-sandbox"]
});

  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle2", timeout: 15000 });


  await page.addScriptTag({ path: require.resolve("axe-core") });
  const results = await page.evaluate(async () => {
    return await axe.run();
  });

  await browser.close();
  return results;
}

module.exports = scanAccessibility;
