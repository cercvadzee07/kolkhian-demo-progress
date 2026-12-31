// Posts new lines of the log in data.js to Discord. Runs on GitHub after each push.
// Try it without posting: node tools/discord.mjs --dry
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const SITE = "https://cercvadzee07.github.io/kolkhian-demo-progress/";
const read = src => { const m = { exports: {} }; vm.runInNewContext(src, { module: m }); return m.exports; };
const git = (...a) => execFileSync("git", a, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });

const data = read(readFileSync("data.js", "utf8"));
const before = process.env.BEFORE;
let old = [];
if (before && !/^0+$/.test(before)) { try { old = read(git("show", `${before}:data.js`)).log; } catch { /* data.js is new */ } }
const known = new Set(old.map(l => l[1]));
const fresh = data.log.filter(l => !known.has(l[1]));
if (!fresh.length) { console.log("Nothing new in the log, no message."); process.exit(0); }

// Same counting as on the page: each part is worth the same
const share = p => p.steps.filter(s => s[1] === "done").length / p.steps.length;
const x = data.parts.reduce((n, p) => n + share(p), 0) / data.parts.length;
const percent = x >= 0.9999 ? 100 : Math.min(99, Math.round(x * 100));
const turn = data.parts.flatMap(p => p.steps).filter(s => s[1] === "you").map(s => `• ${s[0]}`);
const pictures = fresh.flatMap(l => l.slice(2)).slice(0, 4);

const embed = {
  title: fresh.length === 1 ? "New step finished" : `${fresh.length} new steps finished`,
  url: SITE, color: 0xe5202b,
  description: fresh.map(l => `• ${l[1]}`).join("\n").slice(0, 3500),
  fields: turn.length ? [{ name: "Your turn", value: turn.join("\n").slice(0, 1000) }] : [],
  footer: { text: `Full demo: ${percent}%` },
};
const image = p => ({ url: `https://raw.githubusercontent.com/${process.env.GITHUB_REPOSITORY || "cercvadzee07/kolkhian-demo-progress"}/main/${p}` });
if (pictures.length) embed.image = image(pictures[0]);
// Discord shows embeds with the same link together, as one message with several pictures
const embeds = [embed, ...pictures.slice(1).map(p => ({ url: SITE, image: image(p) }))];
const body = JSON.stringify({ username: "Kolkhian updates", embeds, allowed_mentions: { parse: [] } });

if (process.argv.includes("--dry")) { console.log(JSON.stringify(JSON.parse(body), null, 2)); process.exit(0); }
if (!process.env.DISCORD_WEBHOOK) { console.log("No DISCORD_WEBHOOK secret yet, no message."); process.exit(0); }
const r = await fetch(process.env.DISCORD_WEBHOOK, { method: "POST", headers: { "Content-Type": "application/json" }, body });
if (!r.ok) { console.error(`Discord answered ${r.status}`); process.exit(1); }
console.log("Message posted.");
