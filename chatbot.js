// =====================================================================
//  chatbot.js – a simple keyword chatbot (English + Dutch)
//  1. First it checks if you mention a company, city or field from data.js
//  2. Then it looks for keywords in the topics below
//  3. If nothing matches, it gives the fallback answer
//  Every answer is made in English AND Dutch with both() from lang.js,
//  so switching the language also switches the old answers.
// =====================================================================


// ---------- 1. TOPICS (summarised from the student survey) ----------
// Keywords are in English and Dutch.
// Order matters: the first topic that matches wins, so the general
// "find" topic is last.
const topics = [
  {
    keywords: ["mistake", "avoid", "wrong", "fout", "vermijd", "vermijden"],
    en: "The biggest mistakes according to students:<br>• Starting your search too late<br>• Lying on your CV<br>• Letting AI write your motivation letter<br>• Not asking questions at the start<br>• Not being confident enough<br>• Setting no boundaries (being available 24/7)",
    nl: "De grootste fouten volgens studenten:<br>• Te laat beginnen met zoeken<br>• Liegen op je cv<br>• AI je motivatiebrief laten schrijven<br>• In het begin geen vragen stellen<br>• Te weinig zelfvertrouwen<br>• Geen grenzen stellen (24/7 bereikbaar zijn)"
  },
  {
    keywords: ["offer", "job", "hired", "stand out", "during", "experience", "baan", "aanbod", "tijdens", "ervaring"],
    en: "To get the most out of your internship (and maybe a job offer):<br>• Ask lots of questions – even “stupid” ones<br>• Ask for feedback regularly<br>• Once you're comfortable, take on extra projects<br>• Network inside the company, not just in your own team<br>• Be on time and be present at the office",
    nl: "Zo haal je het meeste uit je stage (en krijg je misschien een baanaanbod):<br>• Stel veel vragen – ook “domme”<br>• Vraag regelmatig om feedback<br>• Pak extra projecten op zodra je je werk goed kent<br>• Netwerk binnen het hele bedrijf, niet alleen in je team<br>• Wees op tijd en laat je zien op kantoor"
  },
  {
    keywords: ["paid", "salary", "money", "pay", "allowance", "betaald", "salaris", "geld", "vergoeding", "stagevergoeding"],
    special: "paid"   // calculated from the data below
  },
  {
    keywords: ["thuas", "school", "university", "coordinator", "hogeschool", "coördinator"],
    en: "Most students found their internship themselves. Tips: join your programme's LinkedIn group, go to the career market and internship fairs, and ask older students where they did their internship.",
    nl: "De meeste studenten vonden hun stage zelf. Tips: word lid van de LinkedIn-groep van je opleiding, ga naar de carrièremarkt en stagebeurzen, en vraag ouderejaars waar zij stage liepen."
  },
  {
    keywords: ["advice", "tip", "advies"],
    en: "The advice students gave most:<br>1. Network – events, alumni, older students, family<br>2. Message hiring managers directly on LinkedIn<br>3. Start earlier than you think<br>4. Be honest and show your character in interviews<br><br>See the Career Tips page for all tips.",
    nl: "Het advies dat studenten het vaakst gaven:<br>1. Netwerk – evenementen, alumni, ouderejaars, familie<br>2. Stuur hiring managers direct een bericht op LinkedIn<br>3. Begin eerder dan je denkt<br>4. Wees eerlijk en laat je persoonlijkheid zien in gesprekken<br><br>Kijk op de pagina Carrièretips voor alle tips."
  },
  {
    keywords: ["find", "search", "land", "apply", "network", "linkedin", "start", "how", "where",
               "vinden", "vind", "zoeken", "solliciteren", "netwerk", "beginnen", "hoe", "waar"],
    en: "Most students found their internship through LinkedIn or their personal network. What worked for them:<br>• Message hiring managers or HR directly on LinkedIn<br>• Send open applications and cold emails<br>• Go to networking events and internship fairs<br>• Start early – around February",
    nl: "De meeste studenten vonden hun stage via LinkedIn of hun eigen netwerk. Dit werkte voor hen:<br>• Stuur hiring managers of HR direct een bericht op LinkedIn<br>• Stuur open sollicitaties en mail bedrijven zelf aan<br>• Ga naar netwerkevenementen en stagebeurzen<br>• Begin op tijd – rond februari"
  }
];

const fallback = both(
  "Sorry, I don't know that yet. Try asking about: finding an internship, mistakes to avoid, job offers, paid internships, or a city like Rotterdam.",
  "Sorry, dat weet ik nog niet. Vraag bijvoorbeeld naar: een stage vinden, fouten om te vermijden, een baanaanbod, betaalde stages, of een stad zoals Rotterdam."
);


// ---------- 2. ANSWERS BASED ON THE DATA IN data.js ----------

function listInternships(internships) {
  const en = internships.map(x => "• " + x.company + " – " + x.title).join("<br>");
  const nl = internships.map(x => "• " + x.company + " – " + x.nl.title).join("<br>");
  return { en, nl };
}

function paidAnswer() {
  const paid = REVIEWS.filter(r => r.pay === "Paid").length;
  const allowance = REVIEWS.filter(r => r.pay === "Expense allowance").length;
  const unpaid = REVIEWS.filter(r => r.pay === "Unpaid").length;
  const paidListings = INTERNSHIPS.filter(x => x.payType === "Paid").length;
  const total = INTERNSHIPS.length;
  return both(
    `In our survey of ${REVIEWS.length} THUAS students: ${paid} had a paid internship, ${allowance} got only an expense allowance and ${unpaid} were unpaid.<br><br>` +
    `On the Internships page, ${paidListings} of the ${total} listings say they are paid – use the “Paid only” filter.<br><br>` +
    `Tip from a student: “If possible, find a paid position – you'll be treated more as an asset.”`,
    `In onze enquête onder ${REVIEWS.length} THUAS-studenten: ${paid} hadden een betaalde stage, ${allowance} kreeg alleen een onkostenvergoeding en ${unpaid} waren onbetaald.<br><br>` +
    `Op de pagina Stages zeggen ${paidListings} van de ${total} vacatures dat ze betaald zijn – gebruik het filter “Alleen betaald”.<br><br>` +
    `Tip van een student: “Zoek als het kan een betaalde stage – dan word je meer als volwaardige kracht gezien.”`
  );
}

// true if "word" appears as a whole word in "text"
// (so "it" matches "IT jobs" but not "with" or "city")
function hasWord(text, word) {
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp("(^|[^a-zà-ÿ])" + escaped + "($|[^a-zà-ÿ])").test(text);
}

// All the ways someone might write a company name, e.g.
// "European Hematology Association (EHA)" → full name, name without "(EHA)", and "eha"
function companyNames(company) {
  const lower = company.toLowerCase();
  const names = [lower, lower.replace(/\(.*\)/, "").trim()];
  const short = lower.match(/\((.*)\)/);
  if (short) names.push(short[1]);
  return names;
}

// Does the question mention this field or city, in English or Dutch?
function mentions(q, value) {
  const firstWord = v => v.toLowerCase().split(" & ")[0];   // "Law & Government" → "law"
  return hasWord(q, firstWord(value)) || hasWord(q, firstWord(toDutch(value)));
}

function dataAnswer(q) {
  // A company name?
  const match = INTERNSHIPS.find(x => companyNames(x.company).some(name => hasWord(q, name)));
  if (match) {
    return both(
      `${match.company} – ${match.title} (${match.location})<br>Pay: ${payLabel(match)}<br>` +
      (match.start ? `Start: ${match.start}<br>` : "") +
      `${match.description}<br><br>See the Internships page for what you need to apply.`,
      `${match.company} – ${match.nl.title} (${toDutch(match.location)})<br>Vergoeding: ${payLabel(match)}<br>` +
      (match.nl.start ? `Start: ${match.nl.start}<br>` : "") +
      `${match.nl.description}<br><br>Kijk op de pagina Stages wat je nodig hebt om te solliciteren.`
    );
  }

  // A city and/or a field? e.g. "finance internships in The Hague" / "stages in Den Haag"
  const city = INTERNSHIPS.map(x => x.location).find(c => hasWord(q, c.toLowerCase()) || hasWord(q, toDutch(c).toLowerCase()));
  const field = INTERNSHIPS.map(x => x.field).find(f => mentions(q, f));
  if (!city && !field) return null;   // nothing found

  const found = INTERNSHIPS.filter(x => (!city || x.location === city) && (!field || x.field === field));
  const labelEn = (field ? field + " internships" : "Internships") + (city ? " in " + city : "");
  const labelNl = (field ? "Stages " + toDutch(field) : "Stages") + (city ? " in " + toDutch(city) : "");

  if (found.length === 0) {
    return both(`I couldn't find any ${labelEn}. Try another city or field!`,
                `Ik heb geen ${labelNl.toLowerCase()} gevonden. Probeer een andere stad of een ander vakgebied!`);
  }
  const items = listInternships(found);
  return both(labelEn + ":<br>" + items.en, labelNl + ":<br>" + items.nl);
}


// ---------- 3. PICK AN ANSWER ----------

function getAnswer(question) {
  const q = question.toLowerCase();

  const fromData = dataAnswer(q);
  if (fromData) return fromData;

  for (const topic of topics) {
    for (const word of topic.keywords) {
      if (q.includes(word)) {
        return topic.special === "paid" ? paidAnswer() : both(topic.en, topic.nl);
      }
    }
  }
  return fallback;
}


// ---------- 4. SHOW MESSAGES ON THE PAGE ----------

const chatForm = document.getElementById("chat-form");
const userInput = document.getElementById("user-input");
const messages = document.getElementById("messages");

// Your own message: textContent, so typed HTML is shown as plain text
function addUserMessage(text) {
  const bubble = document.createElement("div");
  bubble.className = "msg user";
  bubble.textContent = text;
  messages.appendChild(bubble);
  messages.scrollTop = messages.scrollHeight;
}

// The bot's message: HTML with both languages
function addBotMessage(html) {
  const bubble = document.createElement("div");
  bubble.className = "msg bot";
  bubble.innerHTML = html;
  messages.appendChild(bubble);
  messages.scrollTop = messages.scrollHeight;
}

function ask(question) {
  if (question.trim() === "") return;
  addUserMessage(question);
  setTimeout(() => addBotMessage(getAnswer(question)), 400);
}

chatForm.addEventListener("submit", function (event) {
  event.preventDefault();   // stop the page from reloading
  ask(userInput.value);
  userInput.value = "";
});

// The quick question buttons: ask the text in the chosen language
document.querySelectorAll(".suggestion").forEach(button => {
  button.addEventListener("click", () => {
    ask(button.querySelector("." + currentLang()).textContent);
  });
});
