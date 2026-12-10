# Julshow 2026 – grafik för OBS (jultema)

Namnskylt (lower third) och pausskylt som OBS visar som Browser Source, med styrning
från en dock i OBS eller från mobilen.

| Sida | Används till |
|---|---|
| `/overlay` | Browser Source i OBS (1920 × 1080, genomskinlig) |
| `/edit` | Redigera programmet: ordning, nummer, namn, extra rad och tränare |
| `/program` | Dagens program före showen: 8 punkter per sida som bläddrar automatiskt |
| `/control` | Styrknappar, läggs som Custom Browser Dock i OBS eller öppnas i mobilen |
| `/overlay?demo` | Förhandsvisning som bläddrar igenom programmet |
| `public/schedule.json` | Ursprungsprogrammet. Används tills någon sparar ändringar via `/edit`. |

## Testa lokalt (Node 20+)

```bash
npm run dev
# http://localhost:3000
```

Lokalt behövs varken databas eller nyckel.

## Lägga upp på Vercel

1. Lägg mappen i ett GitHub-repo och importera det i Vercel (Framework preset: **Other**, inget build-kommando).
2. **Storage → Marketplace → Upstash (Redis)** → skapa en gratis databas och koppla den till projektet.
   Den lägger själv till `KV_REST_API_URL` och `KV_REST_API_TOKEN`, eventuellt med ett eget prefix som `STORAGE_JULSHOW_`. Båda varianterna fungerar.
3. **Settings → Environment Variables** → lägg till `ADMIN_KEY` med ett eget lösenord.
4. Deploya om (Deployments → Redeploy) så att variablerna börjar gälla.

Utan `ADMIN_KEY` vägrar API:et att ta emot ändringar på Vercel, så att ingen utomstående kan styra grafiken.

## OBS

**Overlay:** Källor → + → *Browser* (Webbläsare)
- URL: `https://DIN-APP.vercel.app/overlay`
- Bredd 1920, höjd 1080
- Bocka **ur** "Shutdown source when not visible"
- Lägg källan överst i scenen (eller i en egen scen som du lägger in i alla kamerascener)

**Styrning:** Docks → *Custom Browser Docks*
- Namn: `Julshow`
- URL: `https://DIN-APP.vercel.app/control?key=DITT_ADMIN_KEY`

Nyckeln i adressen sparas i docken. På mobilen kan du öppna `/control` och skriva in nyckeln en gång.

## Knappar och kortkommandon

| Knapp | Tangent | Gör |
|---|---|---|
| Nästa + visa | → | Går till nästa punkt och visar den |
| Föregående | ← | Går tillbaka (ändrar inte visa/dölj) |
| VISA / DÖLJ | Mellanslag | Visar eller döljer grafiken |
| Visa igen | R | Animerar in aktuell skylt på nytt |
| Klick i listan | – | Hoppar till den punkten |

**Dölj automatiskt** (8/12/20 s) döljer namnskylten av sig själv efter en stund.
Pausskylten ligger kvar tills du döljer den.

Tangenterna fungerar när styrsidan har fokus (klicka en gång i docken).

## Stil

Grafiken använder julstilen: julrött och granngrönt med snö på skyltarnas överkant.
Pausen har en röd banderoll, en tomte och en gymnast med band. Stilen ligger i `public/themes/jul.css`
och figurerna i `public/img/`.

## Logga

Loggan ligger i `public/ogk-logo.png` och anges i `schedule.json` som `"logo": "/ogk-logo.png"`.
Byt filen för att använda en annan logga, eller sätt `"logo": null` för att ta bort den.

## Dagens program (före showen)

Lägg `/program` som en egen Browser Source (1920 × 1080) i en scen som heter t.ex. "Före showen".
Listan visar 8 punkter per sida och bläddrar runt i en loop. Pauser visas som en avdelare.

Inställningar i adressen, kombinera med `&`:

| Tillägg | Gör |
|---|---|
| `?bg=1` | Egen julbakgrund med snöfall, när ingen kamera ska synas bakom |
| `?per=10` | Antal punkter per sida (5–12, standard 8) |
| `?sek=12` | Sekunder per sida (standard 9) |
| `?figurer=0` | Dölj tomten och gymnasten |
| `?del=2` | Bara andra halvan (allt efter pausen), med rubriken "Efter pausen". Loopa den under pausen |
| `?del=1` | Bara första halvan (allt före pausen) |

Exempel: `https://DIN-APP.vercel.app/program?bg=1&per=8&sek=10`

Fyll i **Starttid** på redigeringssidan, så visar listan "Showen börjar kl 18:00 – om 12 minuter".
Raden försvinner av sig själv när starttiden passerats. Listan uppdateras när programmet sparas.

## Swish-skylt

`grafik/Swish skylt.png` är skylten med genomskinlig bakgrund i hög upplösning. Lägg in den som **Image**-källa i OBS,
skala och placera den fritt och slå på/av den med ögat vid behov. `grafik/Swish 1920x1080.png` är samma skylt centrerad i full storlek.
Som Browser Source finns den på `/swish` (med en liten in-animation och ett hjärta som slår).

QR-koden går till Swish 123 231 49 53 med meddelandet "Virtuell fika Julshow" förifyllt. Mottagaren är låst,
belopp och meddelande kan ändras av den som swishar. Koden ligger i `public/img/swish-qr.svg`.
Testa att skanna den med Swish-appen innan showen.

## Ändra programmet

Öppna `/edit` (eller **Redigera program** uppe till höger i styrningen).

- Ändra nummer, namn, extra rad (t.ex. "Tävlingsprogram 1") och tränare direkt i fälten.
- Flytta en punkt med pilarna eller dra i ⠿ (dra fungerar på dator, pilarna överallt).
- **+** lägger till ett uppträdande under raden. Längst ner finns knappar för att lägga till uppträdande eller paus sist.
- **Numrera om 1, 2, 3 …** ger alla uppträdanden nummer i ordning. Pauser hoppas över.
- Tryck **Spara** (eller Ctrl+S). Overlay och styrning hämtar det nya programmet inom ett par sekunder.
  Om en skylt visas just då uppdateras texten direkt.
- Markeringen i styrningen följer med rätt grupp även om du flyttar om ordningen.
- Om två personer redigerar samtidigt stoppas den som sparar sist, så att ingen skriver över den andra.
- **Återställ till ursprungligt program** längst ner går tillbaka till `public/schedule.json`.

Ändringarna sparas i Upstash Redis tillsammans med läget för grafiken. Samma nyckel (ADMIN_KEY) krävs för att spara.
