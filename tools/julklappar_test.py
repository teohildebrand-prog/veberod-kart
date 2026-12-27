#!/usr/bin/env python3
"""Headless check of the presents to collect (js/36-julklappar.js).

    CHROMIUM=/path/to/chrome python3 tools/julklappar_test.py

With JULTEMA on it starts a race on Veberöd and checks: five presents on the main road and one
on each shortcut; driving into one picks it up, counts it and saves it at once; the AI never
picks one up; they all come back on the next lap; the finish adds the place bonus and the
results sheet says so. A Christmas track has eight on the main road. With JULTEMA off, in a
time trial and in the sandbox there are none. Screenshot julklapp-race.png in the repo root
(ignored by git). Exit 1 on any failure.
"""
import os
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from smoke_test import serve  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent

START = """([id, tt, free]) => {
  CUP = null; TT = tt; FREE = free; mirrorSel = false;
  buildWorld(STAGES.find(s => s.id === id)); resetRace(); state = 'race';
  return {n: julkObjs.length, shown: julkObjs.filter(o => o.mesh.visible).length,
          main: julkObjs.filter(o => !o.rib).length, lanes: ALTS.length};
}"""
# put the player on a present (the right road, the right gate) and run the check
GRAB = """(n) => {
  const o = julkObjs.filter(q => !q.rib)[n], k = player;
  let bi = 0, bd = 1e9; for (let i = 0; i < N; i++) { const d = Math.hypot(sx[i] - o.x, sz[i] - o.z); if (d < bd) { bd = d; bi = i; } }
  k.x = o.x; k.z = o.z; k.y = o.y; k.si = bi; k.mi = bi; k.rib = 0;
  checkPresents();
  return {got: o.got, shown: o.mesh.visible, n: julkSave().n, saved: JSON.parse(localStorage.getItem('vk.save.v1')).julk.n};
}"""


def main():
    httpd = serve()
    url = f'http://127.0.0.1:{httpd.server_port}/index.html'
    errors, fails = [], []

    def check(ok, what):
        print(('ok   ' if ok else 'FAIL ') + what)
        if not ok:
            fails.append(what)

    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM') or None,
                                    args=['--use-gl=angle', '--use-angle=swiftshader',
                                          '--enable-unsafe-swiftshader'])
        page = browser.new_page(viewport={'width': 750, 'height': 340})
        page.on('pageerror', lambda e: errors.append(str(e) + ' ' + (e.stack or '')[:300]))
        page.on('console', lambda m: m.type == 'error' and 'net::ERR_FAILED' not in m.text
                and errors.append(m.text))
        page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(url.rsplit('/', 1)[0])
                   else r.abort())
        page.goto(url, timeout=120000)
        page.fill('#nameBox', 'teo', timeout=10000)
        page.keyboard.press('Enter')
        ev = page.evaluate
        ev("()=>{SAVE.jul='on';SAVE.julk={n:0,total:0};writeSave();}")

        d = ev(START, ['veberod', False, False])
        check(d['main'] == 5 and d['n'] == 5 + d['lanes'] and d['shown'] == d['n'],
              f'Veberöd: five presents on the road and one per shortcut, all out {d}')
        g = ev(GRAB, 0)
        check(g['got'] and not g['shown'] and g['n'] == 1 and g['saved'] == 1, f'driving into one picks it up and saves it {g}')
        g2 = ev(GRAB, 0)
        check(g2['n'] == 1, 'the same present only counts once a lap')
        ai = ev("""()=>{const a=karts.find(k=>k.ai&&!k.parked),o=julkObjs.filter(q=>!q.rib)[1];
            a.x=o.x;a.z=o.z;a.y=o.y;checkPresents();return {got:o.got,n:julkSave().n}}""")
        check(not ai['got'] and ai['n'] == 1, f'the AI does not pick them up {ai}')
        lap = ev("""()=>{const far=julkObjs.filter(q=>!q.rib)[2],k=player;k.x=far.x+60;k.z=far.z+60;
            player.lap++;checkPresents();return julkObjs.filter(o=>o.mesh.visible).length===julkObjs.length}""")
        check(lap, 'they all come back on the next lap')
        page.wait_for_timeout(500)
        page.screenshot(path=str(ROOT / 'julklapp-race.png'))
        fin = ev("""()=>{player.done=true;player.total=99;player.best=30;for(const k of karts)k.place=k===player?1:2+k.idx;
            const before=julkSave().n;finish();return {before,after:julkSave().n,line:document.getElementById('doneStamps').textContent}}""")
        check(fin['after'] == fin['before'] + 5 and 'JULKLAPPAR: +' in fin['line'] and f"DU HAR {fin['after']}" in fin['line'],
              f'a win adds five and the results sheet counts the race {fin}')

        d = ev(START, ['pepparkaksbyn', False, False])
        check(d['main'] == 8, f'a Christmas track has eight on the road {d}')
        ev("()=>{SAVE.jul='off';}")
        d = ev(START, ['veberod', False, False])
        g = ev(GRAB, 0)
        check(d['shown'] == 0 and not g['got'], f'JULTEMA off: none out, none picked up {d}')
        ev("()=>{SAVE.jul='on';}")
        d = ev(START, ['veberod', True, False])
        check(d['shown'] == 0, f'a time trial has none {d}')
        d = ev(START, ['veberod', False, True])
        check(d['shown'] == 0, f'the sandbox has none {d}')
        browser.close()
    httpd.shutdown()
    check(not errors, f'no JS errors {errors}')
    if fails:
        print('julklappar test FAILED')
        sys.exit(1)
    print('julklappar test passed')


if __name__ == '__main__':
    main()
