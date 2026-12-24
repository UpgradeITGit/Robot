# "Få din veninde med" – sådan virker det (RE·FORMER)

Status 24/12-2026: Felterne i ActiveCampaign er oprettet. Resten er klar som udkast og venter på Johns go.

## Kort fortalt
1. Hver tilmeldt får sit **personlige link**: `https://re-former.dk/?ref=ID` (ID = kontaktens ID i ActiveCampaign).
2. Hun sender linket til en veninde (SMS, Messenger, mail – hun bestemmer selv).
3. Veninden skriver sig op via linket → formularen gemmer ID'et i det skjulte felt **"Re-Former: Henvist af"**.
4. Ved lodtrækningen tæller scriptet `lodtraekning/lodtraekning.py`: begge får +1 lod (højst 3 ekstra pr. person).
5. Ingen ekstra lodder for at dele, tagge eller like – kun når veninden selv skriver sig op (Metas regler).

## Hvad er lavet i ActiveCampaign (24/12)
- Felt **221 "Re-Former: Henvist af"** (skjult, %REFORMER_HENVIST_AF%), knyttet til liste 48.
- Felt **222 "Re-Former: Samtykke"** (afkrydsning), knyttet til liste 48. Mangler sine 2 valgmuligheder (Mail / SMS) – kræver Johns ja.
- Intet er sendt, og formular 133 på re-former.dk er ikke ændret endnu.

## Det mangler (i rækkefølge)
1. **Valgmuligheder i samtykkefeltet:** "Ja tak, nyheder på mail" og "Ja tak, nyheder på SMS" (ikke sat på forhånd, frivillige).
2. **Formular 133** (AC → Websites → Forms → "Re-Former – Founding member"):
   - Tilføj felt "Re-Former: Henvist af" (skjult) og "Re-Former: Samtykke".
   - Knaptekst: **Skriv mig op – gratis**
   - Takketekst: **Du er med i puljen! Tjek din mail – der ligger dit personlige veninde-link. I får begge et ekstra lod.**
3. **Linket skal fylde det skjulte felt.** Læg dette lille script på re-former.dk lige efter formularens embed-kode
   (erstat 221 hvis feltets navn i formularen er et andet – tjek med "Inspicér" på feltet):
   ```html
   <script>
   (function(){
     var ref = new URLSearchParams(location.search).get('ref');
     if(!ref || !/^\d{1,9}$/.test(ref)) return;
     try{ localStorage.setItem('rf_ref', ref); }catch(e){}
     var t = setInterval(function(){
       var f = document.querySelector('._form_133 input[name="field[221]"]');
       if(f){ f.value = ref; clearInterval(t); }
     }, 300);
     setTimeout(function(){ clearInterval(t); }, 15000);
   })();
   </script>
   ```
   Test: åbn `re-former.dk/?ref=TESTID`, tilmeld en testadresse, tjek at feltet "Henvist af" står på kontakten.
4. **Velkomstmailen (automation 415)** får en boks med veninde-linket (tekst nedenfor) – så får alle nye linket automatisk.
5. **Mail til de ca. 190 allerede tilmeldte** med deres link (tekst nedenfor). Sendes først når 1–4 er testet.
6. **Måling:** ugentligt tal for antal tilmeldte med "Henvist af" udfyldt.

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
