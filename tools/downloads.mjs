// Reads the releases of the public downloads repo and writes src/config/downloads.json
// (version, size and link of each published installer). Run by the GitHub Pages build.
// Never fails the build: if GitHub cannot be reached, the current file is kept.
import { writeFileSync } from "node:fs";

const repo = process.env.DOWNLOADS_REPO ?? "Manexa-company/downloads";
const out = new URL("../src/config/downloads.json", import.meta.url);
const headers = { Accept: "application/vnd.github+json", "User-Agent": "manexa-website-build" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`; // higher rate limit in CI

try {
  const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`, { headers });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
  const releases = await res.json();
  const data = {};
  for (const r of releases) {
    if (r.draft) continue;
    // The release name carries the version ("Manexa POS 1.0.7"); fall back to the tag.
    const version = (r.name ?? "").match(/\d+\.\d+\.\d+/)?.[0] ?? r.tag_name;
    data[r.tag_name] = {
      version,
      assets: Object.fromEntries(r.assets.map((a) => [a.name, { url: a.browser_download_url, size: a.size }])),
    };
  }
  writeFileSync(out, JSON.stringify(data, null, 2) + "\n");
  console.log(`downloads.json: ${Object.keys(data).length} release(s) from ${repo}`);
  for (const [tag, r] of Object.entries(data)) console.log(`  ${tag} ${r.version}: ${Object.keys(r.assets).join(", ") || "no file"}`);
} catch (e) {
  console.warn(`downloads.json not updated (${e.message}); the site shows « Demander la version d'essai » where no file is known.`);
}
