// Dependency-free public route check. Run against a reachable deployed URL.
const base = (process.argv[2] || "https://cretostudio.com").replace(/\/$/, "");
const canonicalHost = "https://cretostudio.com";
const xml = await fetch(base + "/sitemap.xml").then(async r => { if (!r.ok) throw Error("Sitemap HTTP " + r.status); return r.text(); });
const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const failures = [];
const titles = new Set();
for (const url of urls) {
  const path = new URL(url).pathname;
  try {
    const r = await fetch(base + path);
    const h = await r.text();
    const title = h.match(/<title>(.*?)<\/title>/s)?.[1];
    const canonical = h.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/)?.[1];
    const count = (h.match(/<h1\b/g) || []).length;
    if (!r.ok || !title || titles.has(title) || canonical?.replace(/\/$/,"") !== (canonicalHost+path).replace(/\/$/,"") || count !== 1 || !h.includes('id="main-content"')) failures.push({ path, status:r.status, title, canonical, count });
    titles.add(title);
    console.log(r.status, path);
  } catch (error) { failures.push({path,error:String(error)}); }
}
console.log({ routes:urls.length, uniqueTitles:titles.size, failures });
if (!urls.length || failures.length) process.exitCode = 1;
