# ENYX — marketing web

Jednostránkový web ku appke **ENYX** (gym tracker, iOS + Android).
Next.js 16 (App Router, Turbopack) + React 19 + Tailwind v4 + Lenis + GSAP ScrollTrigger.
Dizajnové tokeny sú prevzaté z appky (`store/theme.ts`) do `app/globals.css`.

```bash
npm run dev     # http://localhost:3000
npm run build   # produkčný build
```

## Čo treba meniť, keď sa zmení realita

Takmer všetko závislé od appky/storov je na jednom mieste: **`lib/site.ts`**.

| Zmena | Kde |
| --- | --- |
| Appka vyšla v storoch | `STORE.appStore`, `STORE.playStore` — kým sú prázdne, web renderuje neaktívne badge a „Launching soon" |
| Ceny / dĺžka trialu | `PRICING` (aj `disclaimer` o cenách podľa krajiny) |
| Reálne recenzie | `REVIEWS` — kým je pole prázdne, sekcia ukazuje fakty o appke, nie vymyslené citáty |
| Počet cvikov v knižnici | `LIBRARY_COUNT` + `MUSCLE_GROUPS[].count` |
| Svalové skupiny / farby | `MUSCLE_GROUPS` (musí sedieť s `store/muscleGroups.ts` v appke) |
| Kontakt, Privacy/Terms | `CONTACT_EMAIL`, `LEGAL` |

## Obrazovky v telefónoch

`components/screens/*` sú **repliky reálnych obrazoviek appky** postavené v HTML,
nie screenshoty — vďaka tomu v nich beží rest timer, kreslí sa graf scrollom
a nabiehajú kalendárové bodky. Každý súbor v hlavičke odkazuje na obrazovku
v appke, podľa ktorej je prekreslený:

- `HomeScreen` → `app/(tabs)/index.tsx`
- `LogSessionScreen` → `app/log-session.tsx`
- `PlanScreen` → `app/plan/[id].tsx`
- `WeightScreen` → `app/(tabs)/weight.tsx` + `components/ActivityCalendar.tsx`
- `ExerciseScreen` → `app/exercise/[id].tsx`
- `screens/ui.tsx` → zdieľané ikony, farby a spodná lišta

Keď sa obrazovka v appke výrazne zmení, treba dotiahnuť aj repliku.

## Pozor pri nasadení

Appka odkazuje z Settings a z RevenueCat paywallu priamo na
`https://enyx.store/privacy.html` a `https://enyx.store/terms.html`.
Ak tento web nahradí súčasnú stránku na `enyx.store`, **tieto dve URL musia
ďalej fungovať**, inak sa v appke rozbijú legal odkazy (a Apple ich vyžaduje).

## Debug

Stránka je poháňaná GSAP-om cez `requestAnimationFrame`. V prostrediach, ktoré
nekompozitujú snímky (headless náhľady, skryté taby), animácie „zamrznú"
na počiatočnom stave — nie je to chyba. V dev buildoch sú `window.__gsap`
a `window.__ST` vystavené pre ručné `__gsap.ticker.tick()`.

## Nasadenie na enyx.store

Toto repo obsahuje **zdrojáky aj publikovaný web** a nasadzuje sa samo: push na
`main` spustí workflow `.github/workflows/deploy.yml`, ktorý urobí `next build`
(statický export do `out/`) a výsledok publikuje na GitHub Pages. Nič sa
nekopíruje ručne — commit a push je celý deploy.

V *Settings → Pages* musí byť zdroj nastavený na **GitHub Actions**, nie na
„Deploy from a branch".

`public/CNAME` drží doménu a `public/.nojekyll` je poistka; oboje sa pri builde
skopíruje do `out/`, takže sa deployom nestratí ani doména, ani adresár `_next/`.

Privacy Policy a Terms sú stránky webu (`app/privacy`, `app/terms`) a export ich
generuje aj ako `privacy.html` a `terms.html`, takže staré odkazy z appky,
z RevenueCat paywallu a zo store metadát ďalej fungujú. Pri zmene URL treba
prejsť všetky tieto miesta naraz.
