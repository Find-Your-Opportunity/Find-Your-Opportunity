const scholarships = [
  // 1. USA
  {
    id: 1,
    name: "Fulbright Foreign Student Program",
    provider: "U.S. Department of State / Fulbright Commissions",
    country: "USA",
    flag: "🇺🇸",
    programs: ["Master's", "PhD"],
    levelNote: "Master's & PhD degrees",
    subjects: ["All Major Fields", "Computer Science & IT", "Engineering", "Business & Economics", "Natural Sciences", "Social Sciences & Humanities", "Health & Life Sciences"],
    minGpa: 4.2,
    minCgpa: 3.4,
    minIelts: 6.5,
    funding: 45000,
    fundingLabel: "Full Funding",
    budget: 0,
    description: "Covers full tuition, living stipend, airfare, and health insurance for graduate study and research in the United States.",
    officialUrl: "https://foreign.fulbrightonline.org/"
  },
  {
    id: 2,
    name: "Berea College Scholarship",
    provider: "Berea College",
    country: "USA",
    flag: "🇺🇸",
    programs: ["Bachelor's"],
    levelNote: "Undergraduate (Bachelor's) only",
    subjects: ["All Major Fields", "Computer Science & IT", "Business & Economics", "Natural Sciences", "Social Sciences & Humanities", "Health & Life Sciences"],
    minGpa: 4.3,
    minCgpa: 3.3,
    minIelts: 6.0,
    funding: 42000,
    fundingLabel: "100% Tuition + Aid",
    budget: 1000,
    description: "Provides a 100% tuition promise scholarship plus room, board, and work-study support for admitted international undergraduates.",
    officialUrl: "https://www.berea.edu/admissions/international"
  },

  // 2. UK
  {
    id: 3,
    name: "Chevening Scholarship",
    provider: "UK Foreign, Commonwealth & Development Office",
    country: "UK",
    flag: "🇬🇧",
    programs: ["Master's"],
    levelNote: "One-year Master's degree",
    subjects: ["All Major Fields", "Computer Science & IT", "Engineering", "Business & Economics", "Natural Sciences", "Social Sciences & Humanities", "Health & Life Sciences"],
    minGpa: 4.0,
    minCgpa: 3.2,
    minIelts: 6.5,
    funding: 40000,
    fundingLabel: "Full Funding",
    budget: 0,
    description: "UK government's global scholarship for future leaders covering full tuition fees, monthly living allowance, and return flights.",
    officialUrl: "https://www.chevening.org/"
  },
  {
    id: 4,
    name: "Commonwealth Scholarship",
    provider: "Commonwealth Scholarship Commission (CSC)",
    country: "UK",
    flag: "🇬🇧",
    programs: ["Master's", "PhD"],
    levelNote: "Master's & PhD for Commonwealth citizens",
    subjects: ["All Major Fields", "Computer Science & IT", "Engineering", "Business & Economics", "Natural Sciences", "Social Sciences & Humanities", "Health & Life Sciences"],
    minGpa: 4.2,
    minCgpa: 3.5,
    minIelts: 6.5,
    funding: 38000,
    fundingLabel: "Full Funding",
    budget: 0,
    description: "Fully funded UK awards supporting Master's and PhD candidates from eligible Commonwealth countries across key development themes.",
    officialUrl: "https://cscuk.fcdo.gov.uk/"
  },

  // 3. Canada
  {
    id: 5,
    name: "Lester B. Pearson International Scholarship",
    provider: "University of Toronto",
    country: "Canada",
    flag: "🇨🇦",
    programs: ["Bachelor's"],
    levelNote: "Undergraduate (Bachelor's) only",
    subjects: ["All Major Fields", "Computer Science & IT", "Engineering", "Business & Economics", "Natural Sciences", "Social Sciences & Humanities", "Health & Life Sciences"],
    minGpa: 4.7,
    minCgpa: 3.7,
    minIelts: 6.5,
    funding: 50000,
    fundingLabel: "Full 4-Year Funding",
    budget: 0,
    description: "University of Toronto's flagship full-ride undergraduate scholarship covering tuition, books, incidental fees, and residence for 4 years.",
    officialUrl: "https://future.utoronto.ca/pearson/"
  },
  {
    id: 6,
    name: "UBC International Scholars Program",
    provider: "University of British Columbia",
    country: "Canada",
    flag: "🇨🇦",
    programs: ["Bachelor's"],
    levelNote: "Undergraduate (Bachelor's) only",
    subjects: ["All Major Fields", "Computer Science & IT", "Engineering", "Business & Economics", "Natural Sciences", "Social Sciences & Humanities", "Health & Life Sciences"],
    minGpa: 4.5,
    minCgpa: 3.5,
    minIelts: 6.5,
    funding: 44000,
    fundingLabel: "Need & Merit Full Aid",
    budget: 1500,
    description: "Need- and merit-based awards at UBC that can cover up to full tuition and living costs for academically outstanding international freshmen.",
    officialUrl: "https://you.ubc.ca/financial-planning/scholarships-awards-international-students/"
  },

  // 4. Germany
  {
    id: 7,
    name: "DAAD Scholarship",
    provider: "German Academic Exchange Service (DAAD)",
    country: "Germany",
    flag: "🇩🇪",
    programs: ["Master's", "PhD"],
    levelNote: "Primarily Master's & PhD",
    subjects: ["All Major Fields", "Computer Science & IT", "Engineering", "Business & Economics", "Natural Sciences", "Social Sciences & Humanities", "Health & Life Sciences"],
    minGpa: 4.0,
    minCgpa: 3.2,
    minIelts: 6.0,
    funding: 16000,
    fundingLabel: "€992–€1,300/mo + Travel",
    budget: 0,
    description: "Prestigious German government-funded program offering monthly stipends, health insurance, and travel allowances mostly for Master's and doctoral studies.",
    officialUrl: "https://www.daad.de/en/"
  },
  {
    id: 8,
    name: "Deutschlandstipendium",
    provider: "Federal Ministry & German Universities",
    country: "Germany",
    flag: "🇩🇪",
    programs: ["Bachelor's", "Master's"],
    levelNote: "Bachelor's & Master's at German universities",
    subjects: ["All Major Fields", "Computer Science & IT", "Engineering", "Business & Economics", "Natural Sciences", "Social Sciences & Humanities", "Health & Life Sciences"],
    minGpa: 4.0,
    minCgpa: 3.2,
    minIelts: 6.0,
    funding: 4000,
    fundingLabel: "€300/mo Stipend",
    budget: 8000,
    description: "Merit-based support of €300 per month at participating German public universities (which typically charge low or zero tuition fees).",
    officialUrl: "https://www.deutschlandstipendium.de/"
  },

  // 5. Denmark
  {
    id: 9,
    name: "Danish Government Scholarship",
    provider: "Ministry of Higher Education and Science",
    country: "Denmark",
    flag: "🇩🇰",
    programs: ["Master's"],
    levelNote: "Primarily Master's (non-EU/EEA)",
    subjects: ["All Major Fields", "Computer Science & IT", "Engineering", "Business & Economics", "Natural Sciences", "Social Sciences & Humanities"],
    minGpa: 4.1,
    minCgpa: 3.3,
    minIelts: 6.5,
    funding: 18000,
    fundingLabel: "Tuition Waiver + Grant",
    budget: 2000,
    description: "Administered through Danish universities for highly qualified non-EU/EEA students, offering full or partial tuition waivers and living grants.",
    officialUrl: "https://studyindenmark.dk/study-options/tuition-fees-scholarships"
  },
  {
    id: 10,
    name: "Erasmus Mundus Joint Master (Denmark)",
    provider: "European Commission / Danish Partner Universities",
    country: "Denmark",
    flag: "🇩🇰",
    programs: ["Master's"],
    levelNote: "Joint Master's across Europe",
    subjects: ["All Major Fields", "Computer Science & IT", "Engineering", "Business & Economics", "Natural Sciences", "Social Sciences & Humanities", "Health & Life Sciences"],
    minGpa: 4.2,
    minCgpa: 3.4,
    minIelts: 6.5,
    funding: 26000,
    fundingLabel: "€1,400/mo + Tuition",
    budget: 0,
    description: "EU-funded joint Master's programmes hosted in Denmark and partner European countries, covering full tuition, travel, and €1,400 monthly allowance.",
    officialUrl: "https://erasmus-plus.ec.europa.eu/"
  },

  // 6. Finland
  {
    id: 11,
    name: "University of Helsinki Scholarship",
    provider: "University of Helsinki",
    country: "Finland",
    flag: "🇫🇮",
    programs: ["Bachelor's", "Master's"],
    levelNote: "Bachelor's & Master's degree tracks",
    subjects: ["All Major Fields", "Computer Science & IT", "Natural Sciences", "Social Sciences & Humanities", "Health & Life Sciences"],
    minGpa: 4.1,
    minCgpa: 3.3,
    minIelts: 6.5,
    funding: 19500,
    fundingLabel: "50%–100% Tuition Waiver",
    budget: 6500,
    description: "Merit scholarships for non-EU/EEA students admitted to English-taught Bachelor's or Master's programmes, covering full or half tuition.",
    officialUrl: "https://www.helsinki.fi/en/admissions-and-education/apply-bachelors-and-masters-programmes/tuition-fees-and-scholarships"
  },
  {
    id: 12,
    name: "Aalto University Scholarship",
    provider: "Aalto University",
    country: "Finland",
    flag: "🇫🇮",
    programs: ["Bachelor's", "Master's"],
    levelNote: "Bachelor's & Master's degree tracks",
    subjects: ["Computer Science & IT", "Engineering", "Business & Economics", "Natural Sciences"],
    minGpa: 4.1,
    minCgpa: 3.3,
    minIelts: 6.5,
    funding: 17000,
    fundingLabel: "50%–100% Tuition Waiver",
    budget: 6500,
    description: "Merit-based tuition fee waivers (Category A 100% or Category B 50%) awarded at admission for top international applicants in tech, business, and design.",
    officialUrl: "https://www.aalto.fi/en/admission-services/scholarships-and-tuition-fees"
  },

  // 7. Italy
  {
    id: 13,
    name: "DSU Regional Scholarship",
    provider: "Italian Regional Right-to-Study Agencies (DSU)",
    country: "Italy",
    flag: "🇮🇹",
    programs: ["Bachelor's", "Master's"],
    levelNote: "Bachelor's & Master's (need-based)",
    subjects: ["All Major Fields", "Computer Science & IT", "Engineering", "Business & Economics", "Natural Sciences", "Social Sciences & Humanities", "Health & Life Sciences"],
    minGpa: 3.5,
    minCgpa: 2.8,
    minIelts: 5.5,
    funding: 11000,
    fundingLabel: "Tuition + Stipend & Meals",
    budget: 500,
    description: "Regional Italian scholarship providing full tuition exemption, free/subsidized accommodation, meal vouchers, and an annual cash stipend.",
    officialUrl: "https://www.dsu.toscana.it/"
  },
  {
    id: 14,
    name: "MAECI Scholarship",
    provider: "Italian Ministry of Foreign Affairs (MAECI)",
    country: "Italy",
    flag: "🇮🇹",
    programs: ["Master's", "PhD"],
    levelNote: "Primarily Master's & PhD",
    subjects: ["All Major Fields", "Computer Science & IT", "Engineering", "Business & Economics", "Natural Sciences", "Social Sciences & Humanities", "Health & Life Sciences"],
    minGpa: 4.0,
    minCgpa: 3.2,
    minIelts: 6.0,
    funding: 13000,
    fundingLabel: "€9,000 Grant + Tuition",
    budget: 1000,
    description: "Italian government award for international students pursuing Master's, PhD, or research programs, including tuition exemptions and monthly allowances.",
    officialUrl: "https://studyinitaly.esteri.it/"
  },

  // 8. Hungary
  {
    id: 15,
    name: "Stipendium Hungaricum",
    provider: "Tempus Public Foundation (Hungary)",
    country: "Hungary",
    flag: "🇭🇺",
    programs: ["Bachelor's", "Master's", "PhD"],
    levelNote: "Bachelor's, Master's & PhD",
    subjects: ["All Major Fields", "Computer Science & IT", "Engineering", "Business & Economics", "Natural Sciences", "Social Sciences & Humanities", "Health & Life Sciences"],
    minGpa: 3.8,
    minCgpa: 3.0,
    minIelts: 5.5,
    funding: 14000,
    fundingLabel: "Tuition + Dorm + Stipend",
    budget: 0,
    description: "Hungarian government scholarship covering full tuition, free dormitory or housing allowance, health insurance, and a monthly stipend across all degree levels.",
    officialUrl: "https://stipendiumhungaricum.hu/"
  },
  {
    id: 16,
    name: "Erasmus Mundus Joint Master (Hungary)",
    provider: "European Commission / Hungarian Partner Universities",
    country: "Hungary",
    flag: "🇭🇺",
    programs: ["Master's"],
    levelNote: "Joint Master's across Europe",
    subjects: ["All Major Fields", "Computer Science & IT", "Engineering", "Business & Economics", "Natural Sciences", "Social Sciences & Humanities"],
    minGpa: 4.1,
    minCgpa: 3.3,
    minIelts: 6.5,
    funding: 25000,
    fundingLabel: "€1,400/mo + Tuition",
    budget: 0,
    description: "Fully funded EU Erasmus Mundus Master's tracks with mobility periods in Hungary and partner European institutions.",
    officialUrl: "https://erasmus-plus.ec.europa.eu/"
  },

  // 9. France
  {
    id: 17,
    name: "Eiffel Excellence Scholarship",
    provider: "French Ministry for Europe & Foreign Affairs (Campus France)",
    country: "France",
    flag: "🇫🇷",
    programs: ["Master's", "PhD"],
    levelNote: "Master's & PhD only",
    subjects: ["Computer Science & IT", "Engineering", "Business & Economics", "Natural Sciences", "Social Sciences & Humanities"],
    minGpa: 4.3,
    minCgpa: 3.5,
    minIelts: 6.5,
    funding: 18500,
    fundingLabel: "€1,181–€1,800/mo + Travel",
    budget: 0,
    description: "Prestigious French excellence award providing a monthly allowance, international airfare, health coverage, and cultural activities for top graduate applicants.",
    officialUrl: "https://www.campusfrance.org/en/eiffel-scholarship-program-of-excellence"
  },
  {
    id: 18,
    name: "France Excellence Scholarship",
    provider: "French Embassies / Campus France",
    country: "France",
    flag: "🇫🇷",
    programs: ["Bachelor's", "Master's", "PhD"],
    levelNote: "Level & terms vary by country/embassy",
    subjects: ["All Major Fields", "Computer Science & IT", "Engineering", "Business & Economics", "Natural Sciences", "Social Sciences & Humanities", "Health & Life Sciences"],
    minGpa: 4.0,
    minCgpa: 3.2,
    minIelts: 6.0,
    funding: 14500,
    fundingLabel: "Tuition + Stipend (Varies)",
    budget: 1500,
    description: "Embassy-managed French government scholarship (e.g. Charpak / France Excellence) supporting study in France based on applicant country and degree level.",
    officialUrl: "https://www.campusfrance.org/en/bourses-du-gouvernement-francais"
  },

  // 10. Japan
  {
    id: 19,
    name: "MEXT Scholarship",
    provider: "Ministry of Education, Culture, Sports, Science & Technology",
    country: "Japan",
    flag: "🇯🇵",
    programs: ["Bachelor's", "Master's", "PhD"],
    levelNote: "Bachelor's, Master's & PhD",
    subjects: ["All Major Fields", "Computer Science & IT", "Engineering", "Business & Economics", "Natural Sciences", "Social Sciences & Humanities", "Health & Life Sciences"],
    minGpa: 4.0,
    minCgpa: 3.2,
    minIelts: 0,
    funding: 20000,
    fundingLabel: "Full Tuition + Stipend",
    budget: 0,
    description: "Japanese government full scholarship covering tuition, entrance fees, round-trip airfare, and monthly living stipend across undergraduate and graduate levels.",
    officialUrl: "https://www.studyinjapan.go.jp/en/planning/scholarships/mext-scholarships/"
  },
  {
    id: 20,
    name: "JASSO Scholarship",
    provider: "Japan Student Services Organization (JASSO)",
    country: "Japan",
    flag: "🇯🇵",
    programs: ["Bachelor's", "Master's", "PhD"],
    levelNote: "Various study & exchange levels",
    subjects: ["All Major Fields", "Computer Science & IT", "Engineering", "Business & Economics", "Natural Sciences", "Social Sciences & Humanities", "Health & Life Sciences"],
    minGpa: 3.6,
    minCgpa: 2.9,
    minIelts: 0,
    funding: 7500,
    fundingLabel: "¥48,000–¥80,000/mo",
    budget: 4500,
    description: "Monthly scholarship honors and student exchange support for privately financed international students enrolled at Japanese universities across levels.",
    officialUrl: "https://www.jasso.go.jp/en/study_j/scholarships/"
  }
];

let activeList = [...scholarships];
let activeProfile = null;
let quickCountry = "Any";

const form = document.getElementById("profileForm");
const list = document.getElementById("scholarshipList");
const countEl = document.getElementById("resultCount");
const resultsHeading = document.getElementById("resultsHeading");
const activeSummary = document.getElementById("activeSummary");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const formError = document.getElementById("formError");
const showAllBtn = document.getElementById("showAllBtn");
const resetBtn = document.getElementById("resetBtn");
const countryChips = document.getElementById("countryChips");

function parseOptionalNumber(id) {
  const raw = document.getElementById(id).value.trim();
  if (raw === "") return null;
  const num = Number(raw);
  return Number.isFinite(num) ? num : NaN;
}

function getAcademicEligibility(scholarship, profile) {
  const hasGpa = profile.gpa !== null;
  const hasCgpa = profile.cgpa !== null;
  const offersBachelor = scholarship.programs.includes("Bachelor's");
  const offersGrad = scholarship.programs.includes("Master's") || scholarship.programs.includes("PhD");

  // Approximate cross-scale equivalents if a student only entered one scale
  const effectiveGpa = hasGpa ? profile.gpa : (profile.cgpa / 4) * 5;
  const effectiveCgpa = hasCgpa ? profile.cgpa : (profile.gpa / 5) * 4;

  if (profile.program === "Bachelor's") {
    return {
      ok: effectiveGpa >= scholarship.minGpa,
      note: hasGpa
        ? `Meets GPA ${profile.gpa.toFixed(2)}/5.0 (min ${scholarship.minGpa.toFixed(1)})`
        : `Meets converted GPA equivalent (~${effectiveGpa.toFixed(2)}/5.0)`
    };
  }

  if (profile.program === "Master's" || profile.program === "PhD") {
    return {
      ok: effectiveCgpa >= scholarship.minCgpa,
      note: hasCgpa
        ? `Meets CGPA ${profile.cgpa.toFixed(2)}/4.0 (min ${scholarship.minCgpa.toFixed(1)})`
        : `Meets converted CGPA equivalent (~${effectiveCgpa.toFixed(2)}/4.0)`
    };
  }

  // Program === "Any"
  if (offersBachelor && !offersGrad) {
    return {
      ok: effectiveGpa >= scholarship.minGpa,
      note: hasGpa
        ? `Eligible (Bachelor's GPA ${profile.gpa.toFixed(2)}/5.0)`
        : `Eligible via CGPA-to-GPA scale (~${effectiveGpa.toFixed(2)}/5.0)`
    };
  }

  if (!offersBachelor && offersGrad) {
    return {
      ok: effectiveCgpa >= scholarship.minCgpa,
      note: hasCgpa
        ? `Eligible (Graduate CGPA ${profile.cgpa.toFixed(2)}/4.0)`
        : `Eligible via GPA-to-CGPA scale (~${effectiveCgpa.toFixed(2)}/4.0)`
    };
  }

  // Multi-level scholarships (e.g. Stipendium Hungaricum, MEXT, DSU, etc.)
  const passGpa = hasGpa && profile.gpa >= scholarship.minGpa;
  const passCgpa = hasCgpa && profile.cgpa >= scholarship.minCgpa;
  if (hasGpa && hasCgpa) {
    return {
      ok: passGpa || passCgpa,
      note: passGpa && passCgpa
        ? "Eligible via both GPA & CGPA"
        : passGpa
          ? "Eligible via GPA (Bachelor's track)"
          : "Eligible via CGPA (Master's/PhD track)"
    };
  }
  return {
    ok: hasGpa ? effectiveGpa >= scholarship.minGpa : effectiveCgpa >= scholarship.minCgpa,
    note: hasGpa
      ? `Eligible (GPA ${profile.gpa.toFixed(2)}/5.0)`
      : `Eligible (CGPA ${profile.cgpa.toFixed(2)}/4.0)`
  };
}

function showError(message) {
  formError.textContent = message;
  formError.hidden = false;
}

function clearError() {
  formError.textContent = "";
  formError.hidden = true;
}

function syncCountryChips(selected) {
  quickCountry = selected;
  countryChips.querySelectorAll(".chip").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.country === selected);
  });
}

form.addEventListener("submit", event => {
  event.preventDefault();
  clearError();

  const name = document.getElementById("studentName").value.trim();
  const program = document.getElementById("program").value;
  const gpa = parseOptionalNumber("gpa");
  const cgpa = parseOptionalNumber("cgpa");
  const country = document.getElementById("country").value;
  const subject = document.getElementById("subject").value;
  const ielts = parseOptionalNumber("ielts");
  const budget = parseOptionalNumber("budget");

  if (gpa === null && cgpa === null) {
    showError("Please enter at least your GPA (out of 5.0) or your CGPA (out of 4.0).");
    return;
  }
  if (gpa !== null && (Number.isNaN(gpa) || gpa < 0 || gpa > 5)) {
    showError("GPA must be between 0.00 and 5.00.");
    return;
  }
  if (cgpa !== null && (Number.isNaN(cgpa) || cgpa < 0 || cgpa > 4)) {
    showError("CGPA must be between 0.00 and 4.00.");
    return;
  }
  if (ielts === null || Number.isNaN(ielts) || ielts < 0 || ielts > 9) {
    showError("IELTS score must be between 0 and 9 (enter 0 if not yet taken).");
    return;
  }
  if (budget === null || Number.isNaN(budget) || budget < 0) {
    showError("Please enter a valid non-negative annual budget in USD.");
    return;
  }

  activeProfile = { name, program, gpa, cgpa, country, subject, ielts, budget };
  syncCountryChips(country);

  activeList = scholarships
    .map(s => {
      const academic = getAcademicEligibility(s, activeProfile);
      const programOk = program === "Any" || s.programs.includes(program);
      const countryOk = country === "Any" || s.country === country;
      const subjectOk = subject === "Any" || s.subjects.includes(subject);
      const ieltsOk = ielts >= s.minIelts;
      const budgetOk = budget >= s.budget;
      return {
        ...s,
        _matched: academic.ok && programOk && countryOk && subjectOk && ieltsOk && budgetOk,
        _matchNote: academic.note
      };
    })
    .filter(s => s._matched);

  resultsHeading.textContent = name ? `Scholarships for ${name}` : "Matching Scholarships";
  const parts = [];
  if (program !== "Any") parts.push(`Program: ${program}`);
  if (gpa !== null) parts.push(`GPA: ${gpa.toFixed(2)}/5.0`);
  if (cgpa !== null) parts.push(`CGPA: ${cgpa.toFixed(2)}/4.0`);
  parts.push(`IELTS: ${ielts}`);
  parts.push(`Budget: $${budget.toLocaleString()}/yr`);
  activeSummary.textContent = `Filtered by ${parts.join(" · ")}.`;

  renderResults();
});

showAllBtn.addEventListener("click", () => {
  clearError();
  activeProfile = null;
  activeList = [...scholarships];
  document.getElementById("country").value = "Any";
  syncCountryChips("Any");
  resultsHeading.textContent = "All Featured Scholarships";
  activeSummary.textContent = "Showing all 20 scholarships across all 10 countries.";
  renderResults();
});

resetBtn.addEventListener("click", () => {
  form.reset();
  clearError();
  searchInput.value = "";
  sortSelect.value = "funding-desc";
  activeProfile = null;
  activeList = [...scholarships];
  syncCountryChips("Any");
  resultsHeading.textContent = "Scholarships for you";
  activeSummary.textContent = "Showing all 20 featured scholarships across 10 countries. Submit your profile above to filter by eligibility.";
  renderResults();
});

countryChips.addEventListener("click", event => {
  const btn = event.target.closest(".chip");
  if (!btn) return;
  const chosen = btn.dataset.country;
  syncCountryChips(chosen);
  if (activeProfile) {
    document.getElementById("country").value = chosen;
    form.dispatchEvent(new Event("submit", { cancelable: true }));
  } else {
    renderResults();
  }
});

searchInput.addEventListener("input", renderResults);
sortSelect.addEventListener("change", renderResults);

function renderResults() {
  const keyword = searchInput.value.trim().toLowerCase();

  let results = activeList.filter(s => {
    const matchesChip = quickCountry === "Any" || s.country === quickCountry;
    const matchesKeyword =
      !keyword ||
      s.name.toLowerCase().includes(keyword) ||
      s.provider.toLowerCase().includes(keyword) ||
      s.country.toLowerCase().includes(keyword) ||
      s.programs.some(p => p.toLowerCase().includes(keyword));
    return matchesChip && matchesKeyword;
  });

  if (sortSelect.value === "funding-asc") {
    results.sort((a, b) => a.funding - b.funding);
  } else if (sortSelect.value === "gpa-asc") {
    results.sort((a, b) => a.minGpa - b.minGpa);
  } else if (sortSelect.value === "cgpa-asc") {
    results.sort((a, b) => a.minCgpa - b.minCgpa);
  } else if (sortSelect.value === "country-asc") {
    results.sort((a, b) => a.country.localeCompare(b.country) || b.funding - a.funding);
  } else {
    results.sort((a, b) => b.funding - a.funding);
  }

  countEl.textContent = `${results.length} result${results.length === 1 ? "" : "s"}`;

  if (!results.length) {
    list.innerHTML = `
      <div class="empty">
        No matching scholarships found for your current criteria.<br>
        Try adjusting your GPA/CGPA, IELTS, budget, or click <strong>Browse All 20 Scholarships</strong>.
      </div>`;
    return;
  }

  list.innerHTML = results
    .map(s => {
      const programTags = s.programs
        .map(p => `<span class="tag tag-program">${escapeHTML(p)}</span>`)
        .join("");

      const statusHtml = activeProfile
        ? `<div class="eligibility">✓ ${escapeHTML(s._matchNote)}</div>`
        : `<div class="eligibility neutral">Est. value ~$${s.funding.toLocaleString()}/yr</div>`;

      return `
        <article class="card">
          <div>
            <div class="card-top">
              <div>
                <h3>${escapeHTML(s.name)}</h3>
                <div class="provider">${escapeHTML(s.provider)}</div>
              </div>
              <div class="funding">
                ${escapeHTML(s.fundingLabel)}
                <small>~$${s.funding.toLocaleString()}/yr value</small>
              </div>
            </div>

            <div class="tags">
              <span class="tag tag-country">${s.flag} ${escapeHTML(s.country)}</span>
              ${programTags}
            </div>

            <div class="metrics-grid">
              <div>Min GPA (5.0): <b>${s.minGpa.toFixed(1)} / 5.0</b></div>
              <div>Min CGPA (4.0): <b>${s.minCgpa.toFixed(1)} / 4.0</b></div>
              <div>Min IELTS: <b>${s.minIelts === 0 ? "Varies / MOI" : s.minIelts.toFixed(1)}</b></div>
              <div>Student Cost: <b>${s.budget === 0 ? "$0 (Fully Funded)" : "~$" + s.budget.toLocaleString() + "/yr"}</b></div>
            </div>

            <p class="details">${escapeHTML(s.description)}</p>
            <span class="level-note">Level: ${escapeHTML(s.levelNote)}</span>
          </div>

          <div class="card-footer">
            ${statusHtml}
            <a class="official-link" href="${escapeHTML(s.officialUrl)}" target="_blank" rel="noopener noreferrer">Official Info ↗</a>
          </div>
        </article>`;
    })
    .join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, ch => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}

// Initial render: display all 20 scholarships immediately
renderResults();
