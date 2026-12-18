#!/usr/bin/env node
// Tells IndexNow (Bing, and through it ChatGPT search, plus Yandex, Seznam and
// Naver) which live URLs changed, so they recrawl them instead of serving an
// old copy. Google does not use IndexNow; use Search Console for Google.
//
//   node scripts/indexnow.mjs                 URLs whose sitemap lastmod is in the last 3 days
//   node scripts/indexnow.mjs --all           every URL in the live sitemap
//   node scripts/indexnow.mjs --days 14       a different window
//   node scripts/indexnow.mjs https://visionablelandscaping.com/about ...   just these
//   add --dry-run to print the list without sending it
//
// The key is public by design: IndexNow checks that the key file it names is
// served from the same host. It lives in public/<key>.txt.

const HOST = "visionablelandscaping.com";
const ORIGIN = `https://${HOST}`;
const KEY = "1b42bd6abbca55003bf8e38e268f6349";
const ENDPOINT = "https://api.indexnow.org/indexnow";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const all = args.includes("--all");
const daysIndex = args.indexOf("--days");
const days = daysIndex >= 0 ? Number(args[daysIndex + 1]) : 3;
const explicit = args.filter((a) => a.startsWith("https://"));

async function sitemapEntries() {
  const res = await fetch(`${ORIGIN}/sitemap.xml`);
  if (!res.ok) throw new Error(`sitemap.xml returned ${res.status}`);
  const xml = await res.text();
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => ({
    loc: block.match(/<loc>(.*?)<\/loc>/)?.[1]?.trim(),
    lastmod: block.match(/<lastmod>(.*?)<\/lastmod>/)?.[1]?.trim(),
  }));
}

async function main() {
  if (!Number.isFinite(days) || days <= 0) throw new Error("--days needs a positive number");

  // The key file has to be live before IndexNow will accept anything.
  const keyRes = await fetch(`${ORIGIN}/${KEY}.txt`);
  const keyText = keyRes.ok ? (await keyRes.text()).trim() : "";
  if (keyText !== KEY) throw new Error(`${ORIGIN}/${KEY}.txt is not serving the key (status ${keyRes.status})`);

  let urls;
  if (explicit.length) {
    urls = explicit;
  } else {
    const entries = await sitemapEntries();
    const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
    urls = entries
      .filter((e) => e.loc && (all || (e.lastmod && Date.parse(e.lastmod) >= cutoff)))
      .map((e) => e.loc);
  }

  const foreign = urls.filter((u) => new URL(u).host !== HOST);
  if (foreign.length) throw new Error(`URLs outside ${HOST}: ${foreign.join(", ")}`);

  if (!urls.length) {
    console.log(`Nothing to submit: no sitemap URL changed in the last ${days} day(s).`);
    return;
  }
  console.log(`${dryRun ? "Would submit" : "Submitting"} ${urls.length} URL(s):\n${urls.join("\n")}`);
  if (dryRun) return;

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${ORIGIN}/${KEY}.txt`, urlList: urls }),
  });
  // 200 = accepted, 202 = accepted, key check pending. Anything else is a failure.
  if (res.status !== 200 && res.status !== 202) {
    throw new Error(`IndexNow returned ${res.status}: ${await res.text()}`);
  }
  console.log(`IndexNow accepted the submission (${res.status}).`);
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
