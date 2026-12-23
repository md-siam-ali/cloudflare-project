const styles = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: Arial, Helvetica, sans-serif; background: #ffffff; color: #1c1917; line-height: 1.6; }
  a { color: inherit; text-decoration: none; }
  .topbar { background: #1c1917; color: #f5efe6; text-align: center; padding: 9px 16px; font-size: 13px; letter-spacing: 1.5px; text-transform: uppercase; }
  header { display: flex; justify-content: space-between; align-items: center; gap: 24px; padding: 24px 8%; border-bottom: 1px solid #e7ded2; flex-wrap: wrap; }
  .logo { font-family: Georgia, "Times New Roman", serif; font-size: 30px; letter-spacing: 3px; }
  .logo span { color: #b08d57; }
  nav { display: flex; gap: 28px; flex-wrap: wrap; }
  nav a { font-size: 14px; letter-spacing: 1.5px; text-transform: uppercase; color: #57534e; padding-bottom: 4px; }
  nav a:hover, nav a.active { color: #1c1917; border-bottom: 2px solid #b08d57; }
  .hero { text-align: center; padding: 96px 20px 84px; background: linear-gradient(180deg, #faf7f2 0%, #ffffff 100%); }
  .eyebrow { color: #b08d57; letter-spacing: 3px; text-transform: uppercase; font-size: 13px; margin-bottom: 20px; }
  h1, h2 { font-family: Georgia, "Times New Roman", serif; font-weight: normal; line-height: 1.15; }
  h1 { font-size: 58px; max-width: 820px; margin: 0 auto 22px; }
  h2 { font-size: 38px; margin-bottom: 16px; }
  .lead { max-width: 640px; margin: 0 auto 34px; color: #57534e; font-size: 18px; }
  .btn { display: inline-block; background: #1c1917; color: #ffffff; padding: 15px 34px; letter-spacing: 1.5px; text-transform: uppercase; font-size: 13px; border: 1px solid #1c1917; cursor: pointer; }
  .btn:hover { background: #b08d57; border-color: #b08d57; }
  .btn.light { background: transparent; color: #1c1917; margin-left: 10px; }
  .btn.light:hover { background: #1c1917; color: #ffffff; }
  .section { max-width: 1100px; margin: 0 auto; padding: 76px 20px; }
  .section.center { text-align: center; }
  .section p.intro { max-width: 680px; margin: 0 auto 44px; color: #57534e; }
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .card { border: 1px solid #e7ded2; background: #ffffff; text-align: left; }
  .card .visual { height: 230px; display: flex; align-items: flex-end; padding: 22px; font-family: Georgia, serif; font-size: 26px; color: #ffffff; }
  .visual.one { background: linear-gradient(160deg, #d6b48c, #8a6a45); }
  .visual.two { background: linear-gradient(160deg, #c9a7a0, #7d5650); }
  .visual.three { background: linear-gradient(160deg, #44403c, #1c1917); }
  .card .body { padding: 26px; }
  .card h3 { font-family: Georgia, serif; font-weight: normal; font-size: 23px; margin-bottom: 10px; }
  .card p { color: #57534e; font-size: 15px; margin-bottom: 14px; }
  .price { color: #b08d57; letter-spacing: 1px; text-transform: uppercase; font-size: 13px; }
  .split { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; align-items: center; }
  .panel { background: #faf7f2; border: 1px solid #e7ded2; padding: 48px; }
  .panel .big { font-family: Georgia, serif; font-size: 34px; line-height: 1.3; }
  .muted { color: #57534e; margin-bottom: 18px; }
  .list { list-style: none; margin-top: 22px; }
  .list li { padding: 14px 0; border-bottom: 1px solid #e7ded2; color: #44403c; }
  .list li strong { color: #1c1917; }
  details { border-bottom: 1px solid #e7ded2; padding: 22px 4px; text-align: left; }
  summary { cursor: pointer; font-family: Georgia, serif; font-size: 21px; }
  details p { color: #57534e; margin-top: 12px; max-width: 760px; }
  form { display: grid; gap: 16px; text-align: left; }
  label { font-size: 13px; letter-spacing: 1.5px; text-transform: uppercase; color: #57534e; }
  input, textarea { width: 100%; padding: 15px 16px; border: 1px solid #d6cbb8; font: inherit; background: #ffffff; margin-top: 7px; }
  textarea { min-height: 150px; resize: vertical; }
  #formMessage { color: #3f6212; min-height: 24px; }
  footer { border-top: 1px solid #e7ded2; background: #faf7f2; padding: 48px 8%; display: flex; justify-content: space-between; gap: 28px; flex-wrap: wrap; color: #57534e; font-size: 14px; }
  footer .logo { font-size: 24px; color: #1c1917; margin-bottom: 8px; }
  @media (max-width: 820px) {
    h1 { font-size: 40px; }
    h2 { font-size: 32px; }
    .grid, .split { grid-template-columns: 1fr; }
    header { justify-content: center; text-align: center; }
    nav { justify-content: center; gap: 18px; }
    .btn.light { margin: 12px 0 0; }
    .panel { padding: 32px 24px; }
  }
`;

function layout(title, active, content) {
  const links = [
    ["/", "Home", "home"],
    ["/about", "About", "about"],
    ["/services", "Services", "services"],
    ["/faq", "FAQ", "faq"],
    ["/contact", "Contact", "contact"]
  ]
    .map(([href, label, key]) =>
      `<a href="${href}"${key === active ? ' class="active"' : ""}>${label}</a>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title} | Maison Élan</title>
<style>${styles}</style>
</head>
<body>
  <div class="topbar">New Season Collection — Now Available</div>
  <header>
    <a class="logo" href="/">MAISON <span>ÉLAN</span></a>
    <nav>${links}</nav>
  </header>
  ${content}
  <footer>
    <div>
      <div class="logo">MAISON <span>ÉLAN</span></div>
      <p>Elegant dresses for every occasion.</p>
    </div>
    <div>
      <p>Open Monday – Saturday, 10 AM – 8 PM</p>
      <p>hello@example.com</p>
    </div>
  </footer>
</body>
</html>`;
}

const pages = {
  "/": () =>
    layout("Home", "home", `
      <section class="hero">
        <div class="eyebrow">Elegant Dress Studio</div>
        <h1>Dresses Made to Make You Feel Beautiful</h1>
        <p class="lead">Discover timeless silhouettes, refined fabrics, and thoughtful details — designed for celebrations, evenings, and everyday elegance.</p>
        <a class="btn" href="/services">Explore Services</a>
        <a class="btn light" href="/contact">Book a Visit</a>
      </section>
      <section class="section center">
        <div class="eyebrow">Featured Collections</div>
        <h2>Shop by Occasion</h2>
        <p class="intro">Three signature collections, each designed with clean lines and a graceful fit.</p>
        <div class="grid">
          <article class="card">
            <div class="visual one">Evening</div>
            <div class="body"><h3>Evening Dresses</h3><p>Refined gowns and cocktail dresses for dinners, galas, and special nights.</p><div class="price">From $129</div></div>
          </article>
          <article class="card">
            <div class="visual two">Occasion</div>
            <div class="body"><h3>Occasion Dresses</h3><p>Soft, romantic styles for weddings, parties, and memorable celebrations.</p><div class="price">From $99</div></div>
          </article>
          <article class="card">
            <div class="visual three">Everyday</div>
            <div class="body"><h3>Everyday Elegance</h3><p>Comfortable, polished dresses you can wear beautifully all day.</p><div class="price">From $69</div></div>
          </article>
        </div>
      </section>
      <section class="section">
        <div class="split">
          <div class="panel"><div class="big">“Elegance is not about being noticed. It is about being remembered.”</div></div>
          <div>
            <div class="eyebrow">Why Maison Élan</div>
            <h2>Designed With Care, Fitted to You</h2>
            <p class="muted">We believe a beautiful dress should feel as good as it looks. That is why every piece is selected for its fabric, finish, and fit.</p>
            <a class="btn" href="/about">Our Story</a>
          </div>
        </div>
      </section>
    `),

  "/about": () =>
    layout("About", "about", `
      <section class="hero">
        <div class="eyebrow">About Us</div>
        <h1>A Small Studio With a Love for Timeless Dresses</h1>
        <p class="lead">Maison Élan began with one simple idea: every woman deserves a dress that feels personal, elegant, and effortless.</p>
      </section>
      <section class="section">
        <div class="split">
          <div>
            <h2>Our Story</h2>
            <p class="muted">We started as a small dress studio helping clients find the right outfit for weddings, evenings, and celebrations. Over time, our collection grew — but our approach stayed the same: honest advice, careful fitting, and pieces chosen to last beyond one season.</p>
            <p class="muted">Today, we help clients shop in store and online, with personal styling support at every step.</p>
          </div>
          <div class="panel">
            <div class="eyebrow">What We Value</div>
            <ul class="list">
              <li><strong>Quality fabrics</strong> — chosen for comfort and drape</li>
              <li><strong>Honest guidance</strong> — what suits you, not just what sells</li>
              <li><strong>Perfect fit</strong> — adjustments with every purchase</li>
              <li><strong>Timeless design</strong> — elegance that does not expire</li>
            </ul>
          </div>
        </div>
      </section>
    `),

  "/services": () =>
    layout("Services", "services", `
      <section class="hero">
        <div class="eyebrow">Our Services</div>
        <h1>More Than a Dress Store</h1>
        <p class="lead">From personal styling to custom fitting, we make finding your dress a calm and enjoyable experience.</p>
      </section>
      <section class="section center">
        <div class="grid">
          <article class="card"><div class="body"><h3>Personal Styling</h3><p>A one-to-one session to find styles, colours, and silhouettes that suit your body and occasion.</p><div class="price">Free with purchase</div></div></article>
          <article class="card"><div class="body"><h3>Custom Fitting</h3><p>Hemming, waist adjustment, and minor alterations so your dress fits beautifully.</p><div class="price">From $20</div></div></article>
          <article class="card"><div class="body"><h3>Occasion Dressing</h3><p>Complete looks for weddings, parties, and events — including accessories advice.</p><div class="price">By appointment</div></div></article>
          <article class="card"><div class="body"><h3>Private Appointments</h3><p>Book the studio for a quiet, private shopping session with our stylist.</p><div class="price">60 minutes</div></div></article>
          <article class="card"><div class="body"><h3>Home Delivery</h3><p>Carefully packed delivery for online and in-store orders within the city.</p><div class="price">2–4 business days</div></div></article>
          <article class="card"><div class="body"><h3>Easy Exchange</h3><p>Size not right? Exchange unworn items within 14 days with your receipt.</p><div class="price">14-day policy</div></div></article>
        </div>
      </section>
    `),

  "/faq": () =>
    layout("FAQ", "faq", `
      <section class="hero">
        <div class="eyebrow">Frequently Asked Questions</div>
        <h1>Questions, Answered</h1>
        <p class="lead">Everything you need to know before your visit. Still unsure? Contact us and we will be happy to help.</p>
      </section>
      <section class="section">
        <details open>
          <summary>Do I need an appointment to visit?</summary>
          <p>No, walk-ins are welcome during opening hours. For personal styling or occasion dressing, we recommend booking an appointment so we can give you our full attention.</p>
        </details>
        <details>
          <summary>What sizes do you carry?</summary>
          <p>Most styles are available from XS to XL. If your size is not in store, ask us — we can often order it for you within a few days.</p>
        </details>
        <details>
          <summary>Do you offer alterations?</summary>
          <p>Yes. We offer hemming and minor fit adjustments. Simple alterations usually take 3–5 business days.</p>
        </details>
        <details>
          <summary>Can I exchange or return a dress?</summary>
          <p>Unworn items with tags and receipt can be exchanged within 14 days. For hygiene reasons, sale items and altered dresses cannot be returned.</p>
        </details>
        <details>
          <summary>Do you deliver?</summary>
          <p>Yes, we deliver within the city in 2–4 business days. Delivery is free on orders over $150.</p>
        </details>
        <details>
          <summary>How do I book a styling session?</summary>
          <p>Use the contact page or visit the store. Tell us your occasion and date, and we will arrange a time that suits you.</p>
        </details>
      </section>
    `),

  "/contact": () =>
    layout("Contact", "contact", `
      <section class="hero">
        <div class="eyebrow">Contact</div>
        <h1>Visit Us or Send a Message</h1>
        <p class="lead">Book an appointment, ask about a dress, or simply say hello — we reply within one business day.</p>
      </section>
      <section class="section">
        <div class="split">
          <div>
            <h2>Store Details</h2>
            <ul class="list">
              <li><strong>Address</strong> — 123 Fashion Street, Your City</li>
              <li><strong>Phone</strong> — +1 (555) 000-0000</li>
              <li><strong>Email</strong> — hello@example.com</li>
              <li><strong>Hours</strong> — Monday – Saturday, 10 AM – 8 PM</li>
            </ul>
          </div>
          <div class="panel">
            <form id="contactForm">
              <div><label>Your Name<input type="text" name="name" required placeholder="Full name"></label></div>
              <div><label>Email Address<input type="email" name="email" required placeholder="you@example.com"></label></div>
              <div><label>Message<textarea name="message" required placeholder="How can we help?"></textarea></label></div>
              <button class="btn" type="submit">Send Message</button>
              <div id="formMessage"></div>
            </form>
          </div>
        </div>
      </section>
      <script>
        document.getElementById("contactForm").addEventListener("submit", function (event) {
          event.preventDefault();
          document.getElementById("formMessage").textContent = "Thank you! Your message has been noted. We will reply within one business day.";
          event.target.reset();
        });
      </script>
    `)
};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    let path = url.pathname;
    if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);

    const page = pages[path];
    if (!page) {
      return new Response(
        layout("Page Not Found", "", `
          <section class="hero">
            <div class="eyebrow">404</div>
            <h1>This Page Could Not Be Found</h1>
            <p class="lead">The page you are looking for may have moved.</p>
            <a class="btn" href="/">Back to Home</a>
          </section>
        `),
        { status: 404, headers: { "content-type": "text/html; charset=UTF-8" } }
      );
    }

    return new Response(page(), {
      headers: { "content-type": "text/html; charset=UTF-8" }
    });
  }
};
