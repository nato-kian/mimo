export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Example API route to read your KV entry
    if (url.pathname === "/api/title") {
      const title = await env.NIMOBIKE_DATA.get("shop_title");
      return new Response(title || "Nimo Bike Shop", {
        headers: { "content-type": "text/plain" }
      });
    }

    // Serve your static HTML files (index.html, etc.)
    return env.ASSETS.fetch(request);
  }
};
