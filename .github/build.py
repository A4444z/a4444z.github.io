"""Create a static Pages artifact. The only data exported is a set of region codes."""
from pathlib import Path
from urllib.request import build_opener, HTTPRedirectHandler, Request
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
import json
import os
import re
import shutil
import time

ROOT = Path(__file__).resolve().parents[1]
API = 'https://a4444z.goatcounter.com/api/v0/stats/locations'
LIVE = 'https://a4444z.github.io/visitors.js'
PLACEHOLDER = 'const regions = [];'


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


def get(url, headers):
    headers = {'User-Agent':'Tianyi-Zhang-Homepage/1.0 (+https://a4444z.github.io/)', **headers}
    for attempt in range(3):
        try:
            with build_opener(NoRedirect).open(Request(url, headers=headers), timeout=20) as response:
                if response.status != 200:
                    raise RuntimeError('Unexpected HTTP status')
                return response.read(512_000)
        except HTTPError as exc:
            if exc.code not in (408, 429, 500, 502, 503, 504) or attempt == 2:
                raise
        except (URLError,TimeoutError):
            if attempt == 2:
                raise
        time.sleep(3*(attempt+1))


def region_set(token, read=get):
    """Read coarse locations only, never paths, subregions, or raw visit records."""
    allowed = set(re.findall(r'"([A-Z]{2})":\[', (ROOT/'regions.js').read_text()))
    if len(allowed) < 240:
        raise RuntimeError('Invalid map data')
    seen = set()
    offset = 0
    for _ in range(20):
        query = urlencode({'start':'2026-12-21T00:00:00Z', 'limit':100, 'offset':offset})
        headers = {'Authorization':'Bearer '+token, 'Content-Type':'application/json','Accept':'application/json'}
        data = json.loads(read(API+'?'+query, headers))
        if not isinstance(data,dict) or 'stats' not in data:
            raise ValueError('Unexpected location format')
        entries = data['stats'] if data['stats'] is not None else []
        if not isinstance(entries,list):
            raise ValueError('Unexpected location list')
        for row in entries:
            code = str(row.get('id','')).upper()
            if code in allowed and int(row.get('count') or 0) > 0:
                seen.add(code)
        if not data.get('more'):
            return sorted(seen)
        if not entries:
            break
        offset += len(entries)
        time.sleep(.4)
    raise RuntimeError('Incomplete location list')


def build():
    token = os.environ.pop('GOATCOUNTER_STATS','').strip()
    periodic = os.getenv('GITHUB_EVENT_NAME') == 'schedule'
    script = (ROOT/'visitors.js').read_text()
    if script.count(PLACEHOLDER) != 1:
        raise RuntimeError('Missing location initializer')
    if not token and periodic:
        return False
    if token:
        try:
            codes = region_set(token)
        except Exception as exc:
            # Do not print upstream bodies, request data, or exception messages.
            reason = 'HTTP '+str(exc.code) if isinstance(exc,HTTPError) else type(exc).__name__
            raise SystemExit('Location sync failed ('+reason+'). The live site is unchanged.') from None
        print('Location sync succeeded. Mapped regions:',len(codes))
        script = script.replace(PLACEHOLDER, 'const regions = '+json.dumps(codes,separators=(',',':'))+';')
        if periodic:
            try:
                if get(LIVE,{'Cache-Control':'no-cache'}).decode() == script:
                    return False
            except Exception:
                pass
    out = ROOT/'_site'
    if out.exists():
        raise RuntimeError('Use a clean build directory')
    out.mkdir()
    for f in ['index.html','style.css','app.js','papers.js','regions.js','.nojekyll']:
        shutil.copyfile(ROOT/f,out/f)
    shutil.copytree(ROOT/'assets',out/'assets',ignore=shutil.ignore_patterns('.*'))
    (out/'visitors.js').write_text(script)
    return True


if __name__ == '__main__':
    changed = build()
    if os.getenv('GITHUB_OUTPUT'):
        with open(os.environ['GITHUB_OUTPUT'],'a') as out:
            print('deploy='+str(changed).lower(),file=out)
