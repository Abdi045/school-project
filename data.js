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
  },
  {
    company: "Plan A event management",
    title: "Event Manager Intern",
    field: "Hospitality & Events",
    location: "Amsterdam",
    level: "MBO 4 or HBO (Associate Degree, bachelor)",
    payType: "Paid",
    payAmount: "€350 / month",
    language: "English",
    start: "January 2027",
    duration: "20–40 weeks, 32–40 hours a week",
    deadline: "31 March 2027",
    description: "Help an incoming tour operator in central Amsterdam handle bookings and requests, welcome visiting groups and coordinate with suppliers and foreign event agencies. Open as a graduation or work placement.",
    requirements: [
      "MBO 4 or HBO student",
      "Good English (daily contact with foreign clients)",
      "Passion for events and a commercial attitude",
      "Independent, accurate and punctual",
      "Available 4–5 days a week"
    ],
    howToApply: "Email your CV and motivation letter; the address is on the listing.",
    nl: {
      title: "Stagiair Eventmanager",
      level: "Mbo 4 of hbo (Associate Degree, bachelor)",
      start: "januari 2027",
      duration: "20–40 weken, 32–40 uur per week",
      deadline: "31 maart 2027",
      description: "Help een incoming touroperator in het centrum van Amsterdam met boekingen en aanvragen, het ontvangen van groepen en het afstemmen met leveranciers en buitenlandse eventbureaus. Mogelijk als afstudeer- of meewerkstage.",
      requirements: [
        "Mbo 4- of hbo-student",
        "Goed Engels (dagelijks contact met buitenlandse klanten)",
        "Liefde voor events en een commerciële houding",
        "Zelfstandig, nauwkeurig en punctueel",
        "Beschikbaar 4–5 dagen per week"
      ],
      howToApply: "Mail je cv en motivatiebrief; het adres staat in de vacature."
    },
    url: "https://stageplaza.nl/stage/151144/evenementenbureau-plan-a-zoekt-stagiair/"
  },
  {
    company: "Gire Mobility",
    title: "Graduation Internship HRM / Recruitment",
    field: "HR & Management",
    location: "Amsterdam",
    level: "HBO bachelor, graduation phase",
    payType: "Paid",
    payAmount: "€500 / month",
    language: "Dutch & English",
    start: "February 2027",
    duration: "5 months (February–June 2027), 32–40 hours a week",
    deadline: "30 April 2027",
    description: "Research why many recruited drivers never become active, combining recruitment work, ride-alongs and analysis of data, surveys and interviews. You shape the research question with the company and your school.",
    requirements: [
      "HBO student in graduation phase, preferably HRM, Business Administration or Applied Psychology",
      "Fluent Dutch and good English",
      "Driving licence B",
      "Comfortable with Excel or Google Sheets",
      "Independent with own initiative"
    ],
    howToApply: "Email your CV and a short motivation; the address is on the listing.",
    nl: {
      title: "Afstudeerstage HRM / Recruitment",
      level: "Hbo-bachelor, afstudeerfase",
      start: "februari 2027",
      duration: "5 maanden (februari–juni 2027), 32–40 uur per week",
      deadline: "30 april 2027",
      description: "Onderzoek waarom veel geworven chauffeurs nooit actief gaan rijden, met recruitmentwerk, meerijden en analyse van data, enquêtes en interviews. De onderzoeksvraag bepaal je samen met het bedrijf en je opleiding.",
      requirements: [
        "Hbo-student in de afstudeerfase, bij voorkeur HRM, Bedrijfskunde of Toegepaste Psychologie",
        "Vloeiend Nederlands en goed Engels",
        "Rijbewijs B",
        "Handig met Excel of Google Sheets",
        "Zelfstandig met eigen initiatief"
      ],
      howToApply: "Mail je cv en een korte motivatie; het adres staat in de vacature."
    },
    url: "https://stageplaza.nl/stage/151424/afstudeerstage-hrm-recruitment-hbo-amsterdam/"
  },
  {
    company: "Het Faire Oosten",
    title: "Operations & Project Management Intern",
    field: "Logistics & Supply Chain",
    location: "Amsterdam",
    level: "MBO 4, HBO (Associate Degree, bachelor) or WO bachelor",
    payType: "Allowance",
    payAmount: "",
    language: "Dutch & English",
    start: "January 2027",
    duration: "To be agreed (10–104 weeks), 16–40 hours a week",
    deadline: "31 March 2027",
    description: "Keep the operation running at a fair-trade wholesaler in Amsterdam-Oost: manage stock, process orders and returns, handle supplier and customer emails and help with invoicing.",
    requirements: [
      "Working and thinking at HBO level",
      "Very good Dutch and sufficient English",
      "Good MS Office and Excel skills",
      "Proactive, flexible and solution-oriented"
    ],
    howToApply: "Email your motivation letter, CV and a photo; the address is on the listing.",
    nl: {
      title: "Stagiair Operations & Projectmanagement",
      level: "Mbo 4, hbo (Associate Degree, bachelor) of wo-bachelor",
      start: "januari 2027",
      duration: "In overleg (10–104 weken), 16–40 uur per week",
      deadline: "31 maart 2027",
      description: "Houd de operatie draaiende bij een fairtrade-groothandel in Amsterdam-Oost: voorraad beheren, orders en retouren verwerken, mailen met leveranciers en klanten en helpen bij facturatie.",
      requirements: [
        "Werk- en denkniveau hbo",
        "Zeer goed Nederlands en voldoende Engels",
        "Goede kennis van MS Office en Excel",
        "Proactief, flexibel en oplossingsgericht"
      ],
      howToApply: "Mail je motivatiebrief, cv en een foto; het adres staat in de vacature."
    },
    url: "https://stageplaza.nl/stage/151038/stage-operations-project-management/"
  },
  {
    company: "Magenta Films",
    title: "Film & Photo Production Intern",
    field: "Design & Media",
    location: "Amsterdam",
    level: "MBO 4 or HBO (Associate Degree, bachelor)",
    payType: "Paid",
    payAmount: "€575 / month (gross)",
    language: "Dutch & English",
    start: "January 2027",
    duration: "About 6 months, 40 hours a week",
    deadline: "31 March 2027",
    description: "Assist the production team of a film and photography agency, from location research, crew calls and call sheets to working on set and making behind-the-scenes content.",
    requirements: [
      "MBO 4 or HBO student",
      "Fluent Dutch and English",
      "Full-time (40 hours) for about six months",
      "Driving licence",
      "Living in or near Amsterdam",
      "Passion for film and photography; production experience is a plus"
    ],
    howToApply: "Email your CV and motivation letter; the address is on the listing.",
    nl: {
      title: "Stagiair Film- en Fotoproductie",
      level: "Mbo 4 of hbo (Associate Degree, bachelor)",
      start: "januari 2027",
      duration: "Ongeveer 6 maanden, 40 uur per week",
      deadline: "31 maart 2027",
      description: "Ondersteun het productieteam van een film- en fotografiebureau, van locatieonderzoek, crew bellen en callsheets tot werken op de set en behind-the-scenes content maken.",
      requirements: [
        "Mbo 4- of hbo-student",
        "Vloeiend Nederlands en Engels",
        "Fulltime (40 uur) voor ongeveer zes maanden",
        "Rijbewijs",
        "Woonachtig in of rond Amsterdam",
        "Passie voor film en fotografie; productie-ervaring is een pre"
      ],
      howToApply: "Mail je cv en motivatiebrief; het adres staat in de vacature."
    },
    url: "https://stageplaza.nl/stage/151462/magenta-films-zoekt-productie-stagiair/"
  },
  {
    company: "M-Cube (Notice Branded Media)",
    title: "Software Development Intern",
    field: "IT & Software",
    location: "Amsterdam",
    level: "MBO 4, HBO (Associate Degree, bachelor) or WO",
    payType: "Allowance",
    payAmount: "",
    language: "Dutch",
    start: "February 2027",
    duration: "16–52 weeks, 32–40 hours a week",
    deadline: "30 April 2027",
    description: "Build widgets for digital signage and AV solutions, work with APIs and data formats, and test HTML and hardware alongside the software team.",
    requirements: [
      "MBO or HBO student in software development or similar",
      "Familiarity with HTML, CSS and JavaScript",
      "Understanding of APIs and formats like REST, JSON and XML",
      "Independent, with initiative"
    ],
    howToApply: "Apply via the Stageplaza listing (free account required).",
    nl: {
      title: "Stagiair Softwareontwikkeling",
      level: "Mbo 4, hbo (Associate Degree, bachelor) of wo",
      start: "februari 2027",
      duration: "16–52 weken, 32–40 uur per week",
      deadline: "30 april 2027",
      description: "Bouw widgets voor digital signage- en AV-oplossingen, werk met API's en dataformaten en test HTML en hardware samen met het softwareteam.",
      requirements: [
        "Mbo- of hbo-student softwareontwikkeling of vergelijkbaar",
        "Kennis van HTML, CSS en JavaScript",
        "Begrip van API's en formaten zoals REST, JSON en XML",
        "Zelfstandig en met initiatief"
      ],
      howToApply: "Solliciteer via de vacature op Stageplaza (gratis account nodig)."
    },
    url: "https://stageplaza.nl/stage/150649/gezocht-niet-zomaar-een-stagiaire-software-ontwikkeling/"
  },
  {
    company: "BOLDKING",
    title: "Supply Chain & Process Optimisation Internship",
    field: "Logistics & Supply Chain",
    location: "Amsterdam",
    level: "HBO or WO (e.g. Supply Chain, Logistics, Business Administration)",
    payType: "Paid",
    payAmount: "€500 / month",
    language: "Dutch & English",
    start: "February 2027",
    duration: "At least 5 months; hybrid (3 days office, 2 days home)",
    deadline: "",
    description: "Join the small operations team of this Amsterdam shaving brand and help manage stock and logistics, analyse data to improve processes and work on cost-saving projects. You also support planning, customer service tickets and marketplace management (Amazon, bol.com).",
    requirements: [
      "HBO or WO study such as Supply Chain, Logistics or Business Administration",
      "Fluent Dutch and good English",
      "Good Excel skills; ERP experience is a plus",
      "Analytical, proactive, accurate and hands-on",
      "For a graduation internship: available 5 days a week"
    ],
    howToApply: "Click Apply on the Fiks listing, upload your CV (PDF) and finish the application on BOLDKING's website.",
    nl: {
      title: "Stage Supply Chain & Procesoptimalisatie",
      level: "HBO of WO (bijv. Supply Chain, Logistiek, Bedrijfskunde)",
      start: "februari 2027",
      duration: "Minimaal 5 maanden; hybride (3 dagen kantoor, 2 dagen thuis)",
      deadline: "",
      description: "Je werkt mee in het kleine operations-team van dit Amsterdamse scheermesmerk en helpt met voorraad en logistiek, data-analyse om processen te verbeteren en kostenbesparende projecten. Daarnaast ondersteun je bij planning, klantenservicetickets en het beheer van marketplaces (Amazon, bol.com).",
      requirements: [
        "HBO- of WO-opleiding zoals Supply Chain, Logistiek of Bedrijfskunde",
        "Vloeiend Nederlands en goed Engels",
        "Goede Excel-vaardigheden; ervaring met ERP is een pré",
        "Analytisch, proactief, nauwkeurig en hands-on",
        "Bij een afstudeerstage: 5 dagen per week beschikbaar"
      ],
      howToApply: "Klik op Solliciteren bij de vacature op Fiks, upload je cv (pdf) en rond je sollicitatie af op de website van BOLDKING."
    },
    url: "https://fiks.nl/vacature/boldking-supply-chain-procesoptimalisatie-stage-bij-boldking-amsterdam-54839/"
  },
  {
    company: "Tech Office Haarlem",
    title: "Internship Information Technology (Dev / UX / UI)",
    field: "IT & Software",
    location: "Haarlem",
    level: "HBO Information Technology, 3rd or 4th year",
    payType: "Allowance",
    payAmount: "€400–€550 / month",
    language: "English",
    start: "",
    duration: "Full-time, at least 4 days a week at the office",
    deadline: "",
    description: "Hands-on IT internship in a seven-person Haarlem team where you focus on one theme: UX/UI design for their apps, development (PHP, NodeJS, Angular or React), or managing cloud infrastructure and databases.",
    requirements: [
      "3rd or 4th year HBO Information Technology student",
      "Fluent English; fluent Dutch is a plus",
      "A research and/or UX/UI/development production project as part of the internship",
      "At the office at least 4 days a week"
    ],
    howToApply: "Apply via the 'Solliciteren op website' button on the Magnet.me listing.",
    nl: {
      title: "Stage Informatietechnologie (Dev / UX / UI)",
      level: "HBO Informatietechnologie, 3e of 4e jaar",
      start: "",
      duration: "Fulltime, minimaal 4 dagen per week op kantoor",
      deadline: "",
      description: "Praktische IT-stage in een team van zeven mensen in Haarlem, waarin je je richt op één thema: UX/UI-design voor hun apps, development (PHP, NodeJS, Angular of React) of beheer van cloudinfrastructuur en databases.",
      requirements: [
        "3e- of 4e-jaars student HBO Informatietechnologie",
        "Vloeiend Engels; vloeiend Nederlands is een pré",
        "Een onderzoeks- en/of UX/UI/dev-productieproject als stageopdracht",
        "Minimaal 4 dagen per week op kantoor"
      ],
      howToApply: "Solliciteer via de knop 'Solliciteren op website' bij de vacature op Magnet.me."
    },
    url: "https://magnet.me/nl-NL/vacature/1122294/internship-information-technology--dev-ux-ui-"
  },
  {
    company: "Van Hattum en Blankevoort (VolkerWessels)",
    title: "Civil Engineering Work Preparation Internship",
    field: "Engineering & Technology",
    location: "Haarlem",
    level: "HBO (Civil Engineering or similar)",
    payType: "Paid",
    payAmount: "€650 / month",
    language: "Dutch",
    start: "1 February 2027",
    duration: "Full-time",
    deadline: "",
    description: "Support the work-preparation team on the concrete works of the new public transport hub Haarlem Spaarnepoort, helping with technical design, planning, phasing and purchasing. You get your own assignments with experienced colleagues as mentors.",
    requirements: [
      "HBO student in Civil Engineering or a similar programme",
      "Fluent Dutch",
      "Available full-time from 1 February 2027"
    ],
    howToApply: "Apply via the company website using the 'Solliciteren op website' button on the Magnet.me listing.",
    nl: {
      title: "Stage werkvoorbereiding civiel",
      level: "HBO (Civiele Techniek of vergelijkbaar)",
      start: "1 februari 2027",
      duration: "Fulltime",
      deadline: "",
      description: "Je ondersteunt het werkvoorbereidingsteam bij de betonwerken van het nieuwe OV-knooppunt Haarlem Spaarnepoort, met technisch ontwerp, planning, fasering en inkoop. Je krijgt eigen opdrachten en ervaren collega's begeleiden je.",
      requirements: [
        "HBO-student Civiele Techniek of een vergelijkbare opleiding",
        "Vloeiend Nederlands",
        "Fulltime beschikbaar vanaf 1 februari 2027"
      ],
      howToApply: "Solliciteer via de website van het bedrijf met de knop 'Solliciteren op website' bij de vacature op Magnet.me."
    },
    url: "https://magnet.me/nl-NL/vacature/1089973/stage-werkvoorbereiding-civiel"
  },
  {
    company: "LevelUp Group",
    title: "Finance & Control Internship",
    field: "Finance & Accounting",
    location: "Amsterdam",
    level: "HBO or WO (finance or data programme)",
    payType: "Paid",
    payAmount: "€750 / month (full-time)",
    language: "Dutch",
    start: "February 2027",
    duration: "24–40 hours a week, depending on your school",
    deadline: "",
    description: "Work in the finance team that handles the money flows of six online marketing agencies, covering accounts payable and receivable, financial checks and liquidity analysis.",
    requirements: [
      "HBO or WO study in finance or data, e.g. Business Analytics, Business Administration or Accountancy & Control",
      "Looking for a work placement from February 2027",
      "Knowledge of or affinity with Excel, Exact Online and Blue10",
      "Strong numerical and analytical skills, including building visualisations",
      "Excellent written and spoken Dutch",
      "Reliable, accurate and independent; no prior experience needed"
    ],
    howToApply: "Email your CV and motivation letter; the address is on the listing.",
    nl: {
      title: "Stage Finance & Control",
      level: "HBO of WO (finance- of data-opleiding)",
      start: "februari 2027",
      duration: "24–40 uur per week, afhankelijk van je opleiding",
      deadline: "",
      description: "Je werkt in het financeteam dat de geldstromen van zes online marketingbureaus beheert, met crediteuren- en debiteurenbeheer, financiële controles en liquiditeitsanalyses.",
      requirements: [
        "HBO- of WO-opleiding in finance of data, bijv. Business Analytics, Bedrijfskunde of Accountancy & Control",
        "Op zoek naar een meewerkstage vanaf februari 2027",
        "Kennis van of affiniteit met Excel, Exact Online en Blue10",
        "Sterk cijfermatig en analytisch, ook in het maken van visualisaties",
        "Uitstekend Nederlands in woord en geschrift",
        "Betrouwbaar, nauwkeurig en zelfstandig; geen ervaring nodig"
      ],
      howToApply: "Mail je cv en motivatiebrief; het adres staat in de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1125659/stage-finance---control"
  },
  {
    company: "Exact Software",
    title: "Technology Internship (APIs & Documentation)",
    field: "IT & Software",
    location: "Delft",
    level: "HBO bachelor, preferably 4th year",
    payType: "Allowance",
    payAmount: "€500 / month",
    language: "Dutch",
    start: "February 2027",
    duration: "4–6 months, full-time",
    deadline: "1 March 2027",
    description: "Help map Exact's API integrations and data flows, support a move to cloud storage and build a developer landing page and GitHub repository for its APIs. You also explore using AI to keep the API documentation up to date.",
    requirements: [
      "Enrolled in an HBO IT programme such as Informatica, Software Engineering, ICT or Computer Science (4th year preferred)",
      "Basic knowledge of REST APIs, databases, cloud environments and software development",
      "Fluent Dutch",
      "Structured, independent and pragmatic way of working",
      "Available full-time from 1 February 2027"
    ],
    howToApply: "Apply via the 'Apply on website' button on the Magnet.me listing.",
    nl: {
      title: "Meewerkstage Technology (API's & documentatie)",
      level: "Hbo-bachelor, bij voorkeur 4e jaar",
      start: "februari 2027",
      duration: "4–6 maanden, fulltime",
      deadline: "1 maart 2027",
      description: "Je brengt de API-koppelingen en datastromen van Exact in kaart, helpt bij de overstap naar cloudopslag en bouwt een developer-landingspagina en GitHub-repository voor de API's. Daarnaast onderzoek je hoe AI de documentatie actueel kan houden.",
      requirements: [
        "Je volgt een hbo-ict-opleiding zoals Informatica, Software Engineering, ICT of Computer Science (bij voorkeur 4e jaar)",
        "Basiskennis van REST API's, databases, cloudomgevingen en softwareontwikkeling",
        "Vloeiend Nederlands",
        "Gestructureerde, zelfstandige en pragmatische werkhouding",
        "Fulltime beschikbaar vanaf 1 februari 2027"
      ],
      howToApply: "Solliciteer via de knop 'Apply on website' op de Magnet.me-vacature."
    },
    url: "https://magnet.me/en/opportunity/1125374/meewerkstage-technology"
  },
  {
    company: "TUI",
    title: "Automation & AI Internship",
    field: "IT & Software",
    location: "Rijswijk",
    level: "HBO bachelor (Business IT & Management or similar)",
    payType: "Paid",
    payAmount: "€550 / month (gross, 40 hours)",
    language: "Dutch & English",
    start: "February 2027",
    duration: "Full-time (32–40 hours a week)",
    deadline: "",
    description: "Join the Groups & Incentives team to automate group-travel workflows, from intake to proposal and traveller information. You build and test AI agents and automations with Microsoft tools such as Power Automate, Dynamics and Copilot Studio.",
    requirements: [
      "Current HBO student in Business IT & Management or a comparable programme",
      "Interest in automation and AI; Copilot Studio experience is a plus",
      "Good written and spoken Dutch and English",
      "Proactive, solution-oriented, able to work alone and in a team",
      "Available from February 2027, on-site at the office"
    ],
    howToApply: "Apply via the 'Apply on website' button on the Magnet.me listing.",
    nl: {
      title: "Stage Automatisering & AI",
      level: "Hbo-bachelor (Business IT & Management of vergelijkbaar)",
      start: "februari 2027",
      duration: "Fulltime (32–40 uur per week)",
      deadline: "",
      description: "Je werkt mee in het Groups & Incentives-team aan het automatiseren van processen rond groepsreizen, van intake tot voorstel en reizigersinformatie. Je bouwt en test AI-agents en automatiseringen met Microsoft-tools zoals Power Automate, Dynamics en Copilot Studio.",
      requirements: [
        "Je volgt een hbo-opleiding Business IT & Management of vergelijkbaar",
        "Interesse in automatisering en AI; ervaring met Copilot Studio is een pré",
        "Goede beheersing van Nederlands en Engels in woord en geschrift",
        "Proactief, oplossingsgericht, zelfstandig en in teamverband kunnen werken",
        "Beschikbaar vanaf februari 2027, op kantoor"
      ],
      howToApply: "Solliciteer via de knop 'Apply on website' op de Magnet.me-vacature."
    },
    url: "https://magnet.me/en/opportunity/1096211/stage-automatisering---ai"
  },
  {
    company: "EY",
    title: "HR Systems Internship",
    field: "HR & Management",
    location: "The Hague",
    level: "HBO or WO",
    payType: "Allowance",
    payAmount: "",
    language: "Dutch & English",
    start: "February 2027",
    duration: "4–5 months, 3–4 days a week (min. 24 hours)",
    deadline: "",
    description: "Work in EY's HR Systems team on one of three tracks: building Power Apps, improving the HR AI agent in Copilot Studio, or IT service management such as incidents and access rights. The internship is office-based in The Hague with a fixed office day on Tuesdays.",
    requirements: [
      "Relevant HBO/WO programme that fits the chosen track",
      "Affinity with systems such as Power Platform, Copilot Studio or IT service management",
      "Good spoken and written Dutch and English",
      "Proactive, hands-on and able to work independently",
      "Available at least 24 hours (3–4 days) a week"
    ],
    howToApply: "Apply via the 'Apply on website' button on the Magnet.me listing.",
    nl: {
      title: "Stage HR Systems",
      level: "Hbo of wo",
      start: "februari 2027",
      duration: "4–5 maanden, 3–4 dagen per week (minimaal 24 uur)",
      deadline: "",
      description: "Je werkt in het HR Systems-team van EY aan één van drie richtingen: Power Apps ontwikkelen, de HR-AI-agent in Copilot Studio verbeteren of IT-servicemanagement zoals incidenten en toegangsbeheer. Je werkt vanuit het kantoor in Den Haag, met dinsdag als vaste kantoordag.",
      requirements: [
        "Relevante hbo/wo-opleiding die past bij de gekozen richting",
        "Affiniteit met systemen zoals Power Platform, Copilot Studio of IT-servicemanagement",
        "Goed Nederlands en Engels in woord en geschrift",
        "Proactief, hands-on en zelfstandig",
        "Minimaal 24 uur (3–4 dagen) per week beschikbaar"
      ],
      howToApply: "Solliciteer via de knop 'Apply on website' op de Magnet.me-vacature."
    },
    url: "https://magnet.me/en/opportunity/1121166/stage-hr-systems"
  },
  {
    company: "Fisqi",
    title: "Financial Administration Internship",
    field: "Finance & Accounting",
    location: "Rijswijk",
    level: "MBO 4, HBO Associate Degree or HBO bachelor",
    payType: "Allowance",
    payAmount: "€400 / month (HBO, 4 days a week)",
    language: "Dutch",
    start: "January 2027",
    duration: "18–48 weeks, 32–40 hours a week",
    deadline: "31 March 2027",
    description: "Support the administration team of this finance, payroll and legal services firm by processing invoices and bank transactions. You also help with VAT returns, financial reports and keeping client files up to date.",
    requirements: [
      "Enrolled in an MBO or HBO programme in administration, finance, business services or similar",
      "Accurate, with an affinity for numbers",
      "Available at least four days a week",
      "Good command of Dutch",
      "Motivated team player who is eager to learn"
    ],
    howToApply: "Email your CV and motivation letter, stating your study, availability and preferred start date; the address is on the listing.",
    nl: {
      title: "Stage financiële administratie",
      level: "Mbo 4, hbo Associate Degree of hbo-bachelor",
      start: "januari 2027",
      duration: "18–48 weken, 32–40 uur per week",
      deadline: "31 maart 2027",
      description: "Je ondersteunt het administratieteam van dit kantoor voor financiën, salaris en juridische diensten met het verwerken van facturen en banktransacties. Ook help je bij btw-aangiftes, financiële rapportages en het bijhouden van klantdossiers.",
      requirements: [
        "Je volgt een mbo- of hbo-opleiding in administratie, finance, bedrijfskundige dienstverlening of vergelijkbaar",
        "Nauwkeurig en affiniteit met cijfers",
        "Minimaal vier dagen per week beschikbaar",
        "Goede beheersing van het Nederlands",
        "Gemotiveerd, leergierig en een teamspeler"
      ],
      howToApply: "Mail je cv en motivatiebrief met je opleiding, beschikbaarheid en gewenste startdatum; het adres staat in de vacature."
    },
    url: "https://stageplaza.nl/stage/151369/stage-financiele-administratie-bij-fisqi/"
  },
  {
    company: "The Park Playground",
    title: "VR Host Internship",
    field: "Hospitality & Events",
    location: "The Hague",
    level: "MBO or HBO Associate Degree",
    payType: "Allowance",
    payAmount: "about €250 / month (negotiable)",
    language: "Dutch",
    start: "January or February 2027",
    duration: "10–26 weeks, 32–40 hours a week",
    deadline: "30 April 2027",
    description: "Welcome guests at this virtual-reality venue on the Binckhorst, explain the game, set up the VR gear and keep an eye on players during sessions. You also help run larger VR events and serve drinks and snacks.",
    requirements: [
      "MBO or HBO Associate Degree student",
      "Dutch required; English is a plus",
      "Comfortable with people and speaking in front of a group",
      "Interest in technology; hospitality, retail or events experience welcome but not required",
      "Available 32–40 hours a week"
    ],
    howToApply: "Apply via Stageplaza with a short note on why the internship suits you, your preferred location (The Hague) and start date.",
    nl: {
      title: "Stage VR Host",
      level: "Mbo of hbo Associate Degree",
      start: "januari of februari 2027",
      duration: "10–26 weken, 32–40 uur per week",
      deadline: "30 april 2027",
      description: "Je ontvangt gasten op deze virtual-reality-locatie aan de Binckhorst, legt het spel uit, zet de VR-apparatuur klaar en houdt toezicht tijdens het spelen. Ook help je bij grotere VR-evenementen en serveer je drankjes en snacks.",
      requirements: [
        "Mbo- of hbo-Associate Degree-student",
        "Nederlands vereist; Engels is een pré",
        "Makkelijk in contact met mensen en durven voor een groep te staan",
        "Interesse in technologie; ervaring in horeca, retail of evenementen is welkom maar niet nodig",
        "32–40 uur per week beschikbaar"
      ],
      howToApply: "Solliciteer via Stageplaza met een korte toelichting waarom de stage bij je past, je voorkeurslocatie (Den Haag) en je startdatum."
    },
    url: "https://stageplaza.nl/stage/151477/stage-vr-host-bij-the-park-playground-amsterdam-of-den-haag/"
  },
  {
    company: "OCLC",
    title: "Product Marketing Internship (Jeugdbieb.nl)",
    field: "Marketing & Communication",
    location: "Leiden",
    level: "HBO bachelor or master",
    payType: "Paid",
    payAmount: "€500 / month",
    language: "Dutch",
    start: "February 2027 (possibly January 2027, by agreement)",
    duration: "20–26 weeks, 32–40 hours a week",
    deadline: "28 February 2027",
    description: "Help run the content and marketing of Jeugdbieb.nl, a reading platform for children, and find out how best to reach school librarians and teachers. Hybrid, mostly from the Leiden office.",
    requirements: [
      "HBO student, ideally in communication, marketing, media, Dutch language or education",
      "Curious about reading, youth and libraries (no prior library knowledge needed)",
      "Good writing skills and a feel for content",
      "Able to work independently"
    ],
    howToApply: "Apply with the 'solliciteer nu' button on the Stageplaza listing (free Stageplaza account needed).",
    nl: {
      title: "Stage Product Marketing (Jeugdbieb.nl)",
      level: "HBO-bachelor of -master",
      start: "februari 2027 (in overleg mogelijk januari 2027)",
      duration: "20–26 weken, 32–40 uur per week",
      deadline: "28 februari 2027",
      description: "Je werkt mee aan de content en marketing van Jeugdbieb.nl, een leesplatform voor kinderen, en onderzoekt hoe je schoolbibliothecarissen en leerkrachten het beste bereikt. Hybride, grotendeels vanuit het kantoor in Leiden.",
      requirements: [
        "Hbo-student, bij voorkeur communicatie, marketing, media, Nederlands of onderwijs",
        "Nieuwsgierig naar lezen, jeugd en bibliotheken (voorkennis niet nodig)",
        "Goede schrijfvaardigheid en gevoel voor content",
        "Zelfstandig kunnen werken"
      ],
      howToApply: "Solliciteer via de knop 'solliciteer nu' op de Stageplaza-vacature (gratis Stageplaza-account nodig)."
    },
    url: "https://stageplaza.nl/stage/151373/hbo-stage-product-marketing/"
  },
  {
    company: "XTENTEC",
    title: "Marketing Internship: Content & AI",
    field: "Marketing & Communication",
    location: "Leiden",
    level: "HBO bachelor (Associate Degree, bachelor or master accepted)",
    payType: "Paid",
    payAmount: "€250 / month",
    language: "Dutch & English",
    start: "January 2027",
    duration: "10–26 weeks, 28–40 hours a week",
    deadline: "31 March 2027",
    description: "Create text, images and video with the help of AI tools for the website, email campaigns and social media of a European circular IT company. Graduation or work-placement internship, with possible hybrid options.",
    requirements: [
      "HBO bachelor student in e.g. marketing, communication or creative business",
      "Good written and spoken Dutch and English",
      "Interest in content creation and using AI tools",
      "Organised and open to feedback",
      "Basic Canva knowledge is a plus; WordPress, HTML or CSS is a bonus",
      "Optional: a portfolio piece (text, design, video or AI project)"
    ],
    howToApply: "Email your CV and motivation letter; the address is on the listing.",
    nl: {
      title: "Marketingstage Content & AI",
      level: "HBO-bachelor (ook Associate Degree of master)",
      start: "januari 2027",
      duration: "10–26 weken, 28–40 uur per week",
      deadline: "31 maart 2027",
      description: "Je maakt met behulp van AI-tools teksten, beelden en video's voor de website, e-mailcampagnes en social media van een Europees circulair IT-bedrijf. Afstudeer- of meewerkstage, eventueel deels hybride.",
      requirements: [
        "Hbo-bachelorstudent, bijvoorbeeld marketing, communicatie of creative business",
        "Goede schrijf- en spreekvaardigheid in het Nederlands en Engels",
        "Interesse in contentcreatie en het werken met AI-tools",
        "Georganiseerd en open voor feedback",
        "Basiskennis van Canva is handig; WordPress, HTML of CSS is een pré",
        "Optioneel: een portfoliostuk (tekst, ontwerp, video of AI-project)"
      ],
      howToApply: "Mail je cv en motivatiebrief; het adres staat in de vacature."
    },
    url: "https://stageplaza.nl/stage/151249/hbo-mairketingstage-content-ai-in-leiden/"
  },
  {
    company: "Airbus Nederland",
    title: "Graduate / Student Internship Integrated Safety Management",
    field: "Engineering & Technology",
    location: "Leiden",
    level: "HBO, 3rd or 4th year (Integrale Veiligheidskunde)",
    payType: "Allowance",
    payAmount: "",
    language: "Dutch & English",
    start: "January 2027",
    duration: "Q1–Q2 2027, 40 hours a week (flexible for study commitments)",
    deadline: "31 January 2027",
    description: "Support the rollout of the ISO 45001 safety standard within Airbus Netherlands' quality management system by drafting and updating HSE policies, procedures and documentation. You work under the HSE officer at the Leiden/Oegstgeest site.",
    requirements: [
      "3rd or 4th year HBO student Integrale Veiligheidskunde (IVK)",
      "Interest in HSE, occupational health and safety and management systems",
      "Fluent Dutch and English, written and spoken",
      "Proactive, able to work independently and turn analysis into practical procedures",
      "Full-time availability (40 hours a week)"
    ],
    howToApply: "Apply through the Airbus careers website via the 'Solliciteren op website' button on the Magnet.me listing.",
    nl: {
      title: "Afstudeer-/stagiair Integrated Safety Management",
      level: "HBO, 3e of 4e jaar (Integrale Veiligheidskunde)",
      start: "januari 2027",
      duration: "Q1–Q2 2027, 40 uur per week (flexibel rond studieverplichtingen)",
      deadline: "31 januari 2027",
      description: "Je ondersteunt de invoering van de veiligheidsnorm ISO 45001 binnen het kwaliteitsmanagementsysteem van Airbus Nederland door HSE-beleid, procedures en documentatie op te stellen en bij te werken. Je werkt onder begeleiding van de HSE-officer op de locatie Leiden/Oegstgeest.",
      requirements: [
        "3e- of 4e-jaars hbo-student Integrale Veiligheidskunde (IVK)",
        "Interesse in HSE, arbo en managementsystemen",
        "Vloeiend Nederlands en Engels, in woord en geschrift",
        "Proactief, zelfstandig en in staat analyses om te zetten in praktische procedures",
        "Fulltime beschikbaar (40 uur per week)"
      ],
      howToApply: "Solliciteer via de Airbus-carrièresite met de knop 'Solliciteren op website' op de Magnet.me-vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1121614/graduate---student--integrated-safety-management-"
  },
  {
    company: "citizenM",
    title: "Hotel Distribution Coordinator Internship",
    field: "Hospitality & Events",
    location: "Leiden",
    level: "HBO or WO bachelor (Hospitality / Tourism)",
    payType: "Paid",
    payAmount: "€750 / month (gross)",
    language: "English",
    start: "February 2027 (January also possible)",
    duration: "5+ months, Monday–Friday, ideally 40 hours a week",
    deadline: "",
    description: "Help the distribution team audit and manage the sales channels of 36+ citizenM hotels, keeping rates and availability correct and supporting reporting and process improvements. Hybrid: three days at the Leiden office, two from home.",
    requirements: [
      "Currently enrolled in a hospitality, tourism or related programme (HBO or WO bachelor)",
      "Available for at least 5 months",
      "Fluent English, spoken and written",
      "Analytical and self-motivated",
      "Right to work in the Netherlands"
    ],
    howToApply: "Apply through the citizenM careers website via the 'Solliciteren op website' button on the Magnet.me listing.",
    nl: {
      title: "Stage Hotel Distribution Coordinator",
      level: "HBO- of WO-bachelor (hospitality / toerisme)",
      start: "februari 2027 (januari ook mogelijk)",
      duration: "minimaal 5 maanden, ma–vr, bij voorkeur 40 uur per week",
      deadline: "",
      description: "Je helpt het distributieteam bij het controleren en beheren van de verkoopkanalen van ruim 36 citizenM-hotels, zodat prijzen en beschikbaarheid kloppen, en je ondersteunt bij rapportages en procesverbeteringen. Hybride: drie dagen op kantoor in Leiden, twee dagen thuis.",
      requirements: [
        "Ingeschreven bij een opleiding hospitality, toerisme of vergelijkbaar (hbo- of wo-bachelor)",
        "Minimaal 5 maanden beschikbaar",
        "Vloeiend Engels, in woord en geschrift",
        "Analytisch en gemotiveerd",
        "Recht om in Nederland te werken"
      ],
      howToApply: "Solliciteer via de carrièresite van citizenM met de knop 'Solliciteren op website' op de Magnet.me-vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1104363/hotel-distribution-coordinator---internship"
  },
  {
    company: "Santa Fe Relocation",
    title: "Inside Sales Internship International Removals",
    field: "Logistics & Supply Chain",
    location: "Alphen aan den Rijn",
    level: "HBO bachelor (commercial programme), MBO 4 also accepted",
    payType: "Paid",
    payAmount: "€400 / month + travel allowance",
    language: "Dutch & English",
    start: "February 2027",
    duration: "20–51 weeks, 32–40 hours a week",
    deadline: "30 April 2027",
    description: "Work in the commercial back office of an international relocation company, writing quotes for international moves, handling incoming requests and following up leads in the CRM.",
    requirements: [
      "HBO (or MBO 4) commercial programme, e.g. Commerciële Economie or International Business",
      "Good spoken and written Dutch and English (other languages a plus)",
      "Strong communication skills by phone and email",
      "Accurate, good at planning and prioritising",
      "Skilled in Microsoft Office (Outlook, Excel); CRM experience is a plus"
    ],
    howToApply: "Apply with the one-click application button on the Stageplaza listing (free Stageplaza account needed).",
    nl: {
      title: "Stage Commerciële Binnendienst Internationale Verhuizingen",
      level: "HBO-bachelor (commerciële opleiding), ook mbo 4",
      start: "februari 2027",
      duration: "20–51 weken, 32–40 uur per week",
      deadline: "30 april 2027",
      description: "Je werkt op de commerciële binnendienst van een internationaal verhuisbedrijf: je maakt offertes voor internationale verhuizingen, handelt aanvragen af en volgt leads op in het CRM.",
      requirements: [
        "Hbo- (of mbo 4-)opleiding in een commerciële richting, zoals Commerciële Economie of International Business",
        "Goede beheersing van Nederlands en Engels in woord en geschrift (andere talen zijn een pré)",
        "Sterke communicatieve vaardigheden via telefoon en e-mail",
        "Nauwkeurig, goed in plannen en prioriteren",
        "Vaardig met Microsoft Office (Outlook, Excel); ervaring met CRM is een pré"
      ],
      howToApply: "Solliciteer met de sollicitatieknop op de Stageplaza-vacature (gratis Stageplaza-account nodig)."
    },
    url: "https://stageplaza.nl/stage/151215/stage-commerciele-binnendienst-internationale-verhuizingen/"
  },
  {
    company: "Synetic",
    title: "Information Security Management Intern (ISO 27001)",
    field: "IT & Software",
    location: "Haarlem",
    level: "HBO (Associate Degree, bachelor or master)",
    payType: "Paid",
    payAmount: "€400 / month",
    language: "Dutch",
    start: "January 2027",
    duration: "10–26 weeks, 32–40 hours a week",
    deadline: "",
    description: "Help a Haarlem digital agency keep its ISO 27001 certification up to date by improving processes, maintaining policies and supporting audits. Suitable as a work placement or graduation internship.",
    requirements: [
      "HBO student in Business IT & Management (BIM)",
      "Interest in information security and process improvement",
      "Structured, analytical and precise",
      "Proactive attitude and passion for technology",
      "Available 32–40 hours a week"
    ],
    howToApply: "Email your CV and motivation letter; the address is on the listing.",
    nl: {
      title: "Stagiair Informatiebeveiligingsmanagement (ISO 27001)",
      level: "hbo (Associate Degree, bachelor of master)",
      start: "januari 2027",
      duration: "10–26 weken, 32–40 uur per week",
      deadline: "",
      description: "Je helpt een digitaal bureau in Haarlem de ISO 27001-certificering op orde te houden door processen te verbeteren, beleid bij te werken en audits te ondersteunen. Geschikt als meewerk- of afstudeerstage.",
      requirements: [
        "Hbo-student Business IT & Management (BIM)",
        "Interesse in informatiebeveiliging en procesverbetering",
        "Gestructureerd, analytisch en nauwkeurig",
        "Proactieve houding en passie voor techniek",
        "Beschikbaar 32–40 uur per week"
      ],
      howToApply: "Mail je cv en motivatiebrief; het adres staat in de vacature."
    },
    url: "https://stageplaza.nl/stage/151452/uitdagende-hbo-bim-meeloopstage-voor-onze-iso-27001-certificering-in-haarlem/"
  },
  {
    company: "Haarlem Tea Company",
    title: "Content Marketing Intern",
    field: "Marketing & Communication",
    location: "Haarlem",
    level: "HBO (Associate Degree, bachelor or master); also MBO 4 and WO",
    payType: "Paid",
    payAmount: "€300 / month",
    language: "Dutch",
    start: "February 2027",
    duration: "13–26 weeks (at least 4–6 months), 4–5 days a week",
    deadline: "30 April 2027",
    description: "Support the marketing team of a luxury tea brand with social media content, planning, promotional copy and campaign ideas. You can get to know the team before your internship begins.",
    requirements: [
      "Enrolled in an MBO 4, HBO or university programme in marketing and/or communication",
      "Excellent Dutch",
      "Available 4–5 days a week for at least 4–6 months",
      "Able to create attractive social media content and follow marketing trends",
      "Flexible, independent and proactive"
    ],
    howToApply: "Apply via the button on the Stageplaza listing (free account required).",
    nl: {
      title: "Stagiair Contentmarketing",
      level: "hbo (Associate Degree, bachelor of master); ook mbo 4 en wo",
      start: "februari 2027",
      duration: "13–26 weken (minimaal 4–6 maanden), 4–5 dagen per week",
      deadline: "30 april 2027",
      description: "Je ondersteunt het marketingteam van een luxe theemerk met socialmediacontent, planning, promotieteksten en campagne-ideeën. Je kunt het team al leren kennen voordat je stage begint.",
      requirements: [
        "Mbo 4-, hbo- of wo-opleiding in marketing en/of communicatie",
        "Uitstekend Nederlands",
        "Beschikbaar 4–5 dagen per week voor minimaal 4–6 maanden",
        "Kan aantrekkelijke socialmediacontent maken en volgt marketingtrends",
        "Flexibel, zelfstandig en proactief"
      ],
      howToApply: "Solliciteer via de knop op de Stageplaza-vacature (gratis account nodig)."
    },
    url: "https://stageplaza.nl/stage/151165/creatieve-contentmarketing-stage-in-haarlem/"
  },
  {
    company: "Rasfilm",
    title: "Audiovisual Production Intern",
    field: "Design & Media",
    location: "Haarlem",
    level: "HBO Associate Degree; also MBO 3–4",
    payType: "Paid",
    payAmount: "€200–€400 / month",
    language: "Dutch",
    start: "January 2027",
    duration: "20–26 weeks, 32–40 hours a week",
    deadline: "31 March 2027",
    description: "Work at a small Haarlem video production company: film on location, edit videos in tools like After Effects and DaVinci Resolve, and help run webinars.",
    requirements: [
      "MBO 3/4 or HBO Associate Degree student in audiovisual media",
      "Good communication skills",
      "Customer-friendly and service-oriented",
      "Basic sense of good footage and sound (learning on the job is expected)",
      "Available 32–40 hours a week"
    ],
    howToApply: "Apply via the button on the Stageplaza listing (free account required).",
    nl: {
      title: "Stagiair Audiovisuele Productie",
      level: "hbo Associate Degree; ook mbo 3–4",
      start: "januari 2027",
      duration: "20–26 weken, 32–40 uur per week",
      deadline: "31 maart 2027",
      description: "Bij een klein videoproductiebedrijf in Haarlem film je op locatie, monteer je video's in onder meer After Effects en DaVinci Resolve en help je webinars verzorgen.",
      requirements: [
        "Mbo 3/4- of hbo Associate Degree-student audiovisueel",
        "Goede communicatieve vaardigheden",
        "Klantvriendelijk en servicegericht",
        "Gevoel voor goed beeld en geluid (leren mag)",
        "Beschikbaar 32–40 uur per week"
      ],
      howToApply: "Solliciteer via de knop op de Stageplaza-vacature (gratis account nodig)."
    },
    url: "https://stageplaza.nl/stage/151181/stage-audiovisueel-specialist-medewerker-beschikbaar-in-haarlem/"
  },
  {
    company: "MYLAPS",
    title: "Internship in Various Departments (Tech, IT, Marketing, Sales)",
    field: "Engineering & Technology",
    location: "Haarlem",
    level: "HBO bachelor (relevant study)",
    payType: "Not stated",
    payAmount: "",
    language: "English",
    start: "February 2027",
    duration: "24–26 weeks, 32–40 hours a week",
    deadline: "30 April 2027",
    description: "Intern at a sports-timing technology company used at events like the Olympics and MotoGP, working on a full project in a department such as engineering, electronics, software, IT, marketing or sales. Hybrid, with a personal supervisor.",
    requirements: [
      "Following a relevant HBO study",
      "Good written and spoken English",
      "Passion for sports and technology",
      "Accurate, structured and self-starting",
      "Only Dutch citizens are considered (per the listing)",
      "Available 32–40 hours a week"
    ],
    howToApply: "Apply via the apply button on the Stageplaza listing.",
    nl: {
      title: "Stage bij diverse afdelingen (techniek, IT, marketing, sales)",
      level: "hbo-bachelor (relevante opleiding)",
      start: "februari 2027",
      duration: "24–26 weken, 32–40 uur per week",
      deadline: "30 april 2027",
      description: "Loop stage bij een technologiebedrijf in sporttiming (o.a. Olympische Spelen en MotoGP) en werk aan een eigen project bij bijvoorbeeld engineering, elektronica, software, IT, marketing of sales. Hybride, met een eigen begeleider.",
      requirements: [
        "Relevante hbo-opleiding",
        "Goed Engels in woord en geschrift",
        "Passie voor sport en techniek",
        "Nauwkeurig, gestructureerd en zelfstarter",
        "Alleen Nederlandse staatsburgers komen in aanmerking (volgens de vacature)",
        "Beschikbaar 32–40 uur per week"
      ],
      howToApply: "Solliciteer via de sollicitatieknop op de Stageplaza-vacature."
    },
    url: "https://stageplaza.nl/stage/151189/internship-at-mylaps-for-various-departments/"
  },
  {
    company: "GVON Gopisingh van Os Notarissen",
    title: "Notarial Law Intern (Real Estate and/or Family Law)",
    field: "Law & Government",
    location: "Hoofddorp",
    level: "HBO (preferably HBO Law)",
    payType: "Allowance",
    payAmount: "",
    language: "Dutch",
    start: "January 2027 (flexible)",
    duration: "12–26 weeks, 4 days (32 hours) a week",
    deadline: "31 March 2027",
    description: "Work alongside notaries and paralegals at a Hoofddorp notary office, preparing client files and supporting real estate and family law cases.",
    requirements: [
      "HBO level, preferably HBO Law (HBO Rechten)",
      "Enthusiastic, eager to learn and communicative",
      "Social and client-oriented",
      "Team player who can also work independently",
      "Available 4 days (32 hours) a week"
    ],
    howToApply: "Email your CV and motivation letter; the address is on the listing.",
    nl: {
      title: "Stagiair Notariaat (Vastgoed en/of Familierecht)",
      level: "hbo (bij voorkeur hbo-rechten)",
      start: "januari 2027 (in overleg)",
      duration: "12–26 weken, 4 dagen (32 uur) per week",
      deadline: "31 maart 2027",
      description: "Je werkt mee met notarissen en juridisch medewerkers op een notariskantoor in Hoofddorp: dossiers voorbereiden en zaken in vastgoed- en familierecht ondersteunen.",
      requirements: [
        "Hbo-niveau, bij voorkeur hbo-rechten",
        "Enthousiast, leergierig en communicatief",
        "Sociaal en klantgericht",
        "Teamspeler die ook zelfstandig kan werken",
        "Beschikbaar 4 dagen (32 uur) per week"
      ],
      howToApply: "Mail je cv en motivatiebrief; het adres staat in de vacature."
    },
    url: "https://stageplaza.nl/stage/151394/hbo-rechten-stagiair-gezocht-bij-notariskantoor-gvon-in-hoofddorp/"
  },
  {
    company: "BartN Trainingen B.V.",
    title: "Graduation Internship CRM & Digitalisation",
    field: "IT & Software",
    location: "Hoofddorp",
    level: "HBO bachelor, 4th year",
    payType: "Paid",
    payAmount: "€495 / month (gross, full-time)",
    language: "Dutch",
    start: "February 2027",
    duration: "20–26 weeks, 32–40 hours a week",
    deadline: "28 February 2027",
    description: "Research how a healthcare training company can run its client and training administration more efficiently, compare CRM and training-management systems, and deliver an advice report with an implementation plan. Hybrid.",
    requirements: [
      "4th-year HBO student in Business IT & Management, Bedrijfskundige Informatica, ICT or similar",
      "Independent, analytical and structured",
      "Able to turn research into practical solutions",
      "Takes initiative and can justify ideas",
      "Available 32–40 hours a week"
    ],
    howToApply: "Apply via the Stageplaza listing, explaining who you are, what you study and why the assignment appeals to you.",
    nl: {
      title: "Afstudeerstage CRM & Digitalisering",
      level: "hbo-bachelor, 4e jaar",
      start: "februari 2027",
      duration: "20–26 weken, 32–40 uur per week",
      deadline: "28 februari 2027",
      description: "Je onderzoekt hoe een trainingsbureau in de zorg zijn klant- en trainingsadministratie efficiënter kan inrichten, vergelijkt CRM- en trainingssystemen en levert een adviesrapport met implementatieplan op. Hybride.",
      requirements: [
        "Vierdejaars hbo-student Business IT & Management, Bedrijfskundige Informatica, ICT of vergelijkbaar",
        "Zelfstandig, analytisch en gestructureerd",
        "Kan onderzoek vertalen naar praktische oplossingen",
        "Neemt initiatief en kan ideeën onderbouwen",
        "Beschikbaar 32–40 uur per week"
      ],
      howToApply: "Solliciteer via de Stageplaza-vacature en vertel wie je bent, wat je studeert en waarom de opdracht je aanspreekt."
    },
    url: "https://stageplaza.nl/stage/151179/hbo-afstudeerstage-crm-digitalisering-help-ons-slimmer-werken/"
  },
  {
    company: "MAD Stones",
    title: "Building Engineering Intern – Property Development",
    field: "Engineering & Technology",
    location: "Alkmaar",
    level: "HBO Building Engineering (from year 2); also MBO 4",
    payType: "Allowance",
    payAmount: "",
    language: "Dutch",
    start: "January 2027",
    duration: "10–26 weeks, 32–40 hours a week",
    deadline: "31 March 2027",
    description: "Work with an architect at a small Alkmaar developer that converts existing buildings into starter homes, helping with permits, design details, building-technical questions and project coordination.",
    requirements: [
      "Enrolled in an MBO or HBO Bouwkunde (building engineering) programme; HBO from year 2 without an MBO background",
      "Affinity with project development and housing",
      "Proactive, accurate and eager to learn",
      "Able to work independently and take responsibility",
      "Motivation letter and CV"
    ],
    howToApply: "Send your CV and motivation letter via the Stageplaza listing.",
    nl: {
      title: "Stagiair Bouwkunde – Projectontwikkeling",
      level: "hbo Bouwkunde (vanaf jaar 2); ook mbo 4",
      start: "januari 2027",
      duration: "10–26 weken, 32–40 uur per week",
      deadline: "31 maart 2027",
      description: "Je werkt samen met een architect bij een kleine ontwikkelaar in Alkmaar die bestaande panden ombouwt tot starterswoningen, en helpt met vergunningen, detaillering, bouwtechnische vragen en projectcoördinatie.",
      requirements: [
        "Mbo- of hbo-opleiding Bouwkunde; hbo vanaf jaar 2 zonder mbo-achtergrond",
        "Affiniteit met projectontwikkeling en woningbouw",
        "Proactief, nauwkeurig en leergierig",
        "Kan zelfstandig werken en verantwoordelijkheid nemen",
        "Motivatiebrief en cv"
      ],
      howToApply: "Stuur je cv en motivatiebrief via de Stageplaza-vacature."
    },
    url: "https://stageplaza.nl/stage/151353/bouwkunde-stagiaire-hands-on-projectontwikkeling-buurtverbetering-bij-mad-stones/"
  },
  {
    company: "Barplanet",
    title: "Commercial Intern (Sales, Marketing & Event Management)",
    field: "Hospitality & Events",
    location: "Zaandam",
    level: "HBO (Associate Degree, bachelor or master); also MBO 4",
    payType: "Allowance",
    payAmount: "",
    language: "Dutch",
    start: "January 2027",
    duration: "13–52 weeks, 24–40 hours a week",
    deadline: "31 March 2027",
    description: "Work for a company that runs mobile cocktail, coffee and juice bars at events, combining sales, planning and event management with marketing and social media.",
    requirements: [
      "Commercial mindset and knowledge of new media",
      "Fluent standard Dutch",
      "Affinity with events; hospitality experience is a plus",
      "Driving licence",
      "Hands-on attitude, interested in both office and on-site event work"
    ],
    howToApply: "Apply via the Stageplaza listing or by email (the address is on the listing), explaining why you want this internship.",
    nl: {
      title: "Stagiair Commercieel (sales, marketing & eventmanagement)",
      level: "hbo (Associate Degree, bachelor of master); ook mbo 4",
      start: "januari 2027",
      duration: "13–52 weken, 24–40 uur per week",
      deadline: "31 maart 2027",
      description: "Je werkt bij een bedrijf dat mobiele cocktail-, koffie- en sapbars op evenementen verzorgt en combineert sales, planning en eventmanagement met marketing en social media.",
      requirements: [
        "Commercieel inzicht en kennis van nieuwe media",
        "Goed ABN",
        "Affiniteit met evenementen; horeca-ervaring is een pre",
        "Rijbewijs",
        "Hands-on mentaliteit, interesse in kantoorwerk én evenementen op locatie"
      ],
      howToApply: "Solliciteer via de Stageplaza-vacature of per mail (adres in de vacature) en vertel waarom je deze stage wilt."
    },
    url: "https://stageplaza.nl/stage/151209/stagiair-commercieel-in-zaandam/"
  },
  {
    company: "Boekenmakers",
    title: "Commercial Economics & Marketing Support Intern",
    field: "Marketing & Communication",
    location: "Rotterdam",
    level: "HBO (Associate Degree, bachelor or master)",
    payType: "Paid",
    payAmount: "€400 / month (€500 / month full-time, 40 hours)",
    language: "Dutch & English",
    start: "February 2027",
    duration: "10–26 weeks, 32–40 hours a week",
    deadline: "30 April 2027",
    description: "Help a Rotterdam book publishing service with sales and marketing: following up quotes and client questions, supporting campaigns and newsletters, and researching the self-publishing market.",
    requirements: [
      "HBO study in Commercial Economics, Marketing, Business Development or similar",
      "Looking for a meewerkstage (work placement)",
      "Good spoken and written Dutch and English",
      "Communicative, client-focused, structured and independent",
      "Available 32–40 hours a week"
    ],
    howToApply: "Apply through the Stageplaza listing.",
    nl: {
      title: "Stagiair Commerciële Economie & Marketingondersteuning",
      level: "HBO (Associate Degree, bachelor of master)",
      start: "februari 2027",
      duration: "10–26 weken, 32–40 uur per week",
      deadline: "30 april 2027",
      description: "Je ondersteunt een Rotterdams bedrijf dat boeken laat maken en uitgeven bij sales en marketing: offertes opvolgen, klantvragen beantwoorden, meewerken aan nieuwsbrieven en social media en marktonderzoek doen naar self-publishing.",
      requirements: [
        "Hbo-opleiding Commerciële Economie, Marketing, Business Development of vergelijkbaar",
        "Je zoekt een meewerkstage",
        "Goede beheersing van Nederlands en Engels, mondeling en schriftelijk",
        "Communicatief, klantgericht, gestructureerd en zelfstandig",
        "32–40 uur per week beschikbaar"
      ],
      howToApply: "Solliciteer via de vacature op Stageplaza."
    },
    url: "https://stageplaza.nl/stage/150755/hbo-stagiair-commerciele-economie-marketing-ondersteuning/"
  },
  {
    company: "RTM Business",
    title: "Software Development Intern – AI Website Analysis Tool",
    field: "IT & Software",
    location: "Rotterdam",
    level: "HBO or WO (Associate Degree, bachelor or master)",
    payType: "Paid",
    payAmount: "€400 / month",
    language: "Dutch",
    start: "February 2027",
    duration: "16–35 weeks, 24–40 hours a week",
    deadline: "30 April 2027",
    description: "Build a working first version of an AI-supported website scanner that turns technical checks into plain advice for business owners, at a small web agency in the Van Nelle Fabriek. Can be done as a work placement or graduation internship.",
    requirements: [
      "Enrolled in an HBO or WO programme",
      "Interest in software development and AI",
      "Logical, analytical and able to work independently",
      "Experience with Python, JavaScript, HTML/CSS or web development is a plus, not required"
    ],
    howToApply: "Apply via Stageplaza or email your CV and motivation letter; the address is on the listing.",
    nl: {
      title: "Stage Software Development – AI-websiteanalysetool",
      level: "HBO of WO (Associate Degree, bachelor of master)",
      start: "februari 2027",
      duration: "16–35 weken, 24–40 uur per week",
      deadline: "30 april 2027",
      description: "Je bouwt bij een klein webbureau in de Van Nelle Fabriek een werkende eerste versie van een websitescanner die met AI technische bevindingen omzet in begrijpelijk advies voor ondernemers. Kan als meewerk- of afstudeerstage.",
      requirements: [
        "Je volgt een hbo- of wo-opleiding",
        "Interesse in softwareontwikkeling en AI",
        "Logisch analytisch denkvermogen en zelfstandig kunnen werken",
        "Ervaring met Python, JavaScript, HTML/CSS of webontwikkeling is een pré, geen eis"
      ],
      howToApply: "Solliciteer via Stageplaza of mail je cv en motivatiebrief; het adres staat in de vacature."
    },
    url: "https://stageplaza.nl/stage/151007/software-development-stage-bouw-een-ai-websiteanalyse-tool/"
  },
  {
    company: "MPR Accountants",
    title: "Accountancy Intern",
    field: "Finance & Accounting",
    location: "Rotterdam",
    level: "HBO or WO, 2nd, 3rd or 4th year",
    payType: "Allowance",
    payAmount: "",
    language: "Dutch & English",
    start: "January 2027",
    duration: "17–26 weeks, 32–40 hours a week",
    deadline: "31 March 2027",
    description: "Gain hands-on experience at a young, internationally oriented accountancy firm serving SMEs, with the option to combine the internship with your thesis and a possible job afterwards.",
    requirements: [
      "HBO or WO student in year 2, 3 or 4",
      "Study in accountancy, tax, economics or similar",
      "Good knowledge of Dutch and English; another language (e.g. Chinese) is valued",
      "Enthusiastic, eager to learn and responsible"
    ],
    howToApply: "Email your CV and motivation letter; the address is on the listing.",
    nl: {
      title: "Stagiair Accountancy",
      level: "HBO of WO, 2e, 3e of 4e jaar",
      start: "januari 2027",
      duration: "17–26 weken, 32–40 uur per week",
      deadline: "31 maart 2027",
      description: "Je doet praktijkervaring op bij een jong, internationaal georiënteerd accountantskantoor voor het mkb. De stage kan worden gecombineerd met een scriptie en er is kans op een baan daarna.",
      requirements: [
        "Hbo- of wo-student in het 2e, 3e of 4e jaar",
        "Opleiding richting accountancy, fiscaal, economie of vergelijkbaar",
        "Goede kennis van Nederlands en Engels; een extra taal (bijv. Chinees) is een pluspunt",
        "Enthousiast, leergierig en verantwoordelijk"
      ],
      howToApply: "Mail je cv en motivatiebrief; het adres staat in de vacature."
    },
    url: "https://stageplaza.nl/stage/151058/stage-bij-een-internationaal-georienteerd-jong-accountantskantoor-met-mogelijkheid-tot-dienstbetrekking/"
  },
  {
    company: "Xplo Music & Events",
    title: "Marketing, Communication & Content Intern",
    field: "Design & Media",
    location: "Rotterdam",
    level: "HBO or WO (Associate Degree, bachelor or master)",
    payType: "Paid",
    payAmount: "€500 / month",
    language: "Dutch",
    start: "February 2027",
    duration: "12–24 weeks, 32–36 hours a week",
    deadline: "31 March 2027",
    description: "Film and edit promo videos for music releases, shoot behind-the-scenes footage at events and design event logos and artwork for a Rotterdam music booking, events and record company.",
    requirements: [
      "HBO or WO level of work and thinking",
      "Studying (or graduated in) marketing, communication, creative business, CMD or a design programme",
      "Enjoys creating video and design content; interest in social media trends",
      "A passion for music and entertainment",
      "Available 32–36 hours a week"
    ],
    howToApply: "Email your CV, motivation and examples of content you made; the address is on the listing.",
    nl: {
      title: "Stagiair Marketing, Communicatie & Content",
      level: "HBO of WO (Associate Degree, bachelor of master)",
      start: "februari 2027",
      duration: "12–24 weken, 32–36 uur per week",
      deadline: "31 maart 2027",
      description: "Je filmt en monteert promo's voor muziekreleases, legt events vast achter de schermen en ontwerpt logo's en artwork voor een Rotterdams bedrijf in artiestenboekingen, evenementen en muziek.",
      requirements: [
        "Hbo- of wo-werk- en denkniveau",
        "Opleiding (bezig of afgerond) in marketing, communicatie, creative business, CMD of design",
        "Plezier in het maken van video en ontwerpen; interesse in social media trends",
        "Hart voor muziek en entertainment",
        "32–36 uur per week beschikbaar"
      ],
      howToApply: "Mail je cv, motivatie en voorbeelden van eigen content; het adres staat in de vacature."
    },
    url: "https://stageplaza.nl/stage/151268/stage-marketing-communicatie-content-bij-xplo-music-events/"
  },
  {
    company: "S.T.A.R.T. – Gemeente Rotterdam",
    title: "Behavioural Sciences & Youth Support Intern",
    field: "Law & Government",
    location: "Rotterdam",
    level: "HBO or WO bachelor/master, at least 3rd year",
    payType: "Allowance",
    payAmount: "",
    language: "Dutch",
    start: "March 2027",
    duration: "6 months (March–August 2027), 24–32 hours a week",
    deadline: "",
    description: "Join a multidisciplinary municipal programme for young adults (18–27) facing multiple problems, where you observe behaviour, administer and score tests and help build a picture of each participant. Can be a work placement or graduation internship.",
    requirements: [
      "HBO or WO student, at least in bachelor year 3",
      "Available for 6 months from March 2027, preferably 32 hours a week (minimum 24)",
      "Onboarding in the week of 22–25 February 2027",
      "Flexible, proactive, empathetic and able to handle stress"
    ],
    howToApply: "Apply through the Stageplaza listing with your CV and motivation.",
    nl: {
      title: "Stagiair Gedragswetenschappen & Jeugdhulp",
      level: "HBO of WO bachelor/master, minimaal 3e jaar",
      start: "maart 2027",
      duration: "6 maanden (maart–augustus 2027), 24–32 uur per week",
      deadline: "",
      description: "Je werkt mee in een multidisciplinair gemeentelijk programma voor jongvolwassenen (18–27) met meervoudige problemen: je observeert gedrag, neemt testen af en scoort ze, en helpt zo een beeld van elke deelnemer te vormen. Kan als meewerk- of afstudeerstage.",
      requirements: [
        "Hbo- of wo-student, minimaal bachelorjaar 3",
        "6 maanden beschikbaar vanaf maart 2027, bij voorkeur 32 uur per week (minimaal 24)",
        "Onboarding in de week van 22–25 februari 2027",
        "Flexibel, proactief, empathisch en stressbestendig"
      ],
      howToApply: "Solliciteer via de vacature op Stageplaza met je cv en motivatie."
    },
    url: "https://stageplaza.nl/stage/151272/stage-gedragswetenschappen-jeugdhulp-bij-start-rotterdam-maart-2027/"
  },
  {
    company: "CloudAdvies",
    title: "Business IT Consultant Intern (graduation internship)",
    field: "IT & Software",
    location: "Capelle aan den IJssel",
    level: "HBO or WO, final phase (graduation internship)",
    payType: "Not stated",
    payAmount: "",
    language: "Dutch & English",
    start: "January 2027",
    duration: "10–26 weeks, 32–40 hours a week",
    deadline: "31 March 2027",
    description: "Graduation internship at a small cloud consultancy where you help develop and implement cloud applications, advise clients on IT and cloud strategy and apply AI in client solutions.",
    requirements: [
      "Completed or nearly completed HBO/WO programme in a relevant field",
      "Affinity with cloud computing and modern IT solutions",
      "Good communication skills in Dutch and English",
      "Proactive, results-driven and interested in working in an international team"
    ],
    howToApply: "Apply through the Stageplaza listing.",
    nl: {
      title: "Afstudeerstage Consultant Business IT",
      level: "HBO of WO, afstudeerfase",
      start: "januari 2027",
      duration: "10–26 weken, 32–40 uur per week",
      deadline: "31 maart 2027",
      description: "Afstudeerstage bij een klein cloudadviesbureau waar je meewerkt aan het ontwikkelen en implementeren van cloudapplicaties, klanten adviseert over IT- en cloudstrategie en AI inzet in oplossingen.",
      requirements: [
        "Afgeronde of bijna afgeronde hbo/wo-opleiding in een relevante richting",
        "Affiniteit met cloudcomputing en moderne IT-oplossingen",
        "Goede communicatieve vaardigheden in Nederlands en Engels",
        "Proactief, resultaatgericht en interesse in een internationaal team"
      ],
      howToApply: "Solliciteer via de vacature op Stageplaza."
    },
    url: "https://stageplaza.nl/stage/151034/consultant-business-it-bij-cloudadvies/"
  },
  {
    company: "Hamitherm",
    title: "Mechanical Engineering Intern",
    field: "Engineering & Technology",
    location: "Dordrecht",
    level: "HBO Associate Degree or HBO bachelor (also MBO/WO)",
    payType: "Paid",
    payAmount: "€400 / month",
    language: "Dutch & English",
    start: "January 2027",
    duration: "10–26 weeks, 32–40 hours a week",
    deadline: "31 March 2027",
    description: "Provide broad technical support at a small Dordrecht maker of thermocouple connectors, from product drawings and solving technical problems to designing more efficient production methods.",
    requirements: [
      "Mechanical engineering (werktuigbouw) student; HBO Associate Degree and bachelor accepted",
      "Can work with MS Office and CAD software such as Solid Edge or SolidWorks",
      "Good Dutch and English (German is a plus)",
      "Some work experience in a technical environment preferred"
    ],
    howToApply: "Email your CV and motivation letter; the address is on the listing.",
    nl: {
      title: "Stagiair Werktuigbouwkunde",
      level: "HBO Associate Degree of hbo-bachelor (ook mbo/wo)",
      start: "januari 2027",
      duration: "10–26 weken, 32–40 uur per week",
      deadline: "31 maart 2027",
      description: "Je ondersteunt een kleine Dordtse producent van thermokoppelverbindingen technisch in de breedste zin: producttekeningen maken, technische problemen oplossen en efficiëntere productiemethoden uitwerken.",
      requirements: [
        "Student werktuigbouwkunde; HBO Associate Degree en hbo-bachelor worden geaccepteerd",
        "Handig met MS Office en tekenpakketten zoals Solid Edge of SolidWorks",
        "Goede beheersing van Nederlands en Engels (Duits is een pré)",
        "Bij voorkeur enige werkervaring in een technische omgeving"
      ],
      howToApply: "Mail je cv en motivatiebrief; het adres staat in de vacature."
    },
    url: "https://stageplaza.nl/stage/151248/stageplek-werktuigbouw/"
  },
  {
    company: "Billink",
    title: "Sales Academy Graduation Internship",
    field: "Marketing & Communication",
    location: "Gouda",
    level: "HBO (Associate Degree or bachelor), graduating in 2027",
    payType: "Paid",
    payAmount: "€375 / month",
    language: "Dutch",
    start: "February 2027",
    duration: "20 weeks, 4–5 days a week",
    deadline: "30 April 2027",
    description: "Learn B2B sales at a buy-now-pay-later payment provider: shadow a business development manager, approach new webshops, give demos and eventually close your own deals, with room to graduate.",
    requirements: [
      "Graduating in 2027 in Ad Sales & Accountmanagement or Commercial Economics (HBO); other studies may also apply",
      "Available from early February 2027 for 20 weeks, 4–5 days a week",
      "Comfortable talking to new people, including by phone",
      "Driving licence B for at least 1 year"
    ],
    howToApply: "Apply via the application form on Billink's Sales Academy page linked from the listing.",
    nl: {
      title: "Afstudeerstage Sales Academy",
      level: "HBO (Associate Degree of bachelor), afstuderend in 2027",
      start: "februari 2027",
      duration: "20 weken, 4–5 dagen per week",
      deadline: "30 april 2027",
      description: "Je leert B2B-sales bij een aanbieder van achteraf betalen: je loopt mee met een business development manager, benadert nieuwe webshops, geeft demo's en sluit uiteindelijk zelf deals, met ruimte om af te studeren.",
      requirements: [
        "Je studeert in 2027 af in Ad Sales & Accountmanagement of Commerciële Economie (hbo); andere opleidingen mogen ook solliciteren",
        "Vanaf begin februari 2027 20 weken beschikbaar, 4–5 dagen per week",
        "Je praat makkelijk met nieuwe mensen, ook telefonisch",
        "Minimaal 1 jaar in bezit van rijbewijs B"
      ],
      howToApply: "Solliciteer via het formulier op de Sales Academy-pagina van Billink waarnaar de vacature linkt."
    },
    url: "https://stageplaza.nl/stage/151420/afstudeerstage-join-de-billink-sales-academy-mbo4-hbo/"
  },
  {
    company: "RSM Netherlands",
    title: "Graduation Internship Accounting & Reporting",
    field: "Finance & Accounting",
    location: "Hoofddorp",
    level: "HBO or WO, final phase of study",
    payType: "Not stated",
    payAmount: "",
    language: "Dutch",
    start: "",
    duration: "",
    deadline: "",
    description: "Combine your graduation research with hands-on work in RSM's accounting and reporting practice at the Hoofddorp office. You help compile financial statements for clients while working on your thesis.",
    requirements: [
      "In the final phase of a relevant HBO or WO programme, e.g. Accountancy or Finance & Control",
      "Accurate and analytical way of working",
      "Strong focus on quality"
    ],
    howToApply: "Apply online via the 'Solliciteren' button, which leads to RSM's application portal.",
    nl: {
      title: "Afstudeerstage Accounting & Reporting",
      level: "HBO of WO, laatste fase van de opleiding",
      start: "",
      duration: "",
      deadline: "",
      description: "Combineer je afstudeeronderzoek met praktijkervaring binnen de accounting- en reportingpraktijk van RSM in Hoofddorp. Je helpt mee aan jaarrekeningen voor klanten terwijl je aan je scriptie werkt.",
      requirements: [
        "In de laatste fase van een relevante hbo- of wo-opleiding, zoals Accountancy of Finance & Control",
        "Nauwkeurige en analytische werkhouding",
        "Oog voor kwaliteit"
      ],
      howToApply: "Solliciteer online via de knop 'Solliciteren', die naar het sollicitatieportaal van RSM leidt."
    },
    url: "https://www.consultancy.nl/stages/152228/rsm/afstudeerstage-accounting-reporting"
  },
  {
    company: "Forvis Mazars",
    title: "Internship Accountancy & Advice",
    field: "Finance & Accounting",
    location: "Amsterdam",
    level: "HBO (Accountancy, Business Administration or Finance & Control)",
    payType: "Allowance",
    payAmount: "€800 / month",
    language: "Dutch",
    start: "",
    duration: "Based on 40 hours a week",
    deadline: "",
    description: "Join the Accountancy & Advice team in Amsterdam and support SME clients with their annual accounts, administration and financial advice. A practical placement for HBO students who enjoy working with figures.",
    requirements: [
      "Enrolled in an HBO programme in Accountancy, Business Administration or Finance & Control",
      "Strong with numbers",
      "Professionally critical, honest and ambitious",
      "Communicative, proactive team player"
    ],
    howToApply: "Apply online via the 'Solliciteren' button on the Forvis Mazars careers site.",
    nl: {
      title: "Stage Accountancy & Advice",
      level: "HBO (Accountancy, Bedrijfskunde of Finance & Control)",
      start: "",
      duration: "Op basis van 40 uur per week",
      deadline: "",
      description: "Werk mee in het Accountancy & Advice-team in Amsterdam en ondersteun mkb-klanten bij hun jaarrekening, administratie en financieel advies. Een praktijkgerichte stage voor hbo-studenten die graag met cijfers werken.",
      requirements: [
        "Bezig met een hbo-opleiding Accountancy, Bedrijfskunde of Finance & Control",
        "Sterk met cijfers",
        "Professioneel kritisch, integer en ambitieus",
        "Communicatief, proactief en een teamspeler"
      ],
      howToApply: "Solliciteer online via de knop 'Solliciteren' op de carrièresite van Forvis Mazars."
    },
    url: "https://www.consultancy.nl/stages/152127/forvis-mazars/stage-accountancy-advice"
  },
  {
    company: "PwC",
    title: "Accountancy Graduation Internship",
    field: "Finance & Accounting",
    location: "Amsterdam",
    level: "HBO or WO, final phase (economics/finance)",
    payType: "Allowance",
    payAmount: "",
    language: "Dutch & English",
    start: "February 2027 or September 2027",
    duration: "",
    deadline: "",
    description: "Write your thesis while working in PwC's accountancy practice, gaining insight into audits and financial reporting at a Big Four firm. You get a laptop, an internship allowance and travel support.",
    requirements: [
      "In the final phase of an HBO or WO programme in economics or finance",
      "Interest in accountancy and working with figures",
      "Fluent Dutch and professional-level English",
      "Available from September or February"
    ],
    howToApply: "Submit your CV via the 'Solliciteren' link to PwC's job site.",
    nl: {
      title: "Accountancy afstudeerstage",
      level: "HBO of WO, laatste fase (economisch/financieel)",
      start: "februari 2027 of september 2027",
      duration: "",
      deadline: "",
      description: "Schrijf je scriptie terwijl je meedraait in de accountancypraktijk van PwC en krijg inzicht in controles en financiële verslaggeving bij een Big Four-kantoor. Je krijgt een laptop, een stagevergoeding en een reiskostenvergoeding.",
      requirements: [
        "In de laatste fase van een economische of financiële hbo- of wo-opleiding",
        "Interesse in accountancy en werken met cijfers",
        "Vloeiend Nederlands en Engels op professioneel niveau",
        "Beschikbaar vanaf september of februari"
      ],
      howToApply: "Upload je cv via de link 'Solliciteren' naar de vacaturesite van PwC."
    },
    url: "https://www.consultancy.nl/stages/152035/pwc/accountancy-afstudeerstage-alle-kantoren"
  },
  {
    company: "ABN AMRO MeesPierson",
    title: "Internship Assistant Account Manager (Private Banking)",
    field: "Finance & Accounting",
    location: "Haarlem",
    level: "HBO or WO student",
    payType: "Allowance",
    payAmount: "€750 / month",
    language: "Dutch",
    start: "February 2027",
    duration: "At least 20 weeks, at least 4 days a week",
    deadline: "",
    description: "Support private bankers in Haarlem by preparing client meetings, running risk analyses and handling client questions and transactions. You get a close look at wealth management for wealthy clients and entrepreneurs.",
    requirements: [
      "HBO or WO student",
      "Analytical, proactive and precise",
      "Client-focused team player",
      "Excellent Dutch",
      "Available from February 2027 for at least 20 weeks, at least 4 days a week in the office"
    ],
    howToApply: "Apply online via the application button that links to werkenbijabnamro.nl.",
    nl: {
      title: "Stage Assistent(e) Accountmanager (MeesPierson)",
      level: "HBO- of WO-student",
      start: "februari 2027",
      duration: "Minimaal 20 weken, minimaal 4 dagen per week",
      deadline: "",
      description: "Ondersteun private bankers in Haarlem bij het voorbereiden van klantgesprekken, het maken van risicoanalyses en het afhandelen van klantvragen en transacties. Je krijgt een kijkje in vermogensbeheer voor vermogende particulieren en ondernemers.",
      requirements: [
        "HBO- of WO-student",
        "Analytisch, proactief en nauwkeurig",
        "Klantgericht en een teamspeler",
        "Uitstekende beheersing van het Nederlands",
        "Beschikbaar vanaf februari 2027 voor minimaal 20 weken, minimaal 4 dagen per week op kantoor"
      ],
      howToApply: "Solliciteer online via de sollicitatieknop die naar werkenbijabnamro.nl leidt."
    },
    url: "https://www.banken.nl/stages/11906/abn-amro/stage-assistente-accountmanager-abn-amro-meespierson"
  },
  {
    company: "Deloitte",
    title: "Work Placement SME Accountancy & Advisory",
    field: "Finance & Accounting",
    location: "Alkmaar",
    level: "HBO (Accountancy or Business Economics)",
    payType: "Allowance",
    payAmount: "€1,000 / month",
    language: "Dutch",
    start: "",
    duration: "24, 32 or 40 hours a week",
    deadline: "",
    description: "Work alongside Deloitte's SME team in Alkmaar on bookkeeping, annual accounts and VAT, income and corporate tax returns. You also analyse and report on clients' financial data.",
    requirements: [
      "Studying HBO Accountancy or Business Economics",
      "Passion for numbers and motivation for SME accountancy",
      "Eager to learn",
      "Fluent Dutch",
      "Available 24, 32 or 40 hours a week"
    ],
    howToApply: "Apply via the company website using the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "Meewerkstage MKB Accountancy & Advies",
      level: "HBO (Accountancy of Bedrijfseconomie)",
      start: "",
      duration: "24, 32 of 40 uur per week",
      deadline: "",
      description: "Werk mee met het mkb-team van Deloitte in Alkmaar aan boekhoudingen, jaarrekeningen en aangiften voor btw, inkomstenbelasting en vennootschapsbelasting. Daarnaast analyseer en rapporteer je financiële gegevens van klanten.",
      requirements: [
        "Bezig met de hbo-opleiding Accountancy of Bedrijfseconomie",
        "Passie voor cijfers en motivatie voor mkb-accountancy",
        "Leergierig",
        "Vloeiend Nederlands",
        "Beschikbaar voor 24, 32 of 40 uur per week"
      ],
      howToApply: "Solliciteer via de website van het bedrijf met de knop 'Solliciteren op website' bij de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1128380/meewerkstage-mkb-accountancy---advies"
  },
  {
    company: "Atradius",
    title: "Internship Financial Analyst - Risk Services",
    field: "Finance & Accounting",
    location: "Amsterdam",
    level: "HBO or WO (Finance, Business Economics, Accountancy or similar)",
    payType: "Allowance",
    payAmount: "€650",
    language: "Dutch",
    start: "",
    duration: "Full-time",
    deadline: "22 January 2027",
    description: "Help the credit insurer's underwriting team assess companies, set credit limits and carry out revisions using financial analyses. Optionally you write an extra report, for example on a trade sector.",
    requirements: [
      "Studying HBO or WO Finance, Business Economics, Commercial Economics, Finance & Control or Accountancy",
      "Good numerical insight",
      "Independent, accurate and eager to learn",
      "Dutch speaker"
    ],
    howToApply: "Apply via the company website using the 'Solliciteren op website' button before 22 January 2027.",
    nl: {
      title: "Stage Financial Analyst - Risk Services",
      level: "HBO of WO (Finance, Bedrijfseconomie, Accountancy of vergelijkbaar)",
      start: "",
      duration: "Fulltime",
      deadline: "22 januari 2027",
      description: "Ondersteun het underwritingteam van deze kredietverzekeraar bij het beoordelen van bedrijven, het toekennen van kredietlimieten en het uitvoeren van revisies met financiële analyses. Eventueel schrijf je een extra rapport, bijvoorbeeld over een branche.",
      requirements: [
        "Studie HBO of WO Finance, Bedrijfseconomie, Commerciële Economie, Finance & Control of Accountancy",
        "Goed cijfermatig inzicht",
        "Zelfstandig, nauwkeurig en leergierig",
        "Nederlandstalig"
      ],
      howToApply: "Solliciteer vóór 22 januari 2027 via de website van het bedrijf met de knop 'Solliciteren op website'."
    },
    url: "https://magnet.me/nl-NL/vacature/1119741/stage-financial-analyst---risk-services"
  },
  {
    company: "Yezzer",
    title: "Intern Financial Advisor (HBO FTA)",
    field: "Finance & Accounting",
    location: "Amsterdam",
    level: "HBO (Finance, Tax & Advice, Banking & Insurance or Commercial Economics)",
    payType: "Allowance",
    payAmount: "€600 / month",
    language: "Dutch",
    start: "",
    duration: "Full-time (40 hours a week), partly remote possible",
    deadline: "",
    description: "At this small Amsterdam insurance adviser you help business owners map and manage their risks, serve new and existing clients and liaise with insurers. You also contribute ideas for improving products and service.",
    requirements: [
      "Studying HBO Finance, Tax & Advice, Banking & Insurance or Commercial Economics",
      "Wft Basis diploma (obtained or in progress) is a plus",
      "Fluent Dutch"
    ],
    howToApply: "Apply via the company website using the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "Stagiair Financieel Adviseur (HBO FTA)",
      level: "HBO (Finance, Tax & Advice, Bank & Verzekeren of Commerciële Economie)",
      start: "",
      duration: "Fulltime (40 uur per week), deels thuiswerken mogelijk",
      deadline: "",
      description: "Bij deze kleine Amsterdamse verzekeringsadviseur help je ondernemers hun risico's in kaart te brengen en te beheersen, bedien je nieuwe en bestaande klanten en heb je contact met verzekeraars. Ook denk je mee over verbeteringen in producten en service.",
      requirements: [
        "Bezig met de hbo-opleiding Finance, Tax & Advice, Bank & Verzekeren of Commerciële Economie",
        "Wft Basis-diploma (behaald of mee bezig) is een pré",
        "Vloeiend Nederlands"
      ],
      howToApply: "Solliciteer via de website van het bedrijf met de knop 'Solliciteren op website' bij de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1125367/stagiair-financieel-adviseur--hbo-fta-"
  },
  {
    company: "Svalner Atlas Advisors",
    title: "Work Placement / Graduation Internship Tax Reporting",
    field: "Finance & Accounting",
    location: "Amsterdam",
    level: "HBO tax programme (Fiscaal Recht / Finance, Tax & Advice)",
    payType: "Allowance",
    payAmount: "€1,000 / month",
    language: "Dutch & English",
    start: "",
    duration: "32 hours a week (incl. thesis time); start and length by agreement",
    deadline: "",
    description: "Rotate through tax teams covering corporate tax, income tax and VAT, helping prepare returns and objections and researching tax questions. Graduation interns spend about two days a week on their thesis.",
    requirements: [
      "Enrolled in a tax-focused HBO programme",
      "Relevant subject knowledge",
      "Good spoken and written Dutch and English",
      "Eager to learn, accurate and proactive",
      "Able to work independently and in a team"
    ],
    howToApply: "Apply via the 'Apply for this job' button on the listing.",
    nl: {
      title: "Meewerk-/afstudeerstage Tax Reporting",
      level: "Fiscale hbo-opleiding",
      start: "",
      duration: "32 uur per week (inclusief scriptietijd); start en duur in overleg",
      deadline: "",
      description: "Je rouleert langs fiscale teams voor vennootschapsbelasting, inkomstenbelasting en btw en helpt bij aangiften, bezwaarschriften en fiscaal onderzoek. Afstudeerders besteden ongeveer twee dagen per week aan hun scriptie.",
      requirements: [
        "Ingeschreven bij een fiscale hbo-opleiding",
        "Relevante vakkennis",
        "Goede beheersing van Nederlands en Engels in woord en geschrift",
        "Leergierig, nauwkeurig en proactief",
        "Kan zelfstandig en in teamverband werken"
      ],
      howToApply: "Solliciteer via de knop 'Apply for this job' bij de vacature."
    },
    url: "https://svalneratlasgroup.teamtailor.com/jobs/7027333-meewerk-afstudeerstage-tax-reporting"
  },
  {
    company: "KPMG",
    title: "Graduation Internship Audit (Rotterdam / The Hague)",
    field: "Finance & Accounting",
    location: "The Hague",
    level: "HBO or WO, Accountancy / Business Economics / Business Administration",
    payType: "Allowance",
    payAmount: "€1,000 / month",
    language: "Dutch & English",
    start: "1 February 2027",
    duration: "Full-time, hybrid (offices in Rotterdam and The Hague)",
    deadline: "",
    description: "Write your thesis in KPMG's audit practice while joining real client audit engagements. You work hybrid from the Rotterdam and The Hague offices.",
    requirements: [
      "Enrolled in an HBO or WO programme in Accountancy, Business Economics or Business Administration",
      "Ambition to become a chartered accountant (RA)",
      "Fluent Dutch and English, written and spoken",
      "Analytical, accurate, proactive and a team player",
      "Extracurricular activities (board role, volunteering) are a plus"
    ],
    howToApply: "Apply online via the KPMG website using the link on the listing.",
    nl: {
      title: "Afstudeerstage Audit (Rotterdam / Den Haag)",
      level: "Hbo of wo, Accountancy / Bedrijfseconomie / Bedrijfskunde",
      start: "1 februari 2027",
      duration: "Fulltime, hybride (kantoren Rotterdam en Den Haag)",
      deadline: "",
      description: "Je schrijft je scriptie binnen de auditpraktijk van KPMG en draait mee in echte controleopdrachten bij klanten. Je werkt hybride vanuit de kantoren in Rotterdam en Den Haag.",
      requirements: [
        "Je volgt een hbo- of wo-opleiding Accountancy, Bedrijfseconomie of Bedrijfskunde",
        "Ambitie om registeraccountant (RA) te worden",
        "Vloeiend Nederlands en Engels, in woord en geschrift",
        "Analytisch, nauwkeurig, proactief en een teamspeler",
        "Nevenactiviteiten (bestuursjaar, vrijwilligerswerk) zijn een pré"
      ],
      howToApply: "Solliciteer online via de website van KPMG met de link in de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1086647/afstudeerstage-audit---rotterdam-den-haag"
  },
  {
    company: "Baker Tilly",
    title: "Graduation Internship SME Accountancy",
    field: "Finance & Accounting",
    location: "The Hague",
    level: "HBO or WO Accountancy",
    payType: "Allowance",
    payAmount: "€725–€850 / month",
    language: "Dutch",
    start: "1 February 2027",
    duration: "32–40 hours a week",
    deadline: "",
    description: "Graduate at Baker Tilly's The Hague office while supporting the SME accountancy team, including visits to clients. A practical way to finish your accountancy degree inside a mid-size advisory firm.",
    requirements: [
      "Enrolled in an HBO or WO Accountancy programme",
      "Strong spoken and written communication skills, including English",
      "Fluent Dutch",
      "Available 32–40 hours a week"
    ],
    howToApply: "Apply online via the Baker Tilly website using the link on the listing.",
    nl: {
      title: "Afstudeerstage MKB Accountancy",
      level: "Hbo of wo Accountancy",
      start: "1 februari 2027",
      duration: "32–40 uur per week",
      deadline: "",
      description: "Je studeert af op het Haagse kantoor van Baker Tilly en ondersteunt het MKB-accountancyteam, inclusief klantbezoeken. Een praktische manier om je accountancyopleiding af te ronden bij een middelgroot adviesbureau.",
      requirements: [
        "Je volgt een hbo- of wo-opleiding Accountancy",
        "Sterke mondelinge en schriftelijke communicatie, ook in het Engels",
        "Vloeiend Nederlands",
        "Beschikbaar voor 32–40 uur per week"
      ],
      howToApply: "Solliciteer online via de website van Baker Tilly met de link in de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1095230/afstudeerstage-mkb-accountancy"
  },
  {
    company: "BDO Nederland",
    title: "Graduation Internship SME Accountancy (HBO)",
    field: "Finance & Accounting",
    location: "Rotterdam",
    level: "HBO student",
    payType: "Allowance",
    payAmount: "€900 / month",
    language: "Dutch",
    start: "1 February 2027",
    duration: "32–40 hours a week",
    deadline: "",
    description: "Complete your HBO graduation project at BDO's Rotterdam office next to Rotterdam Centraal, working in the compilation (samenstel) practice for SME clients.",
    requirements: [
      "Currently enrolled in an HBO programme",
      "Eager to learn",
      "Accurate and able to multitask",
      "Fluent Dutch",
      "Available 32–40 hours a week"
    ],
    howToApply: "Apply online via the BDO website using the link on the listing.",
    nl: {
      title: "Afstudeerstage Accountancy MKB (hbo)",
      level: "Hbo-student",
      start: "1 februari 2027",
      duration: "32–40 uur per week",
      deadline: "",
      description: "Je rondt je hbo-afstudeeropdracht af op het Rotterdamse kantoor van BDO naast Rotterdam Centraal en werkt mee in de samenstelpraktijk voor mkb-klanten.",
      requirements: [
        "Je volgt momenteel een hbo-opleiding",
        "Leergierig",
        "Nauwkeurig en goed in multitasken",
        "Vloeiend Nederlands",
        "Beschikbaar voor 32–40 uur per week"
      ],
      howToApply: "Solliciteer online via de website van BDO met de link in de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1100395/afstudeerstage-accountancy-mkb---hbo"
  },
  {
    company: "Van Oers",
    title: "Audit Intern",
    field: "Finance & Accounting",
    location: "Rotterdam",
    level: "HBO Accountancy",
    payType: "Allowance",
    payAmount: "€1,000 / month",
    language: "Dutch",
    start: "",
    duration: "Full-time",
    deadline: "",
    description: "Join the audit team of this mid-size accountancy and tax firm in Rotterdam, visiting clients and helping with year-end audits. Includes personal mentoring, training, a laptop and travel allowance.",
    requirements: [
      "Enrolled in HBO Accountancy",
      "Strong drive to learn and apply knowledge",
      "Accurate, critical, communicative and able to work independently",
      "Analytical and not afraid to ask for help",
      "Fluent Dutch"
    ],
    howToApply: "Apply online via the Van Oers website using the link on the listing.",
    nl: {
      title: "Stagiair(e) Audit",
      level: "Hbo Accountancy",
      start: "",
      duration: "Fulltime",
      deadline: "",
      description: "Je versterkt het auditteam van dit middelgrote accountants- en belastingadvieskantoor in Rotterdam, gaat mee naar klanten en helpt bij jaarrekeningcontroles. Inclusief persoonlijke begeleiding, opleiding, laptop en reiskostenvergoeding.",
      requirements: [
        "Je volgt de opleiding hbo Accountancy",
        "Sterke drive om te leren en kennis toe te passen",
        "Nauwkeurig, kritisch, communicatief en zelfstandig",
        "Analytisch en niet bang om hulp te vragen",
        "Vloeiend Nederlands"
      ],
      howToApply: "Solliciteer online via de website van Van Oers met de link in de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1038729/stagiair-e--audit"
  },
  {
    company: "Woonstad Rotterdam",
    title: "Graduation Internship Real Estate Steering / Finance",
    field: "Finance & Accounting",
    location: "Rotterdam",
    level: "HBO (preferably Business Administration, Finance & Control or Real Estate)",
    payType: "Allowance",
    payAmount: "€749 / month",
    language: "Dutch",
    start: "",
    duration: "4–6 months, 32–36 hours a week",
    deadline: "",
    description: "Graduate at one of Rotterdam's largest housing associations, researching how financial data and analysis can steer its real-estate portfolio.",
    requirements: [
      "Preferably an HBO programme in Business Administration, Finance & Control or Real Estate",
      "Interest in real-estate management and data analysis",
      "Analytical, solution-oriented and detail-minded",
      "Clear communicator and collaborative",
      "Fluent Dutch",
      "Available 4–6 months, 32–36 hours a week"
    ],
    howToApply: "Apply online via the Woonstad Rotterdam website using the link on the listing.",
    nl: {
      title: "Afstudeerstage Vastgoedsturing / Finance",
      level: "Hbo (bij voorkeur Bedrijfskunde, Finance & Control of Vastgoedkunde)",
      start: "",
      duration: "4–6 maanden, 32–36 uur per week",
      deadline: "",
      description: "Je studeert af bij een van de grootste woningcorporaties van Rotterdam en onderzoekt hoe financiële data en analyses de vastgoedportefeuille kunnen sturen.",
      requirements: [
        "Bij voorkeur een hbo-opleiding Bedrijfskunde, Finance & Control of Vastgoedkunde",
        "Interesse in vastgoedsturing en data-analyse",
        "Analytisch, oplossingsgericht en oog voor detail",
        "Communiceert helder en werkt graag samen",
        "Vloeiend Nederlands",
        "Beschikbaar voor 4–6 maanden, 32–36 uur per week"
      ],
      howToApply: "Solliciteer online via de website van Woonstad Rotterdam met de link in de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1120631/afstudeerstage-vastgoedsturing--finance"
  },
  {
    company: "Ministerie van Binnenlandse Zaken en Koninkrijksrelaties (ACOI)",
    title: "Legal Internship at the Advisory Board on Openness and Information Management (ACOI)",
    field: "Law & Government",
    location: "The Hague",
    level: "HBO law student (MBO 4 and WO also accepted)",
    payType: "Allowance",
    payAmount: "€800 / month",
    language: "Dutch",
    start: "February 2027",
    duration: "1 February – 2 August 2027, 16–36 hours a week (in consultation)",
    deadline: "18 December 2026",
    description: "You enter summaries of court rulings into the case-law database of the Woo-Wijzer platform and learn how the Dutch Open Government Act (Woo) is developing. You can also join team meetings and practise writing case annotations.",
    requirements: [
      "Enrolled in an MBO or HBO law programme, or a WO law degree at a Dutch university",
      "Hours per week agreed in consultation (16–36)",
      "Interest in the Open Government Act (Woo) is a plus"
    ],
    howToApply: "Apply online via the 'Solliciteren' button on the listing, which opens the ministry's application form.",
    nl: {
      title: "Juridische werkstage bij het Adviescollege Openbaarheid en Informatiehuishouding (ACOI)",
      level: "Hbo-student rechten (ook mbo 4 en wo)",
      start: "februari 2027",
      duration: "1 februari – 2 augustus 2027, 16–36 uur per week (in overleg)",
      deadline: "18 december 2026",
      description: "Je verwerkt samenvattingen van rechterlijke uitspraken in de jurisprudentiedatabase van het platform Woo-Wijzer en leert zo hoe de Wet open overheid zich ontwikkelt. Daarnaast schuif je aan bij teamoverleggen en oefen je met het schrijven van annotaties.",
      requirements: [
        "Je volgt een mbo- of hbo-opleiding rechten, of een wo-opleiding rechten aan een Nederlandse universiteit",
        "Aantal uren per week in overleg (16–36)",
        "Interesse in de Wet open overheid (Woo) is mooi meegenomen"
      ],
      howToApply: "Solliciteer online via de knop 'Solliciteren' op de vacature; die leidt naar het sollicitatieformulier van het ministerie."
    },
    url: "https://www.werkenbijdeoverheid.nl/stages/juridische-werkstage-bij-het-acoi-BZK2692-2010-3338"
  },
  {
    company: "Ministerie van Justitie en Veiligheid",
    title: "Intern – Dutch Presidency of the Council of Europe",
    field: "Law & Government",
    location: "The Hague",
    level: "HBO or WO bachelor, final phase",
    payType: "Allowance",
    payAmount: "€800 / month",
    language: "Dutch & English",
    start: "March 2027",
    duration: "1 March – 1 September 2027, 40 hours a week",
    deadline: "28 December 2026",
    description: "You support the ministry's project team preparing the Netherlands' 2027 presidency of the Council of Europe, helping organise events on human rights, rule of law and democracy and preparing working visits, meetings and advice for senior officials. You work closely with other ministries and the Dutch permanent representation in Strasbourg.",
    requirements: [
      "Finishing an HBO or WO bachelor, e.g. (international) law, international relations, project or event management",
      "Good spoken and written Dutch and English",
      "Strong networking, organising and planning skills",
      "Knowledge of the Council of Europe or event-planning experience is a plus",
      "Certificate of conduct (VOG) and a signed confidentiality statement required"
    ],
    howToApply: "Apply online via the 'Solliciteren' button on the listing; interviews take place in early January 2027.",
    nl: {
      title: "Stagiair Raad van Europa (RvE) voorzitterschap",
      level: "Afrondende fase hbo- of wo-bachelor",
      start: "maart 2027",
      duration: "1 maart – 1 september 2027, 40 uur per week",
      deadline: "28 december 2026",
      description: "Je ondersteunt het projectteam dat het Nederlandse voorzitterschap van de Raad van Europa in 2027 voorbereidt, onder meer door evenementen over mensenrechten, rechtsstaat en democratie te helpen organiseren en werkbezoeken, overleggen en adviezen voor te bereiden. Je werkt nauw samen met andere ministeries en de Permanente Vertegenwoordiging in Straatsburg.",
      requirements: [
        "Je rondt een hbo- of wo-bachelor af, bijvoorbeeld (internationaal) recht, internationale betrekkingen, project- of eventmanagement",
        "Goede beheersing van Nederlands en Engels in woord en geschrift",
        "Sterk in netwerken, organiseren en plannen",
        "Kennis van de Raad van Europa of ervaring met evenementen is een pre",
        "Een VOG en een ondertekende geheimhoudingsverklaring zijn vereist"
      ],
      howToApply: "Solliciteer online via de knop 'Solliciteren' op de vacature; de gesprekken zijn begin januari 2027."
    },
    url: "https://www.werkenbijdeoverheid.nl/stages/stagiair-raad-van-europa-rve-voorzitterschap-JUS-2026-7144"
  },
  {
    company: "Ministerie van Sociale Zaken en Werkgelegenheid",
    title: "Campus Recruiter Internship (meewerkstage)",
    field: "HR & Management",
    location: "The Hague",
    level: "HBO student (HRM, Psychology or similar)",
    payType: "Allowance",
    payAmount: "€800 / month",
    language: "",
    start: "",
    duration: "At least 4 months, 32–36 hours a week (partly hybrid)",
    deadline: "22 December 2026",
    description: "You join the ministry's recruitment team, helping recruit interns and starters, maintaining contact with schools and supporting career events. You also work on improving the internship office, for example onboarding of interns and finding more internship supervisors.",
    requirements: [
      "HBO student in HRM, Psychology or a comparable programme",
      "Proactive, communicative and curious",
      "Available for at least 4 months, 32–36 hours a week"
    ],
    howToApply: "Apply online with your CV and motivation letter via the 'Solliciteren' button; interviews are on 7 January 2027.",
    nl: {
      title: "Meewerkstage Campus Recruiter",
      level: "Hbo-student (HRM, Psychologie of vergelijkbaar)",
      start: "",
      duration: "Minimaal 4 maanden, 32–36 uur per week (deels hybride)",
      deadline: "22 december 2026",
      description: "Je draait mee in het recruitmentteam van het ministerie: je helpt bij de werving van stagiairs en starters, onderhoudt contact met onderwijsinstellingen en ondersteunt bij carrière-events. Ook werk je aan het verbeteren van het stagebureau, bijvoorbeeld de onboarding van stagiairs en het werven van meer stagebegeleiders.",
      requirements: [
        "Hbo-student HRM, Psychologie of een vergelijkbare opleiding",
        "Proactief, communicatief sterk en nieuwsgierig",
        "Minimaal 4 maanden beschikbaar voor 32–36 uur per week"
      ],
      howToApply: "Solliciteer online met cv en motivatiebrief via de knop 'Solliciteren'; de gesprekken zijn op 7 januari 2027."
    },
    url: "https://www.werkenbijdeoverheid.nl/stages/meewerkstage-campus-recruiter-SZW-2026-1910"
  },
  {
    company: "Rijksdienst voor Ondernemend Nederland (RVO) – CBI",
    title: "Internship in International Projects at CBI",
    field: "Law & Government",
    location: "The Hague",
    level: "HBO or WO student",
    payType: "Allowance",
    payAmount: "€800 / month",
    language: "Dutch & English",
    start: "February 2027",
    duration: "1 February – 1 August 2027, 36–40 hours a week (hybrid, about 2 office days a week)",
    deadline: "18 December 2026",
    description: "At CBI, the government agency that helps businesses in developing countries export to Europe, you support programme managers on international projects, events, trade fairs and export-coaching activities. You gain experience in development cooperation, sustainability and international trade policy.",
    requirements: [
      "Enrolled at a Dutch HBO or WO institution for the whole internship, e.g. international studies, economics, history, communication or political science",
      "Affinity with international trade and/or development cooperation",
      "Good spoken and written English and working Dutch (at least B2 speaking and reading)",
      "Able to plan, prioritise and adapt to changing tasks"
    ],
    howToApply: "Apply online via the 'Solliciteren' button on the listing.",
    nl: {
      title: "Stage Internationale Projecten bij het CBI",
      level: "Hbo- of wo-student",
      start: "februari 2027",
      duration: "1 februari – 1 augustus 2027, 36–40 uur per week (hybride, gemiddeld 2 dagen op kantoor)",
      deadline: "18 december 2026",
      description: "Bij het CBI, de overheidsdienst die bedrijven in ontwikkelingslanden helpt exporteren naar Europa, ondersteun je programmamanagers bij internationale projecten, evenementen, beurzen en exportcoaching. Je doet ervaring op met ontwikkelingssamenwerking, duurzaamheid en internationaal handelsbeleid.",
      requirements: [
        "Gedurende de hele stage ingeschreven bij een Nederlandse hbo- of wo-opleiding, bijv. internationale studies, economie, geschiedenis, communicatie of politicologie",
        "Affiniteit met internationale handel en/of ontwikkelingssamenwerking",
        "Goed Engels in woord en geschrift en werkkennis van het Nederlands (minimaal B2 spreken en lezen)",
        "Je kunt plannen, prioriteren en je aanpassen aan wisselende taken"
      ],
      howToApply: "Solliciteer online via de knop 'Solliciteren' op de vacature."
    },
    url: "https://www.werkenbijdeoverheid.nl/stages/internship-in-international-projects-at-cbi-RVO-2026-7444"
  },
  {
    company: "Gemeente Haarlemmermeer",
    title: "Graduation Internship Project Management & Process Optimisation",
    field: "HR & Management",
    location: "Hoofddorp",
    level: "HBO or WO, graduating student",
    payType: "Allowance",
    payAmount: "€753 / month",
    language: "Dutch",
    start: "February 2027",
    duration: "32–36 hours a week",
    deadline: "8 January 2027",
    description: "For the municipality's Projects cluster you research how consistently large spatial projects follow agreed processes, especially on planning and finances. You map the processes in flowcharts and advise management on a uniform way of working and how to embed it.",
    requirements: [
      "Graduating HBO or WO student, e.g. (Technical) Business Administration, Public Administration, Building Engineering or similar",
      "Available from February for 32–36 hours a week",
      "Interest in project management and process optimisation",
      "Strong analytical skills and a structured, independent way of working",
      "Good spoken and written Dutch; comfortable conducting interviews"
    ],
    howToApply: "Apply with your CV and motivation letter via the 'solliciteer nu' button on the listing.",
    nl: {
      title: "Afstudeerstage Projectmanagement & Procesoptimalisatie",
      level: "Hbo of wo, afstuderend student",
      start: "februari 2027",
      duration: "32–36 uur per week",
      deadline: "8 januari 2027",
      description: "Voor het cluster Projecten van de gemeente onderzoek je hoe consequent grote ruimtelijke projecten de afgesproken werkwijze volgen, vooral op planning en financiën. Je legt de processen vast in stroomschema's en adviseert het management over één uniforme werkwijze en hoe die te borgen.",
      requirements: [
        "Afstuderend hbo- of wo-student, bijv. (Technische) Bedrijfskunde, Bestuurskunde, Bouwkunde of vergelijkbaar",
        "Vanaf februari beschikbaar voor 32–36 uur per week",
        "Interesse in projectmanagement en procesoptimalisatie",
        "Sterk analytisch vermogen en een gestructureerde, zelfstandige werkhouding",
        "Goed Nederlands in woord en geschrift; je neemt graag interviews af"
      ],
      howToApply: "Solliciteer met cv en motivatiebrief via de knop 'solliciteer nu' op de vacature."
    },
    url: "https://www.binnenlandsbestuur.nl/vacatures/afstudeerstage-projectmanagement-procesoptimalisatie-wq"
  },
  {
    company: "Gemeente Den Haag",
    title: "Internship Project Assistant – International Relations",
    field: "Law & Government",
    location: "The Hague",
    level: "HBO or WO",
    payType: "Allowance",
    payAmount: "€652 / month",
    language: "Dutch & English",
    start: "February 2027",
    duration: "February – July 2027 (or in consultation), 32–40 hours a week",
    deadline: "31 December 2026",
    description: "You support the city's International Relations team, helping to receive international delegations, organise events and join meetings with international partners in The Hague. This is a hands-on internship at City Hall; graduation internships are not considered.",
    requirements: [
      "HBO or WO student in international relations, political science, public administration, history or similar",
      "Knowledge of or strong interest in international themes and how they play out locally",
      "Available 32–40 hours a week",
      "Excellent spoken and written Dutch and English",
      "Accurate, well organised and skilled in Microsoft 365",
      "Certificate of conduct (VOG) is part of the selection procedure"
    ],
    howToApply: "Apply through the online application form on the listing, with a motivation letter.",
    nl: {
      title: "Stage Projectmedewerker Internationale Relaties",
      level: "Hbo of wo",
      start: "februari 2027",
      duration: "februari – juli 2027 (of in overleg), 32–40 uur per week",
      deadline: "31 december 2026",
      description: "Je ondersteunt het team Internationale Relaties van de gemeente bij het ontvangen van internationale delegaties, het organiseren van evenementen en gesprekken met internationale partners in Den Haag. Het is een meewerkstage op het stadhuis; afstudeerstages worden niet in behandeling genomen.",
      requirements: [
        "Hbo- of wo-student internationale betrekkingen, politicologie, bestuurskunde, geschiedenis of vergelijkbaar",
        "Kennis van of grote interesse in internationale thema's en hun lokale vertaling",
        "32–40 uur per week inzetbaar",
        "Uitstekend Nederlands en Engels, mondeling en schriftelijk",
        "Nauwkeurig, goed in plannen en organiseren en vaardig met Microsoft 365",
        "Een VOG-aanvraag is onderdeel van de selectieprocedure"
      ],
      howToApply: "Solliciteer via het online sollicitatieformulier op de vacature, met een motivatiebrief."
    },
    url: "https://werkenvoor.denhaag.nl/vacature/stage-projectmedewerker/"
  },
  {
    company: "Gemeente Zoetermeer",
    title: "Legal Internship at the Municipality of Zoetermeer",
    field: "Law & Government",
    location: "Zoetermeer",
    level: "HBO or WO law student",
    payType: "Allowance",
    payAmount: "up to €400 net / month",
    language: "",
    start: "February 2027",
    duration: "At least 3 days a week (24 hours)",
    deadline: "",
    description: "In the municipality's legal advice, procurement and subsidies department you help handle Open Government Act (Woo) requests and GDPR requests, and contribute to policy on topics such as the legal impact of the EU AI Act. With a broader assignment you can also support municipal lawyers on administrative or private law questions.",
    requirements: [
      "Enrolled in an HBO or WO law programme in the Netherlands",
      "Available at least three days a week from February 2027",
      "Knowledge of administrative, private or privacy law (GDPR/Woo) is useful, depending on the assignment",
      "Careful with information and able to explain legal findings clearly"
    ],
    howToApply: "Apply via the 'Solliciteer direct' button on the listing; the vacancy closes once a suitable student is found.",
    nl: {
      title: "Stage juridisch bij de gemeente Zoetermeer",
      level: "Hbo- of wo-student rechten",
      start: "februari 2027",
      duration: "Minimaal 3 dagen per week (24 uur)",
      deadline: "",
      description: "Bij de afdeling Juridisch advies, inkoop en subsidie help je bij de afhandeling van Woo-verzoeken en AVG-verzoeken en denk je mee over beleid, bijvoorbeeld de juridische gevolgen van de Europese AI-verordening. Bij een bredere opdracht ondersteun je ook gemeentejuristen bij bestuurs- of privaatrechtelijke vragen.",
      requirements: [
        "Je volgt een hbo- of wo-opleiding rechten in Nederland",
        "Vanaf februari 2027 minimaal drie dagen per week beschikbaar",
        "Kennis van bestuursrecht, privaatrecht of privacyrecht (AVG/Woo) is handig, afhankelijk van de opdracht",
        "Zorgvuldig met informatie en je legt juridische bevindingen helder uit"
      ],
      howToApply: "Solliciteer via de knop 'Solliciteer direct' op de vacature; de vacature sluit zodra er een geschikte student is gevonden."
    },
    url: "https://www.werkenbijzoetermeer.nl/vacatures/stage-juridisch-bij-de-gemeente-zoetermeer-2026-2315"
  },
  {
    company: "ABN AMRO",
    title: "HR Recruitment Intern",
    field: "HR & Management",
    location: "Amsterdam",
    level: "HBO or WO student",
    payType: "Allowance",
    payAmount: "€750 / month",
    language: "Dutch & English",
    start: "February 2027",
    duration: "At least 6 months, full-time",
    deadline: "",
    description: "Run the recruitment and selection of new interns at the bank's internship office: screening CVs, publishing vacancies and matching candidates with hiring managers.",
    requirements: [
      "HBO or WO student in HRM, Hospitality Management, Business Administration or Psychology",
      "Enrolled at a (European) university or university of applied sciences for the whole internship",
      "Available from February 2027 for at least 6 months",
      "Fluent in Dutch and English",
      "Affinity with recruitment"
    ],
    howToApply: "Apply online via the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "Stagiair(e) HR Recruitment",
      level: "Hbo- of wo-student",
      start: "februari 2027",
      duration: "Minimaal 6 maanden, fulltime",
      deadline: "",
      description: "Je verzorgt de werving en selectie van nieuwe stagiairs bij het stagebureau van de bank: cv's beoordelen, vacatures plaatsen en kandidaten koppelen aan managers.",
      requirements: [
        "Hbo- of wo-student HRM, Hospitality Management, Bedrijfskunde of Psychologie",
        "Gedurende de hele stage ingeschreven bij een (Europese) universiteit of hogeschool",
        "Beschikbaar vanaf februari 2027 voor minimaal 6 maanden",
        "Vloeiend Nederlands en Engels",
        "Affiniteit met recruitment"
      ],
      howToApply: "Solliciteer online via de knop 'Solliciteren op website' bij de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1121259/stagiair-e--hr-recruitment"
  },
  {
    company: "RAI Amsterdam",
    title: "Recruitment Intern",
    field: "HR & Management",
    location: "Amsterdam",
    level: "HBO or WO bachelor",
    payType: "Allowance",
    payAmount: "€750 / month",
    language: "Dutch & English",
    start: "February 2027",
    duration: "At least 5 months, full-time (40 hours)",
    deadline: "",
    description: "Handle recruitment for the Amsterdam convention and exhibition centre from vacancy to interview, and help out with student events and HR projects.",
    requirements: [
      "HBO or WO bachelor student",
      "Interest in recruitment and enjoy working with people",
      "Able to juggle several tasks and build a network",
      "Good spoken and written Dutch and English",
      "Available from February 2027 for at least 5 months"
    ],
    howToApply: "Apply via the 'Solliciteren op website' button on the listing, which leads to RAI's own site.",
    nl: {
      title: "Stage Recruitment",
      level: "Hbo- of wo-bachelor",
      start: "februari 2027",
      duration: "Minimaal 5 maanden, fulltime (40 uur)",
      deadline: "",
      description: "Je regelt de werving voor het congres- en beurscentrum in Amsterdam, van vacature tot sollicitatiegesprek, en helpt mee bij studentenevenementen en HR-projecten.",
      requirements: [
        "Hbo- of wo-bachelorstudent",
        "Interesse in recruitment en plezier in contact met mensen",
        "Kunt meerdere taken tegelijk aan en bouwt makkelijk een netwerk op",
        "Goed Nederlands en Engels in woord en geschrift",
        "Beschikbaar vanaf februari 2027 voor minimaal 5 maanden"
      ],
      howToApply: "Solliciteer via de knop 'Solliciteren op website' bij de vacature; je komt dan op de site van RAI."
    },
    url: "https://magnet.me/nl-NL/vacature/1110409/stage-recruitment"
  },
  {
    company: "Mediahuis Nederland",
    title: "Learning & Development Intern",
    field: "HR & Management",
    location: "Amsterdam",
    level: "HBO or WO (e.g. HRM, Applied Psychology)",
    payType: "Allowance",
    payAmount: "€400 / month",
    language: "Dutch",
    start: "February 2027",
    duration: "32–36 hours a week",
    deadline: "",
    description: "Help the media company's HR team prepare and run training and learning programmes, support onboarding of new staff and contribute to HR development projects.",
    requirements: [
      "HBO or WO student, for example HRM or Applied Psychology",
      "Good command of Dutch",
      "Clear interest in Learning & Development (no prior L&D knowledge needed)",
      "Eager to learn and able to work independently and in a structured way",
      "Available 32–36 hours a week from February 2027"
    ],
    howToApply: "Apply via the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "Stage Leren & Ontwikkelen",
      level: "Hbo of wo (bijv. HRM, Toegepaste Psychologie)",
      start: "februari 2027",
      duration: "32–36 uur per week",
      deadline: "",
      description: "Je helpt het HR-team van het mediabedrijf bij het voorbereiden en uitvoeren van trainingen en leerprogramma's, ondersteunt bij onboarding en draagt bij aan HR-ontwikkelprojecten.",
      requirements: [
        "Hbo- of wo-student, bijvoorbeeld HRM of Toegepaste Psychologie",
        "Goede beheersing van het Nederlands",
        "Duidelijke interesse in Leren & Ontwikkelen (voorkennis niet nodig)",
        "Leergierig en in staat zelfstandig en gestructureerd te werken",
        "Beschikbaar voor 32–36 uur per week vanaf februari 2027"
      ],
      howToApply: "Solliciteer via de knop 'Solliciteren op website' bij de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1120050/stage-leren---ontwikkelen"
  },
  {
    company: "Arcadis",
    title: "Internship People, Data & Insights",
    field: "HR & Management",
    location: "Amsterdam",
    level: "HBO or WO (bachelor or master)",
    payType: "Not stated",
    payAmount: "",
    language: "English",
    start: "February 2027",
    duration: "Full-time",
    deadline: "11 May 2027",
    description: "Join a small intern cohort in Arcadis' Global People team at its Amsterdam HQ, working on topics such as workforce strategy, people analytics, AI and behavioural science.",
    requirements: [
      "HBO or WO student (bachelor or master), e.g. business, engineering, data/AI, people and behaviour or design",
      "Curious and practical problem-solver, with an example of earlier research or project work",
      "Good communication and collaboration skills",
      "Responsible use of data and AI (privacy, bias)",
      "Professional English"
    ],
    howToApply: "Apply via the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "Stage People, Data & Insights",
      level: "Hbo of wo (bachelor of master)",
      start: "februari 2027",
      duration: "Fulltime",
      deadline: "11 mei 2027",
      description: "Je werkt in een kleine groep stagiairs binnen het wereldwijde People-team op het hoofdkantoor van Arcadis in Amsterdam, aan onderwerpen als personeelsstrategie, people analytics, AI en gedragswetenschap.",
      requirements: [
        "Hbo- of wo-student (bachelor of master), bijv. bedrijfskunde, techniek, data/AI, mens en gedrag of design",
        "Nieuwsgierig en praktisch probleemoplosser, met een voorbeeld van eerder onderzoek of projectwerk",
        "Goede communicatie- en samenwerkingsvaardigheden",
        "Verantwoord omgaan met data en AI (privacy, bias)",
        "Professioneel Engels"
      ],
      howToApply: "Solliciteer via de knop 'Solliciteren op website' bij de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1112313/internship---people--data---insights"
  },
  {
    company: "Center Parcs Europe",
    title: "Recruitment Intern (February 2027)",
    field: "HR & Management",
    location: "Capelle aan den IJssel",
    level: "HBO (MBO-4 also accepted)",
    payType: "Allowance",
    payAmount: "€450 / month",
    language: "Dutch & English",
    start: "February 2027",
    duration: "5–6 months, 32–38 hours a week",
    deadline: "",
    description: "Support the Talent Acquisition team at Center Parcs' European head office across the full hiring process, from writing vacancies to screening and interviewing, plus campus promotion.",
    requirements: [
      "Studying HR Management, (Applied) Psychology, Commerce or a related programme at HBO (or MBO-4) level",
      "Available from February 2027 for 32–38 hours a week",
      "Good written and spoken Dutch and English",
      "Accurate, proactive and able to handle confidential information",
      "Good Microsoft Office skills (Word, Outlook, Excel, PowerPoint)"
    ],
    howToApply: "Apply via the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "Stage Recruitment februari 2027",
      level: "Hbo (ook mbo-4)",
      start: "februari 2027",
      duration: "5–6 maanden, 32–38 uur per week",
      deadline: "",
      description: "Je ondersteunt het Talent Acquisition-team op het Europese hoofdkantoor van Center Parcs bij het hele wervingsproces, van vacatureteksten tot screenen en gesprekken voeren, en bij promotie op hogescholen.",
      requirements: [
        "Opleiding HRM, (Toegepaste) Psychologie, Commercieel of verwant op hbo- (of mbo-4-)niveau",
        "Beschikbaar vanaf februari 2027 voor 32–38 uur per week",
        "Goed Nederlands en Engels in woord en geschrift",
        "Nauwkeurig, proactief en discreet met vertrouwelijke informatie",
        "Goede kennis van Microsoft Office (Word, Outlook, Excel, PowerPoint)"
      ],
      howToApply: "Solliciteer via de knop 'Solliciteren op website' bij de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1128821/stage-recruitment-februari-2027"
  },
  {
    company: "Cefetra Group",
    title: "HR Internship",
    field: "HR & Management",
    location: "Rotterdam",
    level: "HBO or WO bachelor (HRM)",
    payType: "Allowance",
    payAmount: "€525 / month",
    language: "Dutch & English",
    start: "February 2027",
    duration: "February–June 2027, full-time",
    deadline: "",
    description: "Work-along internship in the HR team of this agricultural trading company in central Rotterdam, helping with onboarding, talent acquisition, training administration and HR projects.",
    requirements: [
      "HRM student at HBO or WO level looking for a meewerkstage",
      "Fluent Dutch and English, written and spoken",
      "Skilled in Excel, PowerPoint, Teams, Canva and SharePoint",
      "Entrepreneurial, curious and keen to learn",
      "Available full-time from February to June 2027"
    ],
    howToApply: "Apply via the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "HR-stage",
      level: "Hbo- of wo-bachelor (HRM)",
      start: "februari 2027",
      duration: "Februari–juni 2027, fulltime",
      deadline: "",
      description: "Meewerkstage op de HR-afdeling van dit agrarische handelsbedrijf in hartje Rotterdam, met taken in onboarding, talent acquisition, opleidingsadministratie en HR-projecten.",
      requirements: [
        "Hbo- of wo-student HRM die een meewerkstage zoekt",
        "Vloeiend Nederlands en Engels in woord en geschrift",
        "Handig met Excel, PowerPoint, Teams, Canva en SharePoint",
        "Ondernemend, nieuwsgierig en leergierig",
        "Fulltime beschikbaar van februari tot en met juni 2027"
      ],
      howToApply: "Solliciteer via de knop 'Solliciteren op website' bij de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1120914/hr-internship"
  },
  {
    company: "MediaMarkt Benelux",
    title: "Human Resources Intern",
    field: "HR & Management",
    location: "Rotterdam",
    level: "HBO or WO bachelor",
    payType: "Not stated",
    payAmount: "",
    language: "Dutch",
    start: "",
    duration: "32–40 hours a week",
    deadline: "",
    description: "Support the HR team at MediaMarkt's Benelux head office on the Rotterdam Wilhelminakade with recruitment, onboarding, employer branding, engagement and HR data.",
    requirements: [
      "HBO or WO bachelor student in HR, Business Administration, Communication or similar",
      "Fluent Dutch",
      "Interest in technology, recruitment, employer branding and HR",
      "Proactive, flexible and shows initiative",
      "Available 32–40 hours a week"
    ],
    howToApply: "Apply via the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "Stage Human Resources",
      level: "Hbo- of wo-bachelor",
      start: "",
      duration: "32–40 uur per week",
      deadline: "",
      description: "Je ondersteunt het HR-team op het Benelux-hoofdkantoor van MediaMarkt aan de Rotterdamse Wilhelminakade bij werving, onboarding, employer branding, betrokkenheid en HR-data.",
      requirements: [
        "Hbo- of wo-bachelorstudent HR, Bedrijfskunde, Communicatie of vergelijkbaar",
        "Vloeiend Nederlands",
        "Interesse in technologie, recruitment, employer branding en HR",
        "Proactief, flexibel en neemt initiatief",
        "Beschikbaar voor 32–40 uur per week"
      ],
      howToApply: "Solliciteer via de knop 'Solliciteren op website' bij de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1113961/internship-human-resources"
  },
  {
    company: "NN Group",
    title: "HBO/WO Internship HR and Communication",
    field: "HR & Management",
    location: "The Hague",
    level: "HBO or WO, final phase of studies",
    payType: "Allowance",
    payAmount: "€650 / month",
    language: "English",
    start: "March 2027",
    duration: "32 hours a week (4 days), hybrid",
    deadline: "",
    description: "Support NN's internal professional communities ('guilds') with communication, events and workshops, keep internal communication material up to date and help with projects.",
    requirements: [
      "In the final phase of an HBO or WO programme in Business Administration, Communication, Psychology, HRM or similar",
      "Affinity with events, HR, Learning & Development, communication and/or marketing",
      "Strong communication and organisational skills; proactive and hands-on",
      "Available 32 hours over 4 days a week",
      "Fluent English"
    ],
    howToApply: "Apply via the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "Hbo/wo-stage HR en Communicatie",
      level: "Hbo of wo, laatste fase van de studie",
      start: "maart 2027",
      duration: "32 uur per week (4 dagen), hybride",
      deadline: "",
      description: "Je ondersteunt de interne vakgemeenschappen ('guilds') van NN met communicatie, evenementen en workshops, houdt interne communicatiemiddelen actueel en helpt bij projecten.",
      requirements: [
        "In de afrondende fase van een hbo- of wo-opleiding Bedrijfskunde, Communicatie, Psychologie, HRM of vergelijkbaar",
        "Affiniteit met evenementen, HR, Leren & Ontwikkelen, communicatie en/of marketing",
        "Sterk in communiceren en organiseren; proactief en hands-on",
        "Beschikbaar voor 32 uur verdeeld over 4 dagen per week",
        "Vloeiend Engels"
      ],
      howToApply: "Solliciteer via de knop 'Solliciteren op website' bij de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1129067/hbo-wo-internship-hr-and-communication"
  },
  {
    company: "ANWB",
    title: "Recruitment Intern",
    field: "HR & Management",
    location: "The Hague",
    level: "HBO",
    payType: "Allowance",
    payAmount: "€500 / month",
    language: "Dutch",
    start: "February 2027",
    duration: "February–July 2027, 32–40 hours a week",
    deadline: "",
    description: "Help the ANWB recruitment team hire seasonal staff for the ANWB Alarmcentrale by screening applications, keeping candidate data up to date and contacting applicants.",
    requirements: [
      "HBO student",
      "Fluent Dutch",
      "Available 32–40 hours a week from February to July 2027"
    ],
    howToApply: "Apply via the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "Stagiair Recruitment",
      level: "Hbo",
      start: "februari 2027",
      duration: "Februari–juli 2027, 32–40 uur per week",
      deadline: "",
      description: "Je helpt het recruitmentteam van de ANWB bij het werven van seizoenskrachten voor de ANWB Alarmcentrale door sollicitaties te screenen, kandidaatgegevens bij te houden en contact te hebben met sollicitanten.",
      requirements: [
        "Hbo-student",
        "Vloeiend Nederlands",
        "Beschikbaar voor 32–40 uur per week van februari tot en met juli 2027"
      ],
      howToApply: "Solliciteer via de knop 'Solliciteren op website' bij de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1108974/stagiair-recruitment"
  },
  {
    company: "HelloFresh",
    title: "Legal & Compliance Intern",
    field: "Law & Government",
    location: "Amsterdam",
    level: "HBO or WO, bachelor or master in Law",
    payType: "Paid",
    payAmount: "",
    language: "Dutch & English",
    start: "As soon as possible",
    duration: "5–6 months, 40 hours a week",
    deadline: "",
    description: "You support the Benelux legal team by drafting and checking standard contracts such as NDAs and supplier agreements, answering routine legal questions from other departments and keeping compliance records and templates up to date. The internship is hybrid, with travel, lunch and home-working allowances.",
    requirements: [
      "Currently enrolled in a Law bachelor or master at a university or hogeschool (HBO or WO)",
      "Fluent Dutch and English",
      "Available full-time (40 hours a week) for 5–6 months"
    ],
    howToApply: "Apply online via the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "Stage Legal & Compliance",
      level: "Hbo of wo, bachelor of master Rechten",
      start: "zo snel mogelijk",
      duration: "5–6 maanden, 40 uur per week",
      deadline: "",
      description: "Je ondersteunt het juridische team voor de Benelux met het opstellen en controleren van standaardcontracten zoals geheimhoudings- en leveranciersovereenkomsten, beantwoordt eenvoudige juridische vragen van andere afdelingen en houdt compliance-administratie en templates bij. De stage is hybride, met vergoedingen voor reizen, lunch en thuiswerken.",
      requirements: [
        "Ingeschreven voor een bachelor of master Rechten aan een universiteit of hogeschool (hbo of wo)",
        "Vloeiend Nederlands en Engels",
        "Fulltime beschikbaar (40 uur per week) voor 5–6 maanden"
      ],
      howToApply: "Solliciteer online via de knop 'Solliciteren op website' in de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1126272/legal---compliance-intern--f-m-x-"
  },
  {
    company: "Ligo",
    title: "Legal Internship (LegalTech)",
    field: "Law & Government",
    location: "Amsterdam",
    level: "HBO or WO bachelor",
    payType: "Not stated",
    payAmount: "",
    language: "Dutch",
    start: "",
    duration: "Full-time",
    deadline: "",
    description: "At this legal tech scale-up you are the first point of contact for entrepreneurs with legal questions, helping them choose a business structure and the contracts they need while working alongside notarial paralegals. You also contribute ideas to improve the company's legal services.",
    requirements: [
      "HBO or WO bachelor student (law-related)",
      "Fluent Dutch",
      "Available full-time"
    ],
    howToApply: "Apply online via the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "Juridische stage (LegalTech)",
      level: "Hbo- of wo-bachelor",
      start: "",
      duration: "Fulltime",
      deadline: "",
      description: "Bij deze legaltech-scale-up ben je het eerste aanspreekpunt voor ondernemers met juridische vragen en help je hen een rechtsvorm en de juiste contracten te kiezen, in samenwerking met notariële paralegals. Daarnaast denk je mee over het verbeteren van de juridische dienstverlening.",
      requirements: [
        "Hbo- of wo-bachelorstudent (juridische richting)",
        "Vloeiend Nederlands",
        "Fulltime beschikbaar"
      ],
      howToApply: "Solliciteer online via de knop 'Solliciteren op website' in de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1123867/juridische-stage--legaltech-"
  },
  {
    company: "Het Juridisch Loket",
    title: "Legal Aid Intern, Zaandam office (February 2027)",
    field: "Law & Government",
    location: "Zaandam",
    level: "HBO bachelor, 3rd year Law (HBO-Rechten) or SJD",
    payType: "Allowance",
    payAmount: "€750 / month",
    language: "Dutch",
    start: "1 February 2027",
    duration: "At least 10 months, 32 hours a week",
    deadline: "",
    description: "You help people who come to this legal aid organisation by clarifying their questions and giving legal information at the counter, in consultations and by phone. You work in a team with legal advisers, discuss cases and contact other organisations where needed.",
    requirements: [
      "3rd-year HBO Law (HBO-Rechten) or SJD student",
      "Basic knowledge of Dutch law and able to explain it clearly",
      "Fluent Dutch; English is useful",
      "Careful with confidential information",
      "Available 32 hours a week for at least 10 months from 1 February 2027"
    ],
    howToApply: "Apply online via the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "Stagiair vestiging Zaandam (februari 2027)",
      level: "Hbo-bachelor, 3e jaar HBO-Rechten of SJD",
      start: "1 februari 2027",
      duration: "Minimaal 10 maanden, 32 uur per week",
      deadline: "",
      description: "Je helpt mensen die bij deze rechtshulporganisatie aankloppen door hun vraag scherp te krijgen en juridische informatie te geven aan de balie, in spreekkamers en telefonisch. Je werkt in een team met juridisch adviseurs, bespreekt zaken en schakelt waar nodig andere organisaties in.",
      requirements: [
        "Derdejaars student HBO-Rechten of SJD",
        "Basiskennis van het Nederlandse recht en dit helder kunnen uitleggen",
        "Vloeiend Nederlands; Engels is handig",
        "Zorgvuldig met vertrouwelijke informatie",
        "Beschikbaar voor 32 uur per week, minimaal 10 maanden vanaf 1 februari 2027"
      ],
      howToApply: "Solliciteer online via de knop 'Solliciteren op website' in de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1084788/stagiair-vestiging-zaandam-februari-2027"
  },
  {
    company: "Signify Nederland",
    title: "Integrity Investigations Internship",
    field: "Law & Government",
    location: "Amsterdam",
    level: "HBO or WO bachelor",
    payType: "Allowance",
    payAmount: "",
    language: "English",
    start: "",
    duration: "Full-time",
    deadline: "",
    description: "In the Business Integrity Office you support internal integrity investigations by preparing documents, doing research, taking interview notes and writing summaries. You also help investigation managers with reporting and improvement projects, including work on insider trading and AI.",
    requirements: [
      "HBO or WO bachelor student in law, HR, criminology, safety & security, psychology or a related field",
      "Fluent English, spoken and written",
      "Discreet and able to handle confidential information",
      "Structured, detail-oriented and proactive",
      "Registered as a student for the whole internship (non-EU students need extra university paperwork)"
    ],
    howToApply: "Apply online via the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "Stage Integrity Investigations",
      level: "Hbo- of wo-bachelor",
      start: "",
      duration: "Fulltime",
      deadline: "",
      description: "Bij het Business Integrity Office ondersteun je interne integriteitsonderzoeken door documenten voor te bereiden, onderzoek te doen, gespreksverslagen te maken en samenvattingen te schrijven. Ook help je de onderzoeksmanagers met rapportages en verbeterprojecten, onder meer rond handel met voorkennis en AI.",
      requirements: [
        "Hbo- of wo-bachelorstudent rechten, HR, criminologie, integrale veiligheid, psychologie of een verwante richting",
        "Vloeiend Engels in woord en geschrift",
        "Discreet en in staat om met vertrouwelijke informatie om te gaan",
        "Gestructureerd, nauwkeurig en proactief",
        "Gedurende de hele stage ingeschreven als student (niet-EU-studenten hebben extra documenten van de onderwijsinstelling nodig)"
      ],
      howToApply: "Solliciteer online via de knop 'Solliciteren op website' in de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1118512/integrity-investigations-internship"
  },
  {
    company: "HEUSSEN advocaten & notarissen",
    title: "Student Internship (Law & Notarial Practice)",
    field: "Law & Government",
    location: "Amsterdam",
    level: "HBO or WO, final phase of bachelor or master in (notarial) law",
    payType: "Allowance",
    payAmount: "",
    language: "Dutch",
    start: "",
    duration: "Full-time (part-time negotiable)",
    deadline: "",
    description: "At this independent Amsterdam law and notarial firm you draft court documents and client letters, carry out legal research and join meetings and hearings. You get exposure to areas such as banking and finance, M&A and employment law.",
    requirements: [
      "HBO or WO student in the final phase of a bachelor, or a master in Dutch law or notarial law",
      "Interest in commercial legal practice",
      "Fluent Dutch",
      "Enthusiastic, eager to learn and ambitious"
    ],
    howToApply: "Apply online via the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "Studentstage (advocatuur & notariaat)",
      level: "Hbo of wo, afrondende fase bachelor of master (notarieel) recht",
      start: "",
      duration: "Fulltime (parttime bespreekbaar)",
      deadline: "",
      description: "Bij dit onafhankelijke Amsterdamse advocaten- en notariskantoor stel je processtukken en brieven aan cliënten op, doe je juridisch onderzoek en schuif je aan bij besprekingen en zittingen. Je maakt kennis met onder meer bank- en financieringsrecht, M&A en arbeidsrecht.",
      requirements: [
        "Hbo- of wo-student in de afrondende fase van de bachelor, of master Nederlands recht of notarieel recht",
        "Interesse in de zakelijke rechtspraktijk",
        "Vloeiend Nederlands",
        "Enthousiast, leergierig en ambitieus"
      ],
      howToApply: "Solliciteer online via de knop 'Solliciteren op website' in de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1122104/student-stages"
  },
  {
    company: "BMW Group Nederland",
    title: "Legal Internship (Meewerkstage Legal)",
    field: "Law & Government",
    location: "Rijswijk",
    level: "HBO or WO law student",
    payType: "Allowance",
    payAmount: "€650 / month",
    language: "Dutch",
    start: "",
    duration: "32–40 hours a week",
    deadline: "",
    description: "Join the legal team of BMW Financial Services Nederland and help with legal research, contract and privacy questions, financial supervision topics and drafting legal documents. You also get to contribute to legal tech and practical AI tools for the legal department.",
    requirements: [
      "HBO or WO student in a law-related programme",
      "Fluent Dutch",
      "Available 32–40 hours a week",
      "Eager to learn, structured and analytical",
      "Able to work independently and in a team",
      "Interest in business and complex legal questions"
    ],
    howToApply: "Apply through the company's website via the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "Meewerkstage Legal",
      level: "Hbo- of wo-student rechten",
      start: "",
      duration: "32–40 uur per week",
      deadline: "",
      description: "Je werkt mee in het juridische team van BMW Financial Services Nederland aan juridisch onderzoek, contracten, privacyvragen, financieel toezicht en het opstellen van juridische stukken. Daarnaast denk je mee over legal tech en praktische AI-toepassingen voor de afdeling.",
      requirements: [
        "Hbo- of wo-student met een juridische studierichting",
        "Vloeiend Nederlands",
        "Beschikbaar voor 32–40 uur per week",
        "Leergierig, gestructureerd en analytisch",
        "Kan zelfstandig en in teamverband werken",
        "Interesse in het bedrijfsleven en complexe juridische vraagstukken"
      ],
      howToApply: "Solliciteer via de website van het bedrijf met de knop 'Solliciteren op website' in de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1123901/meewerkstage-legal"
  },
  {
    company: "Allianz Partners",
    title: "Compliance Intern",
    field: "Law & Government",
    location: "Rotterdam",
    level: "HBO or WO student, preferably law",
    payType: "Allowance",
    payAmount: "€850 / month",
    language: "Dutch",
    start: "",
    duration: "12 months (minimum 6–9 months availability), based on 38 hours a week",
    deadline: "",
    description: "Support the compliance officers and anti-fraud coordinators of Allianz Partners and help advise other departments on topics such as privacy, anti-money laundering, sanctions and customer protection. You work hybrid and collaborate with colleagues in Belgium, Luxembourg and Germany.",
    requirements: [
      "Enrolled in a relevant HBO or university programme, preferably law",
      "Available for at least 6 to 9 months",
      "Fluent Dutch; English is a plus",
      "Accurate, well-structured and a good communicator",
      "Good skills in Excel and PowerPoint"
    ],
    howToApply: "Apply through the company's website via the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "Stage Compliance",
      level: "Hbo- of wo-student, bij voorkeur rechten",
      start: "",
      duration: "12 maanden (minimaal 6–9 maanden beschikbaar), op basis van 38 uur per week",
      deadline: "",
      description: "Je ondersteunt de compliance officers en anti-fraudecoördinatoren van Allianz Partners en adviseert andere afdelingen over onderwerpen als privacy, witwassen, sancties en klantbescherming. Je werkt hybride en samen met collega's in België, Luxemburg en Duitsland.",
      requirements: [
        "Je volgt een relevante hbo- of universitaire opleiding, bij voorkeur rechten",
        "Minimaal 6 tot 9 maanden beschikbaar",
        "Vloeiend Nederlands; Engels is een pré",
        "Nauwkeurig, gestructureerd en communicatief vaardig",
        "Goede vaardigheden in Excel en PowerPoint"
      ],
      howToApply: "Solliciteer via de website van het bedrijf met de knop 'Solliciteren op website' in de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1109421/compliance-intern"
  },
  {
    company: "Schaap",
    title: "Student Internship Law / Notarial Practice",
    field: "Law & Government",
    location: "Rotterdam",
    level: "HBO or WO, 3rd-year bachelor or master student",
    payType: "Allowance",
    payAmount: "€700 / month",
    language: "Dutch",
    start: "",
    duration: "2 months full-time (3-month thesis internship possible)",
    deadline: "",
    description: "At this Rotterdam law and notary firm you answer legal questions and draft advice, contracts, court documents or notarial deeds, and you attend meetings. An experienced lawyer or junior notary supervises you and you receive a written assessment at the end.",
    requirements: [
      "Third-year bachelor or master student (HBO or WO)",
      "Fluent Dutch",
      "Available full-time for two months"
    ],
    howToApply: "Apply with the 'Solliciteren' button on the Magnet.me listing (a Magnet.me account is needed).",
    nl: {
      title: "Studentstage advocatuur / notariaat",
      level: "Hbo of wo, derdejaars bachelor- of masterstudent",
      start: "",
      duration: "2 maanden fulltime (scriptiestage van 3 maanden mogelijk)",
      deadline: "",
      description: "Bij dit Rotterdamse advocaten- en notariskantoor beantwoord je juridische vragen en stel je concepten op van adviezen, overeenkomsten, processtukken of notariële akten, en woon je besprekingen bij. Een ervaren advocaat of kandidaat-notaris begeleidt je en aan het eind krijg je een schriftelijke beoordeling.",
      requirements: [
        "Derdejaars bachelor- of masterstudent (hbo of wo)",
        "Vloeiend Nederlands",
        "Twee maanden fulltime beschikbaar"
      ],
      howToApply: "Solliciteer via de knop 'Solliciteren' in de vacature op Magnet.me (je hebt een Magnet.me-account nodig)."
    },
    url: "https://magnet.me/nl-NL/vacature/215725/studentstage"
  },
  {
    company: "CBR",
    title: "Law Internship (Meewerkstage Rechten)",
    field: "Law & Government",
    location: "Rijswijk",
    level: "HBO or WO law student",
    payType: "Allowance",
    payAmount: "€702 / month",
    language: "Dutch",
    start: "Early 2027 (intake in the first week of 2027)",
    duration: "16–32 hours a week",
    deadline: "16 January 2027",
    description: "Work with the legal department of the Dutch driving-test authority on open-government (Woo) requests, GDPR decisions and advice on CBR's products and services. The exact focus is agreed with you based on your study and learning goals.",
    requirements: [
      "Enrolled in a law programme at HBO or WO level",
      "Available for 16 to 32 hours a week",
      "Fluent Dutch",
      "Curious, proactive and able to work independently and in a team"
    ],
    howToApply: "Apply through the CBR website via the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "Meewerkstage Rechten",
      level: "Hbo- of wo-student rechten",
      start: "Begin 2027 (intakegesprekken in week 1 van 2027)",
      duration: "16–32 uur per week",
      deadline: "16 januari 2027",
      description: "Je werkt mee op de juridische afdeling van het CBR aan Woo-verzoeken, AVG-besluiten en adviezen over de producten en diensten van het CBR. De precieze invulling spreek je af op basis van je opleiding en leerdoelen.",
      requirements: [
        "Je volgt een juridische opleiding op hbo- of wo-niveau",
        "Beschikbaar voor 16 tot 32 uur per week",
        "Vloeiend Nederlands",
        "Nieuwsgierig, proactief en kan zelfstandig en in een team werken"
      ],
      howToApply: "Solliciteer via de website van het CBR met de knop 'Solliciteren op website' in de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1111939/meewerkstage-rechten--hbo-wo-"
  },
  {
    company: "Invorderingsbedrijf B.V.",
    title: "Law Internship (Meewerkstage Rechten / Legal)",
    field: "Law & Government",
    location: "The Hague",
    level: "HBO law or WO law student",
    payType: "Allowance",
    payAmount: "up to €400",
    language: "Dutch",
    start: "",
    duration: "At least 4 months, 24–40 hours a week",
    deadline: "",
    description: "At this debt-collection company you advise clients on contract, corporate, rental and enforcement law, keep in touch with lawyers and bailiffs, and draft legal letters. You also manage case planning and attend court hearings.",
    requirements: [
      "HBO law (hbo-rechten) or university law student",
      "Available for at least 4 months, 24–40 hours a week",
      "Fluent and accurate Dutch, written and spoken",
      "Some affinity with financial services",
      "Proactive, communicative and able to work independently"
    ],
    howToApply: "Apply through the company's website via the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "Meewerkstage Rechten (Legal)",
      level: "Hbo-rechten of wo-rechtsgeleerdheid",
      start: "",
      duration: "Minimaal 4 maanden, 24–40 uur per week",
      deadline: "",
      description: "Bij dit incassobedrijf adviseer je cliënten over contracten-, ondernemings-, huur- en executierecht, onderhoud je contact met advocaten en deurwaarders en schrijf je juridische brieven. Je beheert ook de dossierplanning en woont zittingen bij.",
      requirements: [
        "Student hbo-rechten of universitaire studie Rechtsgeleerdheid",
        "Minimaal 4 maanden beschikbaar, 24–40 uur per week",
        "Vloeiend en foutloos Nederlands in woord en geschrift",
        "Enige affiniteit met financiële dienstverlening",
        "Proactief, communicatief en zelfstandig"
      ],
      howToApply: "Solliciteer via de website van het bedrijf met de knop 'Solliciteren op website' in de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1123729/meewerkstage-rechten--legal-"
  },
  {
    company: "Yur Advocaten",
    title: "Student Internship Law Firm Rotterdam",
    field: "Law & Government",
    location: "Rotterdam",
    level: "HBO or WO, 3rd-year bachelor or master student in Dutch law",
    payType: "Allowance",
    payAmount: "",
    language: "Dutch",
    start: "",
    duration: "2 months, at least 4 days a week",
    deadline: "",
    description: "A two-month internship at a Rotterdam law firm where you draft court documents, answer legal questions and attend client meetings and hearings. You set personal learning goals and get a mid-term and final evaluation.",
    requirements: [
      "Third-year bachelor or master student in Dutch law (HBO or WO)",
      "Available at least four days a week for two months",
      "Fluent Dutch",
      "Personal development outside study, such as committee work, volunteering or experience abroad"
    ],
    howToApply: "Apply through the company's website via the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "Studentstage advocatuur Rotterdam",
      level: "Hbo of wo, derdejaars bachelor- of masterstudent Nederlands recht",
      start: "",
      duration: "2 maanden, minimaal 4 dagen per week",
      deadline: "",
      description: "Een stage van twee maanden bij een Rotterdams advocatenkantoor waar je processtukken opstelt, juridische vragen beantwoordt en cliëntgesprekken en zittingen bijwoont. Je stelt persoonlijke leerdoelen op en krijgt een tussen- en eindevaluatie.",
      requirements: [
        "Derdejaars bachelor- of masterstudent Nederlands recht (hbo of wo)",
        "Minimaal vier dagen per week beschikbaar gedurende twee maanden",
        "Vloeiend Nederlands",
        "Persoonlijke ontwikkeling naast je studie, zoals commissiewerk, vrijwilligerswerk of buitenlandervaring"
      ],
      howToApply: "Solliciteer via de website van het bedrijf met de knop 'Solliciteren op website' in de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1122593/studentstage-advocatuur-rotterdam"
  },
  {
    company: "FORSYTE Advocaten",
    title: "Student Internship Business Law",
    field: "Law & Government",
    location: "Rotterdam",
    level: "HBO or WO, final-phase bachelor or master student",
    payType: "Allowance",
    payAmount: "",
    language: "Dutch & English",
    start: "",
    duration: "2 months, about 40 hours a week",
    deadline: "",
    description: "A two-month internship at a small business-law firm in Rotterdam, doing legal research, co-writing advice and preparing documents for client files. Where possible you join client meetings and court hearings and get regular feedback.",
    requirements: [
      "In the final phase of a bachelor or doing a master (HBO or WO)",
      "Available about 40 hours a week for two months",
      "Fluent Dutch and English",
      "Interest in business law, careful work and clear legal writing"
    ],
    howToApply: "Apply through the company's website via the 'Solliciteren op website' button on the listing.",
    nl: {
      title: "Student-stagiair advocatuur",
      level: "Hbo of wo, afrondende bachelor- of masterstudent",
      start: "",
      duration: "2 maanden, circa 40 uur per week",
      deadline: "",
      description: "Een stage van twee maanden bij een klein ondernemingsrechtelijk advocatenkantoor in Rotterdam, waar je juridisch onderzoek doet, meeschrijft aan adviezen en stukken voorbereidt voor cliëntdossiers. Waar mogelijk ga je mee naar cliëntbesprekingen en zittingen en krijg je regelmatig feedback.",
      requirements: [
        "Afrondende fase van de bachelor of bezig met een master (hbo of wo)",
        "Circa 40 uur per week beschikbaar gedurende twee maanden",
        "Vloeiend Nederlands en Engels",
        "Interesse in ondernemingsrecht, zorgvuldig werken en helder juridisch schrijven"
      ],
      howToApply: "Solliciteer via de website van het bedrijf met de knop 'Solliciteren op website' in de vacature."
    },
    url: "https://magnet.me/nl-NL/vacature/1124937/student-stagiair-advocatuur"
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
