# "Få din veninde med" – sådan virker det (RE·FORMER)

Status 24/12-2026: Felterne i ActiveCampaign er oprettet. Resten er klar som udkast og venter på Johns go.

## Kort fortalt
1. Hver tilmeldt får sit **personlige link**: `https://re-former.dk/?ref=ID` (ID = kontaktens ID i ActiveCampaign).
2. Hun sender linket til en veninde (SMS, Messenger, mail – hun bestemmer selv).
3. Veninden skriver sig op via linket → formularen gemmer ID'et i det skjulte felt **"Re-Former: Henvist af"**.
4. Ved lodtrækningen tæller scriptet `lodtraekning/lodtraekning.py`: begge får +1 lod (højst 3 ekstra pr. person).
5. Ingen ekstra lodder for at dele, tagge eller like – kun når veninden selv skriver sig op (Metas regler).

## Hvad er lavet (24/12)
- **ActiveCampaign:** felter 221 "Henvist af", 222 "Samtykke" (Mail/SMS, frivilligt) og 223 "Min veninde-kode", alle knyttet til liste 48 og lagt på formular 133. Knaptekst "Skriv mig op – gratis", takketekst "Du er med i puljen!". Backup af den gamle formular: backup/ac-form-133-foer-2026-12-24.json.
- **Ny hjemmeside** (site/index.html, backup af den gamle i backup/):
  - Tekst: lodtrækning, "alle har samme chance", "Få din veninde med". "Skynd dig" er fjernet.
  - Samtykke er nu 2 frivillige afkrydsninger (mail/SMS) – man kan være med i puljen uden.
  - Linket `?ref=KODE` huskes og sendes med som "Henvist af".
  - Hver ny tilmeldt får sin egen kode og ser straks sit link med knapperne "Send til en veninde" (åbner telefonens del-menu/SMS) og "Kopiér link".
  - Testet lokalt i browser uden at sende noget til ActiveCampaign.
- **Lodtrækningsscriptet** matcher både kontakt-ID (links i mails) og veninde-koder (links fra hjemmesiden).

## Det mangler
1. **Upload site/index.html til Simply.com** (webhotellet for re-former.dk) – erstat den nuværende index.html. Kun den ene fil skal skiftes.
2. **Test live:** åbn re-former.dk/?ref=test1234 på mobilen, skriv dig op med en testadresse, og tjek i AC at "Henvist af" = test1234 og "Min veninde-kode" er udfyldt.
3. **Velkomstmailen (automation 415):** boks med veninde-link (tekst nedenfor).
4. **Mail til de ca. 190 allerede tilmeldte** med deres link (tekst nedenfor).
5. Tallet "190 er med i puljen" står fast i siden (SKREVET_OP) – ret det løbende.

## Tekster (udkast)

### Mail til de allerede tilmeldte
Emne: **Få din veninde med – I får begge et ekstra lod**

> Hej %FIRSTNAME%
>
> Tak fordi du er med i puljen til RE·FORMER Studio Haderslev.
> De 200 founding-pladser bliver fordelt ved lodtrækning blandt alle tilmeldte – alle har samme chance.
>
> **Vil du øge din chance?** Send dit personlige link til en veninde. Når hun skriver sig op via linket, får I begge et ekstra lod.
>
> **Dit link:** https://re-former.dk/?ref=%SUBSCRIBERID%
>
> Du kan højst få 3 ekstra lodder. Det er gratis at være med, og du forpligter dig ikke til noget.
>
> Reformer hver time 05–22 – når det passer dig, ikke når det passer ind i en holdplan.
>
> /John, RE·FORMER Studio Haderslev

(Tjek i AC at personaliseringen %SUBSCRIBERID% giver kontaktens ID i en testmail, før der sendes.)

### Boks i velkomstmailen
> **Få din veninde med:** Send dit link til en veninde – når hun skriver sig op, får I begge et ekstra lod i lodtrækningen.
> https://re-former.dk/?ref=%SUBSCRIBERID%

### SMS (kun til dem med SMS-samtykke)
> Få din veninde med til RE·FORMER: når hun skriver sig op via dit link, får I begge et ekstra lod. [LINK] /John

## Lodtrækningen
- Eksportér liste 48 som CSV (id, email, tilmeldt, henvist_af, status).
- Kør `python3 lodtraekning/lodtraekning.py liste48.csv "OFFENTLIG SEED-TEKST"`.
- Seed vælges åbent ved lodtrækningen (fx dato/klokkeslæt + vidne), så resultatet kan efterprøves.
- Bølge 1 = de første 200 i rækkefølgen, de får fx 48 timers købsadgang. Derefter bølge 2 osv.

## Åbne punkter
- Revisor: gevinstafgift (17,5 % ved præmier over 750 kr.) – gælder det "1 md. gratis" og/eller selve retten til en founding-plads?
- Må der sendes veninde-mail til de 190, som skrev sig op uden særskilt samtykke? Min vurdering er, at en mail om deres egen plads i puljen ligger tæt på det, de bad om, men det er ikke sikkert – tjek med advokat/revisor hvis du er i tvivl.

## Status 24/12 kl. ca. 11:30 – sendt og rettet

- **Mail til alle tilmeldte (liste 48) er sendt:** kampagne 717 "Re-Former: Få din veninde med (24/12)", besked 857.
  - Afsender: RE·FORMER Studio Haderslev <haderslev@re-former.dk>, svar til samme adresse.
  - Leveret: 192 af 192.
  - Personligt link: `https://re-former.dk/?ref=%SUBSCRIBERID%` (kontakt-ID). Testet i preview: rendrede som `?ref=2662` for en rigtig kontakt.
- **Velkomstmailen (automation 415, kampagne 710) er rettet:**
  - "Kun 200 founding members" → "Du er med i puljen" + lodtræknings-tekst.
  - Ny sektion "Få din veninde med" med knap og grå linje "Eller kopiér dit link: …?ref=%SUBSCRIBERID%" (begge rettet 24/12 kl. 12:30).
  - "kl. 5" → "kl. 05".
- **Lodtrækning:** `lodtraekning.py` matcher `ref` mod både kontakt-ID og `min_kode` (fra hjemmesidens del-knap). Begge slags links tæller.
