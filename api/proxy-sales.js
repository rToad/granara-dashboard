import https from "node:https";
import tls from "node:tls";
import { USDA_INTERMEDIATE } from "./_usda-ca.js";

// O servidor do USDA não envia o certificado intermediário (DigiCert Global G2 TLS RSA SHA256 2020 CA1).
// O Chrome completa a cadeia sozinho; o Node não. Por isso mandamos o intermediário junto com as raízes padrão.
const URL = "https://esrqs.fas.usda.gov/StaticReports/CWRCommoditySummary.xml";
const agent = new https.Agent({ ca: [...tls.rootCertificates, USDA_INTERMEDIATE] });

function get(url) {
  return new Promise((resolve, reject) => {
    const req = https.get(url, {
      agent,
      headers: { "User-Agent": "Mozilla/5.0", "Accept": "application/xml, text/xml, */*" },
      timeout: 20000,
    }, (r) => {
      if (r.statusCode !== 200) { r.resume(); return reject(new Error(`HTTP ${r.statusCode}`)); }
      let data = "";
      r.setEncoding("utf8");
      r.on("data", (c) => (data += c));
      r.on("end", () => resolve(data));
    });
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", reject);
  });
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    const xml = await get(URL);
    res.setHeader("Content-Type", "text/xml; charset=utf-8");
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    res.status(200).send(xml);
  } catch (e) {
    res.status(500).send(`Erro: ${e.message}${e.code ? ` (${e.code})` : ""}`);
  }
}
