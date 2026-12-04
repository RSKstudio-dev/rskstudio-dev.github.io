#!/usr/bin/env python3
"""Build the multi-page site from src/site.html.

    python3 tools/build.py

src/site.html is the single source (every section lives there as a .tab-panel).
This script writes one real page per section, with its own URL, title and
description, plus assets/site.css, assets/site.js, sitemap.xml and robots.txt.
Edit src/site.html, then run this script; never edit the generated pages.
"""
import hashlib, os, re, json

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://rskstudio.dev'
SRC = open(os.path.join(ROOT, 'src/site.html'), encoding='utf-8').read()

# panel id -> (path, nav id that lights up, title, description)
PAGES = {
    'hero':    ('',                       'hero',    'RSK Studio — Premium Plugins & Tools for RPG Maker MZ',
                '22 premium plugins for RPG Maker MZ in the Engine Suite: UI editor, true perspective, lights and weather, battle systems, seamless maps. Commercial use, Android / JoiPlay and browser.'),
    'plugins': ('plugins/',               'plugins', 'Plugins — RSK Studio Engine Suite for RPG Maker MZ',
                'All RSK Studio plugins for RPG Maker MZ with versions and platform support, plus the Engine Suite, TBS Combat Pack and the 3D DLCs.'),
    'race':    ('race-drift/',            'race',    'Race & Drift: Underground — 3D street racing DLC for RPG Maker MZ',
                'Street racing in 3D inside your RPG Maker MZ game: AI rivals, drifting that fills your nitro, traffic, pedestrians, rain and night in an open Tokyo. Runs on Model Studio 3D.'),
    'shooter': ('shooter/',               'shooter', 'Shooter Mode — WWII first-person shooter DLC for RPG Maker MZ',
                'A World War II first-person shooter for your RPG Maker MZ game: Team Deathmatch and Conquest against bots on 17 maps, killstreaks, headshots and a killcam. Runs on Model Studio 3D.'),
    'privacy': ('privacy/',               'privacy', 'Privacy policy — RSK Studio',
                'How RSK Studio handles your data: launch emails with MailerLite, your rights, and what this website stores.'),
    'thanks':  ('thanks/',                'thanks',  'Subscription confirmed — RSK Studio',
                'Your email is confirmed. You will get the RSK Studio launch news.'),
    'press':   ('press/',                 'press',   'Press kit — RSK Studio',
                'RSK Studio press kit: fact sheet, description, logo and high-resolution images of the Engine Suite and the 3D DLCs for RPG Maker MZ.'),
    'qs':      ('plugins/quick-start/',   'qs',     'Quick start — install RSK plugins in RPG Maker MZ',
                'Download, install, activate and play: set up RSK Studio plugins in RPG Maker MZ in under five minutes, with load order and platform notes.'),
    'compat':  ('plugins/compatibility/', 'compat',  'Compatibility — RSK plugins on PC, browser, Android and VisuStella',
                'Which RSK Studio plugins run on PC (NW.js), in the browser, on Android / JoiPlay / MalDives, and which are tested alongside VisuStella.'),
    'cl':      ('plugins/versions/',      'cl',      'Versions — latest RSK Studio plugin versions',
                'The current version of every RSK Studio plugin for RPG Maker MZ and what the RSK Launcher brings in v1.3.0.'),
    'lic':     ('license/',               'lic',     'License — commercial use and EULA | RSK Studio',
                'One license, unlimited games, no royalties. What you can and cannot do with RSK Studio plugins, and the EULA summary.'),
    'faq':     ('faq/',                   'faq',     'FAQ — RSK Studio plugins for RPG Maker MZ',
                'Answers about commercial use, Android / JoiPlay, VisuStella, updates, the RSK Launcher and support.'),
    'sup':     ('support/',               'sup',     'Support — contact RSK Studio',
                'Email, Discord and Steam support for RSK Studio plugins, and what to include for the fastest answer.'),
}
ROUTES = {k: '/' + v[0] for k, v in PAGES.items()}

LOCAL = r'(?!https?:|mailto:|data:|javascript:|#|/|\{)'


def absolutize_html(h):
    h = re.sub(r'((?:src|href|poster)=")' + LOCAL + r'([^"]+)"', r'\1/\2"', h)
    h = re.sub(r"url\('" + LOCAL + r"([^']+)'\)", r"url('/\1')", h)
    return h


def absolutize_js(j):
    # string literals that point at files in the repo
    return re.sub(r"(['\"])((?:thumbnails|dlc|img|launcher)/|logo-\d+\.png|engine-suite\.webp|hero-banner\.webp|versions\.json)",
                  r"\1/\2", j)


# ── split the source
head_end = SRC.index('</head>')
style_a = SRC.index('<style>'); style_b = SRC.index('</style>') + len('</style>')
css = SRC[style_a + len('<style>'):style_b - len('</style>')]
head = SRC[SRC.index('<head>') + len('<head>'):style_a] + SRC[style_b:head_end]
body = SRC[SRC.index('<body>') + len('<body>'):SRC.rindex('</body>')]

scripts = re.findall(r'<script>(.*?)</script>', body, re.S)
body_wo_js = re.sub(r'<script>.*?</script>\s*', '', body, flags=re.S)

panel_re = re.compile(r'<div class="tab-panel(?: on)?" id="tab-([a-z]+)">')
starts = [(m.start(), m.group(1)) for m in panel_re.finditer(body_wo_js)]
foot_at = body_wo_js.index('<footer>')
chrome_top = body_wo_js[:starts[0][0]]
chrome_bottom = body_wo_js[foot_at:]
panels = {}
for i, (pos, pid) in enumerate(starts):
    end = starts[i + 1][0] if i + 1 < len(starts) else foot_at
    panels[pid] = body_wo_js[pos:end]
missing = set(PAGES) - set(panels)
assert not missing, missing

# ── css / js assets
css = re.sub(r"url\('" + LOCAL + r"([^']+)'\)", r"url('/\1')", css)
js = '\n;\n'.join(absolutize_js(s) for s in scripts)
js += '''
;/* multipage: tabs are real pages now */
var RSK_ROUTES = %s;
openTab = function (id) {
  var p = document.getElementById('tab-' + id);
  if (p && p.classList.contains('on')) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  location.href = RSK_ROUTES[id] || '/';
};
(function () {
  var _set = setLang;
  setLang = function (l) { _set(l); try { localStorage.setItem('rsk-lang', l); } catch (e) {} document.documentElement.lang = l; };
  var saved = null; try { saved = localStorage.getItem('rsk-lang'); } catch (e) {}
  var want = saved || ((navigator.language || '').toLowerCase().indexOf('es') === 0 ? 'es' : 'en');
  if (want !== lang) setLang(want);
})();
''' % json.dumps(ROUTES)
os.makedirs(os.path.join(ROOT, 'assets'), exist_ok=True)
open(os.path.join(ROOT, 'assets/site.css'), 'w', encoding='utf-8').write(css)
open(os.path.join(ROOT, 'assets/site.js'), 'w', encoding='utf-8').write(js)
V = hashlib.md5((css + js).encode()).hexdigest()[:8]

# ── nav: buttons become links
def nav_for(active):
    """Light up the current page in the header: its own link (desktop menu and mobile list) and its dropdown group."""
    t = chrome_top
    t = re.sub(r'(<a) (data-nav="%s")' % active, r'\1 class="on" aria-current="page" \2', t)
    t = re.sub(r'<div class="hd-dd" data-group="([a-z ]+)">',
               lambda m: '<div class="hd-dd on" data-group="%s">' % m.group(1) if active in m.group(1).split() else m.group(0), t)
    return t


def head_for(pid):
    path, _, title, desc = PAGES[pid]
    url = SITE + '/' + path
    h = head
    h = re.sub(r'<title>.*?</title>', '<title>%s</title>' % title, h, flags=re.S)
    h = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % desc, h)
    h = re.sub(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="%s">' % url, h)
    h = re.sub(r'<meta property="og:url" content="[^"]*">', '<meta property="og:url" content="%s">' % url, h)
    h = re.sub(r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="%s">' % title, h)
    h = re.sub(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="%s">' % desc, h)
    h = re.sub(r'<meta name="twitter:title" content="[^"]*">', '<meta name="twitter:title" content="%s">' % title, h)
    h = re.sub(r'<meta name="twitter:description" content="[^"]*">', '<meta name="twitter:description" content="%s">' % desc, h)
    if pid in ('race', 'shooter'):
        h = re.sub(r'(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*"', r'\1%s/dlc/%s-poster.webp"' % (SITE, pid), h)
    if pid != 'hero':   # the hero art is only needed on the home page
        h = re.sub(r'<link rel="preload" as="image" href="[^"]*">\n?', '', h)
    if pid in ('thanks', 'press'):
        h = re.sub(r'<meta name="robots" content="[^"]*">', '<meta name="robots" content="noindex">', h)
    h = absolutize_html(h)
    return h + '<link rel="stylesheet" href="/assets/site.css?v=%s">\n' % V


for pid, (path, navid, title, desc) in PAGES.items():
    panel = panels[pid].replace('<div class="tab-panel" id="tab-%s">' % pid, '<div class="tab-panel on" id="tab-%s">' % pid, 1)
    panel = panel.replace('<div class="tab-panel on" id="tab-%s">' % pid, '<main class="tab-panel on" id="tab-%s">' % pid, 1)
    panel = panel[:panel.rstrip().rindex('</div>')] + '</main>\n\n'
    page = ('<!DOCTYPE html>\n<html lang="en">\n<head>' + head_for(pid) + '</head>\n<body>'
            + absolutize_html(nav_for(navid)) + absolutize_html(panel) + absolutize_html(chrome_bottom)
            + '<script src="/assets/site.js?v=%s"></script>\n</body>\n</html>\n' % V)
    out = os.path.join(ROOT, path, 'index.html')
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, 'w', encoding='utf-8').write(page)
    print('%-26s %6d KB  %s' % ('/' + path, len(page) // 1024, title))

open(os.path.join(ROOT, 'sitemap.xml'), 'w').write(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + ''.join('  <url><loc>%s/%s</loc></url>\n' % (SITE, v[0]) for k, v in PAGES.items() if k not in ('thanks', 'press')) + '</urlset>\n')
open(os.path.join(ROOT, 'robots.txt'), 'w').write('User-agent: *\nAllow: /\nSitemap: %s/sitemap.xml\n' % SITE)
print('assets v=%s  css %d KB  js %d KB' % (V, len(css) // 1024, len(js) // 1024))
