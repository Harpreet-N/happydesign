import type { Project } from "./projects";

type TranslatableFields = Pick<
  Project,
  "title" | "tags" | "summary" | "category" | "overview" | "problem" | "process" | "solution" | "results"
>;

export const germanProjectTranslations: Record<string, TranslatableFields> = {
  "somewhere-in-mountains": {
    title: "Somewhere in Mountains – Website für einen Trekking-Guide",
    tags: ["Webdesign", "UX/UI", "Webentwicklung", "Tourismus", "SEO"],
    summary:
      "Website für Jenish Maharjan, freiberuflicher Trekking-Guide aus Kathmandu. Private Himalaya-Treks, Rafting und Safari auf einer ruhigen, schnellen Seite, die Besucher direkt ins WhatsApp-Gespräch führt.",
    category: "Webdesign & Entwicklung",
    overview:
      "Somewhere in Mountains ist die Website von Jenish Maharjan, einem freiberuflichen Trekking-Guide aus Kathmandu. Er plant und begleitet private Treks zu Annapurna, Langtang, Everest und Manaslu und bietet Rafting am Trishuli sowie Safaris in Chitwan an.\n\nIch war selbst mit Jenish im Langtang-Tal unterwegs und habe danach seine Website gestaltet und umgesetzt: Struktur, Design, Entwicklung und Launch auf eigener Domain.",
    problem:
      "Jenish hatte keine Website. Neue Gäste kamen über Empfehlungen und Instagram. Wer online Guides verglich, fand nichts zum Prüfen: keine Routen, keine Fakten, kein Gesicht.\n\nBesucher planen eine große Reise aus der Ferne und haben immer dieselben Fragen: Welcher Trek passt zu meinen Tagen und meiner Kondition? Wer geht mit mir? Was kostet es und wie buche ich? Große Agenturen antworten mit langen Paketlisten. Ein einzelner Guide braucht das Gegenteil: zuerst Vertrauen, dann einen einfachen Weg ins Gespräch.",
    process:
      "Ausgangspunkt waren die Fragen, die ich selbst als Gast hatte. Daran habe ich die Inhalte geordnet: Routen, der Guide, Ablauf der Planung, Leistungen, beste Reisezeit.\n\nWichtige Entscheidungen:\n\n• Eine Seite, die die ganze Geschichte erzählt, plus Detailseiten für einzelne Treks\n• Jeder Trek mit denselben Fakten: Tage, Schwierigkeit, höchster Punkt, für wen geeignet\n• WhatsApp als einziger Kontaktweg, weil Jenish unterwegs genau so arbeitet\n• Eine blaue Farbwelt aus dem Licht der Berge statt der üblichen Erdtöne\n• Serifenschrift für Überschriften, klare Grotesk für Fakten und Bedienelemente\n• Echte Fotos von seinen Treks, Rafting-Touren und Safaris",
    solution:
      "Die Seite beginnt mit einem klaren Versprechen und zwei Aktionen: Trek planen oder Routen ansehen. Vier Treks zeigen die Bandbreite vom viertägigen Einstieg bis zum vierzehntägigen Manaslu Circuit.\n\nWichtige Funktionen:\n\n1. Trek-Finder: drei Fragen zu Tagen, Erfahrung und Interessen schlagen passende Routen vor\n2. Trek-Karten mit vergleichbaren Fakten statt Werbetext\n3. „How it works“ in vier Schritten, von der ersten Nachricht bis zum ersten Morgen am Trail\n4. Rafting und Safari als Ergänzung nach dem Trek\n5. Saison-Übersicht für Trekking, Rafting und Safari, mit Textversion für Screenreader\n6. WhatsApp-Button mit vorbereiteter Nachricht, dazu Bewertungen und FAQ\n\nDie Website setzt keine Cookies und nutzt kein Tracking. Es steht also kein Consent-Banner zwischen Besucher und Bergen.",
    results:
      "Die Website ist unter somewhereinmountains.com live. Jenish hat jetzt einen Link, den er Interessierten schicken kann: Routen, Fakten und Bewertungen an einem Ort. Anfragen landen direkt in seinem WhatsApp.\n\nDas Projekt deckt den ganzen Weg von der Idee bis zum Launch ab: Informationsarchitektur, UI-Design, responsive Umsetzung, SEO-Grundlagen mit strukturierten Metadaten und Deployment.",
  },
  "cataleya-transfer-wien": {
    title: "Cataleya Transfer Wien – Website für Flughafentransfers",
    tags: ["Webdesign", "UX/UI", "SEO", "Buchungsstrecke", "Webentwicklung"],
    summary:
      "Website und Online-Buchung für Cataleya, einen Flughafentransfer zum Fixpreis am Flughafen Wien (VIE). Von mir gestaltet, entwickelt und für Google und KI-Suche optimiert.",
    category: "Webdesign & SEO",
    overview:
      "Cataleya Transfer Wien bringt Reisende zum Fixpreis zum und vom Flughafen Wien-Schwechat. Ich betreibe den Service nebenberuflich und habe den gesamten digitalen Auftritt aufgebaut: Marke, Website, Buchungsstrecke, Inhalte und Suchmaschinenoptimierung.\n\nDie Seite gibt es auf Deutsch und Englisch. Sie hat ein Ziel: einen Transfer in unter zwei Minuten buchen.",
    problem:
      "Flughafentransfers sind ein dichter lokaler Markt. Gesucht wird kurz vor der Reise, verglichen werden wenige Treffer, gebucht wird, wer verlässlich wirkt und einen klaren Preis nennt.\n\nViele Mitbewerber verstecken Preise hinter einem Anruf, laden mobil langsam und sagen wenig darüber, was am Flughafen passiert. Reisende wollen drei Antworten: Was kostet es? Ist der Fahrer wirklich da? Wo treffen wir uns? Ein neuer Anbieter muss außerdem erst gefunden werden, bei Google und zunehmend in KI-Assistenten.",
    process:
      "Ich habe die Fragen gesammelt, die Reisende vor der Buchung stellen, und jede in einen Abschnitt oder eine eigene Seite übersetzt.\n\nWichtige Entscheidungen:\n\n• Fixpreis und Buchungsbutton ab dem ersten Screen sichtbar\n• Zwei Einstiege, „zum Flughafen“ und „vom Flughafen“, weil die Bedürfnisse verschieden sind\n• Buchung in vier Schritten: Richtung, Datum und Uhrzeit, Fahrzeug, Bestätigung\n• Landingpages für Wien, die Bundesländer und Strecken nach Bratislava, Budapest und Prag\n• Inhalte, die echte Suchanfragen beantworten, mit strukturierten Daten und llms.txt für KI-Suche\n• Mobile first, mit einer Buchungsleiste, die beim Scrollen erreichbar bleibt",
    solution:
      "Die Startseite beantwortet Preis, Pünktlichkeit und Abholung in den ersten Screens und wiederholt die Buchung an jedem Entscheidungspunkt.\n\nWichtige Funktionen:\n\n1. Online-Buchung mit Fixpreis vor der Bestätigung\n2. Fahrzeitvergleich zwischen Transfer, Zug und Flughafenbus\n3. Treffpunkt-Guide mit Terminalplan für die Ankunft\n4. Regionale und internationale Landingpages für die lokale Suche\n5. FAQ, Extras und Zahlungsarten in klarer Sprache\n6. Deutsch und Englisch, Kontakt per Telefon und WhatsApp\n\nDie Gestaltung ist ruhig und vertrauenswürdig: dunkles Navy, ein warmes Gelb für Aktionen und große, gut lesbare Schrift.",
    results:
      "Die Website ist unter cataleya-transfer-wien.at live und nimmt Buchungen online an. Sie gibt einem kleinen lokalen Anbieter die Klarheit, die Kunden von großen Plattformen kennen: Preis, Ablauf und Treffpunkt sind geklärt, bevor jemand anruft.\n\nDas Projekt zeigt, wie ich UX, Design, Entwicklung und SEO in einem Produkt verbinde. Hier teste ich auch, was ich später Kunden empfehle.",
  },
  ochre: {
    title: "Ochre – App für Farbmessungen",
    tags: ["Mobile App", "UX/UI Design", "Produktdesign", "Farbe", "Konzept"],
    summary:
      "Ochre ist eine Mobile-first-App, die die Farben eines fotografierten Ortes ausliest und als Messungen in einem persönlichen Journal sammelt. Mein eigenes Produkt, von Konzept und Naming bis zum Interface.",
    category: "Mobile App • Produktdesign",
    overview:
      "Ochre macht aus Fotos von Orten im Freien, und aus Standbildern aus Videos, Farbmessungen. Ein Foto wird zu einer bildschirmfüllenden Komposition aus weichen, unregelmäßigen Mosaikflächen. Jede Messung bleibt in einem Journal erhalten.\n\nDer Name kommt vom Erdpigment Ocker: Farbe, aus dem Boden genommen. Ochre ist mein eigenes Produkt und wird laufend weiterentwickelt.",
    problem:
      "Die meisten Paletten-Tools liefern eine Reihe Farbfelder und Hex-Codes. Das hilft für den Moment, sagt aber nichts über den Ort, von dem die Farben stammen, und es entsteht nichts über die Zeit.\n\nIch wollte ein Werkzeug, das Farbe wie eine Messung behandelt: draußen aufnehmen, behalten, mit früheren Messungen vergleichen. Und es musste einhändig am Handy funktionieren, weil dort die Fotos entstehen.",
    process:
      "Ich habe das Produkt rund um „Messungen“ statt Paletten neu gedacht: Ein Ort bekommt einen Messwert, und der Startscreen zeigt die letzte Messung und wohin das Journal farblich tendiert.\n\nWichtige Entscheidungen:\n\n• Mobile first, in jedem Schritt auf Handygröße geprüft\n• Ein Regler von 3 bis 16 Farben, der die dominantesten behält, statt fixer Vorgaben\n• Das Foto als kleines Vorschaubild im Kopfbereich, damit das Mosaik reine Farbe bleibt\n• Datendarstellung mit großem Wert, kleiner Einheit und einem Satz in klarer Sprache\n• Warme, randlose Karten als Basis des Interface",
    solution:
      "Die Gestaltung ist ruhig, organisch und editorial: warmes Papier als Hintergrund, ein tiefes Waldgrün statt reinem Schwarz, Farbfamilien namens Moos, Himmel, Erde, Glut und Stein, und Ocker als einziger Akzent.\n\nEine elegante Serifenschrift trägt die Titel, eine klare Grotesk übernimmt Bedienelemente, Daten und Farbwerte.\n\nWichtige Funktionen:\n\n1. Messungen aus Fotos und aus Video-Standbildern\n2. Ein bildschirmfüllendes Mosaik für jede Messung\n3. Ein Journal, das zeigt, wohin deine Farben über die Zeit tendieren\n4. Palettengröße von 3 bis 16 Farben einstellbar\n5. Optionales Konto zum Speichern und Synchronisieren",
    results:
      "Ochre ist ein funktionierendes Produktkonzept mit vollständiger Interface-Richtung und wächst weiter. Die rechtlichen Grundlagen für Österreich, also Impressum, Datenschutz und Barrierefreiheit, sind von Anfang an Teil des Designs.\n\nDas Projekt zeigt, wie ich eine Produktidee selbstständig entwickle: Positionierung und Naming, Interaktionskonzept, visuelles System und die Details, die ein Interface ruhig wirken lassen.",
  },
  aurelys: {
    title: "Aurélys – Scroll-gesteuerte 3D-Landingpage",
    tags: ["Webdesign", "3D", "Motion", "Three.js", "Konzeptprojekt"],
    summary:
      "Konzept-Landingpage für die fiktive Floristikmarke Aurélys: Eine 3D-Blüte bleibt im Bild und dreht sich beim Scrollen, während sich der Inhalt um sie herum ändert. Umgesetzt mit Three.js und GSAP, für Mobile optimiert und auf Barrierefreiheit geprüft.",
    category: "Konzept / 3D-Web",
    overview:
      "Aurélys ist eine eigeninitiierte Design-Demo für eine Floristikmarke, die es nicht gibt. Die Idee: Eine einzelne 3D-Blüte steht fix im Viewport, Scrollen dreht sie, und der Seiteninhalt wechselt um sie herum.\n\nDas Projekt lotet aus, wie weit eine scroll-gesteuerte 3D-Seite gehen kann, wenn sie am Handy schnell laden und zugänglich bleiben soll.",
    problem:
      "Scroll-gesteuerte 3D-Websites beeindrucken im Showreel und scheitern oft im Alltag. Modelle sind zu schwer für mobile Verbindungen, Bewegung ignoriert Nutzereinstellungen, und Inhalte sind per Tastatur oder Screenreader schwer erreichbar.\n\nDie Ausgangslage machte das konkret: Das Rohmodell der Blüte hatte 54,9 MB und 1,88 Millionen Dreiecke. Darauf wartet niemand.",
    process:
      "Performance und Barrierefreiheit waren von der ersten Skizze an Gestaltungsvorgaben.\n\nWichtige Schritte:\n\n• Konzept und Storyboard: Was zeigt die Blüte an welcher Scrollposition, welcher Inhalt steht daneben\n• Stack: Three.js fürs Rendering, GSAP ScrollTrigger für die Timeline, Lenis für weiches Scrollen, Vite für den Build\n• Modelloptimierung mit gltf-transform, mit eigenen Versionen für Desktop und Mobile\n• Accessibility-Audit nach WCAG 2.1 AA\n\nDie 3D-Blüte und die sieben Fotografien wurden mit Magnific generiert, die Entwicklung war KI-gestützt.",
    solution:
      "Das Ergebnis ist eine durchgehende Szene. Die Blüte ist die Konstante. Text, Fotos und Farben um sie herum ändern sich mit der Scrollposition, sodass die Seite wie eine langsame Kamerafahrt um ein einzelnes Objekt wirkt.\n\nDas Modell schrumpfte von 54,9 MB auf 1,76 MB für Desktop und 374 KB für Mobile. Die Inhalte bleiben echter Text und sind auch ohne 3D-Szene erreichbar.",
    results:
      "Aurélys zeigt, dass eine ausdrucksstarke 3D-Seite und eine verantwortungsvolle kein Widerspruch sind: rund 97 % weniger Modellgewicht am Desktop, eine eigene Mobile-Version und ein Accessibility-Audit als Teil des Builds.\n\nAls Konzeptprojekt zeigt es, wie ich Art Direction, Motion und Frontend-Entwicklung in einer Arbeit verbinde.",
  },
  "bottle-pirates": {
    title: "Bottle Pirates",
    tags: ["Mobile App", "UX/UI Design", "Marktplatz", "Community", "Social Commerce"],
    summary:
      "Bottle Pirates (Flaschenpiraten) ist ein sozialer Wein-Marktplatz für Sammler, Enthusiasten und Verkäufer. Die Plattform verbindet Handel mit Community und macht den Prozess wie eine Schatzsuche erlebbar.",
    category: "Mobile App • UX/UI Design • Marktplatz",
    overview:
      "Bottle Pirates (Flaschenpiraten) bringt Weinhandel und Community in einer App zusammen. Nutzer können Flaschen entdecken, handeln, kaufen oder verkaufen und sich mit anderen Mitgliedern austauschen.\n\nDas Produkt kombiniert Marktplatz-Mechaniken mit sozialer Interaktion, damit Weinhandel weniger transaktional und mehr wie ein gemeinsames Hobby wirkt.",
    problem:
      "Weinhandel ist vertrauensbasiert und informationsintensiv. Angebote brauchen klare Herkunftsangaben, Käufer wollen Sicherheit und Oberflächen werden schnell unübersichtlich.\n\nDie Herausforderung war, den Prozess einfach, sozial und angenehm zu gestalten, ohne die notwendige Seriosität bei hochpreisigen Flaschen zu verlieren.",
    process:
      "Der Fokus lag auf einem Community-First-Ansatz. Wir analysierten bestehende Plattformen, identifizierten Friktionen und entwickelten eine Lösung, die soziale Interaktion und Handel gleichwertig behandelt.\n\nWichtige Leitpunkte:\n\n• Einfachheit trotz komplexer Produktdaten\n• Vertrauen bei wertigen Transaktionen\n• Intuitive Inserat-Erstellung\n• Community-Features für Engagement\n• Mobile-First für unterwegs",
    solution:
      "Die Lösung schafft einen klaren Ablauf: Inserate schnell erstellen, Angebote einfach durchsuchen und ohne Umwege vom Entdecken in den Austausch wechseln.\n\nDie UX setzt auf starke visuelle Hierarchie, transparente Angebotsdetails und leichte Community-Mechaniken, die Nutzer auch langfristig binden.",
    results:
      "Bottle Pirates etabliert ein eigenständiges Marktplatz-Erlebnis mit Community-Charakter. Weinhandel wird zugänglicher, lebendiger und emotionaler.\n\nDurch Vertrauen, Interaktion und soziale Entdeckung entsteht ein nachhaltiges Ökosystem, in das Nutzer nicht nur zum Kaufen und Verkaufen zurückkehren.",
  },
  "weight-loss-conversion": {
    title: "Abnehmprogramm für Online-Fitnesscoaches",
    tags: ["UX/UI", "Conversion-Optimierung", "Case Study", "Landingpage", "UX Research"],
    summary:
      "Konzeptionelle UX/UI-Case-Study, wie strategische Designentscheidungen den Drop-off zwischen Social-Media-Interesse und bezahlter Programmanmeldung reduzieren können.",
    category: "UX/UI Design & Conversion",
    overview:
      "Diese Case Study zeigt, wie UX-Entscheidungen den Abbruch zwischen Social-Media-Interaktion und Programmanmeldung senken.\n\nViele Coaches haben hohe Reichweite und starkes Engagement, aber geringe Conversion. Nutzer sind interessiert, zögern jedoch beim entscheidenden Schritt.",
    problem:
      "Nutzer vertrauen dem Content, aber nicht ausreichend dem Produkterlebnis. Typische Fragen sind: Passt das Programm zu mir? Was passiert nach dem Klick? Ist der Aufwand es wert?\n\nWenn diese Fragen offen bleiben, steigt Unsicherheit statt Vertrauen.",
    process:
      "Die Neugestaltung konzentrierte sich auf vier Ziele:\n\n• Vertrauen vor Commitment aufbauen\n• Unsicherheit an kritischen Punkten reduzieren\n• Das Angebot klar strukturieren\n• Nutzer schrittweise führen\n\nGrundprinzipien: Spezifität schafft Vertrauen, Struktur reduziert Angst, weniger Entscheidungen steigern Conversion.",
    solution:
      "Die Lösung fügt keine Komplexität hinzu, sondern nimmt Unsicherheit heraus: klare Erwartungsrahmen, handlungsorientierte CTAs, beruhigende Microcopy, konkrete Social Proofs und aktives Einwand-Handling.",
    results:
      "Erwartete Effekte: weniger CTA-Zögern, höhere wahrgenommene Glaubwürdigkeit, besser qualifizierte Leads und stärkere Übereinstimmung zwischen Content und Produkt.\n\nDie Arbeit zeigt, wie UX direkte Wirkung auf Vertrauen und Umsatz hat.",
  },
  focasma: {
    title: "Gassner – Mobile App Redesign",
    tags: ["UX/UI", "Mobile Redesign", "Datenvisualisierung", "Industrial Tech"],
    summary:
      "Modernes Redesign der Gassner-App mit Fokus auf bessere Bedienbarkeit, visuelle Klarheit und datengetriebene Funktionen für industrielle Mess- und Monitoring-Anwendungen.",
    category: "Mobile UX/UI Design",
    overview:
      "Die App von Gassner Wägen wurde als professionelle Lösung für industrielle Messprozesse weiterentwickelt. Die alte Version bot Basisfunktionen, aber ein veraltetes Nutzungserlebnis.\n\nZiel war eine klare, effiziente und moderne Oberfläche für Techniker, Betreiber und Kunden.",
    problem:
      "Die bisherige App hatte eine schwache visuelle Hierarchie, eingeschränkte Zugänglichkeit und erschwerte Navigation. Messdaten waren schwer interpretierbar, Analyse- und Anpassungsoptionen fehlten weitgehend.",
    process:
      "Der Prozess startete mit einem Usability-Audit und Benchmarking im Industrial-IoT-Umfeld. Navigation, Datenvisualisierung und Informationsstruktur wurden überarbeitet.\n\nWireframes, Flows und Prototypen wurden mit Nutzern aus unterschiedlichen technischen Hintergründen getestet.",
    solution:
      "Das Redesign führt ein datenorientiertes Interface mit modularen Dashboards, Verlaufsdaten, Geräteverwaltung und besserer Typografie ein. Das Designsystem orientiert sich an der Marke Gassner und funktioniert konsistent in hellen und dunklen Umgebungen.",
    results:
      "Das neue Design verbessert Klarheit, Effizienz und Akzeptanz deutlich. Nutzer können Leistung präziser auswerten und schneller handeln. Gleichzeitig stärkt die App die digitale Markenwirkung von Gassner.",
  },
  mydiabetes: {
    title: "MyDiabetes – Website Redesign",
    tags: ["UX/UI", "Web Redesign", "Healthcare", "Case Study"],
    summary:
      "Komplette Neugestaltung der Website des Diabär-Vereins, um Zugänglichkeit, Struktur und emotionale Ansprache für Kinder und Familien zu verbessern.",
    category: "UX/UI Design",
    overview:
      "MyDiabetes war ein Redesign der Diabär-Website für Kinder und Familien mit Typ-1- und Typ-2-Diabetes. Die alte Seite war unübersichtlich, wenig responsiv und visuell veraltet.\n\nZiel war eine moderne Plattform, die Vertrauen, Gemeinschaft und Orientierung vermittelt.",
    problem:
      "Die bestehende Website war textlastig, visuell inkonsistent und schwer nutzbar. Eltern und Kinder fanden Informationen, Services und Community-Angebote nur mit hohem Aufwand.",
    process:
      "Durch Content- und Wettbewerbsanalyse, User-Research und Personas wurden Anforderungen an Tonalität, Struktur und Accessibility abgeleitet.\n\nDarauf aufbauend entstanden neues Branding, Wireframes und High-Fidelity-Designs mit modularem Komponentenansatz.",
    solution:
      "Das Ergebnis ist eine klare, responsive Informationsarchitektur mit verbesserter Navigation, familienfreundlicher visueller Sprache und konsistentem Designsystem. Wichtige Funktionen wie Events, Buchungen und Lerninhalte sind schnell erreichbar.",
    results:
      "Die neue Plattform ist strukturierter, nahbarer und inklusiver. Sie verbessert Auffindbarkeit und Vertrauen und bietet eine skalierbare Designbasis für den Verein. Die Live-Website ist im Bereich Links & Dateien verlinkt.",
  },
  "caffe-stella-polare": {
    title: "Caffe Stella Polare",
    tags: ["Web Design", "UX/UI", "Branding", "Responsive", "Menuedesign"],
    summary:
      "Website-Konzept für ein historisches Triester Kaffeehaus mit Wiener Identität, mehrsprachiger Struktur und mobilem Menüfokus.",
    category: "Web Design & Branding",
    overview:
      "Das Konzept positioniert Caffe Stella Polare als klassisches Kaffeehaus in Triest. Historische Markenelemente bleiben erhalten, Farbwelt und Bildsprache wurden gezielt modernisiert.\n\nDie Informationsarchitektur ist auf DE/EN/IT vorbereitet, mit Schwerpunkt auf mobiler Menü-Nutzung und klarer Auffindbarkeit.",
    problem:
      "Der bisherige Auftritt vermittelte Herkunft und Charakter des Hauses nicht klar genug. Gewünscht waren eine stärkere kulturelle Einbettung, bessere mobile Menüführung und eine prägnante visuelle Richtung ohne gelateria-Anmutung.",
    process:
      "Die Arbeit umfasste Recherche, Content-Konzeption, Bild- und Typografie-Tests, Verfeinerung von Wortmarke und Layoutsystem sowie Desktop- und Mobile-Entwürfe.",
    solution:
      "Entstanden ist ein verfeinertes visuelles Erscheinungsbild mit klarer Narration, mobile-first Menükarte und gut sichtbarem Find-us-Bereich. Die Gestaltung verbindet traditionelle Kaffeehausidentität mit zeitgemäßem Interface.",
    results:
      "Das Projekt lieferte Desktop- und Mobile-Mockups mit besserer Markenwirkung, schnellerer Menü-Orientierung und stärkerem Ortsbezug. Es bildet eine skalierbare Basis für den mehrsprachigen Rollout.",
  },
  "mydiabetes-game": {
    title: "MyDiabetes – Mobile Game Redesign",
    tags: ["UX/UI", "Mobile App", "Gamification", "Healthcare"],
    summary:
      "Redesign des MyDiabetes-Lernspiels für Kinder, das Diabeteswissen spielerisch vermittelt und eine zeitgemäße visuelle Identität schafft.",
    category: "Mobile App UX/UI",
    overview:
      "Die App wurde als Lernwerkzeug für Kinder konzipiert: Ein Avatar wird im Alltag betreut, etwa durch Essen, Insulin und Routinen. Ziel des Redesigns war ein moderneres, klareres und motivierendes Nutzungserlebnis.",
    problem:
      "Die bestehende App wirkte veraltet, uneinheitlich und wenig motivierend. Kerninteraktionen waren nicht intuitiv genug und die visuelle Sprache unterstützte den Lernzweck nur eingeschränkt.",
    process:
      "Ausgehend von einer Analyse der Altversion wurde ein kinderfreundlicher Stylescape mit klarer Ikonografie und spielerischer Farbwelt entwickelt. Danach folgten Wireframes und Hi-Fi-Entwürfe für zentrale Interaktionen.",
    solution:
      "Die neue Version bietet eine lebendige, gut verständliche Benutzerführung mit spielnahem Charakter. Lerninhalte bleiben zentral, wirken aber deutlich zugänglicher und emotional positiver.",
    results:
      "Das Redesign verbindet Bildung und Unterhaltung wirksam. Kinder verstehen Diabetes-Management besser, bleiben länger engagiert und erhalten eine sichere, motivierende Lernerfahrung.",
  },
  "xocoatl-branding": {
    title: "Xocoatl – Der Kakao der Azteken",
    tags: ["Branding", "Logodesign", "Packaging", "Web Design", "Identity", "Brand Guide"],
    summary:
      "Branding-Projekt für Xocoatl: ein traditionelles aztekisches Kakaogetränk modern, hochwertig und nachhaltig im Markt positionieren.",
    category: "Brand Identity & Packaging",
    overview:
      "Xocoatl ist ein Identity-Projekt, das ein traditionelles Kakaoprodukt in den modernen Retail-Kontext überträgt. Die Gestaltung balanciert Tradition und Moderne und betont Authentizität, Stärke und Transparenz.",
    problem:
      "Viele Kakao-Brands arbeiten mit Klischees und zu wenig Storytelling. Xocoatl brauchte eine visuelle Identität, die Herkunft, Qualität und Nachhaltigkeit klar kommuniziert und sich im Regal differenziert.",
    process:
      "Der Prozess umfasste Konzeptarbeit zu Herkunft und Zutatenreinheit, den Aufbau eines Stylescapes sowie die Entwicklung von Logo, Packaging, Landingpage und Merch. Alle Assets wurden im Brand Guide konsolidiert.",
    solution:
      "Geliefert wurde ein vollständiges Branding mit prägender Wortmarke, Illustration, Packaging-System, Web-Entwurf und Merch. Das visuelle System ist robust, modern und skalierbar.",
    results:
      "Xocoatl erhält dadurch einen hochwertigen, authentischen Marktauftritt. Packaging und digitale Touchpoints wirken konsistent und premium. Der Brand Guide schafft eine belastbare Grundlage für Wachstum.",
  },
  "agility-plus": {
    title: "Agility Plus",
    tags: ["UX/UI", "Branding", "Produktdesign", "Sports Tech", "Rehabilitation"],
    summary:
      "Agility Plus ist ein modulares digitales Trainingssystem, das körperliche Agilität und kognitive Reize über LED-gestützte Übungen und App-Steuerung verbindet.",
    category: "UX/UI & Produktdesign",
    overview:
      "Agility Plus ist ein mobiles Koordinationstrainingssystem für Körper und Geist. Eine 7x7-LED-Matrix in Kombination mit App-Logik ermöglicht reaktionsbasiertes Training für Sport, Coaching und Rehabilitation.",
    problem:
      "Klassische Trainingsmethoden sind oft monoton, wenig messbar und kognitiv unterfordernd. Das führt zu sinkender Motivation, ineffizienten Prozessen und höherem Verletzungsrisiko.",
    process:
      "Das Konzept wurde in vielen Prototyping- und Testrunden mit Vereinen, Athleten, Physios und Sportwissenschaftlern iteriert. Die Erkenntnisse flossen direkt in UX, Gamification und MVP-Funktionen ein.",
    solution:
      "Die Lösung kombiniert LED-Impulse mit App-basierten Trainingsprogrammen und spielerischen Challenges. Das modulare Hardware-Setup ist schnell einsatzbereit und für zukünftige Sensorik vorbereitet.",
    results:
      "Frühe Tests zeigten hohe Motivation und positives Feedback. Agility Plus steigert Trainingseffizienz, unterstützt sichere Belastungssteuerung und hat das Potenzial, sich als neuer Standard in Sport und Therapie zu etablieren.",
  },
  "burrito-casa": {
    title: "Burrito Casa",
    tags: ["Branding", "Konzeptprojekt", "Food Service"],
    summary:
      "Eigeninitiiertes Konzeptprojekt, wie eine moderne Burrito- und Taco-Marke über digitale und physische Touchpoints konsistent gestaltet werden kann.",
    category: "Konzept / Branding",
    overview:
      "Burrito Casa ist ein spekulatives Designprojekt für ein verspieltes, modernes Restaurantkonzept. Ziel war die Verbindung aus starker visueller Identität, mutiger Typografie und konsistentem Markenauftritt.",
    problem:
      "Es gab keinen realen Kundenauftrag. Das Projekt diente als bewusst gesetzte Design-Challenge, um Branding-, UI/UX- und Identity-Skills im Food-Bereich weiterzuentwickeln.",
    process:
      "Aus Moodboards entstanden Stylescape, Logo-Iterationen und Mockups für digitale und physische Anwendungen wie Menüs, Packaging, Social Media und Mobile Ordering.",
    solution:
      "Das Ergebnis ist eine mutige, eigenständige Marke mit lebendiger Farbwelt, moderner Typografie und illustrativer Sprache - übertragbar auf Packaging, Merch und App-Erlebnis.",
    results:
      "Burrito Casa zeigt die Entwicklung eines kompletten Markensystems von Grund auf und verbindet Strategie, visuelle Identität und User Experience zu einer konsistenten Vision.",
  },
  tailmate: {
    title: "TailMate",
    tags: ["Branding", "UI/UX Design", "Konzeptprojekt"],
    summary:
      "Konzeptprojekt für eine moderne Hunde-Adoptionsplattform mit neuer Markenidentität, spielerischer Visualität und benutzerfreundlicher Website-Struktur.",
    category: "Konzept / Branding",
    overview:
      "TailMate entstand aus der Beobachtung, dass viele Adoptionsseiten veraltet wirken und emotional wenig mitnehmen. Das Projekt entwickelt eine warme, moderne und vertrauensvolle Alternative.",
    problem:
      "Viele Adoptionsseiten leiden unter alter Interface-Qualität, inkonsistentem Branding und fehlender Storytelling-Tiefe für einzelne Tiere.",
    process:
      "Dazu wurden eine spielerische Markenidentität, ein Stylescape mit warmen Farben und pfoteninspirierten Elementen sowie Mockups für den gesamten Adoptionsfluss erstellt.",
    solution:
      "Die Lösung kombiniert freundliche Illustration, klares Designsystem und nahtlosen Flow. Die Marke transportiert Wärme, Vertrauen und Freude - zentrale Werte bei Adoption.",
    results:
      "TailMate zeigt, wie sich Branding und UX/UI zu einem kohärenten Produkt verbinden lassen und wie durchdachtes Design aus einer funktionalen Website ein emotionales Erlebnis macht.",
  },
};
