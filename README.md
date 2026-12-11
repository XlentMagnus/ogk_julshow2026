# Julshow 2026 – grafik för OBS (jultema)

Namnskylt (lower third) och pausskylt som OBS visar som Browser Source, med styrning
från en dock i OBS eller från mobilen.

Appen ligger på **https://ogkjulshow2026.vercel.app**. Koden ligger på https://github.com/XlentMagnus/ogk_julshow2026.

## Alla adresser

Spara den här sidan som backup. Alla adresser fungerar direkt i en webbläsare och i OBS.

**Styrning och redigering**

| Adress | Används till | I OBS | Storlek |
|---|---|---|---|
| [https://ogkjulshow2026.vercel.app/control](https://ogkjulshow2026.vercel.app/control) | Styrknappar: visa, dölj och nästa namnskylt. Lägg till `?key=DITT-LÖSENORD` i docken | Custom Browser Dock | – |
| [https://ogkjulshow2026.vercel.app/edit](https://ogkjulshow2026.vercel.app/edit) | Redigera programmet: ordning, nummer, namn, extra rad, tränare och starttid | Webbläsare | – |
| [https://ogkjulshow2026.vercel.app](https://ogkjulshow2026.vercel.app) | Startsida med länkar till allt | Webbläsare | – |

**Före showen**

| Adress | Används till | I OBS | Storlek |
|---|---|---|---|
| [https://ogkjulshow2026.vercel.app/strax](https://ogkjulshow2026.vercel.app/strax) | "Sändningen börjar strax" med nedräkning till starttiden | Browser | 1920 × 1080 |
| [https://ogkjulshow2026.vercel.app/strax?bg=0](https://ogkjulshow2026.vercel.app/strax?bg=0) | Samma, med genomskinlig bakgrund (kamerabild bakom) | Browser | 1920 × 1080 |
| [https://ogkjulshow2026.vercel.app/program?bg=1&per=8&sek=10](https://ogkjulshow2026.vercel.app/program?bg=1&per=8&sek=10) | Dagens program, hela listan, bläddrar 8 punkter i taget | Browser | 1920 × 1080 |

**Under showen**

| Adress | Används till | I OBS | Storlek |
|---|---|---|---|
| [https://ogkjulshow2026.vercel.app/overlay](https://ogkjulshow2026.vercel.app/overlay) | Namnskylt och pausskylt, styrs från /control. Ligger uppe till vänster i källan | Browser | 1600 × 640 |
| [https://ogkjulshow2026.vercel.app/overlay?visa=skylt](https://ogkjulshow2026.vercel.app/overlay?visa=skylt) | Bara namnskyltar (om du vill placera dem separat) | Browser | 1600 × 300 |
| [https://ogkjulshow2026.vercel.app/overlay?visa=paus](https://ogkjulshow2026.vercel.app/overlay?visa=paus) | Bara pausskylten (om du vill placera den separat) | Browser | 1400 × 640 |
| [https://ogkjulshow2026.vercel.app/overlay?helbild=1](https://ogkjulshow2026.vercel.app/overlay?helbild=1) | Gammal layout: allt färdigplacerat i hel bild, namnskylt nere till vänster | Browser + Cmd+F | 1920 × 1080 |
| [https://ogkjulshow2026.vercel.app/live](https://ogkjulshow2026.vercel.app/live) | Hörnmarkering: ÖGK-loggan med röd LIVE-skylt under. Lägg i övre högra hörnet | Browser | 260 × 250 |
| [https://ogkjulshow2026.vercel.app/live?klocka=1](https://ogkjulshow2026.vercel.app/live?klocka=1) | Samma, med klocka under | Browser | 260 × 250 |

**I pausen**

| Adress | Används till | I OBS | Storlek |
|---|---|---|---|
| [https://ogkjulshow2026.vercel.app/paus](https://ogkjulshow2026.vercel.app/paus) | Pausloop: "Efter pausen" och Swish-skylten om vartannat | Browser | 1920 × 1080 |
| [https://ogkjulshow2026.vercel.app/program?bg=1&per=8&sek=10&del=2](https://ogkjulshow2026.vercel.app/program?bg=1&per=8&sek=10&del=2) | Bara "Efter pausen", utan Swish | Browser | 1920 × 1080 |
| [https://ogkjulshow2026.vercel.app/swish?bg=1](https://ogkjulshow2026.vercel.app/swish?bg=1) | Swish-skylten med julbakgrund, tomte och gymnast | Browser | 1920 × 1080 |
| [https://ogkjulshow2026.vercel.app/swish](https://ogkjulshow2026.vercel.app/swish) | Swish-skylten med genomskinlig bakgrund | Browser | 1920 × 1080 |

**Efter showen**

| Adress | Används till | I OBS | Storlek |
|---|---|---|---|
| [https://ogkjulshow2026.vercel.app/slut](https://ogkjulshow2026.vercel.app/slut) | Outro: "Nu är showen slut", tack, Swish-QR och virtuell fika | Browser | 1920 × 1080 |
| [https://ogkjulshow2026.vercel.app/slut?bg=0](https://ogkjulshow2026.vercel.app/slut?bg=0) | Samma, med genomskinlig bakgrund | Browser | 1920 × 1080 |

**Test**

| Adress | Används till | I OBS | Storlek |
|---|---|---|---|
| [https://ogkjulshow2026.vercel.app/testkamera](https://ogkjulshow2026.vercel.app/testkamera) | Låtsaskamera med en testström, för att prova hela flödet | Browser (längst ner) | 1920 × 1080 |
| [https://ogkjulshow2026.vercel.app/overlay?demo](https://ogkjulshow2026.vercel.app/overlay?demo) | Förhandsvisning som bläddrar igenom alla namnskyltar | Webbläsare | – |

**Sända till Solidsport** (OBS → Settings → Stream): Service **Custom…**, Server `rtmp://origin1.solidtango.com/origin`,
Stream Key från evenemanget i Solidsport-admin (tre prickar → Broadcast information).

**Stillbilder** (om webben inte går att nå) ligger i mappen `grafik/` i det här repot:
`Sandningen borjar strax.png`, `Outro.png`, `Swish med bakgrund.png`, `Swish skylt.png`, `Direkt-markering.png`,
`OGK logga transparent.png` med flera. Lägg in dem med **+ → Image** i OBS.

`public/schedule.json` är ursprungsprogrammet. Det används tills någon sparar ändringar på `/edit`.

## Testa lokalt (Node 20+)

```bash
npm run dev
# http://localhost:3000
```

Lokalt behövs varken databas eller nyckel.

## Lägga upp på Vercel

1. Koden ligger i GitHub-arkivet `XlentMagnus/ogk_julshow2026`, importerat i Vercel som projektet **ogkjulshow2026** (Framework preset: **Other**, inget build-kommando). Varje `git push` till `main` deployas automatiskt.
2. **Storage → Marketplace → Upstash (Redis)** → skapa en gratis databas och koppla den till projektet.
   Den lägger själv till `KV_REST_API_URL` och `KV_REST_API_TOKEN`, eventuellt med ett eget prefix som `STORAGE_JULSHOW_`. Båda varianterna fungerar.
3. **Settings → Environment Variables** → lägg till `ADMIN_KEY` med ett eget lösenord.
4. Deploya om (Deployments → Redeploy) så att variablerna börjar gälla.

Utan `ADMIN_KEY` vägrar API:et att ta emot ändringar på Vercel, så att ingen utomstående kan styra grafiken.

## OBS

**Overlay:** Källor → + → *Browser* (Webbläsare)
- URL: `https://ogkjulshow2026.vercel.app/overlay`
- Bredd **1600**, höjd **640**
- Bocka **ur** "Shutdown source when not visible"
- Skyltarna ligger uppe till vänster i källan i naturlig storlek. Flytta och skala källan dit du vill ha dem i bilden.
- Lägg källan överst i scenen (ovanför kamerorna)

Vill du placera namnskylten och pausskylten var för sig, gör två källor:

| Källa | URL | Storlek |
|---|---|---|
| Namnskylt | `https://ogkjulshow2026.vercel.app/overlay?visa=skylt` | 1600 × 300 |
| Pausskylt | `https://ogkjulshow2026.vercel.app/overlay?visa=paus` | 1400 × 640 |

Den gamla layouten där allt ligger färdigplacerat i en hel bild finns kvar:
`https://ogkjulshow2026.vercel.app/overlay?helbild=1` med storlek 1920 × 1080 och Cmd+F (Fit to screen).

**Styrning:** Docks → *Custom Browser Docks*
- Namn: `Julshow`
- URL: `https://ogkjulshow2026.vercel.app/control?key=DITT-LÖSENORD`

Nyckeln i adressen sparas i docken. På mobilen kan du öppna https://ogkjulshow2026.vercel.app/control och skriva in nyckeln en gång.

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

## Sändningen börjar strax

https://ogkjulshow2026.vercel.app/strax är första skylten när sändningen startar: logga, "Sändningen börjar strax", "Välkommen till ÖGK:s julshow"
och nedräkning till starttiden från redigeringssidan. Julbakgrund med snöfall, tomte och gymnast.
Browser Source 1920 × 1080. `?bg=0` ger genomskinlig bakgrund och `?figurer=0` döljer figurerna.
Som stillbild (utan nedräkning) finns `grafik/Sandningen borjar strax.png` och en genomskinlig variant.

## Dagens program (före showen)

Lägg https://ogkjulshow2026.vercel.app/program?bg=1 som en egen Browser Source (1920 × 1080) i en scen som heter t.ex. "Före showen".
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

Exempel:

- Före showen: `https://ogkjulshow2026.vercel.app/program?bg=1&per=8&sek=10`
- Under pausen: `https://ogkjulshow2026.vercel.app/program?bg=1&per=8&sek=10&del=2`

Fyll i **Starttid** på redigeringssidan, så visar listan "Showen börjar kl 18:00 – om 12 minuter".
Raden försvinner av sig själv när starttiden passerats. Listan uppdateras när programmet sparas.

## Pausloop

https://ogkjulshow2026.vercel.app/paus växlar mellan programlistan "Efter pausen" (ett varv genom alla sidor) och Swish-skylten, om och om igen.
Snöfallet fortsätter utan avbrott mellan bytena. Lägg den som Browser Source (1920 × 1080) i en egen scen.

| Tillägg | Gör |
|---|---|
| `?sek=10` | Sekunder per sida i programlistan |
| `?per=8` | Punkter per sida |
| `?swish=15` | Sekunder som Swish-skylten visas |
| `?bg=0` | Genomskinlig bakgrund i stället för julbakgrund |

Exempel: `https://ogkjulshow2026.vercel.app/paus?sek=10&swish=15`

## Direkt-markering (LIVE)

https://ogkjulshow2026.vercel.app/live visar ÖGK-loggan med en röd LIVE-skylt under (rund play-knapp och "LIVE"), som TV-kanalernas hörnlogga.
Den är smal (cirka 230 px) så att den inte krockar med namnskyltarna.
Lägg den som Browser Source med bredd **260** och höjd **250** och dra den till övre högra hörnet. Den ligger uppe till vänster i källan.
Lägg den i alla scener där den ska synas, eller i en egen scen som du lägger in som källa i de andra scenerna.

| Tillägg | Gör |
|---|---|
| `?klocka=1` | Visar klockan under LIVE-skylten |
| `?text=DIREKT` | Annan text i skylten |
| `?stil=jul` | Den tidigare breda varianten med snö (källa 560 × 150) |

Som stillbild finns `grafik/Direkt-markering.png`.

## Outro (efter showen)

https://ogkjulshow2026.vercel.app/slut visar "Nu är showen slut", "Tack för att du tittade!", en påminnelse om att stödja ÖGK med en virtuell fika,
samma Swish-QR och nummer som Swish-skylten, kaffekopp och bulle, samt tomten och gymnasten.
Browser Source 1920 × 1080. `?bg=0` ger genomskinlig bakgrund och `?figurer=0` döljer figurerna.
Som stillbild finns `grafik/Outro.png` och `grafik/Outro genomskinlig.png`.

## Swish-skylt

`grafik/Swish skylt.png` är skylten med genomskinlig bakgrund i hög upplösning. Lägg in den som **Image**-källa i OBS,
skala och placera den fritt och slå på/av den med ögat vid behov. `grafik/Swish 1920x1080.png` är samma skylt centrerad i full storlek.
`grafik/Swish med bakgrund.png` har julbakgrunden, tomten och gymnasten, i full storlek.
Som Browser Source finns den på https://ogkjulshow2026.vercel.app/swish (med en liten in-animation och ett hjärta som slår).
`https://ogkjulshow2026.vercel.app/swish?bg=1` ger julbakgrund med snöfall, och `?figurer=0` döljer tomten och gymnasten.

QR-koden går till Swish 123 231 49 53 med meddelandet "Virtuell fika Julshow" förifyllt. Mottagaren är låst,
belopp och meddelande kan ändras av den som swishar. Koden ligger i `public/img/swish-qr.svg`.
Testa att skanna den med Swish-appen innan showen.

## Ändra programmet

Öppna https://ogkjulshow2026.vercel.app/edit (eller **Redigera program** uppe till höger i styrningen).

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
