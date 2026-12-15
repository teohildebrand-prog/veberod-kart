#!/usr/bin/env python3
"""Headless check of the hidden FUSKKODER sheet (js/51-fuskkoder.js).

    CHROMIUM=/path/to/chrome python3 tools/fusk_test.py

Opens it with the secret word on the keyboard and with five taps on the title on a phone, turns
every cheat on, races with them and checks each one does what it says: the FUSK badge, giant and
tiny and flat karts, moon gravity, endless petrol, top speed, drift charge, snail bots, signature-only
boxes, the disco sky and the potato resolution. Then that no record is saved while a racing cheat is
on, that LÅS UPP ALLT opens everything, that the cheats outlive a reload and that STÄNG AV ALLT clears
them. Screenshots go to fusk-*.png in the repo root (ignored by git). Exit 1 on any failure.
"""
import os
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

from smoke_test import serve

ROOT = Path(__file__).resolve().parent.parent
ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']


def main():
    httpd = serve()
    url = f'http://127.0.0.1:{httpd.server_port}/index.html'
    errors, fails = [], []

    def check(ok, what):
        print(('ok   ' if ok else 'FAIL ') + what)
        if not ok:
            fails.append(what)

    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM') or None, args=ARGS)

        def open_page(ctx):
            page = ctx.new_page()
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(url.rsplit('/', 1)[0])
                       else r.abort())
            page.goto(url)
            return page

        # a phone: five quick taps on the title open it, four do not
        ctx = browser.new_context(viewport={'width': 390, 'height': 660}, is_mobile=True, has_touch=True)
        page = open_page(ctx)
        page.fill('#nameBox', 'teo', timeout=10000)
        page.keyboard.press('Enter')
        for _ in range(4):
            page.tap('#start h1')
        check(page.evaluate("document.getElementById('fusk').classList.contains('hide')"), 'phone: four taps do nothing')
        page.wait_for_timeout(800)
        for _ in range(5):
            page.tap('#start h1')
        check(not page.evaluate("document.getElementById('fusk').classList.contains('hide')"), 'phone: five quick taps open it')
        page.tap('.fcard[data-f="jatte"]')
        page.tap('.fcard[data-f="disko"]')
        page.wait_for_timeout(400)
        page.screenshot(path=str(ROOT / 'fusk-phone.png'))
        fit = page.evaluate('''()=>{const go=document.getElementById('btnFuskBack');const sh=document.getElementById('fusk');
          sh.scrollTop=1e6;const r=go.getBoundingClientRect();
          return {reach:r.bottom<=innerHeight+.5&&r.top>=0,sideways:sh.scrollWidth>sh.clientWidth+1?[sh.scrollWidth,sh.clientWidth,...[...sh.querySelectorAll('*')].filter(e=>e.getBoundingClientRect().right>sh.clientWidth+1).map(e=>e.tagName+'.'+e.className)]:false,
                  cut:[...sh.querySelectorAll('button')].filter(b=>b.scrollWidth>b.clientWidth+1).map(b=>b.textContent)}}''')
        check(fit['reach'] and not fit['sideways'] and not fit['cut'], f'phone: KLAR reachable, nothing cut off {fit}')
        page.tap('#btnFuskBack')
        check(not page.evaluate("document.getElementById('start').classList.contains('hide')"), 'KLAR returns to the menu')
        ctx.close()

        # a desktop: the secret word, every cheat, a race
        ctx = browser.new_context(viewport={'width': 960, 'height': 600})
        page = open_page(ctx)
        ev = page.evaluate
        page.fill('#nameBox', 'teo', timeout=10000)
        page.keyboard.press('Enter')
        page.wait_for_timeout(300)
        page.keyboard.type('bodi')
        check(ev("document.getElementById('fusk').classList.contains('hide')"), 'keyboard: BODI does nothing')
        page.keyboard.type('l')
        check(not ev("document.getElementById('fusk').classList.contains('hide')"), 'keyboard: BODIL opens it')
        for f in ev("FUSKEN.map(f=>f.id)"):
            page.click(f'.fcard[data-f="{f}"]')
        check(ev("FUSKEN.every(f=>SAVE.fusk[f.id])") and ev("document.getElementById('fuskSub').textContent")
              == f"{ev('FUSKEN.length')} FUSK PÅ", 'every cheat turns on and the header counts them')
        page.screenshot(path=str(ROOT / 'fusk-sheet.png'))
        page.click('#btnFuskAll')
        u = ev("""()=>({cups:CUPS.every(C=>cupOpen(C)),champs:CHARS.every((c,i)=>charOpen(i)),
                       mirror:STAGES.every(S=>SAVE.unlock['mirror_'+S.id]),paints:PAINTS.every(P=>!P.unlock||SAVE.unlock[P.unlock])})""")
        check(all(u.values()), f'LÅS UPP ALLT opens cups, champions, mirrored tracks and paints {u}')
        check(ev("RES.x<120"), f"POTATISLÄGE: a quarter of the pixels across ({ev('RES.x')})")
        page.click('#btnFuskBack')
        page.click('#btnStart', timeout=10000)
        page.click('#btnStageGo', timeout=10000)
        page.click('#btnGo', timeout=10000)
        page.wait_for_function("state==='race'", timeout=15000)
        page.keyboard.down('w')
        page.wait_for_timeout(3000)
        page.screenshot(path=str(ROOT / 'fusk-race.png'))
        r = ev("""()=>{const bot=karts.find(k=>k.ai&&!k.parked);
          return {badge:getComputedStyle(document.getElementById('fuskBadge')).display,
                  big:player.v.root.scale.x,flat:player.v.root.scale.y/player.v.root.scale.x,tiny:bot.v.root.scale.x,
                  grav:fuskGrav(),fuel:player.fuel===TANK,top:fuskTop(player),bot:fuskTop(bot),charge:fuskCharge(player),
                  sig:sigMode,records:fuskRecords(),sky:skyMat.uniforms.uLow.value.getHexString()}}""")
        check(r['badge'] == 'block', 'FUSK badge shows in the race')
        check(abs(r['big'] - 1.9) < 1e-6 and abs(r['tiny'] - 0.45) < 1e-6 and abs(r['flat'] - 0.3) < 1e-6,
              f"JÄTTEKÄRRA, MYRKÄRROR, PANNKAKOR scale the karts {r['big']} {r['tiny']} {r['flat']}")
        check(r['grav'] == 0.3 and r['fuel'] and r['top'] == 1.33 and r['bot'] == 0.6 and r['charge'] == 4 and r['sig'],
              f'MÅNGRAVITATION, EVIG SOPPA, RAKETKÄRRA, SNIGELBOTAR, SUPERSLADD, BARA SIGNATUR {r}')
        page.wait_for_timeout(500)
        check(ev("skyMat.uniforms.uLow.value.getHexString()") != r['sky'], 'DISKOHIMMEL changes the sky colour')
        # a jump in moon gravity hangs about three times as long
        air = ev("""()=>{const k=player;let t=0;k.y+=0.01;k.vy=8;k.air=true;
          for(let i=0;i<2400&&(t===0||k.air);i++){drive(k,FIXED,{throttle:0,brake:0,steer:0,drift:false});t+=FIXED;if(!k.air)break;}
          return t;}""")
        check(air > 1.2, f'MÅNGRAVITATION: a hop of 8 m/s stays up {air:.2f} s')
        # no record while a racing cheat is on
        ev("()=>{player.total=1;player.best=1;saveBest();}")
        check(ev("!SAVE.best[stage.id]||SAVE.best[stage.id].t>1"), 'no best time saved with racing cheats on')
        page.keyboard.up('w')
        # the cheats outlive a reload; STÄNG AV ALLT clears them
        page.reload()
        page.wait_for_function("typeof FUSKEN!=='undefined'", timeout=10000)
        check(ev("FUSKEN.every(f=>fuskOn(f.id))"), 'cheats are still on after a reload')
        ev("openFusk()")
        page.click('#btnFuskOff')
        check(ev("!FUSKEN.some(f=>fuskOn(f.id))&&fuskRecords()&&RES.x>200&&document.getElementById('fuskBadge').hidden"),
              'STÄNG AV ALLT turns every cheat off, records count again, full resolution')
        ctx.close()
        browser.close()
    if errors:
        print('JS errors:', errors[:3])
    sys.exit(1 if fails or errors else 0)


if __name__ == '__main__':
    main()
