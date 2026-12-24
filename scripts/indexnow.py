# After each deploy: tell Bing, Yandex, Seznam, Naver and the other IndexNow engines which pages are new (IndexNow,
# indexnow.org). Bing's index also feeds ChatGPT search and Copilot, so new pages reach AI answers sooner.
# Reads the live sitemap, compares it with the list from the last run (kept in the Actions cache), and sends the new
# URLs plus the pages that change daily (home, current affairs, hubs). The first run, or a manual run, sends everything.
# Never fails the deploy: any error is printed and the script exits 0.
import json, os, re, sys, urllib.request

KEY = '60dc7293777a193faba55bc28a36b90f'
SITE = 'https://aspiran.in'
SEEN = sys.argv[1] if len(sys.argv) > 1 else 'indexnow-seen.txt'
DAILY = ['/', '/hi/', '/current-affairs/', '/hi/current-affairs/', '/pyq/', '/pyq/topics/', '/binge/', '/labs/', '/guides/', '/optionals/', '/free/', '/llms.txt']

def get(u):
    with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'aspiran-indexnow'}), timeout=60) as r:
        return r.read().decode()

try:
    idx = get(f'{SITE}/sitemap-index.xml')
    urls = []
    for sm in re.findall(r'<loc>([^<]+)</loc>', idx):
        urls += re.findall(r'<loc>([^<]+)</loc>', get(sm))
    seen = set(open(SEEN).read().split()) if os.path.exists(SEEN) else set()
    everything = not seen or os.environ.get('GITHUB_EVENT_NAME') == 'workflow_dispatch'
    send = urls if everything else sorted(set(u for u in urls if u not in seen) | {SITE + p for p in DAILY})
    for i in range(0, len(send), 10000):
        body = json.dumps({'host': 'aspiran.in', 'key': KEY, 'keyLocation': f'{SITE}/{KEY}.txt', 'urlList': send[i:i + 10000]}).encode()
        req = urllib.request.Request('https://api.indexnow.org/indexnow', data=body, headers={'Content-Type': 'application/json; charset=utf-8'})
        with urllib.request.urlopen(req, timeout=60) as r:
            print(f'IndexNow: sent {len(send[i:i + 10000])} URLs, HTTP {r.status}')
    open(SEEN, 'w').write('\n'.join(urls))
except Exception as e:
    print(f'IndexNow: skipped ({e})')
