// Checks every outside link in lib/externalLinks.json and prints any that don't load.
// Run: npm run check:links
import { readFile } from "node:fs/promises";

const data = JSON.parse(await readFile(new URL("../lib/externalLinks.json", import.meta.url), "utf8"));
const links = data.groups.flatMap((g) => g.links);
let bad = 0;
await Promise.all(
  links.map(async (l) => {
    try {
      const res = await fetch(l.url, { redirect: "follow", headers: { "User-Agent": "Mozilla/5.0 (link check)" } });
      // Some sites (LinkedIn, Instagram) refuse bots with 999/429; those aren't broken links.
      const ok = res.ok || [403, 429, 999].includes(res.status);
      if (!ok) bad++;
      console.log(`${ok ? "ok  " : "FAIL"} ${res.status} ${l.label} ${l.url}`);
    } catch (e) {
      bad++;
      console.log(`FAIL ---  ${l.label} ${l.url} (${e.message})`);
    }
  }),
);
console.log(bad ? `\n${bad} broken link(s).` : `\nAll ${links.length} links work.`);
process.exit(bad ? 1 : 0);
