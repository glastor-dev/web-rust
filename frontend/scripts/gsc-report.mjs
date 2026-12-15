#!/usr/bin/env node
/**
 * Glastor — Read-only Google Search Console CLI (zero dependencies)
 *
 * Auth modes (all credentials stored OUTSIDE the repository in ~/.config/glastor-gsc/):
 *   1. OAuth Desktop Client (recommended):
 *      - Client JSON: ~/.config/glastor-gsc/oauth-client.json (or GSC_OAUTH_CLIENT)
 *      - Token cache: ~/.config/glastor-gsc/oauth-token.json  (auto-created on first login)
 *   2. Service Account fallback:
 *      - Key JSON:    ~/.config/glastor-gsc/service-account.json (or GSC_KEY_PATH)
 *
 * Usage:
 *   node frontend/scripts/gsc-report.mjs
 *   node frontend/scripts/gsc-report.mjs --days=90
 *   node frontend/scripts/gsc-report.mjs --site=sc-domain:glastor.es
 *   node frontend/scripts/gsc-report.mjs --inspect=https://glastor.es/
 *   node frontend/scripts/gsc-report.mjs --login
 *   node frontend/scripts/gsc-report.mjs --json
 */

import { spawn } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";

const CONFIG_DIR = path.join(os.homedir(), ".config", "glastor-gsc");
const OAUTH_CLIENT_PATH =
  process.env.GSC_OAUTH_CLIENT || path.join(CONFIG_DIR, "oauth-client.json");
const OAUTH_TOKEN_PATH =
  process.env.GSC_OAUTH_TOKEN || path.join(CONFIG_DIR, "oauth-token.json");
const SA_KEY_PATH =
  process.env.GSC_KEY_PATH || path.join(CONFIG_DIR, "service-account.json");

const SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";

function parseArgs(argv) {
  const opts = {
    days: 28,
    site: null,
    inspect: null,
    json: false,
    login: false,
  };
  for (const arg of argv) {
    if (arg === "--json") opts.json = true;
    else if (arg === "--login") opts.login = true;
    else if (arg.startsWith("--days=")) opts.days = Number(arg.slice(7)) || 28;
    else if (arg.startsWith("--site=")) opts.site = arg.slice(7);
    else if (arg.startsWith("--inspect=")) opts.inspect = arg.slice(10);
  }
  return opts;
}

function base64Url(input) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(input, "utf8");
  return buf
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function openBrowser(url) {
  if (process.platform === "win32") {
    spawn("cmd.exe", ["/c", "start", "", url], {
      detached: true,
      stdio: "ignore",
    }).unref();
  } else if (process.platform === "darwin") {
    spawn("open", [url], { detached: true, stdio: "ignore" }).unref();
  } else {
    spawn("xdg-open", [url], { detached: true, stdio: "ignore" }).unref();
  }
}

async function oauthDesktopLogin(client) {
  const state = crypto.randomBytes(16).toString("hex");
  const verifier = base64Url(crypto.randomBytes(32));
  const challenge = base64Url(
    crypto.createHash("sha256").update(verifier).digest()
  );

  return new Promise((resolve, reject) => {
    const server = http.createServer(async (req, res) => {
      try {
        const reqUrl = new URL(req.url, "http://127.0.0.1");
        if (reqUrl.pathname !== "/oauth2callback") {
          res.writeHead(404);
          res.end("Not found");
          return;
        }
        const error = reqUrl.searchParams.get("error");
        const code = reqUrl.searchParams.get("code");
        const returnedState = reqUrl.searchParams.get("state");

        if (error) {
          res.writeHead(400, { "Content-Type": "text/html; charset=utf-8" });
          res.end(`<h2>Error de autorizacion: ${error}</h2><p>Podes cerrar esta pestana.</p>`);
          server.close();
          reject(new Error(`OAuth denied: ${error}`));
          return;
        }
        if (!code || returnedState !== state) {
          res.writeHead(400, { "Content-Type": "text/html; charset=utf-8" });
          res.end("<h2>Estado o codigo invalido.</h2>");
          server.close();
          reject(new Error("Invalid OAuth state or missing code"));
          return;
        }

        const port = server.address().port;
        const redirectUri = `http://127.0.0.1:${port}/oauth2callback`;

        const tokenRes = await fetch(TOKEN_URL, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            code,
            client_id: client.client_id,
            client_secret: client.client_secret,
            redirect_uri: redirectUri,
            grant_type: "authorization_code",
            code_verifier: verifier,
          }),
        });
        const tokenData = await tokenRes.json();
        if (!tokenRes.ok || !tokenData.access_token) {
          res.writeHead(500, { "Content-Type": "text/html; charset=utf-8" });
          res.end("<h2>Error intercambiando el token.</h2>");
          server.close();
          reject(
            new Error(
              `Token exchange failed (${tokenRes.status}): ${JSON.stringify(tokenData)}`
            )
          );
          return;
        }

        const saved = {
          access_token: tokenData.access_token,
          refresh_token: tokenData.refresh_token,
          expiry_date: Date.now() + (tokenData.expires_in || 3600) * 1000 - 60000,
          scope: tokenData.scope || SCOPE,
        };
        fs.mkdirSync(path.dirname(OAUTH_TOKEN_PATH), { recursive: true });
        fs.writeFileSync(OAUTH_TOKEN_PATH, JSON.stringify(saved, null, 2), {
          mode: 0o600,
        });

        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(
          "<html><body style='font-family:sans-serif;background:#050505;color:#00ff66;padding:40px'><h2>Glastor GSC conectado correctamente.</h2><p style='color:#e4e4e7'>Ya podes cerrar esta pestana y volver a la terminal.</p></body></html>"
        );
        server.close();
        resolve(saved.access_token);
      } catch (err) {
        server.close();
        reject(err);
      }
    });

    server.listen(0, "127.0.0.1", () => {
      const port = server.address().port;
      const redirectUri = `http://127.0.0.1:${port}/oauth2callback`;
      const authParams = new URLSearchParams({
        client_id: client.client_id,
        redirect_uri: redirectUri,
        response_type: "code",
        scope: SCOPE,
        access_type: "offline",
        prompt: "consent",
        state,
        code_challenge: challenge,
        code_challenge_method: "S256",
      });
      const url = `${AUTH_URL}?${authParams.toString()}`;
      console.error("Opening browser for Google Search Console read-only login...");
      console.error(`If it does not open automatically, visit:\n${url}\n`);
      openBrowser(url);
    });
  });
}

async function getOAuthAccessToken(forceLogin) {
  const raw = JSON.parse(fs.readFileSync(OAUTH_CLIENT_PATH, "utf8"));
  const client = raw.installed || raw.web;
  if (!client?.client_id || !client?.client_secret) {
    throw new Error(`Invalid OAuth client JSON at ${OAUTH_CLIENT_PATH}`);
  }

  if (!forceLogin && fs.existsSync(OAUTH_TOKEN_PATH)) {
    const cached = JSON.parse(fs.readFileSync(OAUTH_TOKEN_PATH, "utf8"));
    if (cached.access_token && cached.expiry_date && Date.now() < cached.expiry_date) {
      return { token: cached.access_token, authLabel: "OAuth Desktop (cached)" };
    }
    if (cached.refresh_token) {
      const res = await fetch(TOKEN_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          client_id: client.client_id,
          client_secret: client.client_secret,
          refresh_token: cached.refresh_token,
          grant_type: "refresh_token",
        }),
      });
      const data = await res.json();
      if (res.ok && data.access_token) {
        const updated = {
          ...cached,
          access_token: data.access_token,
          expiry_date: Date.now() + (data.expires_in || 3600) * 1000 - 60000,
        };
        fs.writeFileSync(OAUTH_TOKEN_PATH, JSON.stringify(updated, null, 2), {
          mode: 0o600,
        });
        return { token: updated.access_token, authLabel: "OAuth Desktop (refreshed)" };
      }
    }
  }

  const token = await oauthDesktopLogin(client);
  return { token, authLabel: "OAuth Desktop (fresh login)" };
}

async function getServiceAccountToken() {
  const key = JSON.parse(fs.readFileSync(SA_KEY_PATH, "utf8"));
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = base64Url(
    JSON.stringify({
      iss: key.client_email,
      scope: SCOPE,
      aud: TOKEN_URL,
      iat: now,
      exp: now + 3600,
    })
  );
  const unsigned = `${header}.${payload}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(unsigned);
  const assertion = `${unsigned}.${base64Url(signer.sign(key.private_key))}`;

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.access_token) {
    throw new Error(
      `Service account token exchange failed (${res.status}): ${JSON.stringify(data)}`
    );
  }
  return { token: data.access_token, authLabel: `ServiceAccount (${key.client_email})` };
}

async function authenticate(forceLogin) {
  if (fs.existsSync(OAUTH_CLIENT_PATH)) {
    return getOAuthAccessToken(forceLogin);
  }
  if (fs.existsSync(SA_KEY_PATH)) {
    return getServiceAccountToken();
  }
  throw new Error(
    `No credentials found. Place OAuth client JSON at ${OAUTH_CLIENT_PATH} or service account JSON at ${SA_KEY_PATH}.`
  );
}

async function gscFetch(token, url, init = {}) {
  const res = await fetch(url, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(init.headers || {}),
    },
  });
  const text = await res.text();
  let body;
  try {
    body = text ? JSON.parse(text) : {};
  } catch {
    body = { raw: text };
  }
  if (!res.ok) {
    throw new Error(`GSC API error ${res.status} on ${url}: ${JSON.stringify(body)}`);
  }
  return body;
}

function isoDateDaysAgo(daysAgo) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - daysAgo);
  return d.toISOString().slice(0, 10);
}

function fmtPct(v) {
  return `${(v * 100).toFixed(2)}%`;
}

function fmtPos(v) {
  return v.toFixed(1);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const { token, authLabel } = await authenticate(opts.login);

  const sitesResp = await gscFetch(
    token,
    "https://www.googleapis.com/webmasters/v3/sites"
  );
  const sites = sitesResp.siteEntry || [];

  if (sites.length === 0) {
    console.error(`Authenticated (${authLabel}), but no Search Console properties found.`);
    process.exit(2);
  }

  const targetSite =
    opts.site ||
    sites.find((s) => s.siteUrl === "sc-domain:glastor.es")?.siteUrl ||
    sites.find((s) => s.siteUrl.includes("glastor.es"))?.siteUrl ||
    sites[0].siteUrl;

  const encodedSite = encodeURIComponent(targetSite);

  if (opts.inspect) {
    const inspection = await gscFetch(
      token,
      "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect",
      {
        method: "POST",
        body: JSON.stringify({
          inspectionUrl: opts.inspect,
          siteUrl: targetSite,
          languageCode: "es",
        }),
      }
    );
    if (opts.json) {
      console.log(JSON.stringify(inspection, null, 2));
      return;
    }
    const idx = inspection.inspectionResult?.indexStatusResult || {};
    console.log(`=== URL INSPECTION: ${opts.inspect} ===`);
    console.log(`Property:         ${targetSite}`);
    console.log(`Verdict:          ${idx.verdict || "N/A"}`);
    console.log(`Coverage state:   ${idx.coverageState || "N/A"}`);
    console.log(`Indexing state:   ${idx.indexingState || "N/A"}`);
    console.log(`Robots.txt:       ${idx.robotsTxtState || "N/A"}`);
    console.log(`Page fetch:       ${idx.pageFetchState || "N/A"}`);
    console.log(`Last crawl:       ${idx.lastCrawlTime || "N/A"}`);
    console.log(`User canonical:   ${idx.userCanonical || "N/A"}`);
    console.log(`Google canonical: ${idx.googleCanonical || "N/A"}`);
    return;
  }

  const endDate = isoDateDaysAgo(2);
  const startDate = isoDateDaysAgo(opts.days + 2);
  const queryApi = `https://www.googleapis.com/webmasters/v3/sites/${encodedSite}/searchAnalytics/query`;

  const [sitemapsResp, totalsResp, queriesResp, pagesResp, countriesResp, devicesResp] =
    await Promise.all([
      gscFetch(
        token,
        `https://www.googleapis.com/webmasters/v3/sites/${encodedSite}/sitemaps`
      ),
      gscFetch(token, queryApi, {
        method: "POST",
        body: JSON.stringify({ startDate, endDate }),
      }),
      gscFetch(token, queryApi, {
        method: "POST",
        body: JSON.stringify({
          startDate,
          endDate,
          dimensions: ["query"],
          rowLimit: 25,
        }),
      }),
      gscFetch(token, queryApi, {
        method: "POST",
        body: JSON.stringify({
          startDate,
          endDate,
          dimensions: ["page"],
          rowLimit: 25,
        }),
      }),
      gscFetch(token, queryApi, {
        method: "POST",
        body: JSON.stringify({
          startDate,
          endDate,
          dimensions: ["country"],
          rowLimit: 10,
        }),
      }),
      gscFetch(token, queryApi, {
        method: "POST",
        body: JSON.stringify({
          startDate,
          endDate,
          dimensions: ["device"],
          rowLimit: 5,
        }),
      }),
    ]);

  const report = {
    auth: authLabel,
    property: targetSite,
    accessibleSites: sites,
    dateRange: { startDate, endDate, days: opts.days },
    totals: totalsResp.rows?.[0] || {
      clicks: 0,
      impressions: 0,
      ctr: 0,
      position: 0,
    },
    sitemaps: sitemapsResp.sitemap || [],
    topQueries: queriesResp.rows || [],
    topPages: pagesResp.rows || [],
    topCountries: countriesResp.rows || [],
    devices: devicesResp.rows || [],
  };

  if (opts.json) {
    console.log(JSON.stringify(report, null, 2));
    return;
  }

  console.log(`=== GOOGLE SEARCH CONSOLE REPORT (${targetSite}) ===`);
  console.log(`Auth:            ${authLabel}`);
  console.log(`Window:          ${startDate} -> ${endDate} (${opts.days}d)`);
  console.log(
    `Totals:          ${report.totals.clicks} clicks | ${report.totals.impressions} impressions | CTR ${fmtPct(report.totals.ctr)} | Avg Pos ${fmtPos(report.totals.position)}`
  );

  console.log("\n--- SITEMAPS ---");
  if (report.sitemaps.length === 0) {
    console.log("  (none)");
  } else {
    for (const sm of report.sitemaps) {
      const contents = (sm.contents || [])
        .map((c) => `${c.type}: submitted=${c.submitted}, indexed=${c.indexed}`)
        .join("; ");
      console.log(
        `  ${sm.path} | errors=${sm.errors} warnings=${sm.warnings} | lastDownloaded=${sm.lastDownloaded || "N/A"} | ${contents}`
      );
    }
  }

  console.log("\n--- TOP QUERIES ---");
  if (report.topQueries.length === 0) {
    console.log("  (no query data in window)");
  } else {
    for (const r of report.topQueries) {
      console.log(
        `  "${r.keys[0]}" -> clicks=${r.clicks} imp=${r.impressions} ctr=${fmtPct(r.ctr)} pos=${fmtPos(r.position)}`
      );
    }
  }

  console.log("\n--- TOP PAGES ---");
  if (report.topPages.length === 0) {
    console.log("  (no page data in window)");
  } else {
    for (const r of report.topPages) {
      console.log(
        `  ${r.keys[0]} -> clicks=${r.clicks} imp=${r.impressions} ctr=${fmtPct(r.ctr)} pos=${fmtPos(r.position)}`
      );
    }
  }

  console.log("\n--- COUNTRIES ---");
  for (const r of report.topCountries) {
    console.log(
      `  ${r.keys[0].toUpperCase()} -> clicks=${r.clicks} imp=${r.impressions} ctr=${fmtPct(r.ctr)} pos=${fmtPos(r.position)}`
    );
  }

  console.log("\n--- DEVICES ---");
  for (const r of report.devices) {
    console.log(
      `  ${r.keys[0]} -> clicks=${r.clicks} imp=${r.impressions} ctr=${fmtPct(r.ctr)} pos=${fmtPos(r.position)}`
    );
  }
}

main().catch((err) => {
  console.error("FATAL:", err.message);
  process.exit(1);
});
