// Renders cv/resume.html to public/daniel-burgoa-resume.pdf with headless Chrome.
// Usage: npm run cv   (set CHROME_PATH if Chrome is not in the default macOS location)
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const chrome = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const source = pathToFileURL(resolve("cv/resume.html")).href;
const output = resolve("public/daniel-burgoa-resume.pdf");

execFileSync(chrome, [
  "--headless=new", "--disable-gpu", "--allow-file-access-from-files",
  "--no-pdf-header-footer", `--print-to-pdf=${output}`, source,
], { stdio: "inherit" });
console.log(`Wrote ${output}`);
