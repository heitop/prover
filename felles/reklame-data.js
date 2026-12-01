/* ==========================================================
   REKLAME – felles fagstoff for reklame.html (øving) og reklamebyraa.html (lag din egen reklame).
   Norsk 8. trinn. Bygger på lærerens presentasjon (formål, kommunikasjon, uttrykksformer, AIDA,
   verkemiddel, skjult reklame, produktplassering, markedsføringsloven, etos/patos/logos).
   Spillet er på bokmål; nynorske former (avsendar, verkemiddel, samspel …) godtas i skriveoppgaver.
   Alle firmaer, produkter og personer er oppdiktet.
   ========================================================== */
window.REK = (function () {

  /* ---------- Dette må du kunne (fra læreren) ---------- */
  const MAAL = [
    { id: "uttrykk", t: "Uttrykksformer og samspill", ikon: "🎨", tekst: "Hvilke uttrykksformer kan en reklame bestå av, og hvordan virker de sammen? (bilde, farger, logo, skrift, tekst, lyd)", ov: [["lyn:uttrykk", "⚡ Lynkurs"], ["passer", "🎯 Passer det?"]] },
    { id: "avsender", t: "Uttrykksformene passer til avsenderen", ikon: "🏢", tekst: "Hvordan passer uttrykksformene til avsenderen av reklamen?", ov: [["lyn:kommunikasjon", "⚡ Lynkurs"], ["passer", "🎯 Passer det?"], ["analyse", "🔎 Analyser"]] },
    { id: "virk", t: "Virkemidler og effekten deres", ikon: "🪄", tekst: "Hvilke virkemidler kan en reklame spille på, og hvilken effekt har de? (humor, slagord, frykt, følelser, status, familie og fellesskap, kjendiser, språk)", ov: [["lyn:virkemidler", "⚡ Lynkurs"], ["virkKort", "🃏 Kortene"], ["virkQ", "🪄 Hvilket virkemiddel?"]] },
    { id: "appell", t: "Etos, patos og logos", ikon: "🏛️", tekst: "Du må kjenne de tre retoriske appellformene.", ov: [["lyn:retorikk", "⚡ Lynkurs"], ["appellKort", "🏛️ Kortene"], ["appellQ", "🎯 Etos, patos eller logos?"]] },
    { id: "forklar", t: "Forklar hvordan en reklame spiller på appellformene", ikon: "🗣️", tekst: "Du må kunne forklare hvordan en reklame spiller på etos, patos og/eller logos – og på hvilken måte.", ov: [["svarmal", "📝 Slik svarer du"], ["analyse", "🔎 Analyser"]] },
    { id: "sammen", t: "Hvordan alt henger sammen", ikon: "🔗", tekst: "Forklar kort hvordan uttrykksformer, virkemidler og retorikk henger sammen.", ov: [["lyn:sammen", "⚡ Lynkurs"], ["svarmal", "📝 Slik svarer du"]] },
    { id: "omgrep", t: "Omgrepene", ikon: "📚", tekst: "AIDA-prinsippet, avsender, mottaker, målgruppe, samspill, skjult reklame og produktplassering.", ov: [["lyn:aida", "⚡ AIDA"], ["lyn:skjult", "⚡ Skjult reklame"], ["koble", "🧩 Koble"]] },
  ];

  /* ---------- Omgrep ---------- */
  const OMGREP = [
    { o: "Reklame", d: "En tekst som vil få oss til å kjøpe noe eller mene noe", ex: "Ordet kommer fra latin og betyr «å rope ut»." },
    { o: "Formål", d: "Det reklamen vil oppnå – meningen med den", ex: "Formålet er ofte å få deg til å kjøpe noe." },
    { o: "Informere", d: "Å gi folk kunnskap og fakta", ex: "En plakat om når biblioteket har åpent informerer." },
    { o: "Overtale", d: "Å få noen til å mene eller gjøre noe", ex: "De fleste reklamer vil overtale deg til å kjøpe." },
    { o: "Avsender", d: "Den som står bak reklamen – firmaet eller organisasjonen", alt: ["avsendar"], ex: "I en reklame for Lyn-sko er Lyn Sport avsenderen." },
    { o: "Mottaker", d: "Den som ser, hører eller leser reklamen", alt: ["mottakar"], ex: "Du er mottaker når du ser en reklame på TikTok." },
    { o: "Målgruppe", d: "Gruppen reklamen er laget for, f.eks. etter alder, kjønn og interesser", ex: "Målgruppa for et nytt dataspill kan være gamere fra 13 til 25 år." },
    { o: "Budskap", d: "Det reklamen vil si til oss", alt: ["bodskap", "bodskapen", "budskapet"], ex: "Budskapet kan være: «Med denne skoen blir du raskere.»" },
    { o: "Kanal", d: "Der reklamen blir vist, f.eks. TV, Instagram, radio eller plakat", ex: "Avsender → budskap → mottaker, gjennom en kanal." },
    { o: "Sammensatt tekst", d: "En tekst med flere uttrykksformer, f.eks. bilde, skrift og lyd", alt: ["multimodal tekst", "samansett tekst", "samansatt tekst"], ex: "Reklame er nesten alltid en sammensatt (multimodal) tekst." },
    { o: "Uttrykksform", d: "Måten noe blir uttrykt på: bilde, farge, logo, skrift, tekst, lyd, video", alt: ["uttrykksformer", "uttrykksformar"], ex: "Farger og skrift er uttrykksformer." },
    { o: "Samspill", d: "Når uttrykksformene virker sammen og forsterker det samme budskapet", alt: ["samspel"], ex: "Varme farger + bilde av kakao + ordet «kos» = samspill." },
    { o: "Logo", d: "Merket eller symbolet til firmaet, så vi kjenner det igjen", ex: "Vi kjenner igjen merket før vi rekker å lese navnet." },
    { o: "Slagord", d: "En kort, fengende setning som vi husker", ex: "«Bakt med kjærlighet – hver morgen.»" },
    { o: "Virkemiddel", d: "Et triks reklamen bruker for å påvirke oss, f.eks. humor, frykt eller status", alt: ["verkemiddel", "virkemidler", "verkemidlar"], ex: "Humor er et virkemiddel: vi ler og husker produktet." },
    { o: "AIDA", d: "Oppskrift på reklame: Attention, Interest, Desire, Action", alt: ["aida-prinsippet", "aidaprinsippet", "aida prinsippet"], ex: "Over 100 år gammel amerikansk salgsmodell." },
    { o: "Retorikk", d: "Læren om hvordan man kan overbevise andre", ex: "De tre appellformene er etos, patos og logos." },
    { o: "Etos", d: "Appellform som bygger troverdighet: hvem som sier det", ex: "En tannlege anbefaler tannkremen." },
    { o: "Patos", d: "Appellform som spiller på følelser", ex: "En søt hundevalp som ser trist ut." },
    { o: "Logos", d: "Appellform som spiller på fornuft: fakta, tall og argumenter", ex: "«Batteriet varer i 3 døgn.»" },
    { o: "Skjult reklame", d: "Reklame som ikke er merket som reklame – det er forbudt", ex: "En youtuber får betalt, men sier ikke at det er reklame." },
    { o: "Produktplassering", d: "Et produkt vises med vilje i en film, TV-serie, et spill eller en video", ex: "Alle deltakerne i et TV-program har jakker fra samme merke." },
    { o: "Influencer", d: "En person på sosiale medier som påvirker følgerne sine", alt: ["påvirker"], ex: "Influencere må merke betalte innlegg med «reklame»." },
    { o: "Markedsføringsloven", d: "Loven som beskytter oss mot ulovlig reklame", alt: ["marknadsføringslova", "markedsforingsloven"], ex: "Ikke skjult reklame, ikke løgn, ikke alkohol og tobakk, ikke rettet direkte mot barn." },
    { o: "Propaganda", d: "Ensidig informasjon som skal påvirke hva folk mener og føler", ex: "Brukes ofte i politikk og i krig." },
    { o: "Direkte tiltale", d: "Når reklamen snakker rett til deg med «du» eller «dere»", ex: "«Er DU klar?»" },
  ];

  /* ---------- Virkemidler (verkemiddel) ---------- */
  const VIRKEMIDLER = [
    { id: "humor", navn: "Humor", ikon: "😂", hva: "Reklamen er morsom.", effekt: "Vi ler og husker produktet.", eks: "En hund prøver å stjele pølser fra grillen." },
    { id: "frykt", navn: "Frykt", ikon: "😱", hva: "Reklamen viser noe vi er redde for.", effekt: "Produktet blir løsningen: kjøper du det, slipper du problemet.", eks: "«Gule tenner? Prøv Tannglans.»" },
    { id: "folelser", navn: "Følelser", ikon: "❤️", hva: "Reklamen viser drømmer, minner eller noe trivelig.", effekt: "Vi får lyst på noe vi drømmer om, eller en varm følelse.", eks: "Bestefar og barnebarnet fisker i solnedgangen." },
    { id: "status", navn: "Status", ikon: "👑", hva: "Det nyeste, dyreste og kuleste.", effekt: "Vi vil bli sett opp til og være vellykket.", eks: "«Den nyeste mobilen – bare for de få.»" },
    { id: "familie", navn: "Familie og fellesskap", ikon: "👨‍👩‍👧", hva: "Familie, venner og det å høre til.", effekt: "Vi kjenner oss igjen og stoler mer på reklamen.", eks: "Hele familien rundt middagsbordet." },
    { id: "kjendis", navn: "Kjendiser og helter", ikon: "⭐", hva: "En kjent person, helt eller antihelt bruker produktet.", effekt: "Vi vil ligne på dem og stoler på dem.", eks: "En kjent fotballspiller drikker sportsdrikken." },
    { id: "sprak", navn: "Språk og slagord", ikon: "💬", hva: "Språk som passer målgruppa: slagord, rim, slang, direkte tiltale, overdrivelse.", effekt: "Det føles som reklamen snakker til akkurat deg, og vi husker den.", eks: "«Er DU klar for årets råeste kamp?»" },
  ];

  /* ---------- Etos, patos, logos ---------- */
  const APPELL = [
    { id: "etos", navn: "Etos", ikon: "🧑‍⚕️", kort: "Troverdighet", hva: "Hvem sier det? Vi stoler på eksperter, kjente personer og firmaer med godt rykte.", tegn: ["Eksperter (lege, tannlege, trener)", "Kjendiser og idrettsstjerner", "«Siden 1920» – lang erfaring", "Godkjent, testvinner, prisvinner"], eks: "En tannlege i hvit frakk sier: «Jeg bruker den selv.»" },
    { id: "patos", navn: "Patos", ikon: "❤️", kort: "Følelser", hva: "Reklamen får oss til å føle noe: glede, tristhet, frykt, lengsel, latter.", tegn: ["Søte dyr og barn", "Musikk som gir stemning", "Drømmer og minner", "Frykt og humor"], eks: "En liten katt som har ventet på et hjem i 300 dager." },
    { id: "logos", navn: "Logos", ikon: "🧠", kort: "Fornuft", hva: "Fakta, tall og gode argumenter som gir mening.", tegn: ["Tall og prosent", "Pris og tilbud", "Hva produktet kan", "«Derfor bør du …»"], eks: "«Batteriet varer i 3 døgn og lader på 15 minutter.»" },
  ];

  /* ---------- AIDA ---------- */
  const AIDA = [
    { id: "A", navn: "Attention", no: "Oppmerksomhet", ikon: "👀", hva: "Fang blikket! Noe som får oss til å stoppe opp.", eks: "Stor overskrift, rart bilde, et spørsmål: «Raskere enn lynet?»" },
    { id: "I", navn: "Interest", no: "Interesse", ikon: "🤔", hva: "Gjør oss interessert. Fortell hva produktet er og kan.", eks: "«Bare 180 gram – den letteste skoen vi har laget.»" },
    { id: "D", navn: "Desire", no: "Ønske", ikon: "😍", hva: "Skap et ønske – vi må få lyst til å eie det.", eks: "«Vær den alle ser etter på skolen.»" },
    { id: "AC", navn: "Action", no: "Handling", ikon: "🛒", hva: "Få oss til å gjøre noe: kjøpe, laste ned, ringe.", eks: "«Kjøp nå – bare denne uka!»" },
  ];

  /* ---------- Lynkurs: korte bobler + sant/usant ---------- */
  const LYNKURS = [
    { id: "hva", t: "Hva er reklame?", ikon: "📢", bobler: [
      ["📢", "Reklame kommer fra latin. Det betyr «å rope ut»."],
      ["🛒", "Formålet: Få deg til å kjøpe en vare eller en tjeneste."],
      ["💡", "Reklame kan også selge en idé eller en sak, f.eks. «bruk sykkelhjelm»."],
      ["ℹ️", "To hovedgrupper: reklame som INFORMERER og reklame som OVERTALER."],
      ["📰", "Før: aviser, ukeblad og plakater."],
      ["📱", "Nå: sosiale medier, TV, YouTube og kino."],
      ["🍪", "Sosiale medier bruker data om hva du liker (cookies) og viser reklame laget for akkurat deg."],
    ], sjekk: [
      ["Ordet reklame betyr «å rope ut».", true, "Det kommer fra latin."],
      ["Reklame kan bare handle om ting du kan kjøpe.", false, "Reklame kan også selge idéer og saker."],
      ["De to hovedgruppene er å informere og å overtale.", true, "Noen reklamer informerer, de fleste overtaler."],
      ["Sosiale medier kan tilpasse reklamen til hver person.", true, "De bruker data (cookies) om hva du liker."],
    ] },
    { id: "kommunikasjon", t: "Avsender, mottaker, målgruppe", ikon: "📨", bobler: [
      ["🏢", "AVSENDER: Hvem sier noe? Firmaet eller organisasjonen bak reklamen."],
      ["💌", "BUDSKAP: Hva blir sagt? Det reklamen vil at du skal tenke."],
      ["🧍", "MOTTAKER: Til hvem blir det sagt? Den som ser reklamen."],
      ["🎯", "MÅLGRUPPE: Gruppen reklamen er laget for. Alder, kjønn, interesser."],
      ["📺", "KANAL: Hvor reklamen vises. TikTok for ungdom, avisa for eldre."],
      ["👔", "Reklamen må passe til avsenderen. En bank vil virke trygg. Et dataspill vil virke spennende."],
    ], sjekk: [
      ["Avsenderen er den som ser reklamen.", false, "Avsenderen står bak reklamen. Den som ser den, er mottakeren."],
      ["Målgruppa er gruppen reklamen er laget for.", true, "F.eks. ungdom 13–19 år som liker sport."],
      ["Budskapet er det reklamen vil si til oss.", true, "Avsender → budskap → mottaker."],
      ["En forsikring for familier bør helst reklamere på TikTok med neonfarger.", false, "Familier og voksne nås bedre på TV og Facebook, med rolige farger som gir trygghet."],
    ] },
    { id: "uttrykk", t: "Uttrykksformer og samspill", ikon: "🎨", bobler: [
      ["🧩", "Reklame er en SAMMENSATT tekst. Den har flere uttrykksformer."],
      ["🖼️", "Uttrykksformer: bilde, farger, logo, skrift, tekst, lyd og musikk, video."],
      ["🎨", "Farger sier noe. Blått = ro og trygghet. Rødt = fart og energi. Svart og gull = luksus."],
      ["🔤", "Skrift sier noe. Håndskrift = hjemmelaget. Fet skrift = kraft. Elegant skrift = luksus."],
      ["🎵", "Musikk lager stemning. Rolig piano, hard beat eller sår fiolin."],
      ["🤝", "SAMSPILL: Alle uttrykksformene sier det samme, og forsterker hverandre."],
      ["🏢", "Uttrykksformene må passe til avsenderen og målgruppa."],
    ], sjekk: [
      ["Farger og skrift er uttrykksformer.", true, "Bilde, farger, logo, skrift, tekst og lyd er uttrykksformer."],
      ["Samspill betyr at reklamen vises både på TV og radio.", false, "Samspill betyr at uttrykksformene virker sammen og forsterker budskapet."],
      ["Svart og gull gir ofte en følelse av luksus.", true, "Derfor bruker dyre merker ofte svart og gull."],
      ["Et barnebibliotek bør bruke blodrød, skummel skrift.", false, "Det passer ikke til avsenderen eller målgruppa."],
    ] },
    { id: "virkemidler", t: "Virkemidler", ikon: "🪄", bobler: [
      ["🪄", "Virkemidler er triks reklamen bruker for å påvirke oss."],
      ["😂", "HUMOR: Vi ler og husker produktet."],
      ["😱", "FRYKT: Du er redd for noe. Produktet redder deg."],
      ["❤️", "FØLELSER: Drømmer og trivelige minner gir lyst."],
      ["👑", "STATUS: Det nyeste og dyreste. Du blir kul."],
      ["👨‍👩‍👧", "FAMILIE OG FELLESSKAP: Vi kjenner oss igjen og vil høre til."],
      ["⭐", "KJENDISER, HELTER, ANTIHELTER: Vi vil ligne på dem."],
      ["💬", "SPRÅK: Slagord, rim, slang og «du». Språk som passer målgruppa."],
    ], sjekk: [
      ["Frykt-reklame viser et problem som produktet kan løse.", true, "F.eks. «Gule tenner?» – og så tannkremen."],
      ["Status handler om å være morsom.", false, "Status handler om å ha det nyeste og dyreste – å bli sett opp til."],
      ["En kjent fotballspiller som bruker skoene, er virkemiddelet kjendis.", true, "Vi vil ligne på dem."],
      ["Slagord og direkte tiltale hører til virkemiddelet språk.", true, "Språk som passer målgruppa."],
    ] },
    { id: "retorikk", t: "Etos, patos og logos", ikon: "🏛️", bobler: [
      ["🏛️", "Retorikk er kunsten å overbevise. Det finnes tre appellformer."],
      ["🧑‍⚕️", "ETOS = troverdighet. HVEM sier det? En ekspert, en kjendis, et kjent merke."],
      ["❤️", "PATOS = følelser. Glede, tristhet, frykt, latter."],
      ["🧠", "LOGOS = fornuft. Fakta, tall, pris og gode argumenter."],
      ["🦷", "«Tannlegen anbefaler den» → etos."],
      ["🐱", "«En katt som ser trist på deg» → patos."],
      ["🔋", "«Batteriet varer i 3 døgn» → logos."],
      ["🧩", "En reklame bruker ofte flere appellformer samtidig."],
    ], sjekk: [
      ["Patos handler om følelser.", true, "Patos spiller på hjertet."],
      ["Logos handler om hvem som sier det.", false, "Det er etos. Logos er fakta, tall og fornuft."],
      ["«Over 100 år med erfaring» er etos.", true, "Lang erfaring gir troverdighet."],
      ["«Bare 49 kroner – halv pris!» er logos.", true, "Pris og tall spiller på fornuften."],
      ["En reklame kan bare bruke én appellform.", false, "Den bruker ofte flere samtidig."],
    ] },
    { id: "aida", t: "AIDA-prinsippet", ikon: "🪜", bobler: [
      ["🪜", "AIDA er en oppskrift på reklame. Over 100 år gammel, fra USA."],
      ["👀", "A – ATTENTION: Fang blikket! Stor overskrift, rart bilde, et spørsmål."],
      ["🤔", "I – INTEREST: Gjør oss interessert. Hva er produktet? Hva kan det?"],
      ["😍", "D – DESIRE: Skap et ønske. Vi må få lyst til å ha det."],
      ["🛒", "A – ACTION: Få oss til å handle. «Kjøp nå!» «Last ned i dag!»"],
    ], sjekk: [
      ["AIDA står for Attention, Interest, Desire, Action.", true, "Oppmerksomhet, interesse, ønske, handling."],
      ["«Kjøp nå – bare i dag!» er Attention.", false, "Det er Action – oppfordringen til å gjøre noe."],
      ["Desire betyr å skape et ønske om å eie produktet.", true, "Vi skal få lyst på det."],
      ["AIDA er en ny modell fra sosiale medier.", false, "Den er over 100 år gammel."],
    ] },
    { id: "skjult", t: "Skjult reklame og loven", ikon: "🕵️", bobler: [
      ["🕵️", "SKJULT REKLAME: Reklame som ikke er merket som reklame. Det er forbudt."],
      ["🎬", "PRODUKTPLASSERING: Et produkt vises med vilje i en film, serie, et spill eller en video."],
      ["🧥", "Eksempel: Alle i et TV-program har jakker fra samme merke."],
      ["🤳", "INFLUENCERE får betalt for å vise fram produkter. Da må de skrive «reklame»."],
      ["⚖️", "MARKEDSFØRINGSLOVEN beskytter oss som forbrukere."],
      ["🚫", "Forbudt: skjult reklame, løgn og villedende reklame, alkohol- og tobakksreklame."],
      ["🧒", "Reklame skal ikke rettes direkte mot barn."],
      ["📣", "PROPAGANDA: Ensidig informasjon som skal styre hva folk mener."],
    ], sjekk: [
      ["Influencere må merke betalte innlegg med «reklame».", true, "Ellers er det skjult reklame."],
      ["Det er lov å reklamere for alkohol i Norge.", false, "Alkohol- og tobakksreklame er forbudt."],
      ["Produktplassering er når et produkt vises med vilje i f.eks. en TV-serie.", true, "F.eks. jakkene i et TV-program."],
      ["Reklame kan godt oppfordre barn direkte til å mase på foreldrene.", false, "Reklame skal ikke rettes direkte mot barn."],
    ] },
    { id: "sammen", t: "Hvordan alt henger sammen", ikon: "🔗", bobler: [
      ["🔗", "Tre lag: uttrykksformer, virkemidler og retorikk."],
      ["🎨", "1. UTTRYKKSFORMENE er det vi ser og hører: bilde, farge, skrift, lyd."],
      ["🪄", "2. VIRKEMIDLENE er trikset de brukes til: humor, frykt, status …"],
      ["🏛️", "3. RETORIKKEN er hvordan trikset overbeviser: etos, patos eller logos."],
      ["🐱", "Eksempel: Bildet av en trist katt (uttrykksform) gir følelser (virkemiddel) og spiller på patos (retorikk)."],
      ["🦷", "Eksempel: En tannlege i hvit frakk (bilde) er en ekspert (kjendis/helt) og gir etos."],
    ], sjekk: [
      ["Uttrykksformene bærer virkemidlene.", true, "Vi ser virkemidlene gjennom bilder, farger, tekst og lyd."],
      ["Et trist musikkstykke kan gi følelser og spille på patos.", true, "Musikk (uttrykksform) → følelser (virkemiddel) → patos."],
      ["Retorikk og uttrykksformer betyr det samme.", false, "Uttrykksformer er det vi ser og hører. Retorikk er hvordan det overbeviser."],
    ] },
  ];

  /* ---------- Hvilket virkemiddel? ---------- */
  const EKS_VIRK = [
    ["En hund prøver å stjele pølser fra grillen og faller i bassenget. «Så gode er de.»", "humor"],
    ["En mann prøver å sette sammen et skap og får skruene fast i håret.", "humor"],
    ["En klønete gutt mister alt han eier – men med denne sekken mister han ingenting.", "humor", "En antihelt vi kan le av."],
    ["Bilen sklir nesten av veien. «Har du sjekket dekkene dine?»", "frykt"],
    ["«Dårlig ånde? Ingen vil sitte ved siden av deg.»", "frykt"],
    ["Røykvarsleren piper ikke, og huset fylles med røyk. «Bytt batteri i dag.»", "frykt"],
    ["Bestefar og barnebarnet fisker i solnedgangen. Rolig musikk.", "folelser"],
    ["En hund venter ved døra hver dag til eieren kommer hjem.", "folelser"],
    ["«Se for deg at du ligger på stranda i Hellas i juli.»", "folelser", "Drømmer gir lyst."],
    ["«Den nyeste mobilen – bare for de få.»", "status"],
    ["En klokke i gull til 80 000 kroner. «For deg som har lykkes.»", "status"],
    ["«Bli den første i klassen med de nye skoene.»", "status"],
    ["Hele familien samlet rundt middagsbordet med den samme sausen.", "familie"],
    ["Venner på hyttetur ler sammen rundt bålet med samme brus.", "familie"],
    ["«Bli med 20 000 andre dyrevenner.»", "familie", "Fellesskap: vi vil høre til."],
    ["En kjent fotballspiller drikker sportsdrikken etter kampen.", "kjendis"],
    ["En influencer med to millioner følgere viser fram jakken.", "kjendis"],
    ["En kjent artist i en reklame for sminke.", "kjendis"],
    ["«Kjøp – klikk – kos!»", "sprak", "Rim og bokstavrim gjør at vi husker det."],
    ["«Er DU klar for årets råeste kamp?»", "sprak", "Direkte tiltale og ungdomsspråk."],
    ["«Verdens beste boller. Punktum.»", "sprak", "Overdrivelse."],
  ];

  /* ---------- Etos, patos eller logos? ---------- */
  const EKS_APPELL = [
    ["En tannlege i hvit frakk sier: «Jeg bruker den selv.»", "etos", "Eksperten gjør at vi stoler på reklamen."],
    ["«Vi har laget sko siden 1920.»", "etos", "Lang erfaring gir troverdighet."],
    ["Norges mest kjente kokk sier at denne stekepanna er best.", "etos", "En ekspert og kjendis gir troverdighet."],
    ["En OL-vinner går på disse skiene.", "etos", "En idrettsstjerne gir troverdighet."],
    ["«Godkjent av Mattilsynet.»", "etos", "En kjent og seriøs instans står bak."],
    ["En lege forklarer hvorfor vi trenger vitamin D om vinteren.", "etos", "Hvem sier det? En lege."],
    ["En liten jente gråter fordi hunden hennes er borte.", "patos", "Vi får vondt av henne – følelser."],
    ["Et par danser i regnet mens fin musikk spiller.", "patos", "Stemning og følelser."],
    ["«Tenk på alle minnene du får med dette kameraet.»", "patos", "Minner og drømmer gir følelser."],
    ["Musikken bygger seg opp, og alle jubler når laget vinner.", "patos", "Glede og spenning."],
    ["«Du fortjener det.»", "patos", "Spiller på følelsene dine."],
    ["«Hun har ventet på et hjem i 300 dager.»", "patos", "Vi føler med katten."],
    ["«Bilen bruker bare 0,4 liter per mil.»", "logos", "Tall og fakta."],
    ["«Nå 30 % billigere enn før.»", "logos", "Pris og prosent spiller på fornuften."],
    ["«Batteriet varer i 3 døgn.»", "logos", "Fakta om hva produktet kan."],
    ["«Sparer du 50 kroner i uka, har du 2600 kroner etter ett år.»", "logos", "Et logisk regnestykke."],
    ["«Den veier halvparten så mye – derfor er den lettere å bære.»", "logos", "Fakta + argument med «derfor»."],
  ];

  /* ---------- Hvilken del av AIDA? ---------- */
  const EKS_AIDA = [
    ["«STOPP! Har du sett denne?»", "A"],
    ["En stor, rød overskrift: GRATIS!", "A"],
    ["Et rart bilde som gjør at du stopper å scrolle.", "A"],
    ["«Raskere enn lynet?»", "A"],
    ["«Telefonen har tre kameraer og er vanntett.»", "I"],
    ["«Skoen er laget av resirkulert plast.»", "I"],
    ["«Den lader på 15 minutter.»", "I"],
    ["«Se for deg ferien med de nye solbrillene.»", "D"],
    ["«Endelig blir du den raskeste på banen.»", "D"],
    ["«Sov godt – vi passer på det du er glad i.»", "D"],
    ["«Kjøp nå – tilbudet gjelder til søndag!»", "AC"],
    ["«Last ned appen i dag.»", "AC"],
    ["«Scan QR-koden og få 20 % rabatt.»", "AC"],
  ];

  /* ---------- Sett AIDA i rekkefølge: hver reklame har fire deler i riktig rekkefølge ---------- */
  const AIDA_REKLAMER = [
    { ikon: "🍦", navn: "Iskrem", deler: ["«Varmeste dagen i år?»", "«Ny is med ekte jordbær og null tilsatt sukker.»", "«Kjenn deg kald og glad på stranda.»", "«Finn den i frysedisken – bare 29 kr i dag!»"] },
    { ikon: "🎧", navn: "Hodetelefoner", deler: ["«Hører du stillheten?»", "«Støydemping og 40 timer batteri.»", "«Bare deg og musikken din – hvor som helst.»", "«Bestill i dag – fri frakt.»"] },
    { ikon: "🚲", navn: "El-sykkel", deler: ["«Lei av å svette i motbakken?»", "«Motor som hjelper deg opp til 25 km/t.»", "«Kom fram uthvilt – og før bussen.»", "«Book en gratis prøvetur i butikken.»"] },
    { ikon: "🎮", navn: "Dataspill", deler: ["«Er du klar for den største romkampen noensinne?»", "«Bygg ditt eget romskip og spill med 100 venner.»", "«Bli den første i klassen som når nivå 10.»", "«Last ned gratis i dag!»"] },
    { ikon: "🥐", navn: "Bakeri", deler: ["«Kjenner du lukten?»", "«Bakt hver morgen etter oldemors oppskrift.»", "«Akkurat som hos bestemor på søndag.»", "«Stikk innom – første bolle er gratis i dag!»"] },
  ];

  /* ---------- Skjult reklame, produktplassering, vanlig reklame eller ikke reklame? ---------- */
  const SKJULT_TYPER = [
    { id: "skjult", navn: "🕵️ Skjult reklame (ulovlig)" },
    { id: "produkt", navn: "🎬 Produktplassering" },
    { id: "vanlig", navn: "📢 Tydelig reklame" },
    { id: "ikke", navn: "🚫 Ikke reklame" },
  ];
  const SKJULT = [
    ["En youtuber får betalt for å vise en mobil, men sier ikke at det er reklame.", "skjult", "Betalt, men ikke merket = skjult reklame. Forbudt."],
    ["En TikToker viser «tilfeldigvis» fram en sminkeboks med rabattkode, uten å si at hun har fått betalt.", "skjult", "Rabattkode og betaling uten merking = skjult reklame."],
    ["En «nyhetsartikkel» om slankepiller er egentlig skrevet av firmaet som selger dem, og den er ikke merket.", "skjult", "Reklame forkledd som nyheter er skjult reklame."],
    ["Alle deltakerne i et TV-program har jakker fra samme merke, og merket står i rulleteksten.", "produkt", "Produktet vises med vilje i programmet."],
    ["Helten i en film drikker en brus der logoen synes godt, fordi brusfirmaet betalte.", "produkt", "Betalt plassering av et produkt i en film."],
    ["Bilene i et dataspill er ekte bilmerker, fordi bilfirmaene har betalt for det.", "produkt", "Produktplassering i et spill."],
    ["En fotballspiller i en podkast-video har på seg treningstøy der merket synes godt.", "produkt", "Merket vises med vilje mens han snakker om noe annet."],
    ["En plakat på bussholdeplassen viser en ny brus.", "vanlig", "Alle skjønner at dette er reklame."],
    ["En influencer skriver «Reklame | samarbeid med Glans» øverst i innlegget.", "vanlig", "Merket med «reklame» – da er det lov."],
    ["En reklamefilm for bil før filmen begynner på kino.", "vanlig", "Tydelig reklame."],
    ["Venninnen din anbefaler en bok hun likte. Hun fikk ingen penger.", "ikke", "Ingen betaling og ingen avsender som vil selge = ikke reklame."],
    ["Skolens nettside forteller når vinterferien er.", "ikke", "Bare informasjon, ingen vil selge noe."],
  ];

  /* ---------- Passer uttrykksformene? ---------- */
  const PASSER = [
    { q: "Et begravelsesbyrå lager reklame. Hvilke farger passer best?", a: "Rolige, mørke farger", feil: ["Neonrosa og gult", "Regnbuefarger", "Knallrødt med lyn"], f: "Avsenderen vil virke rolig og respektfull." },
    { q: "Et leketøysfirma lager reklame for barnefamilier. Hvilken skrift passer?", a: "Rund og leken skrift", feil: ["Streng, gammeldags skrift", "Tynn, elegant luksusskrift", "Skummel skrekkfilm-skrift"], f: "Rund skrift virker vennlig og leken." },
    { q: "En luksusklokke til 80 000 kroner. Hvilke farger passer?", a: "Svart og gull", feil: ["Søte pastellfarger", "Tegneseriefarger", "Brunt og beige som papp"], f: "Svart og gull sier luksus og status." },
    { q: "En gård selger økologiske grønnsaker. Hvilket bilde passer?", a: "Grønne åkre og en bonde i solskinn", feil: ["En by om natta med neonlys", "Et romskip", "En racerbil"], f: "Bildet må passe til avsenderen: natur, ekte og sunt." },
    { q: "En energidrikk for unge. Hvilken musikk passer?", a: "Rask beat med mye trøkk", feil: ["Rolig vuggesang", "Sår fiolin", "Stille kirkemusikk"], f: "Musikken skal gi energi og fart." },
    { q: "Hvorfor bruker banker og sykehus ofte blått?", a: "Blått gir ro og trygghet", feil: ["Blått er billigst", "Blått er påbudt ved lov", "Blått gjør folk sultne"], f: "Farger sier noe. Avsenderen vil virke trygg." },
    { q: "Hvorfor bruker mange hurtigmatkjeder rødt og gult?", a: "Varme, sterke farger fanger blikket og gir matlyst", feil: ["Fordi de er rolige farger", "Fordi barn ikke ser blått", "Det er tilfeldig"], f: "Rødt og gult er sterke farger som fanger oppmerksomheten." },
    { q: "Hva betyr det at uttrykksformene har samspill?", a: "Bilde, farger, skrift og tekst forsterker det samme budskapet", feil: ["Reklamen vises både på TV og radio", "Reklamen er laget av flere firmaer", "Det er musikk i reklamen"], f: "Alt peker i samme retning." },
    { q: "En reklame for et barnebibliotek bruker svart, blodrødt og skummel skrift. Hva er problemet?", a: "Uttrykksformene passer ikke til avsenderen og målgruppa", feil: ["Det er for mange farger", "Det mangler et slagord", "Ingenting – det er perfekt"], f: "Uttrykksformene må passe til avsenderen og målgruppa." },
    { q: "Hvorfor har firmaer en logo?", a: "Så vi kjenner igjen avsenderen raskt", feil: ["Fordi loven krever det", "For å fylle tomrom", "For å gjøre reklamen billigere"], f: "Logoen er avsenderens kjennetegn." },
    { q: "Et lite bakeri vil ha en koselig reklame. Hvilken skrift passer best?", a: "Håndskrift", feil: ["Fet sportsskrift", "Robot- og dataskrift", "Skummel skrift"], f: "Håndskrift virker hjemmelaget og personlig." },
  ];

  /* ---------- Faktaspørsmål ---------- */
  const FAKTA = [
    { q: "Hva er det vanligste formålet med reklame?", a: "Å få oss til å kjøpe noe", feil: ["Å underholde oss gratis", "Å lære oss matte", "Å fylle opp avisa"] },
    { q: "Hvilke to hovedgrupper deler vi reklame i?", a: "Reklame som informerer og reklame som overtaler", feil: ["Dyr og billig reklame", "Gammel og ny reklame", "Lang og kort reklame"] },
    { q: "Hva betyr ordet reklame opprinnelig?", a: "Å rope ut", feil: ["Å selge billig", "Å vise fram", "Å lyve litt"], f: "Fra latin." },
    { q: "Hva står AIDA for?", a: "Attention, Interest, Desire, Action", feil: ["Annonse, Idé, Design, Avslutning", "Avsender, Interesse, Drøm, Avtale", "Appell, Image, Dialog, Action"] },
    { q: "Hvor gammel er AIDA-modellen?", a: "Over 100 år", feil: ["Ca. 10 år", "Ca. 30 år", "Den kom med TikTok"] },
    { q: "Hva er en sammensatt (multimodal) tekst?", a: "En tekst med flere uttrykksformer, f.eks. bilde, skrift og lyd", feil: ["En tekst skrevet av flere personer", "En veldig lang tekst", "En tekst på flere språk"] },
    { q: "Hvilken lov beskytter oss mot ulovlig reklame?", a: "Markedsføringsloven", feil: ["Opplæringsloven", "Vegtrafikkloven", "Reklameloven for ungdom"] },
    { q: "Hva er det forbudt å reklamere for i Norge?", a: "Alkohol og tobakk", feil: ["Brus og godteri", "Biler", "Dataspill"] },
    { q: "Hva er propaganda?", a: "Ensidig informasjon som skal påvirke hva folk mener", feil: ["Reklame for mat", "Et annet ord for nyheter", "En type musikk"] },
    { q: "Hvorfor er reklame på sosiale medier populært?", a: "Den kan tilpasses hver person med data om hva du liker", feil: ["Den er forbudt på TV", "Den er alltid gratis å lage", "Ingen ser på TV lenger"] },
    { q: "Hva handler etos om?", a: "Troverdighet – hvem som sier det", feil: ["Følelser", "Fakta og tall", "Farger og skrift"] },
    { q: "Hva handler patos om?", a: "Følelser", feil: ["Troverdighet", "Fakta og tall", "Logoen"] },
    { q: "Hva handler logos om?", a: "Fornuft – fakta, tall og argumenter", feil: ["Logoen til firmaet", "Følelser", "Kjendiser"] },
    { q: "Hvordan henger uttrykksformer, virkemidler og retorikk sammen?", a: "Uttrykksformene bærer virkemidlene, og virkemidlene spiller på etos, patos eller logos", feil: ["De betyr det samme", "Retorikk er en type farge", "Virkemidlene er bare i radioreklame"] },
    { q: "Hva er direkte tiltale?", a: "Når reklamen snakker rett til deg med «du» eller «dere»", feil: ["Når reklamen ringer deg", "Når reklamen er på TV", "Når en kjendis er med"] },
    { q: "Hvem er mottakeren av en reklame?", a: "Den som ser, hører eller leser den", feil: ["Firmaet som laget den", "Butikken som selger varen", "Den som betaler for reklamen"] },
    { q: "Hva må en influencer gjøre når hun får betalt for et innlegg?", a: "Merke innlegget med «reklame»", feil: ["Ingenting", "Bare si det til foreldrene sine", "Legge ut innlegget om natta"] },
    { q: "Hva er produktplassering?", a: "Et produkt vises med vilje i en film, serie, et spill eller en video", feil: ["Når butikken setter varen på hylla", "Når et produkt blir billigere", "En plakat på bussholdeplassen"] },
  ];

  /* ---------- Analyser reklamen: plakater + spørsmål ---------- */
  const ANALYSE = [
    { id: "kakao", tittel: "Kosekakao", plakat: { palett: "varm", font: "hand", bilde: "☕🏔️", logo: "🐄 Fjellmeieriet", a: "Kaldt ute?", i: "Varm kakao laget med ekte norsk melk.", d: "Varm deg sammen med de du er glad i.", act: "Finn den i melkehylla i dag!", slagord: "Fjellmeieriet – varme fra fjellet." },
      sp: [
        { q: "Hvem er avsenderen?", a: "Fjellmeieriet", feil: ["Mottakeren", "Butikken", "Kua"] },
        { q: "«Kaldt ute?» – hvilken del av AIDA er det?", a: "Attention", feil: ["Interest", "Desire", "Action"], f: "Et kort spørsmål som fanger blikket." },
        { q: "«Varm deg sammen med de du er glad i.» Hvilket virkemiddel?", a: "Familie og fellesskap", feil: ["Frykt", "Status", "Humor"] },
        { q: "Hvorfor passer de varme brune fargene og håndskriften?", a: "De gir en følelse av kos og hjemmelaget – akkurat som varm kakao", feil: ["De gir en følelse av fart og sport", "De sier luksus og status", "De passer ikke – det burde vært neon"], f: "Samspill: farger, skrift, bilde og tekst sier «kos»." },
        { q: "Hvilken appellform er sterkest i reklamen?", a: "Patos – den gir en varm, god følelse", feil: ["Logos – den er full av tall", "Etos – en ekspert anbefaler den", "Ingen"] },
      ] },
    { id: "mobil", tittel: "Nova Rakett 5", plakat: { palett: "luksus", font: "elegant", bilde: "📱✨", logo: "◆ Nova", a: "Bare for de få.", i: "Kamera på 200 megapiksler. Batteri i 3 døgn.", d: "Bli den første som har den.", act: "Forhåndsbestill i dag.", slagord: "Nova – fremtiden er din." },
      sp: [
        { q: "Hvilket virkemiddel er sterkest?", a: "Status", feil: ["Humor", "Familie og fellesskap", "Frykt"], f: "«Bare for de få» og «bli den første» = status." },
        { q: "«Kamera på 200 megapiksler. Batteri i 3 døgn.» Hvilken appellform?", a: "Logos", feil: ["Etos", "Patos", "Ingen"], f: "Tall og fakta spiller på fornuften." },
        { q: "Hvorfor svart og gull og elegant skrift?", a: "Det sier luksus og forsterker status-budskapet", feil: ["Det er billigst å trykke", "Det gir en koselig, hjemmelaget følelse", "Det passer for små barn"] },
        { q: "Hvem er målgruppa trolig?", a: "Ungdom og voksne som vil ha det nyeste", feil: ["Barnehagebarn", "Folk uten mobil", "Bønder som skal kjøpe traktor"] },
        { q: "«Forhåndsbestill i dag.» – hvilken del av AIDA?", a: "Action", feil: ["Attention", "Interest", "Desire"] },
      ] },
    { id: "hjelm", tittel: "Bruk hjelm", plakat: { palett: "rolig", font: "fet", bilde: "🚲⛑️", logo: "🛡️ Trafikkvenn", a: "Hodet ditt har ingen reservedel.", i: "Leger anbefaler hjelm: Den gir mye mindre risiko for alvorlig hodeskade.", d: "Kom trygt hjem til de som venter på deg.", act: "Bruk hjelm – hver gang.", slagord: "Trafikkvenn – tenk før du tråkker." },
      sp: [
        { q: "Hva vil denne reklamen «selge»?", a: "En idé: at du skal bruke hjelm", feil: ["En bestemt hjelm fra en butikk", "En sykkel", "Ingenting – den bare informerer om vær"], f: "Reklame kan også selge idéer og saker." },
        { q: "«Hodet ditt har ingen reservedel.» Hvilket virkemiddel?", a: "Frykt", feil: ["Humor", "Status", "Kjendiser"], f: "Vi blir redde for å skade oss." },
        { q: "«Leger anbefaler hjelm.» Hvilken appellform?", a: "Etos", feil: ["Patos", "Logos", "Ingen"], f: "Eksperter gir troverdighet." },
        { q: "«Kom trygt hjem til de som venter på deg.» Hvilken appellform?", a: "Patos", feil: ["Etos", "Logos", "Ingen"], f: "Den spiller på følelser for familien." },
        { q: "Hvilken del av AIDA er «Hodet ditt har ingen reservedel.»?", a: "Attention", feil: ["Interest", "Desire", "Action"] },
      ] },
    { id: "boble", tittel: "Boblegum", plakat: { palett: "sporty", font: "tegneserie", bilde: "🫧😂", logo: "🍬 Tygg", a: "Når boblen blir STØRRE enn hodet ditt …", i: "Ny smak: vannmelon og lime.", d: "Den perfekte boblen – latter med vennene dine.", act: "Kjøp en pakke på kiosken nå!", slagord: "Boblegum – tygg deg glad." },
      sp: [
        { q: "Hvilket virkemiddel er sterkest?", a: "Humor", feil: ["Frykt", "Status", "Etos"] },
        { q: "Hvordan virker uttrykksformene sammen (samspill)?", a: "Tegneserieskrift, sterke farger og en morsom tekst forsterker humoren", feil: ["De sier luksus og eksklusivitet", "De gir en rolig og trygg følelse", "De har ingen sammenheng"] },
        { q: "Hvem er målgruppa trolig?", a: "Ungdom", feil: ["Pensjonister", "Bedriftsledere", "Babyer"] },
        { q: "«Ny smak: vannmelon og lime.» – hvilken del av AIDA?", a: "Interest", feil: ["Attention", "Desire", "Action"] },
        { q: "Hvorfor står «STØRRE» med store bokstaver?", a: "Det er overdrivelse og blikkfang – språket fanger oppmerksomheten", feil: ["Det er en skrivefeil", "Loven krever det", "Det er logos"] },
      ] },
  ];

  /* ---------- Slik svarer du på prøven ---------- */
  const SVARMAL = [
    { t: "Uttrykksformer og samspill", ikon: "🎨", start: "Reklamen bruker uttrykksformene … (bilde, farger, skrift, logo, tekst, lyd). De virker sammen fordi …",
      eks: "Kosekakao bruker et bilde av kakao og fjell, varme brune farger og håndskrift. De virker sammen fordi alt gir en følelse av kos og varme." },
    { t: "Passer til avsenderen", ikon: "🏢", start: "Avsenderen er … . Fargene og skriften passer fordi de sier … .",
      eks: "Avsenderen er Fjellmeieriet. Håndskriften og de varme fargene passer fordi de virker hjemmelaget og ekte, som melk fra en gård." },
    { t: "Virkemidler", ikon: "🪄", start: "Reklamen bruker virkemiddelet … . Det ser vi ved at … . Effekten er at … .",
      eks: "Reklamen bruker familie og fellesskap. Det ser vi ved at det står «sammen med de du er glad i». Effekten er at vi kjenner oss igjen og får en god følelse." },
    { t: "Etos, patos, logos", ikon: "🏛️", start: "Reklamen spiller på … (etos/patos/logos), fordi … .",
      eks: "Reklamen spiller mest på patos, fordi den gir en varm følelse. Den bruker også litt logos når den sier «laget med ekte norsk melk»." },
    { t: "Hvordan alt henger sammen", ikon: "🔗", start: "Uttrykksformene bærer virkemidlene, og virkemidlene spiller på appellformene. For eksempel … .",
      eks: "For eksempel gir bildet av kakao og de varme fargene (uttrykksformer) en følelse av kos (virkemiddel: følelser), og det spiller på patos (retorikk)." },
    { t: "AIDA", ikon: "🪜", start: "Attention er … . Interest er … . Desire er … . Action er … .",
      eks: "Attention er «Kaldt ute?». Interest er at kakaoen er laget av ekte norsk melk. Desire er «Varm deg sammen med de du er glad i». Action er «Finn den i melkehylla i dag»." },
  ];

  /* ==========================================================
     REKLAMEBYRÅET – kundene, med valg og poeng (2 = passer godt, 1 = greit, 0 = passer dårlig)
     AIDA-linjer: [tekst, poeng, virkemiddel-id|null, appell|null, hvorfor]
     ========================================================== */
  const KANALER = [
    { id: "tiktok", navn: "TikTok", ikon: "🎵", sier: "ungdom, korte videoer" },
    { id: "instagram", navn: "Instagram", ikon: "📸", sier: "ungdom og unge voksne, bilder" },
    { id: "youtube", navn: "YouTube", ikon: "▶️", sier: "ungdom og gamere, videoer" },
    { id: "tv", navn: "TV-reklame", ikon: "📺", sier: "familier og voksne" },
    { id: "facebook", navn: "Facebook", ikon: "👍", sier: "voksne og eldre" },
    { id: "avis", navn: "Lokalavisa", ikon: "📰", sier: "folk i nærmiljøet, ofte eldre" },
    { id: "radio", navn: "Radio", ikon: "📻", sier: "voksne, f.eks. i bilen" },
    { id: "plakat", navn: "Plakat i byen", ikon: "🪧", sier: "alle som går forbi" },
  ];
  const MUSIKK = [
    { id: "piano", navn: "Rolig piano", ikon: "🎹", sier: "ro, trygghet" },
    { id: "beat", navn: "Hard beat", ikon: "🥁", sier: "fart, energi, sport" },
    { id: "ukulele", navn: "Glad ukulele", ikon: "🪕", sier: "glede, kos, hverdag" },
    { id: "film", navn: "Episk filmmusikk", ikon: "🎺", sier: "spenning, eventyr" },
    { id: "trist", navn: "Sår fiolin", ikon: "🎻", sier: "tristhet, medfølelse" },
  ];

  const KUNDER = [
    { id: "lynsko", ikon: "👟", avsender: "Lyn Sport", logo: "⚡ LYN", produkt: "Lyn X – nye joggesko",
      brief: "Vi har laget en superlett joggesko. Vi vil at unge skal se på Lyn som det kuleste merket.",
      mg: [["Ungdom 13–19 år som liker sport og trender", 2], ["Voksne 30–50 år som jogger", 1], ["Pensjonister", 0], ["Barn i barnehagen", 0]],
      kanal: { best: ["tiktok", "instagram", "youtube"], ok: ["tv", "plakat"] },
      farge: { best: ["sporty", "neon"], ok: ["ren"] }, font: { best: ["fet"], ok: ["rund", "tegneserie"] }, musikk: { best: ["beat"], ok: ["film"] },
      bilde: [["👟⚡", "Skoen med lyn rundt", 2], ["🏃‍♀️🏆", "En løper som vinner", 2], ["🛋️📺", "Noen som slapper av i sofaen", 0]],
      A: [["Raskere enn lynet?", 2, "sprak", "patos", "Et kort, spennende spørsmål fanger blikket."],
          ["Skoen veier 180 gram.", 1, null, "logos", "Fakta passer bedre i Interest. Attention skal fange blikket."],
          ["Bestill i nettbutikken i dag.", 0, null, null, "Dette er Action – det kommer helt til slutt."]],
      I: [["Bare 180 gram – den letteste skoen vi har laget.", 2, null, "logos", "Tall og fakta gjør oss interessert. Det er logos."],
          ["Landslagsløperen Emma Storm løper i Lyn X.", 1, "kjendis", "etos", "Kjendis vekker interesse, men sier lite om skoen. Den passer bedre i Desire."],
          ["Skoene finnes i butikken.", 0, null, null, "Det gjør ingen interessert. Fortell noe spennende om skoen."]],
      D: [["Landslagsløperen Emma Storm løper i Lyn X. Det kan du også.", 2, "kjendis", "etos", "En idrettsstjerne gir troverdighet (etos) og lyst."],
          ["Vær den alle ser etter på skolen.", 2, "status", "patos", "Status: du får lyst til å være kul."],
          ["Skoen har vanlige lisser.", 0, null, "logos", "Det gir ingen lyst. Desire skal få oss til å ville ha produktet."]],
      AC: [["Finn din farge på lynsport.no – bare denne uka!", 2, "sprak", null, "Tydelig oppfordring og hastverk: «bare denne uka»."],
           ["Kanskje du vil se på dem en gang?", 1, null, null, "Svak oppfordring. Action bør være tydelig: «Kjøp», «Prøv», «Bestill»."],
           ["Lyn X finnes i grått og blått.", 0, null, "logos", "Det er ikke en oppfordring. Action sier hva du skal gjøre."]],
      slagord: [["Lyn X – kjenn farten.", 2, "Kort, fengende og passer til sport."], ["Lyn – for deg som tør.", 2, "Direkte tiltale og litt status."], ["Sko til føttene.", 0, "Kjedelig – ingen husker det."]],
      lov: { q: "Lyn Sport vil betale en kjent youtuber for å gå med skoene i videoene sine – uten å si at det er betalt. Hva sier du?",
        o: [["Nei – det er skjult reklame. Videoen må merkes «reklame».", true], ["Ja, da virker det mer ekte.", false], ["Ja, det er lov så lenge skoene er bra.", false]],
        f: "Markedsføringsloven: reklame skal alltid merkes. Skjult reklame er forbudt." } },

    { id: "trygghjem", ikon: "🏠", avsender: "Trygg Hjem forsikring", logo: "🛡️ Trygg Hjem", produkt: "Innboforsikring",
      brief: "Vi forsikrer det du har hjemme. Folk skal stole på oss og føle seg trygge.",
      mg: [["Foreldre og familier som har egen bolig", 2], ["Unge som flytter hjemmefra", 1], ["Barn på barneskolen", 0], ["Turister på ferie", 0]],
      kanal: { best: ["tv", "facebook"], ok: ["avis", "radio", "plakat"] },
      farge: { best: ["rolig"], ok: ["ren", "natur"] }, font: { best: ["rund"], ok: ["elegant"] }, musikk: { best: ["piano"], ok: ["ukulele"] },
      bilde: [["🏠👨‍👩‍👧", "En familie foran huset sitt", 2], ["💧🛋️", "En vannlekkasje i stua", 2], ["🪩🎉", "En vill fest med discolys", 0]],
      A: [["Hva skjer hvis vaskemaskinen lekker i natt?", 2, "frykt", "patos", "Frykt fanger oppmerksomheten: tenk om det skjer meg?"],
          ["Familien er det viktigste du har.", 1, "familie", "patos", "Varm og fin, men sier lite om hva reklamen handler om. Passer bedre i Desire."],
          ["Trygg Hjem er et forsikringsselskap.", 0, null, null, "Kjedelig start. Ingen stopper opp for dette."]],
      I: [["Forsikringen dekker vann, brann og innbrudd.", 2, null, "logos", "Tydelige fakta om hva du får – logos."],
          ["9 av 10 kunder får svar innen ett døgn.", 2, null, "logos", "Tall og fakta – logos. Det gir trygghet."],
          ["Vi har lilla møbler på kontoret.", 0, null, null, "Uviktig. Interest skal handle om det mottakeren bryr seg om."]],
      D: [["Sov godt – vi passer på det du er glad i.", 2, "familie", "patos", "Trygghet og familie gir en god følelse."],
          ["Over 100 år med erfaring.", 1, null, "etos", "Lang erfaring gir troverdighet (etos), men vekker ikke så mye lyst."],
          ["Bli den rikeste i nabolaget!", 0, "status", "patos", "Status passer dårlig – kunden vil virke trygg, ikke skrytende."]],
      AC: [["Få pris på 2 minutter: trygghjem.no", 2, null, "logos", "Lett og tydelig å gjøre noe – god Action."],
           ["Klikk her!", 1, null, null, "Tydelig, men sier ikke hva du får."],
           ["Ring oss en gang neste år.", 0, null, null, "Action skal få deg til å gjøre noe nå, ikke neste år."]],
      slagord: [["Trygg Hjem – vi er der når det trengs.", 2, "Gir trygghet, passer avsenderen."], ["Trygt hjem, god søvn.", 2, "Kort, med gjentakelse – lett å huske."], ["Forsikring er greit.", 0, "Ingen følelse og ikke fengende."]],
      lov: { q: "Sjefen vil skrive: «Med oss blir du ALDRI rammet av innbrudd!» Er det lov?",
        o: [["Nei – det er ikke sant. Villedende reklame er forbudt.", true], ["Ja, alle overdriver i reklame.", false], ["Ja, hvis skriften er stor nok.", false]],
        f: "Markedsføringsloven forbyr villedende reklame. Forsikring hindrer ikke innbrudd – den betaler hvis det skjer." } },

    { id: "bakeri", ikon: "🥐", avsender: "Bakeriet i Bygata", logo: "🥐 Bakeriet i Bygata", produkt: "Kanelboller",
      brief: "Vi er et lite bakeri som baker kanelboller etter en gammel familieoppskrift. Vi vil at folk i nabolaget skal komme innom.",
      mg: [["Folk som bor i nærheten – familier og eldre", 2], ["Alle i hele Norge", 1], ["Gamere over hele verden", 0], ["Turister i Paris", 0]],
      kanal: { best: ["plakat", "facebook", "avis"], ok: ["instagram", "radio"] },
      farge: { best: ["varm"], ok: ["pastell", "natur"] }, font: { best: ["hand"], ok: ["rund", "elegant"] }, musikk: { best: ["ukulele"], ok: ["piano"] },
      bilde: [["🥐☕", "Ferske boller og en kopp kakao", 2], ["👵🍞", "Bestemor som baker", 2], ["🤖🏭", "En robotfabrikk", 0]],
      A: [["Kjenner du lukten?", 2, "folelser", "patos", "Et spørsmål om sansene fanger oppmerksomheten og vekker følelser."],
          ["Bakeriet har åpent fra kl. 07.", 1, null, "logos", "Nyttig, men passer bedre i Interest eller Action."],
          ["SISTE SJANSE!!! KJØP NÅ!!!", 0, "sprak", null, "Masete, og passer dårlig til et koselig bakeri. Dessuten er det Action."]],
      I: [["Bakt hver morgen etter oldemors oppskrift fra 1952.", 2, "folelser", "etos", "Lang tradisjon gir troverdighet (etos) og en varm følelse."],
          ["Vi bruker smør, kardemomme og ekte kanel.", 2, null, "logos", "Fakta om ingrediensene – logos."],
          ["Bollene inneholder mel.", 0, null, null, "Det vet alle. Interest skal fortelle noe spennende."]],
      D: [["Akkurat som hos bestemor på søndag.", 2, "folelser", "patos", "Minner om noe trivelig – følelser (patos)."],
          ["Del en pose boller med de du er glad i.", 2, "familie", "patos", "Familie og fellesskap gir lyst."],
          ["Naboens bakeri er mye dårligere enn oss!", 0, null, null, "Å snakke stygt om andre gjør at vi stoler mindre på avsenderen (dårlig etos)."]],
      AC: [["Stikk innom i Bygata 12 – første bolle er gratis i dag!", 2, null, "logos", "Tydelig hvor, og et tilbud som gir hastverk."],
           ["Følg oss gjerne.", 1, null, null, "Litt vag. Si hvor og hvorfor."],
           ["Boller smaker godt.", 0, null, null, "Ikke en oppfordring."]],
      slagord: [["Bakt med kjærlighet – hver morgen.", 2, "Varmt og personlig."], ["Lukten av søndag.", 2, "Kort og gir følelser."], ["Boller AS.", 0, "Sier ingenting."]],
      lov: { q: "Bakeren vil henge opp en plakat på barneskolen: «Barn! Mas på mamma til hun kjøper boller!» Er det lurt?",
        o: [["Nei – reklame skal ikke oppfordre barn direkte til å kjøpe eller mase.", true], ["Ja, barn elsker boller.", false], ["Ja, hvis plakaten er fin.", false]],
        f: "Markedsføringsloven beskytter barn: reklame skal ikke rettes direkte mot barn." } },

    { id: "tannglans", ikon: "🦷", avsender: "Tannglans", logo: "✨ Tannglans", produkt: "Tannkrem som gjør tennene hvitere",
      brief: "Vi har laget en ny tannkrem som gjør tennene hvitere. Vi vil at folk skal tro på at den virker.",
      mg: [["Ungdom og voksne som vil ha hvite tenner", 2], ["Tannleger", 1], ["Babyer", 0], ["Hunder", 0]],
      kanal: { best: ["tv", "instagram", "youtube"], ok: ["plakat", "tiktok", "facebook", "avis"] },
      farge: { best: ["ren"], ok: ["rolig", "natur"] }, font: { best: ["rund"], ok: ["fet", "elegant"] }, musikk: { best: ["ukulele"], ok: ["beat", "piano"] },
      bilde: [["😁✨", "Et stort smil med skinnende tenner", 2], ["🪥🦷", "Tannbørste og en blank tann", 2], ["🍔🍟", "Hamburger og pommes frites", 0]],
      A: [["Gule tenner? Ingen vil se det smilet.", 2, "frykt", "patos", "Frykt: vi blir redde for gule tenner og ser etter en løsning."],
          ["Smil! 😁", 1, "folelser", "patos", "Glad, men for vanlig til å skille seg ut."],
          ["Tannkrem finnes i mange smaker.", 0, null, null, "Ingen stopper opp for dette."]],
      I: [["Tannleger anbefaler Tannglans.", 2, null, "etos", "Eksperter gir troverdighet – etos."],
          ["Testet: to nyanser hvitere på 14 dager.", 2, null, "logos", "Tall og tester – logos."],
          ["Tuben er 12 cm lang.", 0, null, null, "Ingen bryr seg om lengden på tuben."]],
      D: [["Tenk deg å smile på klassebildet uten å holde igjen.", 2, "folelser", "patos", "Du ser for deg drømmen – følelser."],
          ["Alle kjendisene har hvite tenner. Vil ikke du også?", 1, "status", "patos", "Status kan gi lyst, men vi vet ikke om kjendisene bruker Tannglans."],
          ["Tannkremen er hvit.", 0, null, null, "Det gir ingen lyst."]],
      AC: [["Prøv Tannglans – nå 2 for 1 i butikken!", 2, null, "logos", "Tydelig oppfordring og et tilbud."],
           ["Puss tennene dine.", 1, null, null, "Fint råd, men sier ikke at de skal kjøpe Tannglans."],
           ["Tannglans ble laget i 2026.", 0, null, null, "Ikke en oppfordring."]],
      slagord: [["Tannglans – smil uten å tenke.", 2, "Fengende og gir en god følelse."], ["Hvitt er hvitt.", 1, "Kort, men sier lite."], ["Tannkrem til tenner.", 0, "Kjedelig."]],
      lov: { q: "Byrået vil vise et bilde der tennene er gjort ekstra hvite på PC-en, og skrive «Slik blir tennene dine etter én puss!». Hva sier du?",
        o: [["Nei – det er villedende. Reklamen kan ikke love noe som ikke stemmer.", true], ["Ja, det er bare et bilde.", false], ["Ja, hvis vi skriver det med liten skrift.", false]],
        f: "Villedende reklame er forbudt. Tannkremen virker etter 14 dager, ikke etter én puss." } },

    { id: "pixelstorm", ikon: "🚀", avsender: "Pixelstorm Games", logo: "👾 PIXELSTORM", produkt: "Nytt flerspillerspill med romskip",
      brief: "Vi lanserer et nytt flerspillerspill med romskip. Det skal bli årets mest omtalte spill.",
      mg: [["Gamere 13–25 år", 2], ["Alle som har en PC", 1], ["Foreldre som vil ha et rolig spill til småbarn", 0], ["Bønder", 0]],
      kanal: { best: ["youtube", "tiktok", "instagram"], ok: ["tv", "plakat"] },
      farge: { best: ["neon"], ok: ["luksus", "sporty"] }, font: { best: ["tegneserie", "fet"], ok: [] }, musikk: { best: ["film"], ok: ["beat"] },
      bilde: [["🚀👾", "Romskip mot romvesener", 2], ["🌌🎮", "Galakse og spillkontroll", 2], ["🌷🧺", "En piknik i parken", 0]],
      A: [["Er DU klar for den største romkampen noensinne?", 2, "sprak", "patos", "Direkte tiltale og spenning fanger blikket."],
          ["Spillet har 40 baner.", 1, null, "logos", "Fakta passer bedre i Interest."],
          ["Pixelstorm Games AS, Oslo.", 0, null, null, "Ingen stopper opp for en adresse."]],
      I: [["Bygg ditt eget romskip og spill med 100 venner samtidig.", 2, "familie", "logos", "Konkrete funksjoner gjør oss interessert. Spill med venner = fellesskap."],
          ["Strømmeren Kaptein Kaos har spilt det i 50 timer!", 1, "kjendis", "etos", "Kjendis vekker interesse, men sier lite om spillet."],
          ["Spillet er digitalt.", 0, null, null, "Det vet alle."]],
      D: [["Bli den første i klassen som når Galaksenivå 10.", 2, "status", "patos", "Status: å være først og best gir lyst."],
          ["Romvesenene er så dumme at de sklir på sine egne bananskall.", 2, "humor", "patos", "Humor – vi ler og husker spillet."],
          ["Spillet krever 8 GB lagringsplass.", 0, null, "logos", "Nyttig, men gir ingen lyst."]],
      AC: [["Last ned gratis i dag – de første 10 000 får en gullrakett!", 2, "status", "logos", "Tydelig, gratis og hastverk."],
           ["Kanskje du vil spille en dag?", 1, null, null, "Svak oppfordring."],
           ["Spillet er laget i Norge.", 0, null, null, "Ikke en oppfordring."]],
      slagord: [["Pixelstorm – stormen er her.", 2, "Kort og spennende."], ["Spill sammen. Vinn sammen.", 2, "Gjentakelse og fellesskap."], ["Et spill.", 0, "Sier ingenting."]],
      lov: { q: "Pixelstorm vil vise en energidrikk inne i spillet fordi drikkefirmaet betaler – men ikke si fra om det. Hva kalles det, og hva må de gjøre?",
        o: [["Produktplassering – og spillet må si tydelig fra at det inneholder reklame.", true], ["Det heter logo, og det er alltid lov.", false], ["Det heter propaganda, og det er bare forbudt i filmer.", false]],
        f: "Produktplassering: et produkt vises med vilje i en film, serie eller et spill. Det må være tydelig at det er reklame." } },

    { id: "dyrevennen", ikon: "🐾", avsender: "Dyrevennen (organisasjon)", logo: "🐾 Dyrevennen", produkt: "Innsamling til hjemløse dyr",
      brief: "Vi hjelper hjemløse katter og hunder. Vi vil at flere skal gi penger eller bli fosterhjem.",
      mg: [["Voksne som er glad i dyr og kan gi penger", 2], ["Ungdom som kan dele kampanjen", 1], ["Folk som er redde for hunder", 0], ["Barn som skal gi bort lommepengene", 0]],
      kanal: { best: ["facebook", "tv", "instagram"], ok: ["plakat", "avis", "radio", "youtube", "tiktok"] },
      farge: { best: ["varm", "natur"], ok: ["rolig", "pastell"] }, font: { best: ["rund", "hand"], ok: [] }, musikk: { best: ["trist", "piano"], ok: ["ukulele"] },
      bilde: [["🐱🥺", "En liten kattunge som ser rett på deg", 2], ["🐶🏡", "En glad hund i sitt nye hjem", 2], ["💰🤑", "En haug med penger", 0]],
      A: [["Hun har ventet på et hjem i 300 dager.", 2, "folelser", "patos", "Vi føler med katten – patos."],
          ["Visste du at mange katter er hjemløse hver vinter?", 1, null, "logos", "Fakta fanger litt, men passer bedre i Interest."],
          ["Gi penger.", 0, null, null, "Det er Action – og det er for tidlig."]],
      I: [["For 100 kroner får en katt mat og dyrlege i en hel uke.", 2, null, "logos", "Konkrete tall viser hva pengene gjør – logos."],
          ["Dyrevennen har hjulpet dyr i 40 år og er godkjent for innsamling.", 2, null, "etos", "Erfaren og godkjent – vi stoler på dem (etos)."],
          ["Katter har fire bein.", 0, null, null, "Det vet alle."]],
      D: [["Tenk deg at hun får sove i en varm seng i natt – takket være deg.", 2, "folelser", "patos", "Følelser og direkte tiltale."],
          ["Bli med 20 000 andre dyrevenner.", 2, "familie", "patos", "Fellesskap: vi vil høre til."],
          ["Hvis du ikke gir, er du et dårlig menneske!", 0, "frykt", "patos", "Skjenn og skyldfølelse gjør oss sure. Da slutter vi å lytte."]],
      AC: [["Send DYR til 2000 og gi 200 kroner nå.", 2, null, "logos", "Tydelig og lett å gjøre."],
           ["Les mer på nettsiden vår.", 1, null, null, "Greit, men ikke så tydelig."],
           ["Tenk litt på det.", 0, null, null, "Ingen konkret handling."]],
      slagord: [["Dyrevennen – fordi alle fortjener et hjem.", 2, "Følelser og en tydelig sak."], ["Gi en pote.", 2, "Kort og lekent."], ["Dyr er dyr.", 0, "Sier ingenting."]],
      lov: { q: "Dette er reklame for en sak, ikke for et produkt. Hva vil reklamen?",
        o: [["Overtale oss til å gi penger og bry oss – reklame kan handle om idéer også.", true], ["Bare informere – den vil ikke ha noe av oss.", false], ["Selge katter.", false]],
        f: "Reklame kan selge produkter, men også idéer og saker. Den vil informere og overtale." } },
  ];

  /* Krav fra lærerens oppgave «Lag ein reklame» – brukes i «Din egen reklame» */
  const KRAV = [
    ["aida", "AIDA-prinsippet (alle fire delene)"],
    ["slagord", "Slagord"],
    ["bilde", "Bilde, farger eller lyd"],
    ["folelser", "Følelser"],
    ["retorikk", "Retorikk: etos, patos eller logos"],
    ["humor", "Humor eller overdrivelse"],
    ["tiltale", "Direkte tiltale (du/dere)"],
  ];

  return { MAAL, OMGREP, VIRKEMIDLER, APPELL, AIDA, LYNKURS, EKS_VIRK, EKS_APPELL, EKS_AIDA, AIDA_REKLAMER, SKJULT_TYPER, SKJULT, PASSER, FAKTA, ANALYSE, SVARMAL, KANALER, MUSIKK, KUNDER, KRAV };
})();
