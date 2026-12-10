
import { chromium } from "@playwright/test";
import serverlessChromium from "@sparticuz/chromium";
import { chromium as coreChromium } from "playwright-core";
import { spawn } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const baseUrl = "http://127.0.0.1:4173";

const routes = [
  "/",
  "/courses",
  "/topics/codingqa",
  "/about",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/topics/dsa",
  "/topics/c",
  "/topics/cpp",
  "/topics/python",
  "/topics/java",
  "/topics/html",
  "/topics/javascript",
  "/topics/css",
  "/topics/sql",
  "/topics/nodejs",
  "/topics/reactjs",
  "/topics/git",
  "/topics/php",
  "/topics/django",
  "/topics/pandas",
  "/topics/expressjs",
  "/topics/mongodb",
  "/topics/typescript",
  "/topics/linux",
  "/topics/numpy",
   "/topics/seaborn",
  "/topics/scikitlearn",
  "/topics/flask",
  "/topics/machine-learning"
];

const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";

const server = spawn(
  npmCommand,
  ["run", "preview", "--", "--host", "127.0.0.1", "--port", "4173", "--strictPort"],
  {
    cwd: root,
    stdio: "ignore",
    shell: process.platform === "win32"
  }
);

let browser;

try {
  let ready = false;

  for (let attempt = 0; attempt < 40; attempt++) {
    try {
      const response = await fetch(baseUrl);
      if (response.ok) {
        ready = true;
        break;
      }
    } catch {
      // Preview server is still starting.
    }

    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  if (!ready) {
    throw new Error("Vite preview server did not start on port 4173.");
  }

  if (process.env.VERCEL) {
  browser = await coreChromium.launch({
    args: serverlessChromium.args,
    executablePath: await serverlessChromium.executablePath(),
    headless: true
  });
} else {
  browser = await chromium.launch({ headless: true });
}
  const page = await browser.newPage();

  for (const route of routes) {
    console.log(`Pre-rendering: ${route}`);

    const response = await page.goto(`${baseUrl}${route}`, {
      waitUntil: "domcontentloaded",
      timeout: 30000
    });

    if (!response || !response.ok()) {
      console.warn(`Skipped ${route}: page returned an unsuccessful response.`);
      continue;
    }

    await page.waitForTimeout(1000);

    const html = await page.content();

    const relativePath =
      route === "/" ? "index.html" : path.join(route.slice(1), "index.html");

    const outputPath = path.join(dist, relativePath);

    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, html, "utf8");

    console.log(`Saved: ${relativePath}`);
  }

  console.log("Pre-rendering completed.");
} catch (error) {
  console.error("Pre-rendering failed:", error);
  process.exitCode = 1;
} finally {
  if (browser) {
    await browser.close();
  }

  server.kill();
}
