/* TalentBridge Refugee – prototype logic
   All data below is fictional sample data. */

(function () {
  "use strict";

  /* ---------- Sample data ---------- */
  var MENTORS = [
    { id: "m1", name: "Daniel Otieno", field: "IT", years: 9, role: "Senior Software Engineer",
      skills: ["javascript", "html", "css", "web development", "python", "react"], availability: "Evenings, 2 hrs/week" },
    { id: "m2", name: "Grace Wanjiru", field: "Health", years: 12, role: "Nurse Educator",
      skills: ["nursing", "patient care", "public health", "first aid", "clinical"], availability: "Weekends, 3 hrs/week" },
    { id: "m3", name: "Samuel Kiprop", field: "Education", years: 10, role: "Secondary School Head of Department",
      skills: ["teaching", "curriculum", "lesson planning", "mathematics", "classroom management"], availability: "Weekday afternoons" },
    { id: "m4", name: "Faith Achieng", field: "Accounting", years: 8, role: "Certified Public Accountant",
      skills: ["accounting", "bookkeeping", "excel", "quickbooks", "auditing", "tax"], availability: "Evenings, 1 hr/week" },
    { id: "m5", name: "Brian Mwangi", field: "Design", years: 7, role: "Brand and Graphic Designer",
      skills: ["graphic design", "canva", "photoshop", "branding", "illustration", "ui design"], availability: "Weekends, 2 hrs/week" },
    { id: "m6", name: "Esther Njeri", field: "Agribusiness", years: 11, role: "Agribusiness Consultant",
      skills: ["agriculture", "farm management", "supply chain", "marketing", "export", "irrigation"], availability: "Flexible" }
  ];

  var OPPORTUNITIES = [
    { id: "o1", title: "Website for a Community Learning Centre", org: "Sample Education NGO", field: "IT", paid: true,
      type: "Micro-project", duration: "2 weeks", skills: ["html", "css", "javascript", "web development"], pay: "KES 15,000" },
    { id: "o2", title: "Junior Data Entry and Dashboard Assistant", org: "Sample Logistics Co.", field: "IT", paid: true,
      type: "Remote job", duration: "3 months", skills: ["excel", "data entry", "python", "reporting"], pay: "KES 25,000 / month" },
    { id: "o3", title: "Community Health Outreach Assistant", org: "Sample Health Partners", field: "Health", paid: true,
      type: "Micro-internship", duration: "6 weeks", skills: ["nursing", "public health", "patient care", "first aid"], pay: "Monthly stipend" },
    { id: "o4", title: "Volunteer Teaching Assistant, Remedial Classes", org: "Sample Girls' School", field: "Education", paid: false,
      type: "Practical project", duration: "8 weeks", skills: ["teaching", "lesson planning", "mathematics"], pay: "Unpaid, reference letter" },
    { id: "o5", title: "Bookkeeping for Small Businesses", org: "Sample SME Hub", field: "Accounting", paid: true,
      type: "Freelance", duration: "Ongoing", skills: ["bookkeeping", "accounting", "excel", "quickbooks"], pay: "KES 800 / client / month" },
    { id: "o6", title: "Logo and Social Media Pack for a Startup", org: "Sample Youth Startup", field: "Design", paid: true,
      type: "Freelance", duration: "10 days", skills: ["graphic design", "canva", "branding"], pay: "KES 12,000" },
    { id: "o7", title: "Market Linkage Assistant for Farmer Groups", org: "Sample Agri Cooperative", field: "Agribusiness", paid: true,
      type: "Micro-internship", duration: "3 months", skills: ["agriculture", "marketing", "supply chain", "farm management"], pay: "KES 20,000 / month" },
    { id: "o8", title: "Remote Customer Support Agent", org: "Sample BPO Partner", field: "IT", paid: true,
      type: "Remote job", duration: "6 months", skills: ["english", "communication", "customer support", "computer skills"], pay: "KES 30,000 / month" }
  ];

  var TARGETS = [
    { label: "Refugee profiles created", value: 30, link: "profile" },
    { label: "Mentors recruited", value: 10 },
    { label: "Successful mentor matches", value: 15 },
    { label: "Practical projects listed", value: 5 },
    { label: "Candidates completing projects", value: 10 }
  ];

  var SAMPLE_PROFILE = {
    name: "Amina Yusuf (sample)",
    country: "South Sudan",
    education: "BSc Information Technology",
    years: 3,
    field: "IT",
    skills: "HTML, CSS, JavaScript, web development, Excel",
    interest: "Junior web developer, remote work",
    languages: "English, Arabic, Swahili",
    demo: "Built a simple website for a primary school as a volunteer project."
  };

  var STORAGE_KEY = "talentbridge_profile_v1";
  var PAGES = ["welcome", "profile", "mentors", "opportunities", "impact"];

  var profile = null;

  /* ---------- Helpers ---------- */
  function $(id) { return document.getElementById(id); }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function splitList(text) {
    return String(text || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
  }

  function norm(s) { return String(s).toLowerCase().trim(); }

  function saveProfile(p) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch (e) { /* storage unavailable: keep in memory */ }
  }
  function loadProfile() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var stored = JSON.parse(raw);
      var required = ["name", "country", "education", "years", "field", "skills"];
      var valid = stored && typeof stored === "object" &&
        required.every(function (k) { return stored[k] !== undefined && stored[k] !== null && String(stored[k]).trim() !== ""; });
      if (!valid) return null;
      var years = Number(stored.years);
      if (!Number.isFinite(years) || years < 0 || years > 50) return null;
      return stored;
    } catch (e) { return null; }
  }
  function removeProfile() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
  }

  var toastTimer = null;
  function toast(msg) {
    var t = $("toast");
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 3800);
  }

  /* ---------- Navigation ---------- */
  function showPage(name) {
    if (PAGES.indexOf(name) === -1) name = "welcome";
    PAGES.forEach(function (p) { $(p).hidden = p !== name; });
    document.querySelectorAll(".nav a").forEach(function (a) {
      var active = a.getAttribute("href") === "#" + name;
      a.classList.toggle("active", active);
      if (active) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    $("nav").classList.remove("open");
    $("menuToggle").setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);

    if (name === "mentors") renderMentors();
    if (name === "opportunities") renderOpportunities();
    if (name === "impact") renderImpact();
  }

  function route() {
    var name = (location.hash || "#welcome").replace("#", "");
    showPage(name);
  }

  /* ---------- Matching ---------- */
  function overlap(profileSkills, itemSkills) {
    var mine = profileSkills.map(norm);
    return itemSkills.filter(function (s) {
      return mine.some(function (m) { return m === s || m.indexOf(s) !== -1 || s.indexOf(m) !== -1; });
    });
  }

  function mentorScore(m) {
    if (!profile) return { score: 0, shared: [] };
    var shared = overlap(splitList(profile.skills), m.skills);
    var score = (profile.field === m.field ? 60 : 0) + Math.min(shared.length * 10, 40);
    if (score > 0 && score < 100 && profile.field === m.field && shared.length === 0) score += 5;
    return { score: Math.min(score, 98), shared: shared };
  }

  function oppScore(o) {
    if (!profile) return { score: 0, shared: [] };
    var shared = overlap(splitList(profile.skills), o.skills);
    var score = (profile.field === o.field ? 50 : 0) + Math.min(shared.length * 12, 48);
    return { score: Math.min(score, 98), shared: shared };
  }

  /* ---------- Profile ---------- */
  function initials(name) {
    return name.replace(/\(.*?\)/g, "").trim().split(/\s+/).slice(0, 2).map(function (w) { return w[0].toUpperCase(); }).join("");
  }

  function buildSummary(p) {
    var skills = splitList(p.skills);
    var top = skills.slice(0, 4);
    var skillText = top.length > 1 ? top.slice(0, -1).join(", ") + " and " + top[top.length - 1] : top[0] || "";
    var yrs = Number(p.years);
    var expText = yrs === 0
      ? "early-career experience"
      : (yrs + (yrs === 1 ? " year" : " years") + " of professional experience");
    var s = "Motivated " + p.field + " professional from " + p.country + " with " + p.education +
      " and " + expText + ". Skilled in " + skillText + ".";
    if (p.interest) s += " Seeking opportunities as " + p.interest + ".";
    if (p.demo) s += " Demonstrated ability through practical work: " + p.demo.replace(/\s+/g, " ").trim();
    return s;
  }

  function tagsHtml(list, cls) {
    return list.map(function (t) { return '<span class="tag ' + (cls || "") + '">' + esc(t) + "</span>"; }).join("");
  }

  function renderProfileCard() {
    var box = $("profileResult");
    if (!profile) {
      $("profileEmpty").hidden = false;
      box.hidden = true;
      box.innerHTML = "";
      return;
    }
    $("profileEmpty").hidden = true;
    box.hidden = false;
    var langs = splitList(profile.languages);
    box.innerHTML =
      '<div class="avatar" aria-hidden="true">' + esc(initials(profile.name)) + "</div>" +
      '<h3 class="profile-name">' + esc(profile.name) + "</h3>" +
      '<p class="profile-meta">' + esc(profile.field) + " · " + esc(profile.country) + " · " + esc(profile.years) + " yrs experience</p>" +
      '<p class="label">Education</p><p>' + esc(profile.education) + "</p>" +
      '<p class="label">CV summary</p><div class="summary-box">' + esc(buildSummary(profile)) + "</div>" +
      '<p class="label">Skills</p><div class="tags">' + tagsHtml(splitList(profile.skills)) + "</div>" +
      (langs.length ? '<p class="label">Languages</p><div class="tags">' + tagsHtml(langs) + "</div>" : "") +
      '<div class="profile-actions">' +
      '<a class="btn btn-primary" href="#mentors" data-link>See my mentor matches</a>' +
      '<a class="btn btn-secondary" href="#opportunities" data-link>See opportunities</a>' +
      "</div>";
  }

  function fillForm(p) {
    ["name", "country", "education", "years", "field", "skills", "interest", "languages", "demo"].forEach(function (k) {
      $(k).value = p ? p[k] : "";
    });
  }

  function readForm() {
    var p = {};
    ["name", "country", "education", "years", "field", "skills", "interest", "languages", "demo"].forEach(function (k) {
      p[k] = $(k).value.trim();
    });
    return p;
  }

  function validate(p) {
    var required = ["name", "country", "education", "years", "field", "skills"];
    var missing = required.filter(function (k) { return !p[k]; });
    required.forEach(function (k) { $(k).classList.toggle("invalid", !p[k]); });
    return missing;
  }

  function onSubmit(e) {
    e.preventDefault();
    var p = readForm();
    var missing = validate(p);
    var err = $("formError");
    if (missing.length) {
      err.textContent = "Please fill in: " + missing.join(", ") + ".";
      err.hidden = false;
      $(missing[0]).focus();
      return;
    }
    var years = Number(p.years);
    if (!Number.isFinite(years) || years < 0 || years > 50) {
      err.textContent = "Years of experience must be a whole number from 0 to 50.";
      err.hidden = false;
      $("years").classList.add("invalid");
      $("years").focus();
      return;
    }
    if (!Number.isInteger(years)) {
      err.textContent = "Years of experience must be a whole number.";
      err.hidden = false;
      $("years").classList.add("invalid");
      $("years").focus();
      return;
    }
    err.hidden = true;
    profile = p;
    saveProfile(p);
    renderProfileCard();
    toast("Profile created. Check your mentor matches and recommended opportunities.");
    if (window.matchMedia("(max-width: 860px)").matches) {
      $("profileCard").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  /* ---------- Mentors ---------- */
  var requested = {};

  function mentorCard(m, scoreInfo, rank) {
    var showScore = profile && scoreInfo.score > 0;
    return '<article class="card item' + (rank ? " featured" : "") + '">' +
      (rank ? '<span class="rank">Top match #' + rank + "</span>" : "") +
      '<h4>' + esc(m.name) + "</h4>" +
      '<p class="sub">' + esc(m.role) + " · " + esc(m.field) + " · " + m.years + " yrs</p>" +
      (showScore ? '<p><span class="score">Match score ' + scoreInfo.score + "%</span></p>" : "") +
      '<div class="tags">' + tagsHtml(m.skills.slice(0, 5), "") + "</div>" +
      (showScore && scoreInfo.shared.length ? '<p class="label">Shared skills</p><div class="tags">' + tagsHtml(scoreInfo.shared, "match") + "</div>" : "") +
      '<p class="label">Availability</p><p>' + esc(m.availability) + "</p>" +
      '<button type="button" class="btn btn-primary btn-small" data-mentor="' + m.id + '"' + (requested[m.id] ? " disabled" : "") + ">" +
      (requested[m.id] ? "Request sent" : "Request mentorship") + "</button>" +
      "</article>";
  }

  function renderMentors() {
    var scored = MENTORS.map(function (m) { return { m: m, s: mentorScore(m) }; });
    var top = $("topMatches");
    if (profile) {
      var best = scored.slice().sort(function (a, b) { return b.s.score - a.s.score; }).slice(0, 3);
      $("mentorsSub").textContent = "Mentors ranked for " + profile.name + " (" + profile.field + ").";
      $("topMatchGrid").innerHTML = best.map(function (x, i) { return mentorCard(x.m, x.s, i + 1); }).join("");
      top.hidden = false;
    } else {
      $("mentorsSub").innerHTML = 'Create your <a href="#profile" data-link>skills profile</a> to see your top mentor matches.';
      top.hidden = true;
    }
    $("mentorGrid").innerHTML = scored.map(function (x) { return mentorCard(x.m, x.s, 0); }).join("");
  }

  /* ---------- Opportunities ---------- */
  var applied = {};

  function oppCard(o, scoreInfo) {
    var showScore = profile && scoreInfo.score > 0;
    return '<article class="card item">' +
      '<div class="tags"><span class="tag ' + (o.paid ? "paid" : "unpaid") + '">' + (o.paid ? "Paid" : "Unpaid") + "</span>" +
      '<span class="tag">' + esc(o.type) + "</span></div>" +
      "<h4>" + esc(o.title) + "</h4>" +
      '<p class="sub">' + esc(o.org) + " · " + esc(o.field) + " · " + esc(o.duration) + "</p>" +
      "<p><strong>" + esc(o.pay) + "</strong></p>" +
      (showScore ? '<p><span class="score">Fit ' + scoreInfo.score + "%</span></p>" : "") +
      '<p class="label">Skills needed</p><div class="tags">' +
      o.skills.map(function (s) {
        var hit = scoreInfo.shared.indexOf(s) !== -1;
        return '<span class="tag ' + (hit ? "match" : "") + '">' + esc(s) + "</span>";
      }).join("") + "</div>" +
      '<button type="button" class="btn btn-primary btn-small" data-opp="' + o.id + '"' + (applied[o.id] ? " disabled" : "") + ">" +
      (applied[o.id] ? "Application sent" : "Apply") + "</button>" +
      "</article>";
  }

  function renderOpportunities() {
    var filter = $("fieldFilter").value;
    var scored = OPPORTUNITIES.map(function (o) { return { o: o, s: oppScore(o) }; });

    var rec = $("recommended");
    if (profile) {
      var best = scored.filter(function (x) { return x.s.score > 0; })
        .sort(function (a, b) { return b.s.score - a.s.score; }).slice(0, 3);
      if (best.length) {
        $("recommendedGrid").innerHTML = best.map(function (x) { return oppCard(x.o, x.s); }).join("");
        rec.hidden = false;
      } else { rec.hidden = true; }
    } else {
      rec.hidden = true;
    }

    var list = scored.filter(function (x) { return filter === "All" || x.o.field === filter; });
    $("oppGrid").innerHTML = list.length
      ? list.map(function (x) { return oppCard(x.o, x.s); }).join("")
      : '<p class="muted">No sample opportunities in this field yet.</p>';
    $("oppCount").textContent = list.length + " of " + OPPORTUNITIES.length + " shown";
  }

  /* ---------- Impact ---------- */
  function renderImpact() {
    $("statsGrid").innerHTML = TARGETS.map(function (t) {
      return '<div class="card stat"><div class="num">' + t.value + '</div><div class="lab">' + esc(t.label) +
        '</div><div class="bar" aria-hidden="true"><span data-w="100"></span></div>' +
        '<div class="cap">Pilot target</div></div>';
    }).join("");
    requestAnimationFrame(function () {
      document.querySelectorAll(".bar > span").forEach(function (b) { b.style.width = b.getAttribute("data-w") + "%"; });
    });
  }

  /* ---------- Events ---------- */
  function init() {
    profile = loadProfile();
    if (profile) { fillForm(profile); renderProfileCard(); }

    $("profileForm").addEventListener("submit", onSubmit);

    ["name", "country", "education", "years", "field", "skills"].forEach(function (k) {
      $(k).addEventListener("input", function () {
        this.classList.remove("invalid");
        if ($("formError").textContent.indexOf(k) === -1) return;
        $("formError").hidden = true;
      });
      $(k).addEventListener("change", function () {
        this.classList.remove("invalid");
      });
    });

    $("loadSample").addEventListener("click", function () {
      fillForm(SAMPLE_PROFILE);
      $("formError").hidden = true;
      document.querySelectorAll(".invalid").forEach(function (el) { el.classList.remove("invalid"); });
      toast("Sample profile loaded. Now choose Generate my CV summary.");
    });

    $("clearProfile").addEventListener("click", function () {
      profile = null;
      removeProfile();
      requested = {};
      applied = {};
      fillForm(null);
      $("formError").hidden = true;
      document.querySelectorAll(".invalid").forEach(function (el) { el.classList.remove("invalid"); });
      renderProfileCard();
    });

    $("fieldFilter").addEventListener("change", renderOpportunities);

    $("menuToggle").addEventListener("click", function () {
      var open = $("nav").classList.toggle("open");
      this.setAttribute("aria-expanded", open ? "true" : "false");
    });

    // Delegated clicks: role notes, mentorship requests, applications
    document.addEventListener("click", function (e) {
      var link = e.target.closest("[data-role]");
      if (link) {
        var notes = {
          refugee: "Start by creating your skills profile.",
          mentor: "Browse the sample mentors below. In a real pilot you would apply to become a mentor.",
          employer: "Browse sample projects. In a real pilot you would post paid projects and internships."
        };
        $("roleNote").textContent = notes[link.getAttribute("data-role")] || "";
      }

      var mBtn = e.target.closest("[data-mentor]");
      if (mBtn && !mBtn.disabled) {
        var m = MENTORS.filter(function (x) { return x.id === mBtn.getAttribute("data-mentor"); })[0];
        requested[m.id] = true;
        toast("Request sent to " + m.name + " (sample). In a real pilot they would reply within 3 days.");
        renderMentors();
      }

      var oBtn = e.target.closest("[data-opp]");
      if (oBtn && !oBtn.disabled) {
        var o = OPPORTUNITIES.filter(function (x) { return x.id === oBtn.getAttribute("data-opp"); })[0];
        applied[o.id] = true;
        toast("Application sent for \"" + o.title + "\" (sample).");
        renderOpportunities();
      }
    });

    window.addEventListener("hashchange", route);
    route();
  }

  document.addEventListener("DOMContentLoaded", init);
})();