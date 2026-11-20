// Modul MAPA – pôdorysy školy a stanovištia
// ------------------------------------------------------------------
// Spoločné funkcie (načítanie questu, postup hráča, adresy) sú v shared/v1/qrq.js.
// Formát dát: https://github.com/gagls-qr-quest/gagls-qr-quest.github.io/blob/main/FORMAT.md
//
// Každé poschodie má floor.imageUrl (adresa obrázka pôdorysu).
// Každé stanovište má floor (id poschodia) a x, y v percentách 0–100.
// ------------------------------------------------------------------
import { loadQuest, getQuestId } from 'https://gagls-qr-quest.github.io/shared/v1/qrq.js';

const nazov = document.querySelector('#nazov');
const obsah = document.querySelector('#obsah');
const zaloznePohlady = [
  'images/prizemie.png',
  'images/1-poschodie.png',
  'images/2-poschodie.png',
];

/** Vytvorí odsek s textom (cez textContent, nie innerHTML). */
function odsek(text, trieda = '') {
  const p = document.createElement('p');
  p.textContent = text;
  if (trieda) p.className = trieda;
  return p;
}

async function spusti() {
  try {
    const quest = await loadQuest(getQuestId());
    nazov.textContent = `${quest.title} – mapa`;

    if (!quest.floors.length) {
      obsah.replaceChildren(odsek('V tomto queste nie sú žiadne poschodia.'));
      return;
    }

    const prepinace = document.createElement('div');
    prepinace.className = 'prepinace-poschodi';
    prepinace.setAttribute('role', 'group');
    prepinace.setAttribute('aria-label', 'Vyberte poschodie');

    const obrazok = document.createElement('img');
    obrazok.className = 'podorys';

    quest.floors.forEach((poschodie, index) => {
      const tlacidlo = document.createElement('button');
      tlacidlo.type = 'button';
      tlacidlo.className = 'tlacidlo-poschodia';
      tlacidlo.textContent = poschodie.name;
      tlacidlo.setAttribute('aria-pressed', String(index === 0));
      tlacidlo.addEventListener('click', () => {
        zobrazPoschodie(index);
        prepinace.querySelectorAll('button').forEach((tlacidloPoschodia) => {
          tlacidloPoschodia.setAttribute('aria-pressed', String(tlacidloPoschodia === tlacidlo));
        });
      });
      prepinace.append(tlacidlo);
    });

    function zobrazPoschodie(index) {
      const poschodie = quest.floors[index];
      const adresaObrazka = poschodie.imageUrl || zaloznePohlady[index];
      if (adresaObrazka) obrazok.src = adresaObrazka;
      else obrazok.removeAttribute('src');
      obrazok.hidden = !adresaObrazka;
      obrazok.alt = `Pôdorys – ${poschodie.name}`;
    }

    zobrazPoschodie(0);
    obsah.replaceChildren(prepinace, obrazok);
  } catch (chyba) {
    obsah.replaceChildren(odsek(chyba.message, 'qrq-error'));
    console.error(chyba);
  }
}

spusti();
