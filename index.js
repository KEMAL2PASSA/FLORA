// Flora — Pl@ntNet proxy (Cloudflare Worker)
// Bu dosyayı Cloudflare panelinde Workers → Create → Edit code alanına
// TAMAMEN yapıştır, sonra Deploy'a bas. Anahtar tarayıcıya hiç inmez.

const PLANTNET_KEY = "2b10iQDYZVO1fXUH6U5Cgv85u";

// Sadece bu sitelerden gelen istekler kabul edilir
const IZINLI = [
  "https://kemal2passa.github.io",
  "http://localhost:8000",
  "http://127.0.0.1:8000",
  "http://127.0.0.1:51154"
];

export default {
  async fetch(request) {
    const origin = request.headers.get("Origin") || "";
    const ok = IZINLI.includes(origin);

    const cors = {
      "Access-Control-Allow-Origin": ok ? origin : IZINLI[0],
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: cors });
    }
    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "sadece POST" }), {
        status: 405, headers: { ...cors, "Content-Type": "application/json" }
      });
    }

    try {
      const gelen = await request.formData();
      const img = gelen.get("images");
      if (!img) {
        return new Response(JSON.stringify({ error: "images alanı yok" }), {
          status: 400, headers: { ...cors, "Content-Type": "application/json" }
        });
      }

      const fd = new FormData();
      fd.append("images", img, "foto.jpg");
      fd.append("organs", gelen.get("organs") || "auto");

      const url = "https://my-api.plantnet.org/v2/identify/all"
                + "?api-key=" + PLANTNET_KEY
                + "&lang=tr&include-related-images=false";

      const cevap = await fetch(url, { method: "POST", body: fd });
      const govde = await cevap.text();

      return new Response(govde, {
        status: cevap.status,
        headers: { ...cors, "Content-Type": "application/json" }
      });
    } catch (e) {
      return new Response(JSON.stringify({ error: String(e) }), {
        status: 500, headers: { ...cors, "Content-Type": "application/json" }
      });
    }
  }
};
