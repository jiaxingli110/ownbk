import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const styles = await readFile(new URL("../src/index.css", import.meta.url), "utf8");
const source = await readFile(new URL("../src/main.jsx", import.meta.url), "utf8");

assert.match(styles, /\.contact-actions a\s*\{[^}]*background:\s*var\(--ink\)[^}]*color:\s*#050505/s);
assert.match(styles, /\.contact-actions a\s*\{[^}]*height:\s*36px[^}]*width:\s*48px/s);
assert.match(styles, /\.contact-actions svg\s*\{[^}]*height:\s*18px[^}]*width:\s*18px/s);
const hoverRule = styles.match(/\.contact-actions a:hover,[\s\S]*?\.contact-actions a:focus-visible\s*\{([^}]*)\}/s)?.[1] ?? "";
assert.match(hoverRule, /transform:\s*translateY\(-4px\) scale\(1\.04\)/);
assert.match(hoverRule, /box-shadow:/);
assert.doesNotMatch(styles, /\.contact-actions a:nth-child\(2\),\s*\.contact-actions a:nth-child\(3\)/);
assert.match(source, /aria-label="发送邮件"[\s\S]*?<MailIcon\s*\/>/);
assert.match(source, /aria-label="拨打电话"[\s\S]*?<PhoneIcon\s*\/>/);
assert.match(source, /aria-label="访问 GitHub"[\s\S]*?<GitHubIcon\s*\/>/);
assert.doesNotMatch(source, /data-motion-item>\{profile\.(?:email|phone)\}<\/a>/);

console.log("Contact button style checks passed.");
