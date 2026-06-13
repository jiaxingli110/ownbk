import { cp, mkdir } from "node:fs/promises";

const source = new URL("../assets/", import.meta.url);
const destination = new URL("../dist/assets/", import.meta.url);

await mkdir(destination, { recursive: true });
await cp(source, destination, { recursive: true });

console.log("Static assets copied to dist/assets.");
