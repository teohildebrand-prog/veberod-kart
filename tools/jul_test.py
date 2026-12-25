#!/usr/bin/env python3
"""Headless test: the Christmas look (js/52-jul.js).

    pip install playwright && python3 tools/jul_test.py

Checks the season runs from 1 December to Knut (13 January) and the greeting follows the
calendar; with ?jul=1 the menus get snow, the tomte cap, the greeting and a string of lights
on every sheet, and the main menu and settings still fit at iPhone sizes; with ?jul=0 none of
it shows; the JULTEMA button cycles AUTO, PÅ, AV and switches the look; the menu theme
schedules its sleigh bells without error. Saves jul-*.png. Fails (exit 1) on any JS error or
a check that does not hold. Set CHROMIUM to use an existing Chromium binary instead of
Playwright's own download.
"""
import datetime
import functools
import http.server
import json
import os
import sys
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent

FIT = """id => { const s=document.querySelector('#'+id+' .sheet-in'),r=s.getBoundingClientRect();
  const bad=[...s.querySelectorAll('button')].filter(b=>{const q=b.getBoundingClientRect();
    return q.width>0&&(q.left<r.left-1||q.right>r.right+1||b.scrollWidth>b.clientWidth+1);}).map(b=>b.id||b.textContent);
  return {over:s.scrollWidth>s.clientWidth+1, bad, vw:innerWidth, left:r.left, right:r.right}; }"""

MUSIC = """() => { const ctx=new OfflineAudioContext(2,44100*4,44100),fx=musicChain(ctx,ctx.destination);
  for(let s=0;s<128;s++)menuStep(ctx,fx,s,0.05+s*MUSIC_STEP);
  return ctx.startRendering().then(b=>{let p=0;const d=b.getChannelData(0);for(let i=0;i<d.length;i++)p=Math.max(p,Math.abs(d[i]));return p;}); }"""


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def serve():
    handler = functools.partial(QuietHandler, directory=str(ROOT))
    httpd = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd


def main():
    httpd = serve()
    base = f'http://127.0.0.1:{httpd.server_port}/index.html'
    errors, fails = [], []

    def check(ok, what):
        print(('ok   ' if ok else 'FAIL ') + what)
        if not ok:
            fails.append(what)

    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM') or None,
                                    args=['--use-gl=angle', '--use-angle=swiftshader',
                                          '--enable-unsafe-swiftshader'])

        def open_page(query, w, h, save=None, when=None):
            page = browser.new_page(viewport={'width': w, 'height': h})
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.on('console', lambda m: m.type == 'error' and errors.append(m.text))
            page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base.rsplit('/', 1)[0])
                       else r.abort())
            if when:
                page.clock.install(time=when)
            s = {'v': 1, 'rec': 2, 'name': 'TEO', **(save or {})}
            page.add_init_script(f"if(!sessionStorage.getItem('jt')){{sessionStorage.setItem('jt','1');"
                                 f"localStorage.setItem('vk.save.v1',{json.dumps(json.dumps(s))});}}")
            page.goto(base + query)
            page.wait_for_function("typeof julOn==='function'&&typeof refreshMenu==='function'")
            return page

        # the calendar
        page = open_page('?jul=1', 393, 660)
        for d, want in (('2026-11-30', False), ('2026-12-01', True), ('2026-12-25', True),
                        ('2027-01-13', True), ('2027-01-14', False), ('2027-07-01', False)):
            got = page.evaluate(f"julSeason(new Date('{d}T12:00:00'))")
            check(got == want, f'season on {d}: {got}')
        for d, want in (('2026-12-05', 'GLAD ADVENT!'), ('2026-12-24', 'GOD JUL!'),
                        ('2026-12-30', 'GOTT NYTT ÅR!'), ('2027-01-06', 'GOD FORTSÄTTNING!')):
            got = page.evaluate(f"julGreeting(new Date('{d}T12:00:00'))")
            check(got == want, f'greeting on {d}: {got}')

        # dressed up, at both iPhone sizes
        for w, h, tag in ((393, 660, 'portrait'), (750, 340, 'landscape')):
            if tag != 'portrait':
                page = open_page('?jul=1', w, h)
            check(page.evaluate("document.body.classList.contains('jul')"), f'{tag}: body.jul with ?jul=1')
            check(page.evaluate("document.querySelectorAll('#snow i').length") == 44, f'{tag}: 44 snowflakes')
            check(page.is_visible('#snow'), f'{tag}: snow shows over the menu')
            check(not page.is_visible('#bub'), f'{tag}: bokeh hidden')
            check(page.evaluate("!!document.querySelector('#start h1 .julcap svg')"), f'{tag}: tomte cap on the logo')
            check(page.is_visible('.julband'), f'{tag}: greeting shows')
            check(page.evaluate("[...document.querySelectorAll('.sheet-in')].every(s=>s.querySelector(':scope>.jlights'))"),
                  f'{tag}: lights on every sheet')
            f = page.evaluate(FIT, 'start')
            check(not f['over'] and not f['bad'] and f['left'] >= 0 and f['right'] <= f['vw'], f'{tag}: main menu fits {f}')
            page.wait_for_timeout(1500)
            page.screenshot(path=str(ROOT / f'jul-menu-{tag}.png'))
            page.click('#btnSettings')
            check(page.is_visible('#btnJul'), f'{tag}: JULTEMA button in the settings')
            f = page.evaluate(FIT, 'settings')
            check(not f['over'] and not f['bad'], f'{tag}: settings fit {f}')
            page.screenshot(path=str(ROOT / f'jul-settings-{tag}.png'))
            page.close()

        # ?jul=0: plain menus
        page = open_page('?jul=0', 750, 340)
        check(not page.evaluate("document.body.classList.contains('jul')"), 'no body.jul with ?jul=0')
        check(page.evaluate("!document.getElementById('snow')&&!document.querySelector('.julcap,.jlights,.julband')"),
              'no snow, cap, lights or greeting with ?jul=0')
        page.close()

        # the setting, in July: AV -> AUTO (still off) -> PÅ (on after the reload) -> AV
        page = open_page('', 750, 340, {'jul': 'off'}, datetime.datetime(2027, 7, 1, 12))
        check(not page.evaluate("document.body.classList.contains('jul')"), 'July, JULTEMA AV: plain')
        page.click('#btnSettings')
        check(page.inner_text('#btnJul') == 'JULTEMA · AV', 'label AV')
        page.click('#btnJul')
        check(page.inner_text('#btnJul') == 'JULTEMA · AUTO', 'label AUTO')
        check(page.evaluate("JSON.parse(localStorage.getItem('vk.save.v1')).jul===undefined"), 'AUTO saved as no key')
        with page.expect_navigation():
            page.click('#btnJul')
        page.wait_for_function("typeof julOn==='function'")
        check(page.evaluate("document.body.classList.contains('jul')&&SAVE.jul==='on'"), 'July, JULTEMA PÅ: dressed after reload')
        page.close()
        page = open_page('', 750, 340, None, datetime.datetime(2026, 12, 24, 15))
        check(page.evaluate("document.body.classList.contains('jul')"), 'Christmas Eve, AUTO: dressed')
        check(page.inner_text('.julband') == 'GOD JUL!', 'Christmas Eve greeting')

        # the menu theme with sleigh bells renders
        peak = page.evaluate(MUSIC)
        check(0.001 < peak < 4, f'menu theme with sleigh bells renders (peak {peak:.3f})')
        page.close()
        browser.close()
    httpd.shutdown()

    errors = [e for e in errors if 'net::ERR_FAILED' not in e]
    for e in errors:
        print('JS error:', e)
    if errors or fails:
        sys.exit('jul test FAILED')
    print('jul test passed')


if __name__ == '__main__':
    main()
