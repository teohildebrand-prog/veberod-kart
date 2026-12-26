#!/usr/bin/env python3
"""Headless check of the Christmas items (js/37-jul-items.js).

    CHROMIUM=/path/to/chrome python3 tools/jul_items_test.py

Starts a race on Veberöd and checks: a stage with event:'jul' gives only the nine Christmas items,
by weight (KLOCKAN TRE the rarest); in the Christmas season (JULTEMA on) about JUL.mix of the
boxes on an ordinary track give one, and none out of season, on another event track or in
Signaturläge. Then each item does its job: JULKLAPPEN (boost, a driver's item, or coal),
SNÖBOLLEN (a small one spins, a big one packs a snowman), ADVENTSLJUSEN (a candle knocks a kart
aside and goes out), RISGRYNSGRÖTEN (the almond boosts; otherwise full, slower and shielded),
SMÄLLKARAMELLEN (knocks karts aside and crowns them), LUTFISKEN (no grip; a warm kart is
immune), JULGRANEN (the tree throws a kart sideways, never forward; baubles spin), KLOCKAN TRE
(everyone ahead stops for TV, nobody behind), GLÖGGEN (boost, grip, warm). Every item fires and is
spent with nobody to hit, the AI has a use for each, and a reset clears everything. Screenshots
go to julitems-*.png in the repo root (ignored by git). Exit 1 on any failure.
"""
import os
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from smoke_test import serve  # noqa: E402
from signature_test import HELPERS  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
JUL = ['julklapp', 'snoboll', 'ljus', 'grot', 'small', 'lutfisk', 'gran', 'klocka', 'glogg']

# put every other kart far up the road, so only the one being tested is near
APART = "for(const o of karts)if(o!==player&&o!==a)T_put(o,player.si+300+o.idx*9,0,0);"
FWD = "(o=>o.vx*fx[o.si]+o.vz*fz[o.si])"
SIDE = "(o=>Math.abs(o.vx*rx[o.si]+o.vz*rz[o.si]))"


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
        page.on('console', lambda m: m.type == 'error' and errors.append(m.text))
        page.route('**/*', lambda r: r.continue_() if r.request.url.startswith(url.rsplit('/', 1)[0])
                   else r.abort())
        page.goto(url, timeout=120000)
        page.fill('#nameBox', 'teo', timeout=10000)
        page.keyboard.press('Enter')
        ev = page.evaluate
        wait = page.wait_for_timeout
        ev("()=>{CUP=null;TT=false;FREE=false;buildWorld(STAGES.find(s=>s.id==='veberod'));startRace();}")
        page.wait_for_function("state==='race'", timeout=30000)
        ev(HELPERS)
        ev("()=>{DBG.god=true;for(const it of items)it.cool=99;}")

        check(sorted(ev("()=>julIds()")) == sorted(JUL), 'nine Christmas items, all event:jul')
        check(ev("()=>sigPool().every(id=>!SIGS[id].event)"), 'none of them in the drivers\' pool')

        # the boxes
        r = ev("""()=>{const k=player,n=20000;const was=stage,mode=sigMode,jul=SAVE.jul;
            const roll=()=>{let c={},other=0;for(let i=0;i<n;i++){const r=rollItem(k);if(r[0]==='sig'&&SIGS[r[2]].event==='jul')c[r[2]]=(c[r[2]]||0)+1;else other++;}return {c,other};};
            stage=Object.assign({},was,{event:'jul'});const ev=roll();stage=was;
            SAVE.jul='on';const on=roll();SAVE.jul='off';const off=roll();
            SAVE.jul='on';stage=STAGES.find(s=>s.id==='karnan');const gacha=roll();stage=was;
            sigMode=true;const sm=roll();sigMode=mode;
            if(jul===undefined)delete SAVE.jul;else SAVE.jul=jul;
            const sum=c=>Object.values(c).reduce((a,b)=>a+b,0);
            return {ev:ev.c,evOther:ev.other,on:sum(on.c)/n,off:sum(off.c),gacha:sum(gacha.c),sm:sum(sm.c)}}""")
        c = r['ev']
        check(r['evOther'] == 0 and sorted(c) == sorted(JUL), f'a Christmas track gives only Christmas items, all nine {c}')
        check(c.get('klocka', 0) < min(v for k, v in c.items() if k != 'klocka') / 2, 'KLOCKAN TRE is the rare one')
        check(0.11 < r['on'] < 0.19, f'in season about 15 % of ordinary boxes are Christmas items ({r["on"]:.3f})')
        check(r['off'] == 0 and r['gacha'] == 0 and r['sm'] == 0,
              f'none out of season, on the Winner Cup or in Signaturläge {r}')

        page.keyboard.down('w')
        wait(1500)

        def stub(seq):
            return "(()=>{const q=" + str(seq) + ",R=Math.random;let i=0;Math.random=()=>i<q.length?q[i++]:R();})();"

        # JULKLAPPEN: boost, a driver's item, coal
        k = ev("()=>{player.boost=0;player.slow=0;" + stub([0.9]) + "T_use('julklapp');const a={boost:player.boost,held:player.held};"
               "player.held=null;" + stub([0.2]) + "T_use('julklapp');const b={held:player.held,sig:player.heldSig};"
               "player.held=null;player.heldSig=null;player.slow=0;" + stub([0.05]) + "T_use('julklapp');"
               "return {a,b,c:{slow:player.slow,held:player.held}}}")
        check(k['a']['boost'] >= 1.4 and k['a']['held'] is None, f'JULKLAPPEN: mostly a boost {k["a"]}')
        check(k['b']['held'] == 'sig' and k['b']['sig'] and k['b']['sig'] not in JUL, f'sometimes a driver\'s item {k["b"]}')
        check(k['c']['slow'] > 0 and k['c']['held'] is None, f'sometimes coal {k["c"]}')

        # SNÖBOLLEN: small spins, big packs a snowman
        s = ev("()=>{clearJul();const a=T_rival();" + APART + """T_put(player,player.si,0,0);T_put(a,player.si+8,0,0);a.spun=0;
            T_use('snoboll');const n=snowballs.length;let t=0;for(;t<300&&snowballs.length;t++)updateJul(1/60);
            const small={n,spun:a.spun,man:a.snowman||0};
            clearJul();T_put(a,player.si+Math.round(110/SEG),0,0);a.spun=0;a.slow=0;T_use('snoboll');const f0=""" + FWD + """(a);
            for(t=0;t<400&&snowballs.length;t++){updateJul(1/60);}
            return {small,big:{man:a.snowman,top:julTop(a),f1:""" + FWD + "(a),f0,side:" + SIDE + "(a)},held:player.held}}")
        check(s['small']['n'] == 1 and s['small']['spun'] > 0 and s['small']['man'] == 0, f'SNÖBOLLEN: a small one spins the kart {s["small"]}')
        check(s['big']['man'] > 0 and s['big']['top'] < 0.3, f'a big one packs it into a snowman {s["big"]}')
        check(s['big']['f1'] <= s['big']['f0'] + 0.01 and s['big']['side'] > 2, 'knocked sideways, never forward')
        wait(200)
        page.screenshot(path=str(ROOT / 'julitems-snowman.png'))

        # ADVENTSLJUSEN: a candle knocks a kart aside and goes out
        lj = ev("()=>{clearJul();const a=T_rival();" + APART + """T_put(player,player.si,0,0);T_use('ljus');
            const n0=player.ljusN;let t=0;T_put(a,player.si,LJUS.ring,0);a.slow=0;
            for(;t<200&&player.ljusN===n0;t++){T_put(a,player.si,LJUS.ring,0);a.slow=0;updateJul(1/60);}
            return {n0,n:player.ljusN,slow:a.slow,t}}""")
        check(lj['n0'] == 4 and lj['n'] == 3 and lj['slow'] > 0, f'ADVENTSLJUSEN: a candle knocks a kart and goes out {lj}')
        ev("()=>{const a=T_rival();T_put(a,player.si+300,0,0);}")
        wait(300)
        page.screenshot(path=str(ROOT / 'julitems-candles.png'))

        # RISGRYNSGRÖTEN
        g = ev("""()=>{clearJul();player.boost=0;player.shield=0;GROT.almond=1;T_use('grot');const a={boost:player.boost};
            player.boost=0;GROT.almond=0;T_use('grot');const b={shield:player.shield,full:player.grotFull,top:julTop(player)};
            GROT.almond=0.25;return {a,b}}""")
        check(g['a']['boost'] >= 2.5, f'RISGRYNSGRÖTEN: the almond, a long boost {g["a"]}')
        check(g['b']['shield'] > 4 and g['b']['full'] > 0 and g['b']['top'] < 1, f'no almond: full, slower, shielded {g["b"]}')
        ev("()=>{player.shield=0;player.grotFull=0;}")

        # SMÄLLKARAMELLEN
        sm = ev("()=>{clearJul();const a=T_rival();" + APART + """T_put(player,player.si,0,0);T_put(a,player.si+3,2,0);a.slow=0;
            T_use('small');return {slow:a.slow,crown:a.crownLap===a.lap,mine:player.crownLap===player.lap,side:""" + SIDE + """(a)}}""")
        check(sm['slow'] > 0 and sm['side'] > 3 and sm['crown'] and sm['mine'], f'SMÄLLKARAMELLEN: knocked aside, crowns all round {sm}')
        ev("()=>{const a=T_rival();T_put(a,player.si+300,0,0);}")

        # LUTFISKEN
        lu = ev("()=>{clearJul();const a=T_rival();" + APART + """T_put(player,player.si,0,0);T_use('lutfisk');const T=julTraps[0];
            T_put(a,player.si-LUTF.back,0,0);a.x=T.x;a.z=T.z;a.y=T.y;a.slick=0;updateJul(1/60);
            const hit={slick:a.slick};const b=karts.find(o=>o.ai&&!o.parked&&o!==a);b.warm=3;b.x=T.x;b.z=T.z;b.y=T.y;b.slick=0;b.rib=0;b.ghost=0;updateJul(1/60);
            return {n:julTraps.filter(t=>t.kind==='lutfisk').length,hit,warm:b.slick,held:player.held}}""")
        check(lu['n'] == 1 and lu['hit']['slick'] > 0, f'LUTFISKEN: a puddle behind, no grip in it {lu}')
        check(lu['warm'] == 0, 'a warm kart (GLÖGGEN) slides through unharmed')

        # JULGRANEN
        gr = ev("()=>{clearJul();const a=T_rival();" + APART + """T_put(player,player.si,0,0);T_use('gran');
            const tree=julTraps.find(t=>t.kind==='gran'),balls=julTraps.filter(t=>t.kind==='kula').length;
            T_put(a,player.si-GRAN.back-3,0,20);a.x=tree.x;a.z=tree.z;a.y=tree.y;a.slow=0;const f0=""" + FWD + """(a);updateJul(1/60);
            return {balls,slow:a.slow,f0,f1:""" + FWD + "(a),side:" + SIDE + """(a),tree:julTraps.some(t=>t.kind==='gran')}}""")
        check(gr['balls'] == 3, f'JULGRANEN: a tree with three baubles {gr}')
        check(gr['slow'] > 0 and gr['side'] > 2 and gr['f1'] <= gr['f0'] + 0.01 and not gr['tree'],
              'the tree throws a kart sideways, never forward, and comes down')
        wait(200)
        page.screenshot(path=str(ROOT / 'julitems-gran.png'))

        # KLOCKAN TRE
        kl = ev("""()=>{clearJul();const live=karts.filter(o=>!o.parked);
            live.forEach((o,i)=>{o.place=i+1;o.shield=0;o.pans=0;o.ghost=0;o.bike=0;});player.place=3;
            const ahead=live.filter(o=>o!==player&&o.place<3),behind=live.filter(o=>o!==player&&o.place>3);
            T_use('klocka');const r={ahead:ahead.every(o=>o.tv>0&&julTop(o)<0.3),behind:behind.every(o=>!(o.tv>0)),na:ahead.length,me:player.tv||0};
            clearJul();player.place=1;T_use('klocka');r.lead=karts.every(o=>!(o.tv>0));r.held=player.held;return r}""")
        check(kl['na'] > 0 and kl['ahead'] and kl['behind'] and kl['me'] == 0, f'KLOCKAN TRE: everyone ahead stops for TV, nobody behind {kl}')
        check(kl['lead'] and kl['held'] is None, 'from the lead it is spent with nobody watching')

        # GLÖGGEN
        gl = ev("()=>{clearJul();player.boost=0;player.slick=1;T_use('glogg');return {boost:player.boost,warm:player.warm,grip:julGrip(player),slick:player.slick}}")
        check(gl['boost'] >= 2 and gl['warm'] > 3 and gl['grip'] > 1 and gl['slick'] == 0, f'GLÖGGEN: warm boost and grip {gl}')

        # nobody to hit: every item fires and is spent
        alone = ev("""()=>{clearJul();for(const o of karts)if(o!==player)T_put(o,player.si+300+o.idx*9,0,0);
            const out={};for(const id of julIds()){player.held=null;player.heldSig=null;player.place=1;if(id==='julklapp'){""" + stub([0.9]) + """}
              T_use(id);out[id]=player.held===null;}for(let t=0;t<200;t++)updateJul(1/60);return out}""")
        check(all(alone.values()), f'every Christmas item fires and is spent with nobody near {alone}')

        # the AI has a use for each
        ai = ev("""()=>{const a=T_rival();a.place=2;const s={ahead:true,near:true,behind:true,close:true};
            const out={};for(const id of julIds())out[id]=!!SIGS[id].ai(s,a);return out}""")
        check(all(ai.values()), f'the AI uses every one {ai}')
        # a look at them together: a snowman and a TV ahead, a tree on the road, candles round the player
        page.keyboard.up('w')
        ev("""()=>{clearJul();const bots=karts.filter(o=>o.ai&&!o.parked);for(const o of bots)T_put(o,player.si+300+o.idx*9,0,0);
            T_put(player,player.si,0,0);const [a,b,c]=bots;T_put(a,player.si+7,-HW*.4,0);a.snowman=6;if(!a.manG)a.manG=snowmanMesh();
            T_put(b,player.si+9,HW*.4,0);b.tv=6;if(!b.tvG){b.tvG=new THREE.Mesh(new THREE.PlaneGeometry(3.2,2.4),psMat({map:tvTex,unlit:true,side:THREE.DoubleSide}));scene.add(b.tvG);}
            T_put(c,player.si+22,0,0);plantGran(c);T_put(c,player.si+300,0,0);T_use('ljus');crownOn(player);camInit=false;}""")
        wait(700)
        page.screenshot(path=str(ROOT / 'julitems-look.png'))

        # a reset clears everything
        cl = ev("""()=>{T_use('lutfisk');T_use('snoboll');T_use('ljus');resetRace();
            return {traps:julTraps.length,balls:snowballs.length,ljus:player.ljus,tv:karts.some(o=>o.tv>0)}}""")
        check(cl['traps'] == 0 and cl['balls'] == 0 and not cl['ljus'] and not cl['tv'], f'a reset clears it all {cl}')
        page.keyboard.up('w')
        browser.close()
    httpd.shutdown()

    errors = [e for e in errors if 'net::ERR_FAILED' not in e]
    for e in errors:
        print('JS error:', e)
    if errors or fails:
        sys.exit('jul items test FAILED')
    print('jul items test passed')


if __name__ == '__main__':
    main()
