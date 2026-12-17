export default async function handler(req, res) {
  const URL = "https://esrqs.fas.usda.gov/StaticReports/CWRCommoditySummary.xml";
  res.setHeader("Access-Control-Allow-Origin", "*");
  try {
    const r = await fetch(URL, {
      headers: { "User-Agent": "Mozilla/5.0", "Accept": "application/xml, text/xml, */*" },
      signal: AbortSignal.timeout(20000),
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    res.setHeader("Content-Type", "text/xml; charset=utf-8");
    res.status(200).send(await r.text());
  } catch (e) {
    const cause = e.cause ? ` (${e.cause.code || ""} ${e.cause.message || ""})` : "";
    res.status(500).send(`Erro: ${e.message}${cause}`);
  }
}
