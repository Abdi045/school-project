// Paste your Cloudflare Worker URL here, e.g. "https://internhub-ai.yourname.workers.dev"
// Empty ("") = no AI, the page only uses the simple keyword bot below.
const WORKER_URL = "https://youngman-scene-027d.abdirahmana757.workers.dev";

// =====================================================================
//  chatbot.js – an AI chatbot with a simple keyword bot as backup
//
//  The AI (sections 4-7):
//  - Your question goes to our Cloudflare Worker (WORKER_URL).
//  - The Worker asks Google Gemini and sends back a plain-text answer.
//  - If that fails for any reason, the keyword bot answers instead.
//
//  The keyword bot (sections 1-3):
//  1. First it checks if you mention a company, city or field from data.js
//  2. Then it looks for keywords in the topics below
//  3. If nothing matches, it gives the fallback answer
//  Every keyword answer is made in English AND Dutch with both() from lang.js,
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



// ---------- 3. PICK A KEYWORD ANSWER ----------
// Returns HTML with both languages (made with both()).

function keywordAnswer(question) {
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
const sendButton = chatForm.querySelector("button");
const messages = document.getElementById("messages");

// Puts a bubble in the chat and scrolls down to it
function showBubble(bubble) {
  messages.appendChild(bubble);
  messages.scrollTop = messages.scrollHeight;
}

// Your own message: textContent, so typed HTML is shown as plain text
function addUserMessage(text) {
  const bubble = document.createElement("div");
  bubble.className = "msg user";
  bubble.textContent = text;
  showBubble(bubble);
}

// A keyword-bot message: our OWN HTML with both languages (safe, we wrote it)
function addBotMessage(html) {
  const bubble = document.createElement("div");
  bubble.className = "msg bot";
  bubble.innerHTML = html;
  showBubble(bubble);
  return bubble;
}

// An AI message: the AI text is NEVER put in innerHTML.
// We build the bubble with textContent, so any HTML in the answer is shown as plain text.
function addAIMessage(text) {
  const bubble = document.createElement("div");
  bubble.className = "msg bot ai";

  // The small "AI" label (the same in English and Dutch, so no en/nl spans)
  const label = document.createElement("span");
  label.className = "ai-label";
  label.textContent = "AI";
  bubble.appendChild(label);

  bubble.appendChild(textToElements(text));
  showBubble(bubble);
}

// Turns plain text into safe page elements:
// - lines starting with "- " become a bullet list
// - other lines become normal text with a line break after them
function textToElements(text) {
  const box = document.createElement("div");
  let list = null;   // the bullet list we are adding to (null = none right now)

  text.trim().split("\n").forEach(line => {
    if (line.trim().startsWith("- ")) {
      // A bullet line: start a new list if needed, then add a list item
      if (!list) {
        list = document.createElement("ul");
        list.className = "ai-list";
        box.appendChild(list);
      }
      const item = document.createElement("li");
      addTextWithLinks(item, line.trim().slice(2));
      list.appendChild(item);
    } else {
      // A normal line: stop the list and add the text + a line break
      list = null;
      const p = document.createElement("span");
      addTextWithLinks(p, line);
      box.appendChild(p);
      box.appendChild(document.createElement("br"));
    }
  });
  // No empty line at the very end
  if (box.lastChild && box.lastChild.nodeName === "BR") box.lastChild.remove();
  return box;
}

// Adds text to an element, and makes https:// links clickable.
// Safe: the text goes in with createTextNode, the link is made with createElement.
function addTextWithLinks(element, text) {
  // Odd parts are the links. The last character of a link can't be . , ; : ! or ?
  // so "see https://example.com." doesn't put the full stop in the link.
  const parts = text.split(/(https:\/\/[^\s<>"')]*[^\s<>"').,;:!?])/);
  parts.forEach((part, i) => {
    if (i % 2 === 1) {
      const link = document.createElement("a");
      link.href = part;              // always starts with https://, so no "javascript:" links
      link.textContent = part;
      link.target = "_blank";
      link.rel = "noopener";
      element.appendChild(link);
    } else {
      element.appendChild(document.createTextNode(part));
    }
  });
}

// The "typing..." bubble with three moving dots
function showTyping() {
  const bubble = document.createElement("div");
  bubble.className = "msg bot typing";
  bubble.setAttribute("role", "status");
  bubble.setAttribute("aria-label", currentLang() === "nl" ? "De assistent typt..." : "The assistant is typing...");
  for (let i = 0; i < 3; i++) {
    bubble.appendChild(document.createElement("span"));   // one dot
  }
  showBubble(bubble);
  return bubble;
}

// Turns the input and the send button off (while waiting) or on again
function setBusy(busy) {
  userInput.disabled = busy;
  sendButton.disabled = busy;
}


// ---------- 5. CONVERSATION HISTORY ----------
// We remember the last messages (plain text), so the AI understands follow-up questions.

const chatHistory = [];   // e.g. { role: "user", text: "..." } and { role: "bot", text: "..." }

function remember(role, text) {
  chatHistory.push({ role: role, text: text.slice(0, 1000) });   // max 1000 characters
  if (chatHistory.length > 6) chatHistory.shift();               // keep only the last 6
}

// The plain text of a keyword answer in the current language (for the history)
function plainText(html) {
  const temp = document.createElement("div");
  temp.innerHTML = html.replace(/<br>/g, "\n");                // our own HTML, not AI text
  const part = temp.querySelector("." + currentLang());
  return (part || temp).textContent;
}


// ---------- 6. ASK THE AI (through the Cloudflare Worker) ----------
// Returns { answer: "..." } when it worked, or { error: "code" } when it failed.

async function askAI(question) {
  if (WORKER_URL === "") return { error: "no_url" };

  // Stop waiting after 20 seconds
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch(WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question: question.slice(0, 500),   // the Worker accepts max 500 characters
        lang: currentLang(),
        history: chatHistory
      }),
      signal: controller.signal
    });
    const data = await response.json().catch(() => ({}));   // {} if it isn't JSON

    if (!response.ok) return { error: data.error || "http_" + response.status };
    if (typeof data.answer !== "string" || data.answer.trim() === "") return { error: "empty" };
    return { answer: data.answer };
  } catch (err) {
    return { error: "network" };   // no internet, blocked, or the 20 s timeout
  } finally {
    clearTimeout(timer);
  }
}


// ---------- 7. ASK A QUESTION ----------

async function ask(question) {
  if (question.trim() === "") return;

  addUserMessage(question);
  setBusy(true);
  const typing = showTyping();

  // Without a Worker, wait a moment so it still feels like a chat
  if (WORKER_URL === "") await new Promise(r => setTimeout(r, 400));

  const result = await askAI(question);
  typing.remove();   // always remove the dots, whatever happened

  let botText;
  if (result.answer) {
    // 1) The AI answered
    addAIMessage(result.answer);
    botText = result.answer;
  } else {
    // 2) Something failed: use the keyword bot
    const html = keywordAnswer(question);
    const note = result.error === "rate_limited"
      ? '<small class="ai-note">' + both("The AI is busy right now, so here is a simple answer.",
                                         "De AI is nu even druk, dus hier is een eenvoudig antwoord.") + "</small>"
      : "";
    addBotMessage(note + html);
    botText = plainText(html);
  }

  // Save this question + answer for the next question
  remember("user", question);
  remember("bot", botText);

  setBusy(false);
  userInput.focus();
}

chatForm.addEventListener("submit", function (event) {
  event.preventDefault();   // stop the page from reloading
  const question = userInput.value;
  userInput.value = "";
  ask(question);
});

// The quick question buttons: ask the text in the chosen language (same AI path)
document.querySelectorAll(".suggestion").forEach(button => {
  button.addEventListener("click", () => {
    if (sendButton.disabled) return;   // still waiting for an answer
    ask(button.querySelector("." + currentLang()).textContent);
  });
});
