# Turns a print workbook HTML (built by the books tools) into a readable web page at /books/read/<id>-<lang>.html.
# Adds a screen-only stylesheet (phone-friendly column, cover that fits), a top bar (all books, PDF on WhatsApp,
# join), title/description/canonical/alternate tags. Print styles are untouched.
#   python3 scripts/book-read.py <in.html> <out.html> <book-id> <en|hi> "<Title>" "<WhatsApp number>"
import sys, html, urllib.parse
src, out, bid, lang, title, wa = sys.argv[1:7]
s = open(src, encoding='utf-8').read()
hi = lang == 'hi'
other = 'en' if hi else 'hi'
P = '/hi' if hi else ''
msg = (f'नमस्ते Aspiran! कृपया मुझे "{title}" की PDF भेजिए (हिंदी).' if hi
       else f'Hi Aspiran! Please send me the "{title}" PDF (English).')
wa_url = f'https://wa.me/{wa}?text={urllib.parse.quote(msg)}'
T = (lambda e, h: h if hi else e)
css = """<style media="screen">
html{background:#FFFCF7}body{max-width:820px;margin:0 auto;padding:72px 18px 48px;box-sizing:border-box}
img,svg{max-width:100%;height:auto}table{max-width:100%}
.cover{width:auto;height:auto;min-height:0;border-radius:14px;margin:0 0 28px}.cover .inner{position:relative;inset:auto;padding:32px 22px}
.cover h1{font-size:clamp(34px,9vw,60px)}.cover .sub{font-size:clamp(15px,4.2vw,19px);max-width:none}
.cover .foot{position:static;margin-top:28px;flex-wrap:wrap;gap:14px}.cover>svg{display:none}
.asp-bar{position:fixed;top:0;left:0;right:0;z-index:50;display:flex;gap:8px;align-items:center;justify-content:space-between;
  padding:10px 14px;background:#2A1B12;color:#FFF6EA;font:600 14px/1.2 Mukta,system-ui,sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.2)}
.asp-bar a{color:#FFF6EA;text-decoration:none;white-space:nowrap}.asp-bar .go{display:flex;gap:8px}
.asp-bar .wa{background:#F0A04B;color:#2A1B12;border-radius:999px;padding:8px 14px}.asp-bar .ln{opacity:.85}
@media (max-width:420px){.asp-bar .ln{display:none}.asp-bar{font-size:13px}}
</style>
<style media="print">.asp-bar{display:none}</style>"""
bar = (f'<nav class="asp-bar" aria-label="{T("Book", "किताब")}"><a href="{P}/books/">← {T("All books", "सभी किताबें")}</a>'
       f'<span class="go"><a class="ln" href="/books/read/{bid}-{other}.html" lang="{other}">{"English" if hi else "हिंदी"}</a>'
       f'<a class="wa" href="{html.escape(wa_url)}" data-cta="book-wa" data-where="read-{bid}-{lang}">{T("Get the PDF on WhatsApp", "PDF WhatsApp पर पाइए")}</a></span></nav>')
desc = T(f'Read the {title} free online: the Aspiran UPSC workbook you fill in. Ask for the PDF on WhatsApp.',
         f'{title} मुफ़्त में ऑनलाइन पढ़िए: Aspiran की UPSC वर्कबुक जिसे आप भरते हैं। PDF WhatsApp पर माँगिए।')
head = (f'<meta name="viewport" content="width=device-width,initial-scale=1">' if 'name="viewport"' not in s else '') + \
       f'<meta name="description" content="{html.escape(desc)}"><link rel="canonical" href="https://aspiran.in/books/read/{bid}-{lang}.html">' \
       f'<link rel="alternate" hreflang="{lang}" href="https://aspiran.in/books/read/{bid}-{lang}.html"><link rel="alternate" hreflang="{other}" href="https://aspiran.in/books/read/{bid}-{other}.html">' \
       f'<link rel="icon" href="/favicon.svg">'
assert '</head>' in s and '<body' in s
s = s.replace('</head>', head + css + '</head>', 1)
i = s.find('>', s.find('<body')) + 1
s = s[:i] + bar + s[i:]
import re
s = re.sub(r'<title>.*?</title>', f'<title>{html.escape(title)} | Aspiran</title>', s, count=1, flags=re.S)
open(out, 'w', encoding='utf-8').write(s)
