# Veberöd Kart - Jakten

A silly PS1-style kart racer through the Skåne countryside. Three.js r128,
plain JavaScript, no build step.

34 tracks and nine cups of at most four rounds. Two home cups without a
champion: Skånecupen (Veberöd, Lund, Tollarp, Hörby) and Sommarcupen (Åhus,
Glimmingehus, Ales stenar, the bridge). Then championships built on LEGO
Racers' cup shape (ideas only): Österlencupen, Kustcupen and Vildmarkscupen
(four tracks and a champion each, then mirrored and in reverse once won) and
Finalen against Raket-Rune (Rosengård, then Raket-Runes runda). Out west, a
parallel tour open from the start: Västgötacupen (Lerum, Borås, Trollhättan)
against Regnmolnet, then Göteborgscupen (Avenyn, Hisingen, Ullevi) against
Hamnkranen. Finalen still needs only the three Skåne championships.

Open from the start too: SKÅNE 99999!! WINNER CUP, Skåne as a gacha game
(Helsingborg Kärnan Jackpott, Kullaberg Legendary, Ystad Loothamnen and Söderslätt Mega
Pachinko) against Sälla-San, an anime turtle goddess on a floating throne
cushion. Its boxes are loot boxes: only the Gachalådan comes out (GRATIS-SNURR,
MYNTREGN, DAGLIG INLOGGNING, FEM-STJÄRNIG RECENSION, PITY-TIMER,
MIKROTRANSAKTION, and her own TIDSLÅSET), and the slot shows each item's
rarity tier when it stops.

The Christmas pack (being built, one track at a time): Julmarknaden, a Christmas
market in a snowy castle yard, and Pepparkaksbyn, a village baked from
gingerbread with a frozen pond, are the first of eight Christmas tracks for
Adventscupen and Julaftonscupen. Their boxes hold only the nine Christmas items.
Through the season wrapped presents lie on every track's road; pick them up
(they come back every lap, and the finish adds a few) to spend at the Jul Marknad.

Three bonus tracks outside the cups, marked BONUSBANA in the stage picker:
Sibylla, Extra Allt Grand Prix (two laps from a Sibylla car park through the
drive-through and a giant kitchen). Its boxes hand out only Sibyllas meny,
six burger items found nowhere else (NUMMER 47!, LÄSKPÅFYLLNING, MOSKANONEN,
TUNNBRÖDSRULLEN, BURGARTORNET, KORV MED BRÖD), and it brings the SIBYLLA BURGARBUS, a burger-shaped
vehicle every driver can pick. And Bodils promenad, Bara en liten runda
(three laps of Bodil's walk: out of the door, up through the woods, round the
shrub every dog stops at, an agility event on the lawn, and home past the
sofa in the window to NU VILAR VI). And Idalaskolan, Sista rasten (three laps
of Victor and Carl's old school in Veberöd: out of the playground, through the
hallway, round the gym and over the bench ramp while the PE teacher sends the
big ball across, out to recess round the sandpit, and home past the bike
stands; picking Victor or Carl brings the other along, and they talk).

One Skåne track in no cup, raced from the stage picker: Lomma Beach, Sand
mellan däcken (three laps of a beach day: out of the car park, along the
paved promenade, round the giant sandcastle with loose sand on the inside,
past the beach ball that gets loose before the jetty, behind the dunes onto
the compacted access road and over a low crest, and home past the ice-cream
kiosk; Mellan badhytterna and Sandspåret are its shortcuts).

## Play

Open `index.html` in a browser, or serve the folder:

```bash
tools/serve.sh            # http://localhost:8000/
```

Controls: WASD drive, Space drift, E fire, H horn, C camera, R reset,
Esc pause, M sound, V CRT filter.

Stage select (VÄLJ BANA): arrows/WASD move the highlight, Q/E turn the page,
Enter picks, Backspace/Esc goes back, V toggles SPEGELVÄND where it is
unlocked. On a controller: D-pad/stick, LB/RB, A, B and X. On a phone: tap a
card, swipe sideways for the next page, then VÄLJ BANA.

With a controller (Xbox layout, any pad the browser reports in the standard
mapping): left stick steer, RT gas, LT brake/reverse, A drift, X item,
Y camera, Menu pause. In menus the stick or D-pad moves, A picks, B goes
back. The KONTROLLER screen shows the first time a pad is used, and from the
pause menu after that.

### On a phone

Play at https://teohildebrand-prog.github.io/veberod-kart/ (GitHub Pages,
served from `main`). Hold the phone sideways. Left thumb steers on the STYR
stick (analog: a small push is a gentle turn); gas is automatic. Right thumb
has BROMS (hold to brake, then reverse), SLADD and ANVÄND (shows your item);
a thumb can slide between BROMS and SLADD. Camera (KAM), pause and
back-on-track sit at the top. Pinch, double-tap zoom and page scrolling are
blocked during a race (menus still scroll); `tools/touch_test.py` checks it.
Picking a driver on a phone takes two steps: tap a portrait (the preview
shows the bars and the ability), NÄSTA, then flip through vehicles and paint
and press STARTA. On Android the
first tap goes fullscreen; on iPhone use Share → Add to Home Screen for a
fullscreen icon.

F1 (or § / `) opens the debug menu: track, driver, light, teleport, cheats,
items, AI, FPS/physics readouts, time scale. SANDLÅDA on the main menu is
free roam: any track, no AI, no laps or clock, a full tank.

FUSKKODER is a hidden cheat sheet for fun: on the start menu type BODIL, or
tap the VEBERÖD KART title five times fast on a phone. Giant, tiny and flat
karts, moon gravity, endless petrol, rocket speed, super drifts, snail bots,
signature-only boxes, a disco sky, potato pixels and LÅS UPP ALLT. The toggles
stay on between visits, a FUSK badge shows while any is on, and racing cheats
keep time-trial ghosts and best times from being saved.

## Layout

```
index.html            page markup (HUD, menus) + script tags in load order
css/style.css         Frutiger Aero glass UI and HUD
js/NN-<section>.js    game code, one file per section, loaded in order
vendor/three.min.js   three.js r128 (MIT, see vendor/three.LICENSE)
tools/serve.sh        local web server
tools/smoke_test.py   headless test: start a race, fail on JS errors
tools/cup_schedule_test.py  headless test: cup schedules, old saves, points once
tools/shortcut_test.py      headless test: each shortcut is driveable, quicker, and opens to every forward attack
tools/signature_test.py     headless test: box odds and all eleven signature items
tools/svin_test.py          headless test: Grisabonden Carl, his select line, rival guest and SJU LASS SVIN
tools/beans_test.py         headless test: the beans' green gas cloud, the spin it gives, the AI and clean-up
tools/weiron_test.py        headless test: Weiron i ottan, his Skiftsex, CEMENTBLANDAREN and STÄMPLA IN
tools/bodil_test.py         headless test: Bodil, her Grisörat, BRÅK OCH TRÅK OCH SKRÅK and GODISNOSEN
tools/promenad_test.py      headless test: Bodils promenad, its hazards, the TV, Bodil's nap and her passport page
tools/idalaskolan_test.py   headless test: Idalaskolan, its indoor sections, the gym ball, Victor and Carl's lines, the bell
tools/lomma_test.py         headless test: Lomma Beach, its sectors and sand, the beach ball, the speaker's lines, the postcard
tools/winner_test.py        headless test: the Winner Cup's Gachalådan items and rarity tiers, TIDSLÅSET, the overlays on a phone
tools/crop_circles_test.py  headless test: Gröna gubben's SÄDESCIRKLARNA, the saucer, the spin round, who gets through, the AI
tools/fusk_test.py          headless test: the hidden FUSKKODER sheet, its way in on keyboard and phone, every cheat
tools/targetless_test.py    headless test: every item can be spent with nobody to aim at; the AI catch-up pace
tools/band_audit.py         headless audit: how close the field stays to the player, catch-up on and off
tools/feel_test.py          headless test: camera shake, the turbo's view kick, the body's knocks on landing and walls
tools/banner_test.py        headless test: the home crowd's HEJA banners for every driver with a home stage
tools/jul_test.py           headless test: the Christmas menu look, its dates, the JULTEMA setting, phone fit, sleigh bells
tools/jul_items_test.py     headless test: the nine Christmas items, their box odds in and out of season, the AI
tools/jul_tracks_test.py    headless test: every Christmas track's checklist, its boxes, a race start and phone screenshots
tools/julklappar_test.py    headless test: the presents to collect in races, the lap respawn, the finish bonus, off out of season
tools/julmarknad_test.py    headless test: the JULMARKNAD square, the stalls' shops, the advent calendar by date, phone fit
tools/split.py        regenerate index.html/css/js from a single-file build
tools/join.py         build the single-file game from the repo (split.py's inverse)
tools/stage_art.py    bake the stage picker's portraits into js/54-stage-art.js
docs/                 design notes and build history
Jenkinsfile           CI: every test and audit in tools/ (the full list)
CLAUDE.md             working rules for Claude Code
```

The `js/` files are classic scripts, not ES modules. They share one global
scope, so a `const` or `function` declared in an earlier file is visible in
every later one. Order matters: the number prefix is the load order, and
`index.html` lists them in that order. New code goes in the file for its
section, or a new numbered file added to `index.html`. Code that runs at
load time (like wiring a button) can only use functions from its own file or
earlier files; `tools/smoke_test.py` catches it when that breaks.

### Stage portraits

Each stage in `STAGES` carries its own `order` (place in the stage roster),
`tag` (one or two Swedish sentences for the preview) and `view` (the camera
for its portrait). After changing a stage's scenery or view, re-bake:

```bash
python3 tools/stage_art.py
```

A stage without a baked portrait still shows up; the picker renders one live
when the highlight rests on it.

## Test

```bash
pip install -r requirements-dev.txt && playwright install chromium
python3 tools/smoke_test.py
python3 tools/cup_schedule_test.py
python3 tools/shortcut_test.py          # shortcuts of the tracks that have been tuned; name stages to check others
python3 tools/signature_test.py
python3 tools/west_items_test.py        # the six west-coast signature items and the drivers' quirks
python3 tools/weiron_test.py            # Weiron i ottan: driver select, CEMENTBLANDAREN, his quirk and horn
python3 tools/bodil_test.py             # Bodil: driver select, the tackle and its counterplay, her quirk and horn
python3 tools/promenad_test.py          # Bodils promenad: launcher, sprinkler, TV, the victory nap, the dog page
python3 tools/idalaskolan_test.py       # Idalaskolan: hallway and gym, the gym ball, the brothers' lines, the bell, the postcard
python3 tools/lomma_test.py             # Lomma Beach: the sectors and sand, the beach ball, the speaker's lines, the postcard
python3 tools/vastgota_test.py          # the west, bonus, Lomma and Winner Cup tracks: layout, fuel stops, stamps, full AI races
python3 tools/svin_test.py
python3 tools/beans_test.py
python3 tools/winner_test.py            # Winner Cup: loot-box odds and pity, the six Gachalådan items, TIDSLÅSET, phone overlays
python3 tools/crop_circles_test.py      # Gröna gubben's crop circles: the pattern, the spin round, antennae, the AI
python3 tools/targetless_test.py
python3 tools/feel_test.py              # camera shake, turbo view kick, body squash and roll
python3 tools/banner_test.py            # HEJA banners on each driver's home stage, none elsewhere
python3 tools/jul_test.py               # Christmas menus: season dates, snow, cap, lights, JULTEMA setting, phone sizes
python3 tools/jul_items_test.py         # the nine Christmas items: box odds, each effect, nobody to hit, the AI, clean-up
python3 tools/jul_tracks_test.py        # Christmas tracks: fuel, portrait, stamps, postcard, Christmas boxes, race start, phones
python3 tools/julklappar_test.py        # presents to collect: pick-up, saved at once, back every lap, finish bonus, none out of season
python3 tools/julmarknad_test.py        # Christmas market: stop on a stall's ring, buy and wear, calendar doors by date, phone sizes
python3 tools/band_audit.py             # rubber band: six tracks by default, name stages to check others; --set PACE.ahead=0.25 to try a tuning
```
