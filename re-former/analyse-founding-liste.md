# RE·FORMER – analyse af founding-listen (ActiveCampaign liste 48)

Udtrukket 24/12-2026 kl. ca. 10:20 dansk tid. Kun aggregerede tal – ingen persondata.
Kilder: ActiveCampaign (læst, intet ændret) og Flexybox-data i BigQuery (`prorepubliqfitness.flexybox`).
Alle tider er omregnet fra ActiveCampaigns tidszone (UTC-6) til dansk tid (UTC+1).

## Nøgletal

| | Antal | Andel |
|---|---|---|
| Kontakter på listen | 190 | 100 % |
| Aktive (status 1) | 188 | 99 % |
| Bounced (hård bounce på velkomstmail) | 2 | 1 % |
| Tilmeldt efter lanceringen (fra midnat 23/12) | 179 | 94 % |
| Tilmeldt før lanceringen (test/tidlige, 23/11–22/12) | 11 | 6 % |
| Har telefonnummer | 162 | 85 % |
| Registreret SMS-samtykke | 0 | 0 % |
| Kontakten fandtes allerede i AC før 22/12 | 124 | 65 % |
| Helt nye kontakter i AC | 66 | 35 % |

## 1. Hvornår blev folk tilmeldt (listens tilmeldingsdato, sdate)

Pr. dag:

| Dato | Tilmeldinger |
|---|---|
| 23/11–13/12 (før lanceringen) | 8 |
| 22/12 (kl. 14–16, før videoen) | 3 |
| 23/12 (hele døgnet) | 154 |
| 24/12 (00:00–10:10) | 25 |

23/12 i 6-timers blokke:

| Tidsrum 23/12 | Tilmeldinger |
|---|---|
| 00–06 | 23 (9 i den første time efter videoen) |
| 06–12 | 58 (top kl. 06–09: 12–15 i timen) |
| 12–18 | 10 (stille eftermiddag) |
| 18–24 | 63 (top kl. 20–21: **23 på én time**) |

Milepæle: nr. 50 kl. 07:42 den 23/12, nr. 100 kl. 20:12 den 23/12, nr. 150 kl. 23:35 den 23/12.

Toppen kl. 20 den 23/12 hænger ikke sammen med nogen mail i ActiveCampaign (der blev ikke sendt nogen kampagne på det tidspunkt). Årsagen kan ikke ses i de data, jeg har haft adgang til. Det kan fx være et opslag, en deling, en annonce eller en SMS uden for AC. Det er ikke undersøgt.

Time-for-time-tal ligger i `/tmp/claude-0/s/100055631771/scratchpad/ac-founding/tilmeldinger_pr_time_dk.csv` (rådata i samme mappe).

## 2. Hvor kom de fra

- **Alle 190 kom via AC-formular 133 "Re-Former – Founding member"** (kilde = formular-opt-in). Formularen sætter tagget "Re-Former: Founding member".
- **0 kom via Facebook-lynformular/Zapier** (det ville vise sig som API-kilde). Hvis der kører lynformularer, lander de ikke på denne liste.
- Formularen har 205 indsendelser mod 190 kontakter på listen. Det svarer til cirka 15 gentagne indsendelser.
- Formularen har felterne Navn, E-mail og Telefon (valgfrit). **Der er intet felt til SMS-samtykke.**
- Teknisk detalje: 42 tilmeldinger har IP 127.0.0.1. Formularen er altså indsendt via en server/proxy (sandsynligvis indlejringen på hjemmesiden) og ikke direkte fra brugerens browser. Det betyder ikke, at de er falske, men IP-adressen kan ikke bruges til at skelne kilder.
- 4 tilmeldinger har en intern firmadomæne-adresse og er sandsynligvis interne tests.

## 3. Eksisterende ProRepubliQ-medlemmer

Match på e-mail (hashet, sammenlignet med `flexybox.Customers`). Flexybox-tabellen indeholder **intet telefonnummer**, så der er ikke matchet på telefon.

| | Antal | Andel af 190 |
|---|---|---|
| Findes som kunde i Flexybox | 102 | 54 % |
| Har nogensinde haft et medlemskab | 89 | 47 % |
| **Aktivt medlem nu (Flexybox' eget flag HasActiveMembership)** | **76** | **40 %** |
| Alternativ regel: medlemskab uden opsigelse eller med opsigelse i fremtiden | 63 | 33 % |
| Streng regel: startet, ikke opsagt og ikke udløbet | 42 | 22 % |

Hovedtallet er 76 (40 %). Det følger Flexybox' eget aktiv-flag, som i hele databasen stemmer 1:1 med `IsActive` (433 aktive kunder i alt). De andre definitioner er vist for gennemsigtighedens skyld.
Altså: **cirka 4 ud af 10 på listen er nuværende ProRepubliQ-medlemmer, og cirka 46 % (88) er ikke kendt som kunder i Flexybox overhovedet** (målt på e-mail; nogle kan være kunder med en anden e-mail).

## 4. Telefon og SMS

- 162 af 190 (85 %) har opgivet telefonnummer, selvom feltet er valgfrit.
- Feltet `sms_consent` er 0 eller tomt for alle 190. **Ingen har givet registreret SMS-samtykke i AC**, fordi formularen ikke spørger om det.

## 5. Tempo og prognose

**Det flader tydeligt ud.** I samme tidsrum (00:00–10:20) kom der 75 tilmeldinger den 23/12 og 25 den 24/12. Det er en tredjedel af tempoet. De seneste 6 timer har givet 20 tilmeldinger (cirka 3 i timen).

Prognose for de næste 7 dage (24/12 kl. 10:20 til 31/12). Der er kun ca. 1½ døgns data, og juleaften/julen påvirker sandsynligvis adfærden. Tallene er derfor regneeksempler, ikke løfter:

| Scenarie | Forudsætning | Ekstra tilmeldinger | Listen ender på ca. |
|---|---|---|---|
| A – fortsat aftagende | Hvert døgn giver 1/3 af det foregående (samme fald som fra 23/12 til 24/12) | ca. +50 | ca. 240 |
| B – stabilt tempo (loft) | Tempoet fra 24/12 morgen (ca. 59/døgn) holder hele ugen uden fald | ca. +410 | ca. 600 |

Scenarie A er det, de faktiske data peger på, hvis der ikke kommer nye skub. Scenarie B er et teoretisk loft og forudsætter nye skub. Toppen kl. 20 den 23/12 (63 på 6 timer) viser, at et nyt skub kan give et nyt hop i tilmeldingerne.

## Velkomstmailen (automation 415)

"Du er blandt de første til RE·FORMER": sendt til 185, 83 unikke åbninger (ca. 45 %), 2 klik, 2 hårde bounces, 0 afmeldinger.

## Ikke fundet / forbehold

- Årsagen til toppen kl. 20 den 23/12 kan ikke ses i AC.
- Der er ikke matchet på telefon, fordi Flexybox-tabellen ikke har telefonnumre.
- Facebook-lynformular-leads (hvis de findes) er ikke på liste 48 og indgår ikke her.
