#!/usr/bin/env python3
"""Headless check of the Skåne 99999!! Winner Cup: the Gachalådan items, Sälla-San and the HUD.

    CHROMIUM=/path/to/chrome python3 tools/winner_test.py

Starts a race on Kärnan (a Winner Cup track, event:'gacha') and checks that every box there is a
loot box: only the Gachalådan items and TIDSLÅSET come out, by their rarity weights, the
Pity-timer makes the next box Legendary, and the slot shows the tier banner when it stops. Then
each item: GRATIS-SNURR boosts, MYNTREGN slows the kart under it, DAGLIG INLOGGNING shields and
counts the login days (day 7 boosts), FEM-STJÄRNIG RECENSION's stars knock karts sideways only,
MIKROTRANSAKTION takes the leader's item and puts up the paywall, TIDSLÅSET freezes everyone
else on a loading screen. Every item fires and is spent with nobody to hit, the AI uses them,
Sälla-San's INLOGGNINGSBONUS boosts her on each new lap, and the overlays fit a phone in both
orientations. Screenshots go to winner-*.png in the repo root (ignored by git). Exit 1 on any
failure.
"""
import os
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from smoke_test import serve  # noqa: E402
from signature_test import HELPERS  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
GACHA = ['gratis', 'myntregn', 'inlogg', 'recension', 'pity', 'mikro']
POOL = GACHA + ['salla']
PHONES = [(393, 660), (750, 340)]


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
        page = browser.new_page(viewport={'width': 960, 'height': 600})
        page.on('pageerror', lambda e: errors.append(str(e) + ' ' + (e.stack or '')[:300]))
        page.on('console', lambda m: m.type == 'error' and errors.append(m.text))
        page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(url.rsplit('/', 1)[0])
                   else r.abort())
        page.goto(url, timeout=120000)
        page.fill('#nameBox', 'teo', timeout=10000)
        page.keyboard.press('Enter')
        page.click('#btnStart', timeout=10000)
        ev = page.evaluate
        wait = page.wait_for_timeout

        # the stage card says what the boxes hold
        ev("()=>{SS.hi=SS.list.indexOf(STAGES.findIndex(s=>s.id==='karnan'));renderPreview();}")
        check(ev("()=>document.body.innerText.includes('GACHALÅDAN')"), "Kärnan's stage card names the Gachalådan")
        check(ev("()=>['karnan','kullaberg','ystad','soderslatt'].every(id=>STAGES.find(s=>s.id===id).event==='gacha')"),
              'all four Winner Cup tracks are gacha tracks')
        page.click('#btnStageGo', timeout=10000)
        page.click('#btnGo', timeout=10000)
        wait(5000)
        check(ev("()=>stage.id") == 'karnan', 'the race is on Kärnan')
        ev(HELPERS)
        ev("()=>{DBG.god=true;for(const it of items)it.cool=99;}")   # no box refills a slot during the checks

        def until(js, ms):
            for _ in range(ms // 100):
                if ev(js):
                    return True
                wait(100)
            return bool(ev(js))

        # the boxes: only the Gachalådan (and Sälla-San's own), by weight; never elsewhere
        odds = ev("""()=>{const k=player,n=20000,c={};let other=0;k.pityNext=false;
            for(let i=0;i<n;i++){const r=rollItem(k);if(r[0]==='sig'&&GACHA_ODDS[r[2]])c[r[2]]=(c[r[2]]||0)+1;else other++;}
            const was=stage;stage=STAGES.find(s=>s.id==='lund');let off=0;
            for(let i=0;i<n;i++){const r=rollItem(k);if(r[0]==='sig'&&SIGS[r[2]].event==='gacha')off++;}stage=was;
            k.pityNext=true;const pity=rollItem(k);const after=k.pityNext;
            return {c,other,off,pity:pity[2],tier:gachaTier(pity[2]),after}}""")
        c = odds['c']
        check(odds['other'] == 0 and sorted(c) == sorted(POOL), f'every box on Kärnan is a loot box, all seven come up {c}')
        check(c.get('gratis', 0) > c.get('myntregn', 0) > c.get('inlogg', 0) > c.get('pity', 0) > c.get('salla', 0) > 0
              and c.get('mikro', 0) < c.get('pity', 0),
              'commoner tiers come up more often')
        check(odds['off'] == 0, f'and gacha items never come out anywhere else ({odds["off"]})')
        check(odds['tier'] == 5 and not odds['after'], f'Pity-timer: the next box is Legendary, once {odds}')

        # the tier banner when the slot stops on a gacha item
        b = ev("""()=>{giveItem(player,'sig',1,'mikro');player.roll=0;updateGacha(0.016);
            const e=document.getElementById('gachaRare');const r=e.getBoundingClientRect();
            return {cls:e.className,text:e.textContent,w:r.width,h:r.height}}""")
        check('on' in b['cls'] and 't5' in b['cls'] and 'LEGENDARISK' in b['text'] and '★★★★★' in b['text'],
              f'the slot shows the Legendary banner {b}')
        page.screenshot(path=str(ROOT / 'winner-rare.png'))
        ev("()=>{player.held=null;player.heldSig=null;}")

        page.keyboard.down('w')
        wait(2000)

        # GRATIS-SNURR: a small boost
        g = ev("()=>{player.boost=0;T_use('gratis');return {boost:player.boost,held:player.held}}")
        check(g['boost'] >= 0.5 and g['held'] is None, f'GRATIS-SNURR: a small boost and the item is spent {g}')

        # MYNTREGN: a rain cloud in front of the kart ahead; whoever drives in slows
        m = ev("""()=>{clearGacha();const a=T_rival();T_put(player,player.si,0,25);T_put(a,player.si+20,1,20);
            T_use('myntregn');const C=coinRains[0];if(!C)return {n:0};
            let d=C.i-a.si;if(d>N/2)d-=N;if(d<-N/2)d+=N;
            T_put(a,C.i,C.lat,20);a.y=C.y;updateGacha(0.016);
            return {n:coinRains.length,d,coined:a.coined,top:gachaTop(a),mine:player.coined,held:player.held}}""")
        check(m['n'] == 1 and 0 < m['d'] <= 8, f'MYNTREGN: the cloud opens just ahead of the kart in front {m}')
        check(m.get('coined', 0) > 0 and m.get('top', 1) < 0.8 and not m.get('mine'), 'and the kart under it slows down')
        wait(300)
        page.screenshot(path=str(ROOT / 'winner-coins.png'))
        check(until("()=>coinRains.length===0", 5000), 'the rain stops')

        # DAGLIG INLOGGNING: a shield, the day counter; day 7 is the weekly bonus
        d = ev("""()=>{SAVE.gacha={days:0};player.shield=0;T_use('inlogg');const d1={shield:player.shield,day:player.loginD,
            saved:JSON.parse(localStorage.getItem('vk.save.v1')).gacha.days};
            SAVE.gacha.days=6;player.boost=0;T_use('inlogg');return {d1,day7:player.loginD,boost:player.boost,shield:player.shield}}""")
        check(d['d1']['shield'] > 4 and d['d1']['day'] == 1 and d['d1']['saved'] == 1,
              f'DAGLIG INLOGGNING: shield and day 1, saved {d["d1"]}')
        check(d['day7'] == 7 and d['boost'] >= 1.5, f'day 7: the weekly bonus boost {d}')
        wait(200)
        page.screenshot(path=str(ROOT / 'winner-login.png'))
        ev("()=>{player.shield=0;}")

        # FEM-STJÄRNIG RECENSION: five stars; the kart ahead is knocked sideways, never forward
        s = ev("""()=>{clearGacha();const a=T_rival();
            for(const o of karts)if(o!==a&&o!==player)T_put(o,player.si+300+o.idx*8,0,0);
            T_put(player,player.si,0,0);T_put(a,player.si+14,0,20);a.slow=0;
            T_use('recension');const n=starsOut.length;
            const f0=a.vx*fx[a.si]+a.vz*fz[a.si];let hit=false,f1=f0,side=0;
            for(let t=0;t<240&&!hit;t++){const vx=a.vx,vz=a.vz;updateStars(1/60);
              if(a.slow>0){hit=true;f1=a.vx*fx[a.si]+a.vz*fz[a.si];side=Math.abs(a.vx*rx[a.si]+a.vz*rz[a.si]);}}
            return {n,hit,f0,f1,side,held:player.held}}""")
        check(s['n'] == 5 and s['held'] is None, f'FEM-STJÄRNIG RECENSION: five stars fly {s}')
        check(s['hit'] and s['f1'] <= s['f0'] + 0.01 and s['side'] > 3,
              f'a star knocks the kart ahead sideways, not forward {s}')
        ev("()=>{for(const S of starsOut)scene.remove(S.g);starsOut.length=0;}")

        # MIKROTRANSAKTION: take the leader's item; the leader hits a paywall
        k = ev("""()=>{clearGacha();const a=T_rival();T_put(a,player.si+30,0,25);
            for(const o of karts)o.place=o===a?1:o===player?2:3+o.idx;
            giveItem(a,'rocket',2);a.roll=0;T_use('mikro');
            return {held:player.held,lvl:player.heldLvl,theirs:a.held,pay:a.paywall,top:gachaTop(a)}}""")
        check(k['held'] == 'rocket' and k['lvl'] == 2 and k['theirs'] is None,
              f"MIKROTRANSAKTION: the leader's item is now yours {k}")
        check(k['pay'] > 1 and k['top'] < 0.5, 'and the leader is held up by the paywall')
        ev("()=>{player.held=null;}")
        # the other way round: the player sees the paywall screen
        y = ev("""()=>{clearGacha();DBG.god=false;const a=T_rival();for(const o of karts)o.place=o===player?1:2+o.idx;
            player.shield=0;player.ghost=0;giveItem(player,'pie',1);giveItem(a,'sig',1,'mikro');a.roll=0;useItem(a);
            updateGacha(0.016);return {pay:player.paywall,held:player.held,on:document.getElementById('gachaPay').classList.contains('on'),
              theirs:a.held}}""")
        check(y['pay'] > 0 and y['on'] and y['held'] is None and y['theirs'] == 'pie',
              f'used on the player: OTILLRÄCKLIGT MED ÄDELSTENAR on screen {y}')
        page.screenshot(path=str(ROOT / 'winner-paywall.png'))
        check(until("()=>!document.getElementById('gachaPay').classList.contains('on')", 4000), 'the paywall goes away')
        ev("()=>{DBG.god=true;}")
        ev("()=>{const a=T_rival();a.held=null;}")

        # TIDSLÅSET: everyone else frozen on a loading screen; the user drives on
        t = ev("""()=>{clearGacha();for(const o of karts)if(o!==player)T_put(o,player.si+10+o.idx*3,0,25);
            player.boost=0;T_use('salla');
            const frozen=karts.filter(o=>o!==player&&!o.parked&&o.frozen>0&&o.loadLock>0&&o.speed===0).length,
              live=karts.filter(o=>o!==player&&!o.parked).length;
            return {frozen,live,boost:player.boost,me:player.frozen||0,halo:player.tlock}}""")
        check(t['frozen'] == t['live'] > 0 and t['boost'] >= 2 and t['me'] == 0 and t['halo'] > 0,
              f'TIDSLÅSET: everyone else frozen, the user boosts on {t}')
        wait(300)
        page.screenshot(path=str(ROOT / 'winner-timelock.png'))
        check(until("()=>karts.every(o=>!(o.loadLock>0)&&!(o.frozen>0))", 4000), 'the loading screens finish')
        lock = ev("""()=>{clearGacha();DBG.god=false;const a=T_rival();player.shield=0;player.ghost=0;
            giveItem(a,'sig',1,'salla');a.roll=0;useItem(a);updateGacha(0.016);
            return {on:document.getElementById('gachaLoad').classList.contains('on'),me:player.frozen,a:a.frozen||0}}""")
        check(lock['on'] and lock['me'] > 0 and lock['a'] == 0, f"used on the player: the loading screen covers the race {lock}")
        page.screenshot(path=str(ROOT / 'winner-loading.png'))
        check(until("()=>!document.getElementById('gachaLoad').classList.contains('on')&&!(player.frozen>0)", 4000),
              'and lifts again')
        ev("()=>{DBG.god=true;}")

        # the overlays fit a phone, both ways round (driven by the player's state, as in a race)
        SHOW = {'rare': "showRare('mikro');rareT=9;player.paywall=0;player.loadLock=0;",
                'pay': "rareT=0.001;player.paywall=9;player.loadLock=0;",
                'load': "rareT=0.001;player.paywall=0;player.loadLock=TLOCK.time*0.6;"}
        for w, h in PHONES:
            page.set_viewport_size({'width': w, 'height': h})
            wait(300)
            for e, js in SHOW.items():
                ev(f"()=>{{{js}}}")
                wait(700)
                fit = ev("""()=>{const e=[...document.querySelectorAll('#gachaRare,#gachaPay,#gachaLoad')].find(x=>x.classList.contains('on'));
                    if(!e)return {ok:false,why:'nothing on'};
                    const r=e.getBoundingClientRect(),kids=[...e.querySelectorAll('*')].map(c=>c.getBoundingClientRect());
                    const ok=[r,...kids].every(q=>q.width===0||(q.left>=-1&&q.right<=innerWidth+1&&q.top>=-1&&q.bottom<=innerHeight+1));
                    const m=document.getElementById('map');
                    let clear=true;if(e.id==='gachaRare'&&m){const a=m.getBoundingClientRect();
                      clear=kids.every(q=>q.width===0||q.right<a.left||q.left>a.right||q.bottom<a.top||q.top>a.bottom);}
                    return {id:e.id,ok,clear,w:Math.round(r.width),h:Math.round(r.height)}}""")
                check(fit['ok'] and fit.get('clear', True), f'{e} overlay fits {w}x{h}, clear of the minimap: {fit}')
                page.screenshot(path=str(ROOT / f'winner-{e}-{w}x{h}.png'))
            ev("()=>{rareT=0.001;player.paywall=0;player.loadLock=0;player.frozen=0;}")
            wait(300)
        page.set_viewport_size({'width': 960, 'height': 600})
        wait(300)

        # nobody to hit: every item still fires and is spent
        spent = ev(f"""()=>{{clearGacha();const ai=karts.filter(k=>k.ai);ai.forEach(k=>k._p=k.parked);ai.forEach(k=>k.parked=true);
            const r={{}};for(const id of {POOL}){{T_use(id);r[id]=[player.held,player.heldSig];player.held=null;player.heldSig=null;}}
            ai.forEach(k=>k.parked=k._p);return r}}""")
        check(all(v == [None, None] for v in spent.values()), f'with nobody to hit, every item fires and is spent {spent}')
        ev("()=>{clearGacha();player.boost=0;}")

        # the AI plays them
        played = []
        for sid in POOL:
            idx = ev(f"""()=>{{const a=T_rival(),i=T_behind(10);a.held=null;giveItem(a,'sig',1,'{sid}');a.roll=0;a.heldAt=raceTime-9;
                for(const o of karts)o.place=o===player?1:2+o.idx;return i;}}""")
            if until(f"()=>karts[{idx}].held!=='sig'", 3000):
                played.append(sid)
            ev("()=>{clearGacha();}")
        check(len(played) == len(POOL), f'AI plays every gacha item: {played}')

        # Sälla-San's INLOGGNINGSBONUS: a free boost at the start of each new lap
        q = ev("""()=>{const a=T_rival();const was=a.login;a.login=true;a.loginLap=a.lap;a.boost=0;updateGacha(0.016);
            const b0=a.boost;a.lap+=1;updateGacha(0.016);const b1=a.boost;a.lap-=1;a.login=was;a.loginLap=null;
            const s=karts.find(k=>k.cfg&&k.cfg.id==='salla');
            return {b0,b1,salla:!!CHARS.find(c=>c.id==='salla'&&c.quirk[0]==='INLOGGNINGSBONUS')}}""")
        check(q['b0'] == 0 and q['b1'] >= 0.8 and q['salla'], f'INLOGGNINGSBONUS: a boost on each new lap {q}')

        page.keyboard.up('w')
        left = ev("""()=>{clearPowerups();return coinRains.length+starsOut.length+karts.filter(k=>k.coined||k.paywall||k.loadLock||
            k.tlock||k.pityNext).length+['gachaRare','gachaPay','gachaLoad'].filter(id=>document.getElementById(id).className).length}""")
        check(left == 0, f'clean-up leaves nothing behind ({left})')
        browser.close()
    httpd.shutdown()

    errors = [e for e in errors if 'net::ERR_FAILED' not in e]
    for e in errors:
        print('JS ERROR', e)
    if fails or errors:
        sys.exit(f'winner test FAILED ({len(fails)} checks, {len(errors)} JS errors)')
    print('winner test passed')


if __name__ == '__main__':
    main()
