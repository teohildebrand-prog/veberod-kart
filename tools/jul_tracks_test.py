#!/usr/bin/env python3
"""Headless check of the Christmas tracks (js/29-jul-*.js, shared kit js/29-jul-kit.js).

    CHROMIUM=/path/to/chrome python3 tools/jul_tracks_test.py [stage ...]

For each Christmas track (group 'jul') it checks the new-track checklist: an event:'jul' stage
with order, a Swedish tag and a view; a FUEL_MUL entry; a baked portrait; three picnic stamps
and a postcard that draws; its boxes give only the Christmas items. Then it starts a race on
the track from the stage picker (the card names the JULKLAPPSLÅDOR), drives a few seconds,
checks the speaker greets the field, and the snow falls, and takes a
screenshot at both phone sizes. Screenshots go to jultrack-*.png in the repo root (ignored by
git). Exit 1 on any failure.
"""
import os
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from smoke_test import serve  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
PHONES = [(393, 660), (750, 340)]

STATIC = """(id) => {
  const S = STAGES.find(s => s.id === id);
  if (!S) return null;
  const c = document.createElement('canvas'); c.width = 320; c.height = 200;
  const g = c.getContext('2d'); let drew = false;
  try { S.postcard.draw(g, 320, 200);
        const d = g.getImageData(0, 0, 320, 200).data; let n = 0;
        for (let i = 0; i < d.length; i += 4) if (d[i] + d[i+1] + d[i+2] > 30) n++;
        drew = n > 320 * 200 * 0.5; } catch (e) { drew = String(e); }
  const was = stage; stage = S; let other = 0;
  for (let i = 0; i < 4000; i++) { const r = rollItem(player); if (!(r[0] === 'sig' && SIGS[r[2]].event === 'jul')) other++; }
  stage = was;
  return {group: S.group, event: S.event, order: S.order, tag: S.tag, view: !!S.view,
          fuel: FUEL_MUL[id] || 0, art: !!STAGE_ART[id], stamps: (S.stamps || []).length,
          caption: S.postcard && S.postcard.caption, drew, other, routes: (S.routes || []).length};
}"""


def main():
    want = [a for a in sys.argv[1:] if not a.startswith('--')]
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
        page.on('console', lambda m: m.type == 'error' and 'net::ERR_FAILED' not in m.text   # the web fonts, blocked offline
                and errors.append(m.text))
        page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(url.rsplit('/', 1)[0])
                   else r.abort())
        page.goto(url, timeout=120000)
        page.fill('#nameBox', 'teo', timeout=10000)
        page.keyboard.press('Enter')
        ev = page.evaluate
        wait = page.wait_for_timeout
        ids = want or ev("()=>STAGES.filter(s=>s.group==='jul').map(s=>s.id)")
        check(len(ids) > 0, f'there are Christmas tracks {ids}')

        for sid in ids:
            d = ev(STATIC, sid)
            if d is None:
                check(False, f'{sid}: no such stage')
                continue
            check(d['group'] == 'jul' and d['event'] == 'jul', f'{sid}: a Christmas track with Christmas boxes {d["group"]}/{d["event"]}')
            check(d['order'] is not None and bool(d['tag']) and d['view'], f'{sid}: order, tag and view')
            check(0.1 < d['fuel'] < 1, f'{sid}: its own FUEL_MUL {d["fuel"]}')
            check(d['art'], f'{sid}: a baked portrait')
            check(d['stamps'] == 3, f'{sid}: three picnic stamps ({d["stamps"]})')
            check(bool(d['caption']) and d['drew'] is True, f'{sid}: a postcard that draws ({d["drew"]})')
            check(d['other'] == 0, f'{sid}: every box holds a Christmas item ({d["other"]} others)')
            check(d['routes'] >= 1, f'{sid}: at least one shortcut')

            # the race, from the stage picker
            n0 = len(errors)
            page.set_viewport_size({'width': 750, 'height': 340})
            page.click('#btnStart', timeout=10000)
            ev(f"()=>{{SS.hi=SS.list.indexOf(STAGES.findIndex(s=>s.id==='{sid}'));renderPreview();}}")
            check(ev("()=>document.body.innerText.includes('JULKLAPPSLÅDOR')"), f'{sid}: the stage card names the Christmas boxes')
            page.click('#btnStageGo', timeout=10000)
            page.click('#btnGo', timeout=10000)          # the driver
            wait(500)
            if ev("()=>state") == 'select':
                page.click('#btnGo', timeout=10000)      # the vehicle
            wait(5000)
            check(ev("()=>stage.id") == sid and ev("()=>state") in ('grid', 'race'), f'{sid}: the race starts {ev("()=>[stage.id,state]")}')
            page.keyboard.down('w')
            wait(4000)
            live = ev("()=>({said:!!(GK.said&&GK.said.start), flakes:!!(JK.snow&&JK.snow.parent)})")
            check(live['said'], f'{sid}: the speaker greets the field {live}')
            check(live['flakes'], f'{sid}: the snow falls')
            for w, h in PHONES:
                page.set_viewport_size({'width': w, 'height': h})
                wait(400)
                page.screenshot(path=str(ROOT / f'jultrack-{sid}-{w}x{h}.png'))
            page.keyboard.up('w')
            check(len(errors) == n0, f'{sid}: no JS errors {errors[n0:]}')
            page.goto(url, timeout=120000)
        browser.close()
    httpd.shutdown()
    if errors:
        print('errors:', errors)
    if fails or errors:
        print('christmas tracks test FAILED')
        sys.exit(1)
    print('christmas tracks test passed')


if __name__ == '__main__':
    main()
