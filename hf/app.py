from http.server import BaseHTTPRequestHandler, HTTPServer

PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Aqua Verde — Protect Our Water</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#eaf7f5;background:linear-gradient(160deg,#041e3a 0%,#063b5c 38%,#0a6e6e 72%,#0e9f8a 100%);min-height:100vh;line-height:1.6}
nav{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;padding:1rem clamp(1rem,5vw,3rem);background:rgba(4,30,58,.55);backdrop-filter:blur(12px);z-index:10}
.logo{font-weight:800;font-size:1.25rem;letter-spacing:.04em}
.logo span{color:#5eead4}
nav .links a{color:#d7f3ee;text-decoration:none;margin-left:1.2rem;font-weight:600}
nav .links a:hover{color:#5eead4}
.hero{text-align:center;padding:clamp(3rem,9vw,6rem) 1.25rem 2rem;max-width:900px;margin:0 auto}
h1{font-size:clamp(2.6rem,8vw,5rem);line-height:1.05;font-weight:900;letter-spacing:-.02em;text-shadow:0 6px 32px rgba(0,0,0,.35)}
.sub{margin-top:1.1rem;font-size:clamp(1.05rem,2.6vw,1.35rem);color:#c9ece7}
.dots{display:flex;justify-content:center;gap:26px;margin:2.2rem auto .4rem}
.dot{width:26px;height:26px;border-radius:50%;animation:breathe 2.6s ease-in-out infinite}
.dot.r{background:#ef4444;box-shadow:0 0 22px 6px rgba(239,68,68,.75)}
.dot.o{background:#f97316;box-shadow:0 0 22px 6px rgba(249,115,22,.75);animation-delay:.35s}
.dot.g{background:#22c55e;box-shadow:0 0 22px 6px rgba(34,197,94,.75);animation-delay:.7s}
.dot.p{background:#a855f7;box-shadow:0 0 22px 6px rgba(168,85,247,.75);animation-delay:1.05s}
@keyframes breathe{0%,100%{transform:scale(1);filter:brightness(1)}50%{transform:scale(1.28);filter:brightness(1.45)}}
.wave{display:block;width:100%;height:110px;margin-top:1.5rem}
.wave path{animation:drift 7s ease-in-out infinite alternate}
@keyframes drift{from{transform:translateX(-18px)}to{transform:translateX(18px)}}
main{max-width:1080px;margin:0 auto;padding:1rem clamp(1rem,5vw,3rem) 3rem}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1.25rem;margin:1rem 0 3rem}
.card{background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.22);border-radius:20px;padding:1.7rem;backdrop-filter:blur(14px);box-shadow:0 18px 40px rgba(0,0,0,.22);transition:transform .25s ease}
.card:hover{transform:translateY(-6px)}
.card .icon{font-size:2rem;margin-bottom:.6rem}
.card h2{font-size:1.3rem;margin-bottom:.5rem}
.card p{color:#d9f1ec}
.lang{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:20px;padding:1.7rem;margin-bottom:1.25rem;backdrop-filter:blur(12px);scroll-margin-top:90px}
.lang h2{color:#5eead4;margin-bottom:.5rem}
footer{text-align:center;padding:2rem 1rem 2.6rem;color:#bfe6df;font-weight:600}
@media(max-width:560px){nav .links a{margin-left:.8rem}.dots{gap:20px}}
</style>
</head>
<body>
<nav><div class="logo">🌿 Aqua <span>Verde</span></div><div class="links"><a href="#en">EN</a><a href="#de">DE</a><a href="#fr">FR</a></div></nav>
<header class="hero">
<h1>Protect Our Water</h1>
<p class="sub">Every drop counts. Clean rivers, living oceans and clear drinking water begin with the small choices we make every day.</p>
<div class="dots" aria-hidden="true"><span class="dot r"></span><span class="dot o"></span><span class="dot g"></span><span class="dot p"></span></div>
</header>
<svg class="wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0,64 C240,110 480,10 720,54 C960,98 1200,20 1440,64 L1440,120 L0,120 Z" fill="rgba(94,234,212,.28)"/><path d="M0,84 C260,30 520,110 780,70 C1040,30 1240,96 1440,60 L1440,120 L0,120 Z" fill="rgba(255,255,255,.16)"/></svg>
<main>
<section class="cards">
<article class="card"><div class="icon">🏞️</div><h2>Clean Rivers</h2><p>Keep banks free of litter and chemicals so rivers can carry life, not pollution, from the hills to the sea.</p></article>
<article class="card"><div class="icon">🌊</div><h2>Living Oceans</h2><p>Reduce plastic and respect marine habitats, giving fish, turtles and coral reefs a chance to thrive.</p></article>
<article class="card"><div class="icon">💧</div><h2>Future Generations</h2><p>Save water today — shorter showers, fixed leaks, mindful gardens — so children tomorrow inherit abundance.</p></article>
</section>
<section class="lang" id="en"><h2>English</h2><p>Water connects every living thing. By protecting springs, rivers, lakes and oceans, we protect our health, our food and our future. Start small: use less, waste nothing, and never pour harmful substances down the drain.</p></section>
<section class="lang" id="de"><h2>Deutsch</h2><p>Wasser verbindet alles Lebendige. Wenn wir Quellen, Flüsse, Seen und Meere schützen, schützen wir unsere Gesundheit, unsere Nahrung und unsere Zukunft. Beginne im Kleinen: spare Wasser, vermeide Abfall und gieße niemals Schadstoffe in den Abfluss.</p></section>
<section class="lang" id="fr"><h2>Français</h2><p>L'eau relie tous les êtres vivants. En protégeant les sources, les rivières, les lacs et les océans, nous protégeons notre santé, notre nourriture et notre avenir. Commencez petit : économisez l'eau, évitez le gaspillage et ne versez jamais de substances nocives dans les égouts.</p></section>
</main>
<footer>Aqua Verde — small steps, clear water.</footer>
</body>
</html>"""


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/ping":
            body = b"ok"
            content_type = "text/plain; charset=utf-8"
        else:
            body = PAGE.encode("utf-8")
            content_type = "text/html; charset=utf-8"
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    HTTPServer(("0.0.0.0", 7860), Handler).serve_forever()
