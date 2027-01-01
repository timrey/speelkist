# Speelkist
Zeven kinderspelletjes en een 3D-racegame (Toetertoer) als web-app. Geen reclame, aankopen, tracking of externe bestanden.

- Statische bestanden: zet deze map op een webadres met https.
- Op iPhone: open het adres in Safari, Deel, Zet op beginscherm. Open de app één keer vanaf het beginscherm met internet, tot er "Alles staat op dit toestel" staat.
- Na een wijziging: verhoog `VERSION` in `sw.js`, anders blijven toestellen de oude versie tonen.
- Namen en sterren staan alleen op het toestel zelf (localStorage).
- Muziek, geluiden en stem ("Emma", Vlaams): gemaakt met ElevenLabs. Lettertype: Fredoka (OFL).

## Toetertoer (map racer/)
- Originele 3D-kartrace door de jungle: zes dieren, drie tijdstippen, drie snelheden. Alle modellen, decors en texturen worden in code gemaakt, er zijn geen modellen van anderen gebruikt.
- Bron in `racer-bron/src`. Bouwen: `npm i three@0.188.0 esbuild` en `npx esbuild src/game.js --bundle --minify --target=safari16 --outfile=../racer/toetertoer.js`.
- 3D-bibliotheek: three.js (MIT). Nieuwe bestanden in `racer/` ook in `RACER` in `sw.js` zetten.
- Muziek, geluiden en stem: ElevenLabs. Records en sterren staan alleen op het toestel (`toetertoer-v1`).
