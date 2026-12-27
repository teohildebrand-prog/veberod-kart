#!/usr/bin/env python3
"""Headless check of the Jul Marknad, the Christmas market square (js/52-julmarknad.js).

    CHROMIUM=/path/to/chrome python3 tools/julmarknad_test.py

With JULTEMA on the main menu shows JULMARKNAD (not with it off). The square loads like the
sandbox: no AI, no items, the presents wallet on the HUD. Stopping on a stall's gold ring opens
the stall and holds the kart still; a paint and a part can be bought for presents (too few and
nothing happens), are worn at once and saved; owned things can be put on again. The calendar
house opens its doors by the date (up to today in December, all after Christmas Eve, none
before December) and each door unlocks its rare paint or part. Every new part has a model and
every item is in the game's paint and part lists. The main menu leaves the square and puts the
chosen stage back. The stall and calendar sheets fit both phone sizes. Screenshots go to
julmarknad-*.png in the repo root (ignored by git). Exit 1 on any failure.
"""
import os
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from smoke_test import serve  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
PHONES = [(393, 660), (750, 340)]

STOP = """(n) => {
  const Z = MK.zones[n], k = player;
  k.si = k.mi = Z.i; k.x = Z.x; k.z = Z.z; k.vx = k.vz = 0; MK.armed = true; MK.open = null;
  updateMarket(0.016);
  return {open: !!MK.open, cal: !!(MK.open && MK.open.cal), shown: !document.getElementById('stall').classList.contains('hide')};
}"""
FIT = """() => {
  const r = document.querySelector('#stall .sheet-in').getBoundingClientRect(),
        g = document.getElementById('btnStallGo').getBoundingClientRect();
  return {top: r.top, bottom: r.bottom, goBottom: g.bottom, h: innerHeight, w: innerWidth, right: r.right};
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
        ev = page.evaluate
        wait = page.wait_for_timeout

        page.goto(url + '?jul=0', timeout=120000)
        page.fill('#nameBox', 'teo', timeout=10000)
        page.keyboard.press('Enter')
        check(ev("()=>document.getElementById('btnMarket').hidden"), 'JULTEMA off: no JULMARKNAD in the menu')
        page.goto(url + '?jul=1', timeout=120000)
        page.wait_for_function("typeof enterMarket==='function'")
        check(not ev("()=>document.getElementById('btnMarket').hidden"), 'JULTEMA on: JULMARKNAD in the menu')

        lists = ev("""()=>({parts:Object.keys(JM_PART_DRAW).every(id=>PARTS.some(q=>q.id===id)),
            drawn:PARTS.filter(q=>q.unlock&&/^(jm_|jkd_)/.test(q.unlock)).every(q=>JM_PART_DRAW[q.id]),
            paints:PAINTS.filter(q=>/^(jm_|jkd_)/.test(q.unlock||'')).length,
            nparts:PARTS.filter(q=>/^(jm_|jkd_)/.test(q.unlock||'')).length,
            ids:new Set(PAINTS.map(q=>q.id)).size===PAINTS.length&&new Set(PARTS.map(q=>q.id)).size===PARTS.length})""")
        check(lists['parts'] and lists['drawn'] and lists['ids'] and lists['paints'] == 28 and lists['nparts'] == 12,
              f'8 stalls x (paint + part) and 24 doors are in the paint and part lists, every part has a model {lists}')

        ev("()=>{SAVE.julk={n:50,total:50};SAVE.paint=null;SAVE.part=null;paintSel=null;writeSave();}")
        page.click('#btnMarket')
        page.wait_for_function("state==='race'", timeout=20000)
        wait(600)
        m = ev("""()=>({id:stage.id,free:FREE,on:MK.on,ai:karts.filter(k=>k.ai&&!k.parked).length,
            items:items.filter(it=>it.mesh.visible).length,stalls:MK.zones.filter(z=>z.stall).length,cal:MK.zones.filter(z=>z.cal).length,
            wallet:document.querySelector('#mkWallet b').textContent,
            walletShown:getComputedStyle(document.getElementById('mkWallet')).display!=='none'})""")
        check(m['id'] == 'marknadstorget' and m['free'] and m['on'] and m['ai'] == 0 and m['items'] == 0,
              f'the square loads like the sandbox: no AI, no item boxes {m}')
        check(m['stalls'] == 8 and m['cal'] == 1, 'eight stalls and the calendar house')
        check(m['walletShown'] and m['wallet'] == '50', 'the presents wallet is on the HUD')
        page.screenshot(path=str(ROOT / 'julmarknad-square.png'))

        s = ev(STOP, 1)
        check(s['open'] and s['shown'] and not s['cal'], f"stopping on Britta's ring opens her stall {s}")
        held = ev("()=>{const x=player.x,z=player.z;player.vx=20;player.vz=20;updateMarket(0.016);return Math.hypot(player.x-x,player.z-z)<.01&&player.vx===0}")
        check(held, 'the kart stands still while the stall is open')
        txt = ev("()=>document.getElementById('stall').innerText")
        check('FARMOR BRITTAS BAGERI' in txt and 'PEPPARKAKSBRUN' in txt and 'KÖP · 15' in txt, 'the stall shows its name and wares with prices')
        b = ev("""()=>{document.querySelector('#stItems button[data-j="0"]').click();
            const sv=JSON.parse(localStorage.getItem('vk.save.v1'));
            return {n:julkSave().n,own:!!SAVE.unlock.jm_pepparkaka,worn:paintSel,saved:sv.julk.n,savedPaint:sv.paint}}""")
        check(b['n'] == 35 and b['own'] and b['worn'] == 'jm_pepparkaka' and b['saved'] == 35 and b['savedPaint'] == 'jm_pepparkaka',
              f'buying the paint costs 15, wears it and saves {b}')
        b = ev("""()=>{document.querySelector('#stItems button[data-j="1"]').click();return {n:julkSave().n,part:SAVE.part,on:partOn()}}""")
        check(b['n'] == 5 and b['part'] == 'pkhjarta' and b['on'] == 'pkhjarta', f'buying the part costs 30 and puts it on the kart {b}')
        for w, h in PHONES:
            page.set_viewport_size({'width': w, 'height': h})
            wait(300)
            f = ev(FIT)
            check(f['top'] >= 0 and f['goBottom'] <= f['h'] + 1 and f['right'] <= f['w'] + 1, f'the stall sheet fits {w}x{h} {f}')
            page.screenshot(path=str(ROOT / f'julmarknad-stall-{w}x{h}.png'))
        page.set_viewport_size({'width': 750, 'height': 340})
        page.click('#btnStallGo')
        s = ev(STOP, 0)
        poor = ev("""()=>{document.querySelector('#stItems button[data-j="1"]').click();
            return {n:julkSave().n,own:!!SAVE.unlock.halmbock,say:document.getElementById('stSay').textContent}}""")
        check(poor['n'] == 5 and not poor['own'] and 'bara 5' in poor['say'], f'too few presents: nothing bought, Arne says so {poor}')
        again = ev("""()=>{document.getElementById('btnStallGo').click();MK.armed=true;
            const Z=MK.zones[1];player.x=Z.x;player.z=Z.z;updateMarket(0.016);
            document.querySelector('#stItems button[data-j="0"]').click();return {n:julkSave().n,worn:paintSel}}""")
        check(again['worn'] == 'jm_pepparkaka' and again['n'] == 5, f'an owned paint is put on again for free {again}')
        ev("()=>document.getElementById('btnStallGo').click()")

        dates = ev("""()=>{const D=(m,d)=>new Date(2026,m,d);
            const c=(m,d)=>Array.from({length:24},(_,k)=>jmDoorOpenable(k+1,D(m,d))).filter(Boolean).length;
            return {dec3:c(11,3),dec24:c(11,24),dec27:c(11,27),jan5:c(0,5),nov30:c(10,30)}}""")
        check(dates == {'dec3': 3, 'dec24': 24, 'dec27': 24, 'jan5': 24, 'nov30': 0},
              f'calendar doors by date: up to today in December, all after Christmas Eve {dates}')
        s = ev(STOP, 8)
        check(s['open'] and s['cal'], f'stopping on the blue ring opens the calendar {s}')
        d = ev("""()=>{const b=document.querySelector('.jmDoor[data-n="1"]');const can=!b.disabled;b.click();
            return {can,door:!!julkSave().doors[1],own:!!SAVE.unlock.jkd_1,say:document.getElementById('stSay').textContent}}""")
        check(d['door'] and d['own'] and 'SNÖVIT' in d['say'], f'door 1 opens and gives SNÖVIT {d}')
        for w, h in PHONES:
            page.set_viewport_size({'width': w, 'height': h})
            wait(300)
            f = ev(FIT)
            check(f['top'] >= 0 and f['goBottom'] <= f['h'] + 1, f'the calendar fits {w}x{h} {f}')
            page.screenshot(path=str(ROOT / f'julmarknad-calendar-{w}x{h}.png'))
        page.set_viewport_size({'width': 750, 'height': 340})
        ev("()=>document.getElementById('btnStallGo').click()")

        out = ev("()=>{showMenu();return {on:MK.on,id:stage.id,want:STAGES[stageSel].id,market:document.body.classList.contains('market')}}")
        check(not out['on'] and out['id'] == out['want'] and not out['market'], f'the main menu leaves the square {out}')
        wait(500)
        browser.close()
    httpd.shutdown()
    check(not errors, f'no JS errors {errors}')
    if fails:
        print('julmarknad test FAILED')
        sys.exit(1)
    print('julmarknad test passed')


if __name__ == '__main__':
    main()
