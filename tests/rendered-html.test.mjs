import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the complete legal and support page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>Privacy, Terms &amp; Support · Move with Grandma Yogi<\/title>/i,
  );
  assert.match(html, /id="privacy"/);
  assert.match(html, /id="terms"/);
  assert.match(html, /id="support"/);
  assert.match(html, /\$9\.99 per week/);
  assert.match(html, /\$59\.99 per year/);
  assert.match(html, /charged to your Apple Account when you subscribe/);
  assert.match(html, /subscription is required to open the full daily plan/);
  assert.doesNotMatch(html, /free trial|3-day trial/i);
  assert.match(html, /grandmayogi77@yahoo\.com/);
  assert.match(html, /Mandla Mwangu/);
  assert.match(html, /digital wellness guide/);
  assert.doesNotMatch(html, /AI-created|generative AI|not a real person/i);
  assert.match(html, /not medical advice/i);
  assert.match(html, /does not send notifications or ask for notification/i);
  assert.doesNotMatch(html, /How do I change the daily reminder|Purchases, reminders|onboarding status, and reminder preference/i);
  assert.doesNotMatch(html, /codex-preview|loading skeleton|placeholder/i);
});

test("GitHub Pages export is self-contained and launch-ready", async () => {
  const staticHtmlUrl = new URL("../docs/index.html", import.meta.url);
  const staticCssUrl = new URL("../docs/styles.css", import.meta.url);
  const [html, css] = await Promise.all([
    readFile(staticHtmlUrl, "utf8"),
    readFile(staticCssUrl, "utf8"),
    access(new URL("../docs/icon.png", import.meta.url)),
    access(new URL("../docs/grandma-yogi-welcome.png", import.meta.url)),
    access(new URL("../docs/og.png", import.meta.url)),
  ]);

  assert.match(
    html,
    /https:\/\/u21657344\.github\.io\/grandma-yogi-support\//,
  );
  assert.match(html, /href="\.\/styles\.css"/);
  assert.match(html, /src="\.\/grandma-yogi-welcome\.png"/);
  assert.match(html, /property="og:image"[^>]+og\.png/);
  assert.match(html, /id="privacy"/);
  assert.match(html, /id="terms"/);
  assert.match(html, /id="support"/);
  assert.match(html, /\$9\.99 per week/);
  assert.match(html, /\$59\.99 per year/);
  assert.match(html, /charged to your Apple Account when you subscribe/);
  assert.doesNotMatch(html, /free trial|3-day trial/i);
  assert.match(html, /grandmayogi77@yahoo\.com/);
  assert.match(html, /Mandla Mwangu/);
  assert.match(html, /Move with Grandma Yogi/);
  assert.doesNotMatch(html, /AI-created|generative AI|not a real person/i);
  assert.match(html, /Apple’s Standard Licensed Application End User License Agreement/);
  assert.match(html, /does not send notifications or ask for notification/i);
  assert.doesNotMatch(html, /How do I change the daily reminder|Purchases, reminders|onboarding status, and reminder preference/i);
  assert.match(css, /@media \(max-width: 620px\)/);
  assert.match(css, /prefers-reduced-motion/);
  assert.doesNotMatch(css, /@import\s+"tailwindcss"/);
  assert.doesNotMatch(html, /\[PLACEHOLDER\]|BLOCKED|localhost/i);
});
