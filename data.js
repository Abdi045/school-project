// =====================================================================
//  data.js – part 1: REAL HBO INTERNSHIP LISTINGS
//  Every listing was opened and checked on 11 December 2026:
//  it was open and it accepts HBO students.
//  Descriptions are written in our own words. Listings close quickly:
//  always check the original link.
//
//  Each internship has English text, plus an "nl" part with the Dutch text.
//  payType: "Paid", "Allowance" or "Not stated"
//  Use "" for anything the listing didn't say.
// =====================================================================

const LAST_CHECKED = { en: "11 December 2026", nl: "11 december 2026" };

const INTERNSHIPS = [
  {
    company: "European Hematology Association (EHA)",
    title: "Digital Marketing Intern",
    field: "Marketing & Communication",
    location: "The Hague",
    level: "MBO, Associate Degree, HBO or university",
    payType: "Paid",
    payAmount: "€775 / month",
    language: "English",
    start: "February 2027",
    duration: "3–6 months, 32–40 hours a week",
    deadline: "18 December 2026",
    description: "Help the marketing team of a European medical association with its digital marketing. Hybrid: at least 3 days a week at the office in The Hague.",
    requirements: [
      "Enrolled at a recognised school during the whole internship",
      "Preferably studying marketing, communication, digital media or commercial economics",
      "Excellent English",
      "Living in the Netherlands (non-EU/EEA students need the right to work here)",
      "Available at least 3 months, 32–40 hours a week",
      "No work experience needed – social media, Canva or video editing is a bonus"
    ],
    howToApply: "Send your CV and motivation letter with the “Apply” button on the listing.",
    nl: {
      title: "Stagiair Digital Marketing",
      level: "Mbo, Associate Degree, hbo of universiteit",
      start: "februari 2027",
      duration: "3–6 maanden, 32–40 uur per week",
      deadline: "18 december 2026",
      description: "Help het marketingteam van een Europese medische vereniging met digitale marketing. Hybride: minstens 3 dagen per week op kantoor in Den Haag.",
      requirements: [
        "Ingeschreven bij een erkende opleiding tijdens de hele stage",
        "Bij voorkeur een studie marketing, communicatie, digitale media of commerciële economie",
        "Uitstekend Engels",
        "Je woont in Nederland (studenten van buiten de EU/EER moeten hier mogen werken)",
        "Minstens 3 maanden beschikbaar, 32–40 uur per week",
        "Geen werkervaring nodig – social media, Canva of video bewerken is een pluspunt"
      ],
      howToApply: "Stuur je cv en motivatiebrief via de knop “Apply” in de vacature."
    },
    url: "https://ehaweb.org/digital-marketing-intern"
  },
  {
    company: "Hotelschool The Hague",
    title: "Content Marketing & Communications Intern",
    field: "Marketing & Communication",
    location: "The Hague",
    level: "HBO or WO (bachelor or master), 3rd or 4th year",
    payType: "Allowance",
    payAmount: "",
    language: "English",
    start: "February 2027",
    duration: "4–6 months, 40 hours a week",
    deadline: "",
    description: "Create content – mostly short videos – for the social media of a hospitality business school. Hybrid: campus The Hague, campus Amsterdam or at home.",
    requirements: [
      "Enrolled in a bachelor (HBO/WO) or master programme at a Dutch school",
      "In your 3rd or 4th year",
      "Studying marketing, communication, media or something similar",
      "Excellent English, written and spoken",
      "Available 40 hours a week for 4–6 months",
      "Comfortable with Instagram and TikTok video, Canva, video editing and AI content tools"
    ],
    howToApply: "Apply with the “Apply” button on the listing. Interviews are on 14 and 15 December 2026, so apply quickly.",
    nl: {
      title: "Stagiair Content Marketing & Communicatie",
      level: "Hbo of wo (bachelor of master), 3e of 4e jaar",
      start: "februari 2027",
      duration: "4–6 maanden, 40 uur per week",
      deadline: "",
      description: "Maak content – vooral korte video's – voor de social media van een hotelschool. Hybride: campus Den Haag, campus Amsterdam of thuis.",
      requirements: [
        "Ingeschreven bij een bachelor- (hbo/wo) of masteropleiding in Nederland",
        "In je 3e of 4e jaar",
        "Een studie marketing, communicatie, media of iets vergelijkbaars",
        "Uitstekend Engels, in woord en geschrift",
        "40 uur per week beschikbaar, 4–6 maanden",
        "Handig met Instagram- en TikTok-video's, Canva, video bewerken en AI-tools voor content"
      ],
      howToApply: "Solliciteer via de knop “Apply” in de vacature. De gesprekken zijn op 14 en 15 december 2026, dus wees er snel bij."
    },
    url: "https://freehire.me/jobs/content-marketing-communications-intern-hotelschool-the-hague-ogz2wz4p"
  },
  {
    company: "Beelden aan Zee (museum)",
    title: "Marketing, Communication & Sales Intern",
    field: "Marketing & Communication",
    location: "The Hague",
    level: "HBO bachelor, 3rd or 4th year",
    payType: "Paid",
    payAmount: "€480–600 / month",
    language: "Dutch & English",
    start: "February 2027",
    duration: "20–24 weeks, 32–40 hours a week",
    deadline: "28 February 2027",
    description: "Help a sculpture museum in Scheveningen with its marketing plan for tourists, press contacts, news content and its customer database.",
    requirements: [
      "HBO student in your 3rd or 4th year",
      "Studying tourism & management, hotel school, marketing & communication or similar",
      "Good Dutch and English",
      "Communicative, precise and able to work independently",
      "Available 32–40 hours a week for 20–24 weeks"
    ],
    howToApply: "Email your CV and motivation letter to the museum (the address is on the listing).",
    nl: {
      title: "Stagiair Marketing, Communicatie & Sales",
      level: "Hbo-bachelor, 3e of 4e jaar",
      start: "februari 2027",
      duration: "20–24 weken, 32–40 uur per week",
      deadline: "28 februari 2027",
      description: "Help een beeldenmuseum in Scheveningen met het marketingplan voor toeristen, perscontacten, nieuwsberichten en het klantenbestand.",
      requirements: [
        "Hbo-student in je 3e of 4e jaar",
        "Een studie toerisme & management, hotelschool, marketing & communicatie of vergelijkbaar",
        "Goed Nederlands en Engels",
        "Communicatief, nauwkeurig en zelfstandig",
        "32–40 uur per week beschikbaar, 20–24 weken"
      ],
      howToApply: "Mail je cv en motivatiebrief naar het museum (het adres staat in de vacature)."
    },
    url: "https://stageplaza.nl/stage/151273/uitdagende-stage-in-marketing-communicatie-sales-direct-aan-zee/"
  },
  {
    company: "Economy",
    title: "Online Marketing Intern",
    field: "Marketing & Communication",
    location: "Delft",
    level: "HBO (AD, bachelor or master) or WO",
    payType: "Paid",
    payAmount: "€400 / month",
    language: "",
    start: "January 2027",
    duration: "10–26 weeks, 32–40 hours a week",
    deadline: "31 March 2027",
    description: "Write SEO content and articles, do SEO work for clients and research competitors and AI tools at an online marketing agency.",
    requirements: [
      "HBO or WO student",
      "Interest in online marketing, SEO and writing",
      "Commercial mindset",
      "Available 32–40 hours a week for 10–26 weeks",
      "No experience needed"
    ],
    howToApply: "Apply through the listing on Stageplaza (you may need a free account).",
    nl: {
      title: "Stagiair Online Marketing",
      level: "Hbo (AD, bachelor of master) of wo",
      start: "januari 2027",
      duration: "10–26 weken, 32–40 uur per week",
      deadline: "31 maart 2027",
      description: "Schrijf SEO-teksten en artikelen, doe SEO-werk voor klanten en onderzoek concurrenten en AI-tools bij een online marketingbureau.",
      requirements: [
        "Hbo- of wo-student",
        "Interesse in online marketing, SEO en schrijven",
        "Commerciële instelling",
        "32–40 uur per week beschikbaar, 10–26 weken",
        "Geen ervaring nodig"
      ],
      howToApply: "Solliciteer via de vacature op Stageplaza (misschien heb je een gratis account nodig)."
    },
    url: "https://stageplaza.nl/stage/151355/online-marketing-stagiair-gezocht-bij-economy-in-delft/"
  },
  {
    company: "CupHub (start-up)",
    title: "Social Media Marketing Intern",
    field: "Marketing & Communication",
    location: "The Hague",
    level: "HBO (AD, bachelor or master) or WO",
    payType: "Allowance",
    payAmount: "",
    language: "",
    start: "February 2027",
    duration: "20–24 weeks, at least 3 days a week",
    deadline: "28 February 2027",
    description: "Run social media campaigns for a start-up, mainly Instagram and Meta ads: test ads and keep the content calendar up to date. The allowance is discussed with you.",
    requirements: [
      "Studying marketing, communication or similar (HBO or WO)",
      "Real social media experience – a school project doesn't count",
      "Experience with, or a strong interest in, Meta ads",
      "Able to work independently",
      "Available at least 3 days a week from February until the summer"
    ],
    howToApply: "Apply through the listing on Stageplaza (you may need a free account).",
    nl: {
      title: "Stagiair Social Media Marketing",
      level: "Hbo (AD, bachelor of master) of wo",
      start: "februari 2027",
      duration: "20–24 weken, minstens 3 dagen per week",
      deadline: "28 februari 2027",
      description: "Draai social-mediacampagnes voor een start-up, vooral Instagram en Meta-advertenties: test advertenties en houd de contentkalender bij. De vergoeding gaat in overleg.",
      requirements: [
        "Een studie marketing, communicatie of vergelijkbaar (hbo of wo)",
        "Echte ervaring met social media – een schoolproject telt niet",
        "Ervaring met, of veel interesse in, Meta-advertenties",
        "Je kunt zelfstandig werken",
        "Minstens 3 dagen per week beschikbaar, van februari tot de zomer"
      ],
      howToApply: "Solliciteer via de vacature op Stageplaza (misschien heb je een gratis account nodig)."
    },
    url: "https://stageplaza.nl/stage/151443/social-media-marketing-stage-mbohbo-bij-startup-cuphub-in-den-haag/"
  },
  {
    company: "SVH (Stichting Vakbekwaamheid Hospitality)",
    title: "Marketing & Communication Intern",
    field: "Marketing & Communication",
    location: "Zoetermeer",
    level: "HBO (AD or bachelor)",
    payType: "Paid",
    payAmount: "up to €400 / month",
    language: "",
    start: "February 2027",
    duration: "At least 20 weeks, 32–40 hours a week",
    deadline: "30 April 2027",
    description: "Make online content, write social media and newsletter texts, help with events and trade fairs like Horecava and keep websites up to date for a hospitality organisation.",
    requirements: [
      "HBO student in communication, media, marketing or hospitality",
      "Affinity with hospitality and social media",
      "Creative, visually strong and a good writer",
      "Available 32–40 hours a week for at least 20 weeks"
    ],
    howToApply: "Email your CV and motivation letter (the address is on the listing).",
    nl: {
      title: "Stagiair Marketing & Communicatie",
      level: "Hbo (AD of bachelor)",
      start: "februari 2027",
      duration: "Minstens 20 weken, 32–40 uur per week",
      deadline: "30 april 2027",
      description: "Maak online content, schrijf teksten voor social media en de nieuwsbrief, help bij evenementen en beurzen zoals Horecava en houd websites bij voor een horecaorganisatie.",
      requirements: [
        "Hbo-student communicatie, media, marketing of hospitality",
        "Affiniteit met de horeca en social media",
        "Creatief, visueel sterk en goed in schrijven",
        "32–40 uur per week beschikbaar, minstens 20 weken"
      ],
      howToApply: "Mail je cv en motivatiebrief (het adres staat in de vacature)."
    },
    url: "https://stageplaza.nl/stage/151408/stage-marketing-en-communicatie-in-zoetermeer/"
  },
  {
    company: "Rijksoverheid (Rijks I-Stagebureau)",
    title: "ICT Internship at the Dutch Government",
    field: "IT & Software",
    location: "The Hague",
    level: "MBO-4, HBO or WO",
    payType: "Paid",
    payAmount: "€800 / month",
    language: "",
    start: "From February 2027",
    duration: "24–40 hours a week",
    deadline: "30 January 2027",
    description: "An ICT internship at a government organisation, for example data and text mining, research on ethical questions around algorithms, or helping staff with ICT. €800 is for 40 hours a week (less for fewer hours).",
    requirements: [
      "Enrolled at a Dutch school (MBO-4, HBO or WO)",
      "Studying ICT or something related",
      "Available 24–40 hours a week",
      "You must be able to get a VOG (certificate of good conduct)",
      "You sign an internship agreement and a confidentiality statement"
    ],
    howToApply: "Click “Solliciteren” on the listing and fill in the form. You can say what kind of ICT work you would like to do.",
    nl: {
      title: "ICT-stage bij de Rijksoverheid",
      level: "Mbo-4, hbo of wo",
      start: "Vanaf februari 2027",
      duration: "24–40 uur per week",
      deadline: "30 januari 2027",
      description: "Een ICT-stage bij een overheidsorganisatie, bijvoorbeeld data- en textmining, onderzoek naar ethische vragen rond algoritmes, of medewerkers helpen met ICT. €800 is voor 40 uur per week (minder bij minder uren).",
      requirements: [
        "Ingeschreven bij een Nederlandse opleiding (mbo-4, hbo of wo)",
        "Een studie ICT of iets verwants",
        "24–40 uur per week beschikbaar",
        "Je moet een VOG (Verklaring Omtrent het Gedrag) kunnen krijgen",
        "Je tekent een stageovereenkomst en een geheimhoudingsverklaring"
      ],
      howToApply: "Klik op “Solliciteren” in de vacature en vul het formulier in. Je kunt aangeven wat voor ICT-werk je graag wilt doen."
    },
    url: "https://www.werkenvoornederland.nl/vacatures/ict-stage-rijksoverheid-mbo-hbo-en-wo-BZK-2026-2474"
  },
  {
    company: "SAM Online Marketing",
    title: "Web Developer Intern",
    field: "IT & Software",
    location: "Leiden",
    level: "MBO or HBO (AD, bachelor or master)",
    payType: "Paid",
    payAmount: "€250 / month",
    language: "",
    start: "January 2027",
    duration: "17–26 weeks, 32–40 hours a week",
    deadline: "31 March 2027",
    description: "Build complete websites for real clients at a small online marketing company, with guidance on planning and deadlines.",
    requirements: [
      "Studying ICT, multimedia design or something similar",
      "Experience with HTML and CSS",
      "Interest in websites and webshops, creative and eager to learn",
      "Available 32–40 hours a week for 17–26 weeks"
    ],
    howToApply: "Email your CV, motivation letter and portfolio (the address is on the listing).",
    nl: {
      title: "Stagiair Webdeveloper",
      level: "Mbo of hbo (AD, bachelor of master)",
      start: "januari 2027",
      duration: "17–26 weken, 32–40 uur per week",
      deadline: "31 maart 2027",
      description: "Bouw complete websites voor echte klanten bij een klein online marketingbedrijf, met begeleiding bij planning en deadlines.",
      requirements: [
        "Een studie ICT, multimedia design of iets vergelijkbaars",
        "Ervaring met HTML en CSS",
        "Interesse in websites en webshops, creatief en leergierig",
        "32–40 uur per week beschikbaar, 17–26 weken"
      ],
      howToApply: "Mail je cv, motivatiebrief en portfolio (het adres staat in de vacature)."
    },
    url: "https://stageplaza.nl/stage/151025/stagiair-webdeveloper-gezocht-bij-sam-online-marketing-in-leiden/"
  },
  {
    company: "Leids Congres Bureau",
    title: "AI & Business Automation Intern",
    field: "IT & Software",
    location: "Leiden",
    level: "HBO (AD, bachelor or master) or WO",
    payType: "Paid",
    payAmount: "€550 / month",
    language: "",
    start: "February 2027",
    duration: "About 5 months, 32–40 hours a week",
    deadline: "",
    description: "Map how work is done at a congress organiser, then build and test AI tools that automate parts of it.",
    requirements: [
      "Studying ICT, Business IT & Management, AI, Computer Science, Technische Bedrijfskunde or Business Innovation",
      "Analytical, with initiative and an interest in AI",
      "Bonus: experience with ChatGPT, Copilot, Power Automate, Make or n8n",
      "Available 32–40 hours a week for about 5 months"
    ],
    howToApply: "Apply through the listing on Stageplaza (you may need a free account).",
    nl: {
      title: "Stagiair AI & Business Automation",
      level: "Hbo (AD, bachelor of master) of wo",
      start: "februari 2027",
      duration: "Ongeveer 5 maanden, 32–40 uur per week",
      deadline: "",
      description: "Breng in kaart hoe het werk gaat bij een congresorganisator, en bouw en test daarna AI-tools die een deel ervan automatiseren.",
      requirements: [
        "Een studie ICT, Business IT & Management, AI, Informatica, Technische Bedrijfskunde of Business Innovation",
        "Analytisch, met initiatief en interesse in AI",
        "Pluspunt: ervaring met ChatGPT, Copilot, Power Automate, Make of n8n",
        "32–40 uur per week beschikbaar, ongeveer 5 maanden"
      ],
      howToApply: "Solliciteer via de vacature op Stageplaza (misschien heb je een gratis account nodig)."
    },
    url: "https://stageplaza.nl/stage/151517/nieuwsgierig-naar-ai-en-klaar-om-de-mogelijkheden-echt-in-de-praktijk-te-brengen-dan-is-deze-hbo-stage-iets-voor-jou/"
  },
  {
    company: "Upfront",
    title: "Supply Chain Intern",
    field: "Logistics & Supply Chain",
    location: "Rotterdam",
    level: "HBO or WO bachelor",
    payType: "Paid",
    payAmount: "€750 / month",
    language: "Dutch",
    start: "1 February 2027",
    duration: "Until 25 June 2027, 5 days a week",
    deadline: "",
    description: "Manage the daily stock of a food brand's stores, order from suppliers, check deliveries and run your own improvement project.",
    requirements: [
      "Studying (HBO/WO) logistics, supply chain management, business administration or similar",
      "This is a final internship: you finish your studies after it",
      "Fluent Dutch",
      "Available 5 days a week, 1 February – 25 June 2027",
      "Good with numbers and Excel or Google Sheets, and accurate",
      "Living in or near Rotterdam"
    ],
    howToApply: "Apply on the company's website (the “Solliciteren op website” button on the listing).",
    nl: {
      title: "Stagiair Supply Chain",
      level: "Hbo- of wo-bachelor",
      start: "1 februari 2027",
      duration: "Tot 25 juni 2027, 5 dagen per week",
      deadline: "",
      description: "Beheer de dagelijkse voorraad van de winkels van een foodmerk, bestel bij leveranciers, controleer leveringen en voer je eigen verbeterproject uit.",
      requirements: [
        "Een studie (hbo/wo) logistiek, supply chain management, bedrijfskunde of vergelijkbaar",
        "Dit is een afstudeerstage: na de stage ben je klaar met studeren",
        "Vloeiend Nederlands",
        "5 dagen per week beschikbaar, 1 februari – 25 juni 2027",
        "Goed met cijfers en Excel of Google Sheets, en nauwkeurig",
        "Je woont in of bij Rotterdam"
      ],
      howToApply: "Solliciteer op de website van het bedrijf (de knop “Solliciteren op website” in de vacature)."
    },
    url: "https://magnet.me/nl-NL/vacature/1120292/stagiair-supply-chain"
  },
  {
    company: "PRMD",
    title: "Financial Property Management Intern",
    field: "Finance & Accounting",
    location: "The Hague",
    level: "HBO (AD or bachelor)",
    payType: "Allowance",
    payAmount: "",
    language: "Dutch",
    start: "January 2027",
    duration: "13–52 weeks, at least 3 days a week",
    deadline: "31 March 2027",
    description: "Send rent invoices and follow up payments, process supplier invoices and help with monthly statements and KPI reports at a property management company.",
    requirements: [
      "HBO student in e.g. Real Estate, Finance & Control, Commercial Economics or Financial Business Management",
      "Preferably both Dutch and English",
      "Interest in property and finance",
      "Available at least 3 days a week"
    ],
    howToApply: "Email a short motivation and your CV (the address is on the listing).",
    nl: {
      title: "Stagiair Financieel Vastgoedbeheer",
      level: "Hbo (AD of bachelor)",
      start: "januari 2027",
      duration: "13–52 weken, minstens 3 dagen per week",
      deadline: "31 maart 2027",
      description: "Verstuur huurfacturen en volg betalingen op, verwerk facturen van leveranciers en help met maandoverzichten en KPI-rapportages bij een vastgoedbeheerder.",
      requirements: [
        "Hbo-student, bijv. Vastgoed & Makelaardij, Finance & Control, Commerciële Economie of Financial Business Management",
        "Bij voorkeur zowel Nederlands als Engels",
        "Interesse in vastgoed en financiën",
        "Minstens 3 dagen per week beschikbaar"
      ],
      howToApply: "Mail een korte motivatie en je cv (het adres staat in de vacature)."
    },
    url: "https://stageplaza.nl/stage/151480/stagiair-financieel-vastgoedbeheer-gezocht-in-den-haag/"
  },
  {
    company: "Taxcount",
    title: "Finance, Tax & Control Intern",
    field: "Finance & Accounting",
    location: "The Hague",
    level: "HBO or WO (bachelor or master)",
    payType: "Paid",
    payAmount: "€500 / month",
    language: "Dutch",
    start: "February 2027",
    duration: "10–26 weeks, 32–40 hours a week",
    deadline: "30 April 2027",
    description: "Work on tax returns (VAT and corporate tax), bookkeeping, financial analysis and audit support at a tax advisory firm.",
    requirements: [
      "HBO or WO student",
      "Excellent Dutch, spoken and written",
      "Good with numbers and analytical",
      "Microsoft 365, and bookkeeping software (or willing to learn it)",
      "Interest in tax"
    ],
    howToApply: "Apply through the listing on Stageplaza (you may need a free account).",
    nl: {
      title: "Stagiair Finance, Tax & Control",
      level: "Hbo of wo (bachelor of master)",
      start: "februari 2027",
      duration: "10–26 weken, 32–40 uur per week",
      deadline: "30 april 2027",
      description: "Werk aan belastingaangiftes (btw en vennootschapsbelasting), boekhouding, financiële analyses en controlewerk bij een belastingadvieskantoor.",
      requirements: [
        "Hbo- of wo-student",
        "Uitstekend Nederlands, in woord en geschrift",
        "Goed met cijfers en analytisch",
        "Microsoft 365, en boekhoudsoftware (of bereid het te leren)",
        "Interesse in belastingen"
      ],
      howToApply: "Solliciteer via de vacature op Stageplaza (misschien heb je een gratis account nodig)."
    },
    url: "https://stageplaza.nl/stage/151372/stage-finance-tax-control-in-den-haag/"
  },
  {
    company: "Bouwbedrijf Dubru",
    title: "Office, HR & Administration Intern",
    field: "HR & Management",
    location: "The Hague",
    level: "MBO, HBO (AD, bachelor or master) or WO bachelor",
    payType: "Paid",
    payAmount: "€500 / month",
    language: "",
    start: "January 2027",
    duration: "10–52 weeks, full-time",
    deadline: "31 March 2027",
    description: "Help with recruitment and selection, personnel and financial administration, social media and office management at a construction company.",
    requirements: [
      "Studying business administration, commercial economics, entrepreneurship or administration",
      "Enthusiasm and motivation – they teach you the rest",
      "Available full-time"
    ],
    howToApply: "Email your motivation letter and CV with the subject “Vacature stagiair” (the address is on the listing).",
    nl: {
      title: "Stagiair Kantoor, HR & Administratie",
      level: "Mbo, hbo (AD, bachelor of master) of wo-bachelor",
      start: "januari 2027",
      duration: "10–52 weken, fulltime",
      deadline: "31 maart 2027",
      description: "Help met werving en selectie, personeels- en financiële administratie, social media en kantoorbeheer bij een bouwbedrijf.",
      requirements: [
        "Een studie bedrijfskunde, commerciële economie, ondernemerschap of administratie",
        "Enthousiasme en motivatie – de rest leren ze je",
        "Fulltime beschikbaar"
      ],
      howToApply: "Mail je motivatiebrief en cv met het onderwerp “Vacature stagiair” (het adres staat in de vacature)."
    },
    url: "https://stageplaza.nl/stage/151313/stage-werkvoorbereider-administratief-medewerker-dubru-vastgoed/"
  },
  {
    company: "Claimhof",
    title: "Personal Injury Law Intern",
    field: "Law & Government",
    location: "Rijswijk",
    level: "HBO bachelor, 3rd or final year",
    payType: "Paid",
    payAmount: "€400 / month",
    language: "",
    start: "January 2027",
    duration: "20–52 weeks, 24–40 hours a week",
    deadline: "31 March 2027",
    description: "Write claim letters and reports, help assess case files and prepare and join client meetings at a personal injury firm.",
    requirements: [
      "Studying HBO-Rechten or Social Juridische Dienstverlening (SJD)",
      "In your 3rd or final year",
      "Proactive, independent, accurate and structured",
      "Living near Rijswijk"
    ],
    howToApply: "Apply through the listing on Stageplaza (you may need a free account).",
    nl: {
      title: "Stagiair Letselschadejurist",
      level: "Hbo-bachelor, 3e of laatste jaar",
      start: "januari 2027",
      duration: "20–52 weken, 24–40 uur per week",
      deadline: "31 maart 2027",
      description: "Schrijf aansprakelijkheidsbrieven en rapporten, help dossiers beoordelen en bereid klantgesprekken voor en neem eraan deel bij een letselschadebureau.",
      requirements: [
        "Een studie hbo-rechten of Sociaal Juridische Dienstverlening (SJD)",
        "In je 3e of laatste jaar",
        "Proactief, zelfstandig, nauwkeurig en gestructureerd",
        "Je woont in de buurt van Rijswijk"
      ],
      howToApply: "Solliciteer via de vacature op Stageplaza (misschien heb je een gratis account nodig)."
    },
    url: "https://stageplaza.nl/stage/151050/hbo-rechten-sjd-letselschade-stagiair/"
  },
  {
    company: "Coeo Incasso",
    title: "Debt Collection Specialist Intern",
    field: "Law & Government",
    location: "Rotterdam",
    level: "MBO-4 or HBO (AD or bachelor)",
    payType: "Paid",
    payAmount: "€750 / month",
    language: "Dutch",
    start: "February 2027",
    duration: "17–52 weeks, 32–40 hours a week",
    deadline: "30 April 2027",
    description: "Follow up debtor files, handle objections by phone and letter and set up payment arrangements at a debt collection company.",
    requirements: [
      "Studying SJD or law (HBO)",
      "Good Dutch, spoken and written",
      "You must hand in a VOG (certificate of good conduct)",
      "Persistent, proactive and communicative"
    ],
    howToApply: "Apply through the company's “Werken bij” page, linked from the listing.",
    nl: {
      title: "Stagiair Incassospecialist",
      level: "Mbo-4 of hbo (AD of bachelor)",
      start: "februari 2027",
      duration: "17–52 weken, 32–40 uur per week",
      deadline: "30 april 2027",
      description: "Volg dossiers van debiteuren op, handel bezwaren af per telefoon en brief en maak betalingsafspraken bij een incassobureau.",
      requirements: [
        "Een studie SJD of rechten (hbo)",
        "Goed Nederlands, in woord en geschrift",
        "Je moet een VOG (Verklaring Omtrent het Gedrag) inleveren",
        "Doorzetter, proactief en communicatief"
      ],
      howToApply: "Solliciteer via de pagina “Werken bij” van het bedrijf, gelinkt in de vacature."
    },
    url: "https://stageplaza.nl/stage/151350/uitdagende-hbo-stage-incassospecialist-in-rotterdam-nabij-metrostation/"
  }
];


// =====================================================================
//  data.js – part 2: reviews from the student survey
//  (used by the chatbot and the facts on the home page)
//  Only reviews where the student answered "Yes" to
//  "May we show your anonymous review?" are included.
//  Texts are lightly edited (spelling, translated from Dutch, shortened).
// =====================================================================

const REVIEWS = [
  {
    company: "Certify 360 EdTech Group",
    faculty: "Business, Finance & Marketing",
    programme: "Finance & Control",
    field: "Finance & Accounting",
    location: "Rotterdam",
    pay: "Paid",
    language: "Dutch",
    tasks: "Booking invoices, bank processing, customer contact",
    rating: 5,
    returnOffer: "Yes",
    recommend: "Yes",
    review: "Good salary and close to home.",
    foundVia: "Job site"
  },
  {
    company: "Euronext",
    faculty: "Business, Finance & Marketing",
    programme: "International Business",
    field: "Finance & Accounting",
    location: "Amsterdam",
    pay: "Paid",
    language: "Dutch & English",
    tasks: "Revenue operations, revenue data, SaaS usage analytics, internal improvements",
    rating: 4,
    returnOffer: "No, but I wanted one",
    recommend: "Yes",
    review: "The team was very nice and the office is in the Dutch stock exchange building.",
    foundVia: "LinkedIn"
  },
  {
    company: "Vermilion Energy",
    faculty: "Business, Finance & Marketing",
    programme: "International Business",
    field: "Finance & Accounting",
    location: "Netherlands & Germany",
    pay: "Paid",
    language: "English",
    tasks: "Accounts payable, SAP, Snowflake, project valuation and budgeting, acquisition valuation",
    rating: 5,
    returnOffer: "No, but that was not my goal",
    recommend: "Maybe",
    review: "I liked the challenge and the variety of work in a small team. There was not much time to learn, a lot of work, and overtime doesn't count towards internship hours.",
    foundVia: "Open application, personal network"
  },
  {
    company: "Booking.com",
    faculty: "Business, Finance & Marketing",
    programme: "International Business",
    field: "Finance & Accounting",
    location: "Amsterdam",
    pay: "Paid",
    language: "English",
    tasks: "Reconciliation, forecasting, analysing, internal audit",
    rating: 5,
    returnOffer: "Yes",
    recommend: "Yes",
    review: "The environment was perfect.",
    foundVia: "LinkedIn"
  },
  {
    company: "", // student preferred not to name the company
    faculty: "Technology, Innovation & Society",
    programme: "Industrial Design Engineering",
    field: "Design & Media",
    location: "Delft",
    pay: "Expense allowance",
    language: "Dutch & English",
    tasks: "Weaving, designing, client meetings, making presentations",
    rating: 3,
    returnOffer: "Yes",
    recommend: "Maybe",
    review: "What I liked most was the depth of the field. What I liked least was the size of the company – I sometimes felt lonely.",
    foundVia: "Other"
  },
  {
    company: "Microsoft",
    faculty: "IT & Design",
    programme: "Software Engineering",
    field: "IT & Software",
    location: "Amsterdam",
    pay: "Paid",
    language: "Dutch & English",
    tasks: "Helping customers with their digital transformation to AI",
    rating: 5,
    returnOffer: "Yes",
    recommend: "Yes",
    review: "I liked working at a big tech company, with the benefits and network that come with it. It was hard to understand such a large organisation quickly.",
    foundVia: "Personal network"
  },
  {
    company: "Mission Vale",
    faculty: "Social Work & Education",
    programme: "Minor",
    field: "Education & Social Work",
    location: "South Africa",
    pay: "Unpaid",
    language: "English",
    tasks: "Handing out bread and helping in a shop",
    rating: 4,
    returnOffer: "No, but that was not my goal",
    recommend: "Maybe",
    review: "The people were very friendly, but it was not a very challenging internship.",
    foundVia: "Other"
  },
  {
    company: "Essential Aesthetics",
    faculty: "Public Management, Law & Safety",
    programme: "International and European Law",
    field: "Law & Government",
    location: "The Hague",
    pay: "Paid",
    language: "Dutch & English",
    tasks: "Compliance and audit preparations",
    rating: 3,
    returnOffer: "Yes",
    recommend: "No",
    review: "I enjoyed the learning curve, but I did not get along with my boss.",
    foundVia: "Other"
  },
  {
    company: "The Hague Institute for Geopolitics",
    faculty: "Public Management, Law & Safety",
    programme: "International and European Law",
    field: "Law & Government",
    location: "The Hague",
    pay: "Unpaid",
    language: "English",
    tasks: "Writing a research article",
    rating: 5,
    returnOffer: "Yes",
    recommend: "Yes",
    review: "The team is really supportive and work-life balance is a priority for the bosses.",
    foundVia: "Personal network"
  },
  {
    company: "University of Applied Sciences Utrecht",
    faculty: "Management & Organisation",
    programme: "European Studies",
    field: "Research & Policy",
    location: "Utrecht",
    pay: "Paid",
    language: "Dutch & English",
    tasks: "Research on the EU Erasmus+ programme, developing a grant-writing training, project meetings",
    rating: 3,
    returnOffer: "Yes",
    recommend: "No",
    review: "I liked seeing how my EU knowledge is used in practice, the networking opportunities and the freedom in planning my own work. I would have liked it to be more international – the culture is still very Dutch.",
    foundVia: "Personal network"
  },
  {
    company: "French Tech Amsterdam",
    faculty: "Management & Organisation",
    programme: "European Studies",
    field: "Law & Government",
    location: "Amstelveen",
    pay: "Paid",
    language: "French & English",
    tasks: "Showcasing French start-ups in defence, cybersecurity and tech, and connecting the French and Dutch ecosystems",
    rating: 4,
    returnOffer: "No, but that was not my goal",
    recommend: "Yes",
    review: "Liked most: flexible work location, a paid position, working with French and Dutch government institutions, and the networking. Less good: contact outside working hours and some uncertainty about workdays.",
    foundVia: "LinkedIn, personal network"
  },
  {
    company: "Slovak Basketball Association",
    faculty: "Management & Organisation",
    programme: "European Studies",
    field: "Marketing & Communication",
    location: "Bratislava, Slovakia",
    pay: "Unpaid",
    language: "English",
    tasks: "Erasmus+ preparation, marketing of matches, administration",
    rating: 5,
    returnOffer: "Yes",
    recommend: "Yes",
    review: "The people I met during my internship, and the chance to take part in Erasmus+.",
    foundVia: "LinkedIn"
  },
  {
    company: "Dutch Royal Mint",
    faculty: "Management & Organisation",
    programme: "European Studies",
    field: "Sustainability",
    location: "Houten",
    pay: "Paid",
    language: "Dutch & English",
    tasks: "Sustainability reports, coin quality reports, setting up an effective internal system",
    rating: 5,
    returnOffer: "Yes",
    recommend: "Maybe",
    review: "Very interesting: I learn how coins are produced, quality-checked and how it all connects to sustainability. It would be better with more explanation of my tasks and more openness from colleagues towards interns.",
    foundVia: "Other"
  },
  {
    company: "The Hague Humanity Hub",
    faculty: "Management & Organisation",
    programme: "European Studies",
    field: "HR & Management",
    location: "The Hague",
    pay: "Paid",
    language: "Dutch & English",
    tasks: "Event coordination, planning, logistics, bookings, client communication",
    rating: 4,
    returnOffer: "No, but I wanted one",
    recommend: "Yes",
    review: "I enjoyed the organisational tasks, but every intern is thrown in at the deep end, so you have to learn to work under pressure.",
    foundVia: "LinkedIn, THUAS"
  },
  {
    company: "CHATA",
    faculty: "Management & Organisation",
    programme: "European Studies",
    field: "Marketing & Communication",
    location: "Willemstad, Curaçao",
    pay: "Paid",
    language: "Dutch",
    tasks: "Organising events to raise money for local cultural projects",
    rating: 4,
    returnOffer: "No, but that was not my goal",
    recommend: "Yes",
    review: "Being abroad in a tropical destination was a plus, and I had a lot of creative freedom. Downsides were the language barrier at times and the very American work culture.",
    foundVia: "THUAS"
  }
];
