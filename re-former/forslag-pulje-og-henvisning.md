# RE·FORMER – forslag: founding-puljen + "tag en veninde"

Udkast 24/12-2026. Intet er udgivet, sendt eller ændret i nogen systemer. Kun til Johns godkendelse.

---

## 0. To ting jeg fandt, som skal på plads først

- **Den formular, folk skriver sig op i nu** (ActiveCampaign "Re-Former – Founding member", formular 133, liste 48):
  - Den har kun navn, e-mail og telefon (valgfri). **Der er ingen samtykke-afkrydsning til mails eller SMS** og ingen tekst om, hvad man siger ja til. Se afsnit 3d. Det skal rettes, før der kommer flere hundrede på.
  - Tak-teksten siger "Tak! Du er nu på listen som founding member." Med puljen er det ikke længere helt sandt: man er med i puljen, ikke sikret en plads. Det skal omformuleres (forslag i afsnit 4).
  - Formularen har ifølge AC 205 indsendelser og 154 kontakter. Det tal stemmer ikke med de ca. 190 (der kan være flere kilder, eller nogen har skrevet sig op to gange). Tjek, hvilket tal der er det rigtige, før der står et tal noget sted.
- **Der findes også en formular 134 "Reserver founding member-plads"** med teksten "Din plads er reserveret". Den har 0 indsendelser. Den må ikke bruges, for med puljen er ingen plads reserveret.
- **marketingplan.md (21/12) siger "Kun 200 – først til mølle" og "[ANTAL] af 200 tilbage".** Det passer ikke med puljen og skal skrives om, hvis du vælger model A eller C nedenfor. "Først til mølle" er netop det, der får sene folk til at tro, at det ikke kan betale sig.

---

## 1. Tre modeller for at fordele de 200 pladser

### Model A – Lodtrækning om rækkefølgen ("alle har samme chance")
- Når salget åbner, trækkes der lod om rækkefølgen blandt alle i puljen.
- De første 200, der trækkes, får en personlig købsadgang i fx 48 timer.
- Pladser, der ikke bliver købt, går videre til de næste, der er trukket, i bølger, til alle 200 er solgt.
- Fordele:
  - **Det er ligegyldigt, hvornår man skrev sig op.** Nummer 450 har samme chance som nummer 3. Det er præcis det, du vil have: ingen grund til at holde sig væk, fordi "der står mange foran".
  - Puljen kan vokse uden at gøre nogen mindre glade. Det er et ærligt argument: "Jo flere vi er, jo mere fest – alle har samme chance."
  - Ekstra lodder for en veninde passer ind (afsnit 2).
  - Ingen server, der bryder ned i et "salgs-rush".
- Ulemper:
  - De allerførste, der skrev sig op inden for det første døgn, kan føle sig snydt for et forspring. Løsning: giv alle, der var med før en bestemt (allerede passeret) dag, ét ekstra lod som tak. Sig det åbent.
  - Det er en lodtrækning, og så gælder reglerne i afsnit 3a (gratis spil og muligvis afgift). Det kan godt lade sig gøre, men skal gøres rigtigt.
  - Det kræver lidt praktisk arbejde: en trækning (fx tilfældig sortering i Excel med vidne/dokumentation), og mails i bølger.

### Model B – Eksklusivt købsvindue for hele puljen (først til mølle inde i puljen)
- Alle i puljen får adgang til at købe i X timer, før det åbner for alle andre. Først til mølle inden for vinduet.
- Fordele:
  - Simpelt. Ingen lodtrækning, så ingen spillelov.
  - Ærligt og let at forklare.
- Ulemper:
  - **Med 500+ i puljen og 200 pladser bliver det et ræs om minutter.** Den, der sidder på et nattehold eller har børn i badet, taber. Det føles ikke som en chance.
  - Det løser ikke dit hovedproblem: folk regner ud, at mange står klar, og at det kun er de hurtigste, der får plads.
  - Henvisninger kan ikke belønnes med en bedre chance (kun med fx en anden præmie).

### Model C – Garanteret plads til nogle, lodtrækning om resten
- Fx: de første X tilmeldte eller de nuværende Pro-medlemmer får en sikker plads, resten trækkes der lod om.
- Fordele:
  - Belønner tidlig opbakning og eksisterende medlemmer.
- Ulemper:
  - Jo flere garanterede pladser, jo dårligere chance for nye. Det modarbejder målet om 500+.
  - Mere at forklare. Lettere at misforstå.

### Min vurdering er …
- **Model A (lodtrækning om rækkefølgen), med ét ekstra "tak-lod" til dem, der skrev sig op tidligt, og ét ekstra lod pr. veninde, der skriver sig op.**
- Det er den eneste model, hvor "alle der er skrevet op har en reel chance" er sandt, uanset hvor mange der kommer på. Og det fjerner frygten for at stå bagerst i køen.
- Sæt et loft over ekstra lodder (fx højst 3 pr. person), så det ikke bliver de mest aktive på Facebook, der vinder alt. Det er også mere fair.
- Lodtrækningen om de andre præmier (1 måned gratis reformer) kører som en almindelig, gratis konkurrence ved siden af, blandt alle i puljen.
- Spørg en revisor eller advokat, før det skrives ind i betingelserne. Se afsnit 3 for det, jeg er i tvivl om.

---

## 2. "Tag en veninde"-mekanik

### Idé
- Reformer er noget, man gør sammen. Vinklen: **"Træn sammen. Skriv jer op sammen."**
- Når en veninde skriver sig op via dit link, får I begge ét ekstra lod i puljen (højst 3 ekstra lodder pr. person).
- Valgfri ekstra: **"makkerpar"**. Bliver én af jer trukket, må I begge købe. Det er stærkt for budskabet, men tæl efter: hver makker bruger en af de 200 pladser. Det skal stå tydeligt i betingelserne.

### Hvad vi IKKE skal gøre
- **Ikke belønne for at dele, like eller tagge på Facebook/Instagram.** Ekstra lod gives kun, når en veninde selv skriver sig op. Se afsnit 3b.
- **Ikke "skriv din venindes e-mail, så skriver vi til hende".** Det kan ramme spamforbuddet (afsnit 3d). Det er kvinden selv, der sender linket til sin veninde (SMS, Messenger, WhatsApp, mail).

### Sådan kan det måles teknisk (forslag, ikke sat op)
- **Personligt link:** fx `re-former.dk/founding?ref=12345`, hvor 12345 er kontaktens ID i ActiveCampaign.
  - Formularen får et skjult felt "Henvist af", som udfyldes fra linket.
  - Jeg er ikke sikker på, hvordan ActiveCampaigns indlejrede formular udfylder et skjult felt fra adresselinjen. Det skal testes eller løses med et lille script på re-former.dk, før det bruges.
  - I tak-mailen og på tak-skærmen vises den enkeltes personlige link (via et AC-flettefelt).
- **Fallback-felt i formularen:** "Hvem inviterede dig? (valgfrit, navn eller e-mail)". Det fanger dem, der ikke brugte linket. Det skal tjekkes manuelt.
- **Optælling:** en automatisering i AC, der ved ny tilmelding med "Henvist af" lægger 1 til et talfelt "Ekstra lodder" hos begge (højst 3) og sætter et tag. Det skal laves som et udkast og godkendes, før det tændes.
- **Snyd:** tæl kun unikke e-mails og telefonnumre. Forbehold i betingelserne: "Falske eller dobbelte tilmeldinger tæller ikke."
- **Rapport:** antal tilmeldte, antal via henvisning, top-henvisere. Det kan lægges ind i den daglige founding-optælling (kun læsning).

---

## 3. Danske regler – hvad jeg fandt (og hvor jeg er i tvivl)

Note: Jeg kunne ikke åbne retsinformation.dk, forbrugerombudsmanden.dk eller facebook.com direkte fra denne session (de er blokeret i netværket). Alt herunder er fra søgeresultater, der gengiver kilderne. **Læs selve kilden eller spørg en rådgiver, før noget bliver endeligt.**

### a) Gratis lodtrækning / konkurrence (spilleloven og afgift)
- Et spil kræver ikke tilladelse fra Spillemyndigheden, hvis man ikke skal betale for at deltage. Det kaldes spil uden indsats. [tax.dk, Juridisk Vejledning E.A.9.12](https://tax.dk/jv/ea/E_A_9_12.htm)
- For at være "spil uden indsats" skal tre ting være opfyldt: ingen indsats, et element af tilfældighed og offentlig adgang (fx tæller spil kun for medlemmer af en klub ikke med). [tax.dk E.A.9.12](https://tax.dk/jv-2024-2/ea/E_A_9_12.htm)
- Hvis deltagelse kræver et køb, kan købet tælle som indsats, og så kan der kræves tilladelse. [tax.dk E.A.9.12](https://tax.dk/jv-2024-2/ea/E_A_9_12.htm)
  - **Altså: det skal være gratis at komme i puljen og få lodder. Intet køb, ingen gebyrer.** Det passer med jeres model.
- Afgift: Er gevinsterne varer/ydelser med en handelsværdi over 750 kr. (eller kontanter over 200 kr.), skal virksomheden registreres og betale gevinstafgift på 17,5 %. Under grænsen er der ingen registrering eller afgift. [skat.dk – Afgifter når din virksomhed udbyder spil](https://skat.dk/erhverv/afgifter-paa-varer-og-ydelser-punktafgifter/spil-lotteri-og-konkurrencer/afgifter-naar-din-virksomhed-udbyder-spil)
- **Det er jeg i tvivl om:**
  - Er "1 måned gratis reformer" over eller under 750 kr. i handelsværdi? Det afhænger af normalprisen for én måned. Den er ikke offentlig endnu. Tjek det.
  - Grænsen gælder vist pr. gevinst, men det står ikke klart i søgeresultatet. Spørg revisor.
  - **Er en founding-plads (retten til at købe til en skarp pris) en "gevinst"?** Hvis lodtrækningen afgør, hvem der må købe til rabat, kan det måske ses som en gevinst med en værdi (rabatten). Jeg fandt ingen kilde, der svarer på det. **Spørg revisor/advokat, før model A sættes i gang.** Model B undgår spørgsmålet helt, men løser ikke dit hovedproblem.
  - Markedsføringsloven havde tidligere et forbud mod lodtrækninger med købskrav (§ 11). Det blev nævnt ved en lovændring i 2010. [ft.dk L160 (2010-11)](https://www.ft.dk/ripdf/samling/20101/lovforslag/l160/20101_l160_som_fremsat.pdf). Jeg har ikke tjekket den nuværende tekst. Det er ikke afgørende her, da deltagelse er gratis.

### b) Facebook/Meta – konkurrencer på sider og i annoncer
- Personlige tidslinjer og venneforbindelser må ikke bruges til at afvikle konkurrencer. "Del på din tidslinje for at deltage" og "del på en vens tidslinje for ekstra lodder" er nævnt som eksempler på, hvad man ikke må. [Arkiveret kopi af Facebook Pages Terms (2016)](https://web-wp.archive.org/web/20160712090515/https:/www.facebook.com/page_guidelines.php) og [tysk kopi af Metas regler for sider, 2022 (PDF)](https://bibliothek.stadt-brandenburg.de/fileadmin/pdf/00/Datenschutz/Meta-Richtlinien_f%C3%BCr_Seiten_Gruppen_und_Veranstalltungen_Facebook_Stand_21.06.2022.pdf)
- Virksomheder må gerne afvikle konkurrencer på deres egen side. [Social Media Today](https://www.socialmediatoday.com/content/facebook-updates-page-guidelines-promotions)
- Ifølge guides må man gerne bede folk dele, men delingen må ikke være en betingelse for at være med og må ikke give noget. [AgoraPulse](https://www.agorapulse.com/blog/facebook-contests-and-promotions/things-to-consider-before-running-a-promotion-on-your-facebook-timeline.md)
- Den, der laver konkurrencen, skal have betingelser, en frigørelse af Meta for ansvar og en tekst om, at Meta ikke står bag. Det er gengivet af en tredjepart. [ShortStack](https://www.shortstack.com/help/facebook-promotion-guidelines/)
- Annoncer skal følge Metas annonceregler og lokal lovgivning. [Meta Advertising Standards](https://transparency.meta.com/policies/ad-standards/)
- **Det betyder for os:**
  - Ekstra lod gives KUN for en veninde, der selv skriver sig op. Aldrig for deling, tag, like eller kommentar.
  - På siden og i annoncer: "Skriv dig op – det er gratis at være med" plus et link til betingelserne. Linjen "Konkurrencen er ikke sponsoreret af eller tilknyttet Meta/Facebook/Instagram" skal stå i betingelserne.
- **Det er jeg i tvivl om:** Jeg har ikke kunnet læse Metas nuværende tekst direkte. Kilderne er fra 2016 og 2022 samt tredjepart. Hvis en veninde selv lægger sit personlige link på sin tidslinje, og andre skriver sig op via det, er det en gråzone. Jeg tror, det holder, fordi belønningen er for tilmeldingen og ikke for opslaget, men det er ikke bekræftet. Formuler det altid som "send linket til en veninde", ikke "del".

### c) Markedsføringsloven – knaphed og "kun 200"
- Det er altid forbudt (bilag 1, punkt 7) at sige, at et produkt kun er til rådighed i meget kort tid, hvis det ikke er sandt, for at presse folk til at beslutte sig hurtigt. [DI om prismarkedsføring](https://www.danskindustri.dk/brancher/di-handel/radgivning/viden-om/prismarkedsforing/)
- En nedtælling, der nulstilles, eller et tilbud, der gælder længere end sagt, kan være vildledende (§ 5 og bilag 1, pkt. 7). [DI](https://www.danskindustri.dk/brancher/di-handel/radgivning/viden-om/prismarkedsforing/)
- I 2019 fik en virksomhed en bøde på 80.000 kr. for at blive ved med at forlænge en tidsbegrænset rabat. [Dansk Erhverv](https://www.danskerhverv.dk/presse-og-nyheder/nyheder/2019/oktober/vildledende-markedsforing-giver-bode-pa-80.000-kroner)
- Ved konkurrencer gælder oplysningspligten i § 9: betingelserne skal være klare og lette at finde. Det fremgår af lovbemærkningerne fra 2010. [ft.dk L160](https://www.ft.dk/ripdf/samling/20101/lovforslag/l160/20101_l160_som_fremsat.pdf)
- **Det betyder for os:**
  - "200 founding-pladser" skal være sandt. Der må ikke komme plads nr. 201 "fordi der var så mange". Der må heller ikke laves en "ny founding-runde" bagefter med den samme pris og det samme navn.
  - Skal influencer-pladser eller makkerpladser tælle med i de 200? Det skal være klart i betingelserne.
  - Ingen datoer, før de er sikre. Ingen "lukker snart", hvis det ikke gør det.
  - "X tilmeldt" må kun vises, hvis tallet er ægte og opdateret.
- **Det er jeg i tvivl om:** Jeg har ikke læst lovteksten på retsinformation.dk. Paragrafnumrene er fra DI's gengivelse.

### d) Samtykke til mails og SMS ved tilmelding
- Man må ikke sende markedsføring på mail eller SMS uden samtykke (spamforbuddet, markedsføringslovens § 10, stk. 1). [Forbrugerombudsmandens spamvejledning, opdateret 2021 (PDF)](https://forbrugerombudsmanden.dk/media/bjajzdv1/vejledning-om-spamforbuddet-2021-a.pdf)
- Samtykket skal kunne trækkes tilbage når som helst, let og gratis. [samme](https://forbrugerombudsmanden.dk/media/bjajzdv1/vejledning-om-spamforbuddet-2021-a.pdf)
- Man må godt bruge en konkurrence til at få samtykke, men det skal være tydeligt for forbrugeren, at der gives samtykke. Det er ikke nok at henvise til betingelserne via et link. Samtykket skal sige, hvilke kanaler det gælder (mail, SMS osv.). [Forbrugerombudsmandens vejledning om konkurrencer og samtykke, 2021 (PDF)](https://forbrugerombudsmanden.dk/media/nx3p3gaf/vejledning-om-brug-af-konk-mv-til-indhentelse-af-samtykke.pdf) og [Dansk Erhverv om den opdaterede vejledning](https://www.danskerhverv.dk/presse-og-nyheder/nyheder/2021/juli/opdateret-vejledning-om-brug-af-konkurrencer-til-indhentelse-af-samtykker/)
- Ifølge vejledningen er det tvivlsomt, om noget gratis (fx deltagelse i en konkurrence) kan gøres betinget af samtykke til markedsføring. [samme PDF](https://forbrugerombudsmanden.dk/media/nx3p3gaf/vejledning-om-brug-af-konk-mv-til-indhentelse-af-samtykke.pdf)
- "Tip en ven"-funktioner er beskrevet i spamvejledningen og kan være omfattet af spamforbuddet. [Spamvejledning 2014 (PDF)](https://www.forbrug.dk/media/18177/3-forbrugerombudsmandens-spamvejledning-2014-med-indholdsfortegnelse-3.pdf)
- **Det betyder for os:**
  - Formularen skal have **to afkrydsninger, der ikke er sat på forhånd**:
    1. "Ja tak, send mig nyheder og tilbud fra RE·FORMER Studio på e-mail." (Afsender: RE·FORMER Studio / ProRepubliQ – det skal være den rigtige juridiske afsender.)
    2. "Ja tak, også på SMS."
  - Man skal kunne være med i puljen **uden** at sætte kryds. De, der ikke giver samtykke, får kun en besked, der hører til selve puljen: om de er trukket, og hvordan de køber. **Jeg er i tvivl om, hvor grænsen går mellem en "servicebesked" og markedsføring. Spørg en advokat.**
  - Link til betingelser og privatlivspolitik under knappen.
  - Afmeldingslink i hver mail. "STOP" i hver SMS.
  - Tip-en-ven: kvinden sender selv linket. Vi skriver ikke til venindens e-mail.
- **De ca. 190, der allerede står på listen:** de har skrevet sig op uden en samtykkeafkrydsning (formular 133). **Jeg er i tvivl om, hvad I må sende til dem.** Beskeder om selve founding-tilbuddet, som de har bedt om, er sandsynligvis i orden. Bredere nyhedsbreve er mere usikkert. Spørg en advokat. Et forsigtigt forslag: den næste mail til dem beder dem om at sætte kryds for samtykke og sende linket til en veninde i samme omgang.

---

## 4. Korte tekster (udkast – til godkendelse)

Ultrakorte, ingen datoer, ingen tal, der ikke er ægte.

### Formular – overskrift
- **"Vær med i puljen"**
- Under: "200 founding-pladser. Alle i puljen har samme chance."
- Knap: **"Skriv mig op – gratis"**
- Alternativer: "Din chance for en founding-plads" / "Skriv dig op. Det er gratis."

### Tak-skærm (erstatter "Du er nu på listen som founding member")
- **"Du er med i puljen 🎉"** (emoji kan fjernes)
- "Tag en veninde med. I får begge et ekstra lod."
- Knap: **"Send til en veninde"** (åbner SMS/Messenger/WhatsApp med dit personlige link)
- Lille tekst: "Højst 3 ekstra lodder. Se betingelser."
- Kort version: "Du er med! Træn sammen – send linket til en veninde."

### Påmindelse til dem, der allerede står på listen (mail/SMS – må ikke sendes før John giver grønt lys)
- SMS: **"Du er med i RE·FORMER-puljen. Send dit link til en veninde – I får begge et ekstra lod: [link]. Afmeld: STOP"**
- Mail, emne: **"Tag en veninde med i puljen"**
- Mail, tekst:
  - "Du er med i puljen til de 200 founding-pladser."
  - "Reformer er sjovere sammen. Send dit link til en veninde. Skriver hun sig op, får I begge et ekstra lod."
  - Knap: "Send mit link"
  - "Alle i puljen har samme chance – det betyder ikke noget, hvornår man skrev sig op."

### Billedtekster til annoncer/opslag (ultrakort, kan læses småt)
- "200 pladser. Alle har samme chance."
- "Skriv dig op. Tag en veninde."
- "Træn sammen. Skriv jer op sammen."
- "Gratis at være med."

---

## 5. Næste skridt (alt kræver Johns OK)
1. Vælg model (min anbefaling: A).
2. Spørg revisor/advokat om: founding-plads som gevinst, 750 kr.-grænsen for "1 md. gratis", og samtykke for de nuværende tilmeldte.
3. Ret formular 133: samtykkeafkrydsninger, ny tak-tekst, skjult felt "Henvist af" og "Hvem inviterede dig?". Brug ikke formular 134.
4. Skriv betingelser for puljen (gratis, hvordan der trækkes, loft på lodder, at Meta ikke står bag, hvad de 200 omfatter).
5. Skriv "først til mølle" ud af marketingplanen og udkastene, hvis model A vælges.
6. Først derefter: påmindelse til listen og annoncer – når John siger go.
