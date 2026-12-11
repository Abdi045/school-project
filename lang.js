// =====================================================================
//  lang.js – the English / Dutch switch
//
//  How it works:
//  - Every text is written twice: <span class="en">...</span><span class="nl">...</span>
//  - The <html lang="..."> attribute says which language is chosen.
//  - CSS hides the other language (see "Language switch" in styles.css).
//  This file is loaded in the <head>, so the right language shows immediately.
// =====================================================================


// ---------- 1. SET THE LANGUAGE AS EARLY AS POSSIBLE ----------

document.documentElement.lang = localStorage.getItem("internhub-lang") || "en";

function currentLang() {
  return document.documentElement.lang;
}


// ---------- 2. HELPERS FOR JAVASCRIPT-MADE TEXT ----------

// Returns HTML with both languages; CSS shows the right one
function both(en, nl) {
  return `<span class="en">${en}</span><span class="nl">${nl}</span>`;
}

// Small dictionary for values in data.js (fields, cities, languages)
const WORDS = {
  "Marketing & Communication": "Marketing & Communicatie",
  "Logistics & Supply Chain": "Logistiek & Supply Chain",
  "Law & Government": "Recht & Overheid",
  "Hospitality & Events": "Horeca & Evenementen",
  "Engineering & Technology": "Techniek & Technologie",
  "The Hague": "Den Haag",
  "English": "Engels",
  "Dutch": "Nederlands",
  "Dutch & English": "Nederlands & Engels"
};

// The Dutch version of a word (or the same word if it's the same in Dutch)
function toDutch(word) {
  return WORDS[word] || word;
}

// Both languages of a word from the dictionary
function tr(word) {
  return both(word, toDutch(word));
}


// ---------- 3. SWITCHING ----------

function setLang(lang) {
  document.documentElement.lang = lang;
  localStorage.setItem("internhub-lang", lang);
  updateLangThings();
}

// Things CSS can't switch: placeholders, dropdown options, the active button
function updateLangThings() {
  const lang = currentLang();

  // <input data-en="..." data-nl="..."> → placeholder text
  document.querySelectorAll("input[data-nl]").forEach(input => {
    input.placeholder = input.dataset[lang];
  });

  // <option data-nl="..."> → option text
  document.querySelectorAll("option[data-nl]").forEach(option => {
    if (!option.dataset.en) option.dataset.en = option.textContent;
    option.textContent = option.dataset[lang];
  });

  document.querySelectorAll(".lang-switch button").forEach(button => {
    button.classList.toggle("active", button.dataset.lang === lang);
  });
}

// When the page has loaded: make the EN / NL buttons work
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".lang-switch button").forEach(button => {
    button.addEventListener("click", () => setLang(button.dataset.lang));
  });
  updateLangThings();
});
