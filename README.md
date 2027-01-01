# Speelkist
Zeven kinderspelletjes en een 3D-racegame (Toetertoer) en een 3D-bouwavontuur (Bakenwacht) als web-app. Geen reclame, aankopen, tracking of externe bestanden.

- Statische bestanden: zet deze map op een webadres met https.
- Op iPhone: open het adres in Safari, Deel, Zet op beginscherm. Open de app één keer vanaf het beginscherm met internet, tot er "Alles staat op dit toestel" staat.
- Na een wijziging: verhoog `VERSION` in `sw.js`, anders blijven toestellen de oude versie tonen.
- Namen en sterren staan alleen op het toestel zelf (localStorage).
- Muziek, geluiden en stem ("Emma", Vlaams): gemaakt met ElevenLabs. Lettertype: Fredoka (OFL).

## Toetertoer (map racer/)
- Originele 3D-race met veertien dieren, een bouwdoos om zelf banen te tekenen, drie snelheden en zeven werelden: Jungle (vier sferen, ook regen), Ruimte (raketten), Snoepland, Onderwater (duikboten), Speelkamer (`speel.js`), Dinovallei (`dino.js`) en Piratenbaai (`piraat.js`). Banen staan in `track.js`, de nieuwe werelden in `worlds.js` met gedeeld gereedschap in `kit.js`. Alle modellen, decors en texturen worden in code gemaakt, er zijn geen modellen van anderen gebruikt.
- Bron in `racer-bron/src`. Bouwen: `npm i three@0.188.0 esbuild` en `npx esbuild src/game.js --bundle --minify --target=safari16 --outfile=../racer/toetertoer.js`.
- 3D-bibliotheek: three.js (MIT). Nieuwe bestanden in `racer/` ook in `RACER` in `sw.js` zetten.
- Muziek, geluiden en stem: ElevenLabs. Records, sterren en kleren staan alleen op het toestel (`toetertoer-v2`, per speler van Speelkist; `toetertoer-v1` is de oude gedeelde stand).
- Banen komen vrij met verzamelde sterren (`NEED` in `game.js`). Elke wereld heeft twee banen (`src/track.js`); nieuwe bochten nakijken met `chk.mjs`. Aankleden: lijst en modellen in `look.js`, plaatjes in `racer/img/spul.webp` (maken met `racer-bron/spul.cjs`). Ids in `look.js` niet hernoemen: ze zitten in de bewaarde spelers.
- App-icoon: `assets/app-*.png`. Geef een nieuw icoon een nieuwe bestandsnaam, anders blijft Safari het oude tonen.
- "Voortgang meenemen" (bij de spelerskeuze) maakt een code met de gegevens van `speelkist-v1`, `toetertoer-v1` en `toetertoer-v2`.
- Soorten races: race, beker (`CUPS`), tijdrit (medailletijden `MEDT`, meten met `t16.cjs`) en met twee. Opdrachten: `OPS`; ids niet hernoemen. De schim van de tijdrit staat in `toetertoer-schim` en mag verloren gaan.
- Uitbrengen: `python3 uit.py [nieuwe bestanden]` kopieert alles, verhoogt `VERSION` en maakt de zip.

## Bakenwacht (map nevel/)
- Origineel bouwavontuur in 3D: zes streken, zes ruïnes met lichtpuzzels en bazen, een dorp dat je zelf bouwt. Ook "Vrij bouwen" zonder verhaal. Alle modellen worden in code gemaakt.
- Bron in `nevel-bron/src`. Bouwen: `npm i three@0.188.0 esbuild`, dan `./app.sh` en `python3 uit.py` (kopieert, verhoogt VERSION, maakt de zip).
- Voortgang staat in `nevel-v1` op het toestel en gaat mee met "Voortgang meenemen". Ids van bouwstukken (`PIECES`) en kisten nooit hernoemen.
- Lettertypes Grenze en Alegreya Sans (OFL, zie `nevel/OFL.txt`), three.js (MIT). Muziek en stem: ElevenLabs.
