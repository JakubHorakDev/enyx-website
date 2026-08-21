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

Repo obsahuje zdrojáky aj publikovaný web. GitHub Pages servíruje súbory
z koreňa vetvy `main`, takže nasadenie je build plus commit:

```bash
npm run deploy
```

Tým sa spustí `next build` (statický export do `out/`) a `scripts/publish.mjs`,
ktorý obsah `out/` skopíruje do koreňa repa. Potom stačí commitnúť a pushnúť.

Nič sa pri tom nemôže stratiť: `privacy.html`, `terms.html`, `CNAME`
aj `.nojekyll` vyrába samotný build — legal stránky sú `app/privacy`
a `app/terms`, doména a `.nojekyll` sedia v `public/`.
