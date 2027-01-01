# Speelkist
Zeven kinderspelletjes en een 3D-racegame (Toetertoer) als web-app. Geen reclame, aankopen, tracking of externe bestanden.

- Statische bestanden: zet deze map op een webadres met https.
- Op iPhone: open het adres in Safari, Deel, Zet op beginscherm. Open de app één keer vanaf het beginscherm met internet, tot er "Alles staat op dit toestel" staat.
- Na een wijziging: verhoog `VERSION` in `sw.js`, anders blijven toestellen de oude versie tonen.
- Namen en sterren staan alleen op het toestel zelf (localStorage).
- Muziek, geluiden en stem ("Emma", Vlaams): gemaakt met ElevenLabs. Lettertype: Fredoka (OFL).

## Toetertoer (map racer/)
- Originele 3D-race met zes dieren, drie snelheden en vier werelden: Jungle (drie tijdstippen), Ruimte (raketten), Snoepland en Onderwater (duikboten). Banen staan in `track.js`, de nieuwe werelden in `worlds.js` met gedeeld gereedschap in `kit.js`. Alle modellen, decors en texturen worden in code gemaakt, er zijn geen modellen van anderen gebruikt.
- Bron in `racer-bron/src`. Bouwen: `npm i three@0.188.0 esbuild` en `npx esbuild src/game.js --bundle --minify --target=safari16 --outfile=../racer/toetertoer.js`.
- 3D-bibliotheek: three.js (MIT). Nieuwe bestanden in `racer/` ook in `RACER` in `sw.js` zetten.
- Muziek, geluiden en stem: ElevenLabs. Records en sterren staan alleen op het toestel (`toetertoer-v1`).
- App-icoon: `assets/app-*.png`. Geef een nieuw icoon een nieuwe bestandsnaam, anders blijft Safari het oude tonen.
- "Voortgang meenemen" (bij de spelerskeuze) maakt een code met de gegevens van `speelkist-v1`, `toetertoer-v1` en `toetertoer-v2`.
