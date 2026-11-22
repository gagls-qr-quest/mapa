// Modul MAPA – pôdorysy poschodí a stanovištia.
import {
  getParam,
  getQuestId,
  loadProgress,
  loadQuest,
} from 'https://gagls-qr-quest.github.io/shared/v1/qrq.js';

const nazov = document.querySelector('#nazov');
const obsah = document.querySelector('#obsah');
const obrazkyPodlaPoschodia = {
  prizemie: 'obrazky/prizemie.png',
  '1poschodie': 'obrazky/1poschodie.png',
  '2poschodie': 'obrazky/2poschodie.png',
};
const obrazkyPodlaPoradia = [
  'obrazky/prizemie.png',
  'obrazky/1poschodie.png',
  'obrazky/2poschodie.png',
];

function odsek(text, trieda = '') {
  const p = document.createElement('p');
  p.textContent = text;
  if (trieda) p.className = trieda;
  return p;
}

function zdrojObrazka(poschodie, index) {
  const nazovPoschodia = poschodie.name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]/g, '');
  return obrazkyPodlaPoschodia[nazovPoschodia]
    || obrazkyPodlaPoradia[index]
    || poschodie.imageUrl;
}

async function spusti() {
  try {
    const questId = getQuestId();
    const quest = await loadQuest(questId);
    const progress = loadProgress(questId);
    nazov.textContent = `${quest.title} – mapa`;
    document.title = `${quest.title} – mapa`;

    if (!quest.floors?.length) {
      obsah.replaceChildren(odsek('V tomto queste nie sú žiadne poschodia.'));
      return;
    }

    const poschodia = [...quest.floors];
    while (poschodia.length < obrazkyPodlaPoradia.length) {
      const index = poschodia.length;
      poschodia.push({
        id: `p${index}`,
        name: `${index}. poschodie`,
        imageUrl: obrazkyPodlaPoradia[index],
      });
    }

    const paramKodu = getParam('s');
    const aktualneStanoviste = quest.stations.find((s) => s.code === paramKodu)
      || quest.stations.find((s) => s.id === progress.lastStation);
    let aktivnePoschodie = Math.max(
      0,
      poschodia.findIndex((floor) => floor.id === aktualneStanoviste?.floor),
    );

    const prepinace = document.createElement('div');
    prepinace.className = 'floor-buttons';
    prepinace.setAttribute('role', 'group');
    prepinace.setAttribute('aria-label', 'Vyberte poschodie');

    const plan = document.createElement('div');
    plan.className = 'floor-plan';

    const obrazok = document.createElement('img');
    obrazok.className = 'floor-map';

    const chybaObrazka = odsek('', 'floor-error');
    chybaObrazka.hidden = true;

    const tlacidla = poschodia.map((floor, index) => {
      const tlacidlo = document.createElement('button');
      tlacidlo.type = 'button';
      tlacidlo.className = 'floor-btn';
      tlacidlo.textContent = floor.name;
      tlacidlo.setAttribute('aria-pressed', String(index === aktivnePoschodie));
      tlacidlo.addEventListener('click', () => zobrazPoschodie(index));
      prepinace.append(tlacidlo);
      return tlacidlo;
    });

    function zobrazPoschodie(index) {
      aktivnePoschodie = index;
      const floor = poschodia[index];
      const zdroj = zdrojObrazka(floor, index);
      obrazok.alt = `Pôdorys – ${floor.name}`;
      chybaObrazka.textContent = zdroj
        ? 'Pôdorys sa nepodarilo načítať.'
        : 'Pre toto poschodie nie je pridaný pôdorys.';
      chybaObrazka.hidden = Boolean(zdroj);
      obrazok.hidden = !zdroj;
      if (zdroj) obrazok.src = zdroj;
      else obrazok.removeAttribute('src');

      tlacidbaAktivnehoPoschodia();
    }

    function tlacidbaAktivnehoPoschodia() {
      tlacidla.forEach((tlacidlo, index) => {
        const jeAktivne = index === aktivnePoschodie;
        tlacidlo.classList.toggle('active', jeAktivne);
        tlacidlo.setAttribute('aria-pressed', String(jeAktivne));
      });
    }

    obrazok.addEventListener('error', () => {
      if (zdrojObrazka(poschodia[aktivnePoschodie], aktivnePoschodie)) {
        chybaObrazka.hidden = false;
      }
    });

    plan.append(obrazok, chybaObrazka);
    obsah.replaceChildren(prepinace, plan);
    zobrazPoschodie(aktivnePoschodie);
  } catch (chyba) {
    obsah.replaceChildren(odsek(chyba instanceof Error ? chyba.message : String(chyba), 'qrq-error'));
    console.error(chyba);
  }
}

spusti();
