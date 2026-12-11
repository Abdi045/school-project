// =====================================================================
//  script.js – shared JavaScript for every page
//  Each part first checks if its element exists on the current page,
//  so the same file can be used everywhere.
//
//  Text is made with both() from lang.js, so it contains English AND
//  Dutch, and CSS shows the chosen language.
// =====================================================================


// ---------- 1. SMALL HELPER FUNCTIONS ----------

// "Paid" = you know you get money: a salary, or an allowance with an amount
// (e.g. "Allowance, €800 / month"). An allowance without an amount doesn't count.
function isPaid(internship) {
  return internship.payType === "Paid" ||
         (internship.payType === "Allowance" && internship.payAmount !== "");
}

function isEnglish(internship) {
  return internship.language.includes("English");
}

// The pay text, e.g. "€775 / month" / "€775 / maand"
function payLabel(internship) {
  // If the listing gives an amount, show it (in English and Dutch)
  if (internship.payAmount) {
    const dutch = internship.payAmount
      .replaceAll("/ month", "/ maand")
      .replace("up to", "tot")
      .replace("about", "ongeveer")
      .replace("gross", "bruto")
      .replace("full-time", "fulltime")
      .replace("40 hours", "40 uur")
      .replace("4 days a week", "4 dagen per week")
      .replace("negotiable", "bespreekbaar")
      .replace("travel allowance", "reiskostenvergoeding");
    return both(internship.payAmount, dutch);
  }
  if (internship.payType === "Paid") return both("Paid", "Betaald");
  if (internship.payType === "Allowance") return both("Allowance", "Stagevergoeding");
  return both("Pay not stated", "Vergoeding niet vermeld");
}

// Shows a value in both languages, or "Not stated" when it's empty
function orNotStated(en, nl) {
  return en ? both(en, nl || en) : both("Not stated", "Niet vermeld");
}

// The website name of a link, e.g. "stageplaza.nl"
function siteName(url) {
  return new URL(url).hostname.replace("www.", "");
}


// ---------- 2. SAVED INTERNSHIPS (stored in the browser with localStorage) ----------

function getSaved() {
  return JSON.parse(localStorage.getItem("internhub-saved")) || [];
}

function toggleSaved(index) {
  let saved = getSaved();
  if (saved.includes(index)) {
    saved = saved.filter(i => i !== index);   // remove it
  } else {
    saved.push(index);                         // add it
  }
  localStorage.setItem("internhub-saved", JSON.stringify(saved));
}


// ---------- 3. MAKE ONE CARD (returns HTML text) ----------

function cardHTML(x, index) {
  const saved = getSaved().includes(index);
  const payClass = x.payType === "Not stated" ? "tag muted" : "tag";
  const languageTag = x.language ? `<span class="tag">${tr(x.language)}</span>` : "";

  const whenEn = [x.start, x.duration].filter(Boolean).join(" · ");
  const whenNl = [x.nl.start, x.nl.duration].filter(Boolean).join(" · ");

  return `
    <article class="card" data-index="${index}">
      <button class="save-btn ${saved ? "saved" : ""}" data-index="${index}" title="Save">
        ${saved ? "♥" : "♡"}
      </button>
      <div class="card-top">
        <div class="letter">${x.company[0]}</div>
        <div>
          <h3>${x.company}</h3>
          <p class="meta">${tr(x.field)} · ${tr(x.location)}</p>
        </div>
      </div>
      <p class="role">${both(x.title, x.nl.title)}</p>
      <div class="tags">
        <span class="tag level">${both(x.level, x.nl.level)}</span>
        <span class="${payClass}">${payLabel(x)}</span>
        ${languageTag}
      </div>
      <p class="tasks">${whenEn ? both(whenEn, whenNl) : both("Start date: see listing", "Startdatum: zie vacature")}</p>
    </article>`;
}

// Put a list of cards inside a container
function renderCards(container, indexes) {
  if (indexes.length === 0) {
    container.innerHTML = `<div class="empty">${both("No internships found.", "Geen stages gevonden.")}</div>`;
    return;
  }
  container.innerHTML = indexes.map(i => cardHTML(INTERNSHIPS[i], i)).join("");
}


// ---------- 4. INTERNSHIP POP-UP (modal) ----------

const modal = document.getElementById("modal");
const modalContent = document.getElementById("modal-content");

function openModal(index) {
  const x = INTERNSHIPS[index];
  const reqEn = x.requirements.map(r => `<li>${r}</li>`).join("");
  const reqNl = x.nl.requirements.map(r => `<li>${r}</li>`).join("");

  modalContent.innerHTML = `
    <button class="close" id="close-modal">×</button>
    <p class="meta">${x.company}</p>
    <h3>${both(x.title, x.nl.title)}</h3>
    <p class="meta">${tr(x.field)} · ${tr(x.location)}</p>

    <div class="facts">
      <div><span>${both("Education level", "Opleidingsniveau")}</span>${both(x.level, x.nl.level)}</div>
      <div><span>${both("Pay", "Vergoeding")}</span>${payLabel(x)}</div>
      <div><span>${both("Language", "Taal")}</span>${x.language ? tr(x.language) : orNotStated("")}</div>
      <div><span>${both("Start", "Start")}</span>${orNotStated(x.start, x.nl.start)}</div>
      <div><span>${both("Duration &amp; hours", "Duur &amp; uren")}</span>${orNotStated(x.duration, x.nl.duration)}</div>
      <div><span>${both("Apply before", "Solliciteer voor")}</span>${orNotStated(x.deadline, x.nl.deadline)}</div>
    </div>

    <h4 style="margin-bottom:10px">${both("About this internship", "Over deze stage")}</h4>
    <p class="quote">${both(x.description, x.nl.description)}</p>

    <h4 class="modal-h">${both("What you need to apply", "Wat je nodig hebt om te solliciteren")}</h4>
    <ul class="req-list en">${reqEn}</ul>
    <ul class="req-list nl">${reqNl}</ul>

    <h4 class="modal-h">${both("How to apply", "Hoe solliciteer je?")}</h4>
    <p class="how">${both(x.howToApply, x.nl.howToApply)}</p>

    <a class="btn" style="margin-top:24px" href="${x.url}" target="_blank" rel="noopener">
      ${both("View original listing ↗", "Bekijk de vacature ↗")}
    </a>
    <p class="meta" style="margin-top:14px">
      ${both("Source: " + siteName(x.url) + " · checked on " + LAST_CHECKED.en + ".",
             "Bron: " + siteName(x.url) + " · gecontroleerd op " + LAST_CHECKED.nl + ".")}
      ${both("Internships close quickly – check the listing for the latest info.",
             "Stages zijn snel weg – kijk in de vacature voor de laatste informatie.")}
    </p>`;
  modal.classList.add("open");
}

function closeModal() {
  modal.classList.remove("open");
}

if (modal) {
  // click on the dark background or the × closes it
  modal.addEventListener("click", function (event) {
    if (event.target === modal || event.target.id === "close-modal") {
      closeModal();
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeModal();
  });
}


// ---------- 5. CLICKS ON CARDS (works on every page) ----------

document.addEventListener("click", function (event) {
  const saveBtn = event.target.closest(".save-btn");
  if (saveBtn) {
    const index = Number(saveBtn.dataset.index);
    toggleSaved(index);
    const nowSaved = getSaved().includes(index);
    saveBtn.classList.toggle("saved", nowSaved);
    saveBtn.textContent = nowSaved ? "♥" : "♡";
    if (document.getElementById("saved-list")) showSavedList();  // account page
    return;   // don't open the pop-up
  }

  const card = event.target.closest(".card");
  if (card && modal) {
    openModal(Number(card.dataset.index));
  }
});


// ---------- 6. AVATAR INITIALS IN THE NAVBAR ----------

function getProfile() {
  return JSON.parse(localStorage.getItem("internhub-profile")) || {};
}

function initials(name) {
  if (!name) return "ME";
  return name.split(" ").filter(Boolean).map(w => w[0]).join("").slice(0, 2).toUpperCase();
}

const navAvatar = document.getElementById("nav-avatar");
if (navAvatar) navAvatar.textContent = initials(getProfile().name);


// ---------- 7. HOME PAGE ----------

const featured = document.getElementById("featured");

if (featured) {
  // Stats in the hero
  document.getElementById("stat-internships").textContent = INTERNSHIPS.length;
  document.getElementById("stat-cities").textContent = new Set(INTERNSHIPS.map(x => x.location)).size;
  document.getElementById("stat-reviews").textContent = REVIEWS.length;

  // Facts (from the student survey)
  const paid = REVIEWS.filter(r => r.pay === "Paid").length;
  const avg = REVIEWS.reduce((sum, r) => sum + r.rating, 0) / REVIEWS.length;
  const network = REVIEWS.filter(r => r.foundVia.includes("LinkedIn") || r.foundVia.includes("network")).length;
  document.getElementById("fact-paid").textContent = Math.round(paid / REVIEWS.length * 100) + "%";
  document.getElementById("fact-rating").innerHTML = both(avg.toFixed(1), avg.toFixed(1).replace(".", ","));
  document.getElementById("fact-network").innerHTML =
    both(network + " of " + REVIEWS.length, network + " van de " + REVIEWS.length);

  // Show 6 paid internships first
  const top = INTERNSHIPS
    .map((x, i) => i)
    .filter(i => isPaid(INTERNSHIPS[i]))
    .slice(0, 6);
  renderCards(featured, top);
}


// ---------- 8. INTERNSHIPS PAGE (search + filters) ----------

const list = document.getElementById("internship-list");

if (list) {
  const searchInput = document.getElementById("search-input");
  const fieldFilter = document.getElementById("field-filter");
  const cityFilter = document.getElementById("city-filter");
  const paidBtn = document.getElementById("paid-filter");
  const englishBtn = document.getElementById("english-filter");
  const resetBtn = document.getElementById("reset-filter");
  const count = document.getElementById("result-count");

  let paidOnly = false;
  let englishOnly = false;

  // Fill the dropdowns with every field / city in the data.
  // data-nl holds the Dutch name, lang.js swaps it in.
  function fillSelect(select, values) {
    [...new Set(values)].sort().forEach(value => {
      select.innerHTML += `<option value="${value}" data-nl="${toDutch(value)}">${value}</option>`;
    });
  }
  fillSelect(fieldFilter, INTERNSHIPS.map(x => x.field));
  fillSelect(cityFilter, INTERNSHIPS.map(x => x.location));

  // Read filters from the URL (from the home page links), e.g. Internships.html?paid=1
  const params = new URLSearchParams(window.location.search);
  searchInput.value = params.get("q") || "";
  fieldFilter.value = params.get("field") || "";
  cityFilter.value = params.get("city") || "";
  paidOnly = params.get("paid") === "1";
  englishOnly = params.get("english") === "1";

  // Did the student tick "I'm looking for a paid internship" on My Account?
  // Then start with "Paid only" switched on (they can still click it off).
  let paidFromProfile = false;
  if (getProfile().paidOnly && !params.has("paid")) {
    paidOnly = true;
    paidFromProfile = true;
  }

  function update() {
    const q = searchInput.value.toLowerCase().trim();

    const results = INTERNSHIPS
      .map((x, i) => i)
      .filter(i => {
        const x = INTERNSHIPS[i];
        // search in English and Dutch text
        const text = [x.company, x.title, x.nl.title, x.field, toDutch(x.field),
                      x.location, toDutch(x.location), x.description, x.nl.description]
                      .join(" ").toLowerCase();
        if (q && !text.includes(q)) return false;
        if (fieldFilter.value && x.field !== fieldFilter.value) return false;
        if (cityFilter.value && x.location !== cityFilter.value) return false;
        if (paidOnly && !isPaid(x)) return false;
        if (englishOnly && !isEnglish(x)) return false;
        return true;
      });

    paidBtn.classList.toggle("active", paidOnly);
    englishBtn.classList.toggle("active", englishOnly);
    const n = results.length;
    count.innerHTML = both(
      n + " internship" + (n === 1 ? "" : "s") + " found · all open to HBO students · checked on " + LAST_CHECKED.en,
      n + (n === 1 ? " stage" : " stages") + " gevonden · allemaal voor hbo-studenten · gecontroleerd op " + LAST_CHECKED.nl
    );
    // Explain why "Paid only" is on, when it came from the profile
    if (paidOnly && paidFromProfile) {
      count.innerHTML += "<br>" + both(
        'Showing paid internships only, because of your <a class="accent" href="Myaccount.html">profile setting</a>.',
        'Je ziet alleen betaalde stages, door je <a class="accent" href="Myaccount.html">profielinstelling</a>.'
      );
    }
    renderCards(list, results);
  }

  searchInput.addEventListener("input", update);
  fieldFilter.addEventListener("change", update);
  cityFilter.addEventListener("change", update);
  paidBtn.addEventListener("click", () => { paidOnly = !paidOnly; paidFromProfile = false; update(); });
  englishBtn.addEventListener("click", () => { englishOnly = !englishOnly; update(); });
  resetBtn.addEventListener("click", () => {
    searchInput.value = "";
    fieldFilter.value = "";
    cityFilter.value = "";
    paidOnly = false;
    paidFromProfile = false;
    englishOnly = false;
    update();
  });

  update();
}


// ---------- 9. ACCOUNT PAGE ----------

const profileForm = document.getElementById("profile-form");

function showSavedList() {
  // only keep saved numbers that still exist in the list
  const saved = getSaved().filter(i => i < INTERNSHIPS.length);
  const savedList = document.getElementById("saved-list");
  renderCards(savedList, saved);
  if (saved.length === 0) {
    savedList.innerHTML = `<div class="empty">${both(
      'You haven\'t saved any internships yet. <a class="accent" href="Internships.html">Browse internships →</a>',
      'Je hebt nog geen stages bewaard. <a class="accent" href="Internships.html">Bekijk stages →</a>'
    )}</div>`;
  }
}

function showProfile() {
  const p = getProfile();
  document.getElementById("profile-name").innerHTML = p.name ? p.name.replace(/</g, "&lt;") : both("Your name", "Je naam");
  const programme = document.getElementById("profile-programme");
  if (p.programme) {
    programme.textContent = p.programme + (p.faculty ? " · " + p.faculty : "");
  } else {
    programme.innerHTML = both("No programme chosen yet", "Nog geen opleiding gekozen");
  }
  document.getElementById("profile-avatar").textContent = initials(p.name);
  if (navAvatar) navAvatar.textContent = initials(p.name);
}

if (profileForm) {
  const nameInput = document.getElementById("name-input");
  const facultyInput = document.getElementById("faculty-input");
  const programmeInput = document.getElementById("programme-input");
  const paidInput = document.getElementById("paid-input");

  const faculties = [
    "Business, Finance & Marketing",
    "IT & Design",
    "Management & Organisation",
    "Public Management, Law & Safety",
    "Social Work & Education",
    "Technology, Innovation & Society"
  ];
  faculties.forEach(f => {
    facultyInput.innerHTML += `<option value="${f}">${f}</option>`;
  });

  // Put saved values back in the form
  const p = getProfile();
  nameInput.value = p.name || "";
  facultyInput.value = p.faculty || "";
  programmeInput.value = p.programme || "";
  paidInput.checked = p.paidOnly || false;

  profileForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const profile = {
      name: nameInput.value.trim(),
      faculty: facultyInput.value,
      programme: programmeInput.value.trim(),
      paidOnly: paidInput.checked
    };
    localStorage.setItem("internhub-profile", JSON.stringify(profile));
    showProfile();
    document.getElementById("saved-msg").innerHTML = both("Profile saved", "Profiel opgeslagen");
  });

  showProfile();
  showSavedList();
}
