// Flora — Pl@ntNet proxy (Cloudflare Worker)
// API anahtarı burada, tarayıcıya hiç inmiyor.
const PLANTNET_KEY = "2b10iQDYZVO1fXUH6U5Cgv85u";
const ALLOWED_ORIGIN = "https://kemal2passa.github.io";

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const cors = {
      "Access-Control-Allow-Origin": origin === ALLOWED_ORIGIN ? ALLOWED_ORIGIN : ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400"
    };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return new Response("Method not allowed", { status: 405, headers: cors });

    const incoming = await request.formData();
    const fd = new FormData();
    const img = incoming.get("images");
    if (!img) return new Response(JSON.stringify({ error: "images alanı yok" }), { status: 400, headers: { ...cors, "Content-Type": "application/json" } });
    fd.append("images", img, "foto.jpg");
    fd.append("organs", incoming.get("organs") || "auto");

    const url = "https://my-api.plantnet.org/v2/identify/all?api-key=" + PLANTNET_KEY + "&lang=tr&include-related-images=false";
    const r = await fetch(url, { method: "POST", body: fd });
    const body = await r.text();
    return new Response(body, { status: r.status, headers: { ...cors, "Content-Type": "application/json" } });
  }
};
