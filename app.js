// Modul MAPA – pôdorysy poschodí a stanovištia.
// Pôdorysy berieme LEN z dát questu (quest.floors → floor.imageUrl),
// aby hra, mapa aj editor pracovali s tými istými poschodiami.
import {
  getParam,
  getQuestId,
  loadProgress,
  loadQuest,
} from 'https://gagls-qr-quest.github.io/shared/v1/qrq.js';

const nazov = document.querySelector('#nazov');
const obsah = document.querySelector('#obsah');

function odsek(text, trieda = '') {
  const p = document.createElement('p');
  p.textContent = text;
  if (trieda) p.className = trieda;
  return p;
}

async function spusti() {
  try {
    const questId = getQuestId();
    const quest = await loadQuest(questId);
    const progress = loadProgress(questId);
    const jeDebug = getParam('debug') === '1';
    let simulovaneStanoviste = null;
    let simulovatPostup = false;
    nazov.textContent = `${quest.title} – mapa`;
    document.title = `${quest.title} – mapa`;

    const poschodia = quest.floors ?? [];
    if (poschodia.length === 0) {
      obsah.replaceChildren(odsek('V tomto queste nie sú žiadne poschodia.'));
      return;
    }

    // Na ktorom poschodí začať: podľa naskenovaného stanovišťa (?s=KOD),
    // inak podľa posledného stanovišťa hráča, inak prvé poschodie.
    const kod = getParam('s');
    const aktualneStanoviste = quest.stations.find((s) => s.code === kod)
      || quest.stations.find((s) => s.id === progress.lastStation);
    let aktivnePoschodie = Math.max(
      0,
      poschodia.findIndex((floor) => floor.id === aktualneStanoviste?.floor),
    );

    const prepinace = document.createElement('div');
    prepinace.className = 'floor-buttons';
    prepinace.setAttribute('role', 'group');
    prepinace.setAttribute('aria-label', 'Ovládanie mapy');

    const plan = document.createElement('div');
    plan.className = 'floor-plan';

    const obrazok = document.createElement('img');
    obrazok.className = 'floor-map';

    const znacky = document.createElement('div');
    znacky.className = 'station-markers';

    const chybaObrazka = odsek('Pôdorys sa nepodarilo načítať.', 'floor-error');
    chybaObrazka.hidden = true;

    const tlacidla = poschodia.map((floor, index) => {
      const tlacidlo = document.createElement('button');
      tlacidlo.type = 'button';
      tlacidlo.className = 'floor-btn';
      tlacidlo.textContent = floor.name;
      tlacidlo.addEventListener('click', () => zobrazPoschodie(index));
      prepinace.append(tlacidlo);
      return tlacidlo;
    });

    if (jeDebug) {
      const tlacidloSimulacie = document.createElement('button');
      tlacidloSimulacie.type = 'button';
      tlacidloSimulacie.className = 'floor-btn';
      tlacidloSimulacie.textContent = 'Simuluj postup';
      tlacidloSimulacie.setAttribute('aria-pressed', 'false');
      tlacidloSimulacie.addEventListener('click', () => {
        if (!simulovatPostup) {
          const poschodieId = poschodia[aktivnePoschodie].id;
          simulovaneStanoviste = quest.stations.find(
            (stanoviste) => stanoviste.floor === poschodieId
              && !progress.stations?.[stanoviste.id]?.solvedAt,
          ) || quest.stations.find((stanoviste) => stanoviste.floor === poschodieId);
        }
        simulovatPostup = !simulovatPostup;
        tlacidloSimulacie.classList.toggle('active', simulovatPostup);
        tlacidloSimulacie.setAttribute('aria-pressed', String(simulovatPostup));
        vykresliZnacky(poschodia[aktivnePoschodie]);
      });
      prepinace.append(tlacidloSimulacie);
    }

    function zobrazPoschodie(index) {
      aktivnePoschodie = index;
      const floor = poschodia[index];
      chybaObrazka.hidden = true;
      obrazok.hidden = false;
      obrazok.alt = `Pôdorys – ${floor.name}`;
      obrazok.src = floor.imageUrl;
      vykresliZnacky(floor);
      zvyrazniAktivneTlacidlo();
    }

    function vykresliZnacky(floor) {
      const fragment = document.createDocumentFragment();

      quest.stations.forEach((stanoviste, index) => {
        if (stanoviste.floor !== floor.id) return;

        const jeVyriesene = Boolean(progress.stations?.[stanoviste.id]?.solvedAt)
          || (simulovatPostup && stanoviste.id === simulovaneStanoviste?.id);
        const znacka = document.createElement('span');
        znacka.className = `znacka ${jeVyriesene ? 'znacka--vyriesene' : 'znacka--nenajdene'}`;
        znacka.textContent = jeVyriesene ? String(index + 1) : '?';
        znacka.style.left = `${stanoviste.x}%`;
        znacka.style.top = `${stanoviste.y}%`;
        const stav = jeVyriesene ? 'vyriešené' : 'nenájdené';
        znacka.title = `${stanoviste.name} – ${stav}`;
        znacka.setAttribute('aria-label', `${stanoviste.name}: ${stav}`);
        fragment.append(znacka);
      });

      znacky.replaceChildren(fragment);
      znacky.hidden = false;
    }

    function zvyrazniAktivneTlacidlo() {
      tlacidla.forEach((tlacidlo, index) => {
        const jeAktivne = index === aktivnePoschodie;
        tlacidlo.classList.toggle('active', jeAktivne);
        tlacidlo.setAttribute('aria-pressed', String(jeAktivne));
      });
    }

    obrazok.addEventListener('error', () => {
      obrazok.hidden = true;
      znacky.hidden = true;
      chybaObrazka.hidden = false;
    });

    plan.append(obrazok, znacky, chybaObrazka);
    obsah.replaceChildren(prepinace, plan);
    zobrazPoschodie(aktivnePoschodie);
  } catch (chyba) {
    obsah.replaceChildren(odsek(chyba.message, 'qrq-error'));
    console.error(chyba);
  }
}

spusti();
