export default {
  async fetch() {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>My First Cloudflare Page</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; font-family: Arial, sans-serif; }
  body { background: #0f172a; color: #ffffff; }
  nav { display: flex; justify-content: space-between; align-items: center; padding: 20px 8%; }
  .logo { font-size: 24px; font-weight: bold; color: #f97316; }
  .menu { color: #cbd5e1; font-size: 15px; }
  .hero { text-align: center; padding: 80px 20px 60px; }
  .badge { display: inline-block; background: #1e293b; color: #fdba74; padding: 8px 16px; border-radius: 999px; font-size: 14px; margin-bottom: 24px; }
  h1 { font-size: 52px; line-height: 1.15; margin-bottom: 20px; }
  h1 span { color: #f97316; }
  .hero p { max-width: 620px; margin: 0 auto 32px; color: #cbd5e1; font-size: 18px; line-height: 1.6; }
  button { background: #f97316; color: #ffffff; border: none; padding: 15px 32px; font-size: 16px; font-weight: bold; border-radius: 999px; cursor: pointer; }
  button:hover { background: #ea580c; }
  #message { margin-top: 20px; color: #86efac; font-size: 16px; min-height: 24px; }
  .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; max-width: 1000px; margin: 20px auto 80px; padding: 0 20px; }
  .card { background: #1e293b; border: 1px solid #334155; border-radius: 16px; padding: 28px; }
  .card h3 { margin-bottom: 12px; font-size: 20px; }
  .card p { color: #94a3b8; line-height: 1.6; font-size: 15px; }
  footer { text-align: center; padding: 24px; color: #64748b; font-size: 14px; border-top: 1px solid #1e293b; }
  @media (max-width: 768px) {
    h1 { font-size: 36px; }
    .cards { grid-template-columns: 1fr; }
    .menu { display: none; }
  }
</style>
</head>
<body>
  <nav>
    <div class="logo">My Studio</div>
    <div class="menu">Home &nbsp; Services &nbsp; Contact</div>
  </nav>

  <section class="hero">
    <div class="badge">Live on Cloudflare Workers</div>
    <h1>Welcome to My<br><span>First Website</span></h1>
    <p>This landing page is built with HTML and CSS, stored on GitHub, and deployed automatically with Cloudflare.</p>
    <button id="helloBtn">Click Me</button>
    <div id="message"></div>
  </section>

  <section class="cards">
    <div class="card">
      <h3>Web Design</h3>
      <p>Clean and modern website design for businesses and personal brands.</p>
    </div>
    <div class="card">
      <h3>Landing Pages</h3>
      <p>Simple, focused pages that turn visitors into customers.</p>
    </div>
    <div class="card">
      <h3>Fast Hosting</h3>
      <p>Deployed on Cloudflare's global network for fast loading everywhere.</p>
    </div>
  </section>

  <footer>Built with GitHub + Cloudflare Workers</footer>

  <script>
    document.getElementById("helloBtn").addEventListener("click", function () {
      document.getElementById("message").textContent = "Great! Your first Cloudflare page is working.";
    });
  </script>
</body>
</html>`;

    return new Response(html, {
      headers: { "content-type": "text/html; charset=UTF-8" }
    });
  }
};
