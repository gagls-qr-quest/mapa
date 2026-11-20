# QR Quest – Mapa školy

Mapa QR Questu: pôdorysy poschodí školy, na ktorých hráč vidí stanovištia – ktoré už vyriešil,
ktoré ešte hľadá a kde práve je.

**Živá verzia:** https://gagls-qr-quest.github.io/mapa/

**Autor:** Alexander(Discord: san1sk) · **Rola:** Mapa · Mentoring TUKE × GAGLS 2026/27

## Čo modul robí

_(Doplň jednou vetou na 2. stretnutí, na konci roka prepíš ako portfólio – pozri nižšie.)_

## Ako na ňom pracovať

1. Naklonuj repozitár (GitHub Desktop alebo `git clone https://github.com/gagls-qr-quest/mapa.git`).
2. Otvor priečinok vo VS Code a spusti **Live Server** (pravý klik na `index.html` → Open with Live Server).
3. Uprav kód, ulož, skontroluj v prehliadači (aj v režime mobilu v DevTools, F12).
4. `git add` → `git commit -m "Pridaj …"` → `git push`. O minútu je zmena na GitHub Pages.

Quest, pôdorysy aj spoločná knižnica sa načítavajú z `https://gagls-qr-quest.github.io/`.
Postup hráča, ktorý zapisuje hra, uvidíš len na GitHub Pages (lokálne má prehliadač iné úložisko) –
na testovanie si sprav tlačidlo „Simuluj postup“ (`?debug=1`).
Ako spolu moduly hovoria: [FORMAT.md](https://github.com/gagls-qr-quest/gagls-qr-quest.github.io/blob/main/FORMAT.md).

Mapa zobrazí obrázok z `imageUrl` poschodia. Priložené obrázky v `images/` sa použijú ako
záloha pre prvé tri poschodia, ak quest nemá `imageUrl`.

## Súbory

```
index.html   kostra stránky
app.js       logika mapy (začni tu)
style.css    vlastný vzhľad modulu
```

## Pôdorysy

Ukážkové pôdorysy sú v `questy/ukazka/` spoločného repozitára. Skutočné pôdorysy školy kresli
zjednodušene (miestnosti, chodby, schody, popisy) a zverejni ich až so súhlasom školy.

## Úlohy

Úlohy sú v záložke **Issues**, zoskupené podľa míľnikov. Hotová úloha = funguje na mobile,
beží na GitHub Pages, konzola je bez chýb a issue je zatvorené so screenshotom.

## Môj cieľ na pilot

_(doplníš po konzultácii vo februári)_

## Čo som sa naučil

_(doplníš na konci – toto je tvoje portfólio)_
