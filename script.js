const header = document.querySelector(".site-header");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 16);
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const currentPage = window.location.pathname.split("/").pop() || "index.html";

navLinks.forEach((link) => {
  const linkUrl = new URL(link.getAttribute("href"), window.location.href);
  const linkPage = linkUrl.pathname.split("/").pop() || "index.html";
  const samePage = linkPage === currentPage;
  const isRedesignPage = currentPage === "app-redesign-studies.html" && link.hash === "#studies";
  const isPortfolioPage = currentPage === "index.html" && linkPage === "index.html" && !link.hash;

  if (isRedesignPage || isPortfolioPage || (samePage && link.hash && window.location.hash === link.hash)) {
    link.classList.add("is-active");
    link.setAttribute("aria-current", "page");
  }
});

const revealItems = document.querySelectorAll(
  ".section-heading, .flow-card, .project-card, .concept-card, .comparison-grid article, .case-study, .wireframe-showcase, .wireframe-card, .motion-card, .app-study-card, .source-grid a, .research-card, .skills-grid > div, .timeline li, .contact-section"
);

revealItems.forEach((item, index) => {
  item.classList.add("reveal");
  item.style.setProperty("--reveal-index", index % 8);
});

if (!("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
} else {
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { rootMargin: "0px 0px -12% 0px", threshold: 0.12 }
);

revealItems.forEach((item) => revealObserver.observe(item));
}

const caseDetails = {
  dashboard: {
    eyebrow: "Case Study 01 / SaaS dashboard",
    title: "Scheduling, approval, publishing, and analytics in one product workflow.",
    summary: "This study explains how a content operations product can reduce tab switching and make daily work easier for marketing teams. The redesign direction organizes the product around user intent: plan the calendar, create content, preview channels, request approval, publish, and review performance.",
    tags: ["Product strategy", "Dashboard UX", "Workflow design", "Analytics"],
    sections: [
      ["User problem", "Teams lose time when planning, creative review, publishing, and reporting live in separate tools. The user needs a command center that makes ownership, status, and next action visible without turning the interface into a wall of charts."],
      ["Design decision", "I would place the content calendar, approvals, post preview, campaign status, and performance summary in a connected workspace. The first screen should answer what is late, what is ready, what needs approval, and what is performing."],
      ["Key flows", "Calendar planning, post creation, brand approval, multi-channel preview, publish scheduling, campaign report, and exportable client summary."],
      ["Interaction details", "Use status chips, drag scheduling, compact preview panels, inline comments, version states, approval locks, and empty states that explain what the user should do next."],
      ["Success measures", "Reduced time to publish, fewer missed approvals, higher scheduled-post completion, faster client review, and less support around where to find campaign results."],
      ["Handoff thinking", "The design should include component states for draft, pending, approved, failed, published, and archived content so developers can build reliable workflow logic instead of only static screens."]
    ]
  },
  marketplace: {
    eyebrow: "Case Study 02 / Marketplace booking",
    title: "A booking wizard that builds confidence before checkout.",
    summary: "This study turns car rental discovery into a clear decision path. The product needs to help renters compare availability, price, pickup options, delivery, vehicle fit, and rules before they commit.",
    tags: ["Marketplace UX", "Search filters", "Booking flow", "Trust"],
    sections: [
      ["User problem", "Renters often compare vehicles across price, location, seat count, transmission, insurance, and availability. If key information appears too late, the user abandons or contacts support."],
      ["Design decision", "Start with the constraints that decide availability, then show a comparison-ready results view. The checkout should make pickup, deposit, mileage, cancellation, and delivery cost visible before payment."],
      ["Key flows", "Search, filter, compare, inspect vehicle, choose pickup or delivery, review charges, confirm booking, and receive support-ready confirmation."],
      ["Interaction details", "Use sticky pricing, map and list synchronization, compact vehicle cards, rule highlights, unavailable-state explanations, and a one-page confirmation review."],
      ["Success measures", "Improved booking completion, fewer calls about hidden fees, better filter engagement, lower cancellation caused by rule mismatch, and stronger owner listing quality."],
      ["Handoff thinking", "The design should separate renter and owner tasks. Owners need listing quality, calendar blocking, payout visibility, and damage report flows, while renters need quick confidence."]
    ]
  },
  education: {
    eyebrow: "Case Study 03 / Education ecosystem",
    title: "A connected learning system across website, portal, shop, and app.",
    summary: "This case study shows how education products can connect public course discovery with student learning tasks. The experience should support browsing, buying, logging in, studying, practicing, and tracking progress.",
    tags: ["Education UX", "Student portal", "Mobile learning", "Content IA"],
    sections: [
      ["User problem", "Students move between marketing pages, login portals, videos, tests, books, and mobile lessons. If the structure is inconsistent, students forget where to continue and administrators struggle to support them."],
      ["Design decision", "Separate public marketing from student productivity, but keep course taxonomy, educator credibility, pricing, materials, and progress language consistent across every screen."],
      ["Key flows", "Course discovery, course detail, publication shop, login, enrolled dashboard, video lesson, mock test, weak-topic review, and mobile continuation."],
      ["Interaction details", "Use lesson cards, progress bars, next-best lesson prompts, test score breakdowns, purchase states, and clear unlocked versus locked content states."],
      ["Success measures", "More course inquiries, higher lesson continuation, fewer login-support issues, better mock-test completion, and easier admin content management."],
      ["Handoff thinking", "The design system should define reusable course cards, educator cards, progress components, locked states, payment states, and student dashboard modules."]
    ]
  },
  verification: {
    eyebrow: "Case Study 04 / Enterprise verification",
    title: "A scan-first product that connects consumer trust with enterprise investigation.",
    summary: "This outsourced product study focuses on requirement interpretation and interface planning. The product challenge is to make one scan simple for users while giving enterprise teams meaningful signals behind the scenes.",
    tags: ["Requirement mapping", "Enterprise UX", "Scan flow", "Risk signals"],
    sections: [
      ["User problem", "Consumers need a fast answer after scanning a product, while enterprise teams need location, attempt, packaging, and anomaly signals to investigate counterfeiting risk."],
      ["Design decision", "Keep the mobile scan result extremely clear, then route complex evidence into an enterprise console with risk severity, repeat scan patterns, regional activity, and partner notes."],
      ["Key flows", "Scan code, show authenticity result, explain next action, capture suspicious signal, review enterprise dashboard, filter regions, and escalate investigation."],
      ["Interaction details", "Use a visible scan frame, strong result state, short explanation, support fallback, alert boards, evidence cards, and role-based access for enterprise users."],
      ["Success measures", "Higher successful scan completion, lower confusion after result, faster suspicious pattern discovery, and clearer handoff between field teams and brand teams."],
      ["Handoff thinking", "Because this is outsourced and confidentiality-aware, the portfolio presents product thinking and UI planning only, not restricted implementation details or proprietary claims."]
    ]
  },
  finance: {
    eyebrow: "Case Study 05 / Finance form",
    title: "A finance application that explains progress, trust, and next steps.",
    summary: "Finance and auto-lead products need careful UX because users are sharing sensitive information. The best design reduces anxiety by explaining why each question is asked and what happens after submission.",
    tags: ["Fintech UX", "Form design", "Trust copy", "Lead quality"],
    sections: [
      ["User problem", "Long finance forms feel risky when users do not know eligibility, document needs, privacy expectations, or when they will hear back."],
      ["Design decision", "Use progressive disclosure with a visible stepper, plain-language help, save state, consent clarity, document checklist, and review screen before submission."],
      ["Key flows", "Prequalification, vehicle or loan context, identity, employment, income, document upload, consent, review, submission, and advisor follow-up."],
      ["Interaction details", "Use inline validation, reason-for-question hints, masked sensitive fields, document status, eligibility guidance, and confirmation with next contact window."],
      ["Success measures", "Higher form completion, better lead quality, fewer incomplete applications, lower support around required documents, and improved user trust."],
      ["Handoff thinking", "The developer handoff should define validation rules, error messages, sensitive-field behavior, upload states, partial save logic, and consent logging."]
    ]
  },
  health: {
    eyebrow: "Case Study 06 / Health care flow",
    title: "A triage-first appointment experience for patients and clinics.",
    summary: "Health care products should not make users decode internal operations. This study places urgency, symptoms, provider fit, availability, and preparation tasks at the front of the journey.",
    tags: ["Health care UX", "Triage logic", "Accessibility", "Appointment flow"],
    sections: [
      ["User problem", "Patients need care quickly, but many portals begin with account or administrative steps. Clinics also need enough context to route the request correctly."],
      ["Design decision", "Start with reason for visit and urgency, then guide users to provider type, location, available slots, preparation tasks, and follow-up reminders."],
      ["Key flows", "Reason for visit, symptom detail, urgency flag, provider selection, appointment slot, intake documents, preparation checklist, and follow-up reminders."],
      ["Interaction details", "Use plain-language questions, accessible controls, visible privacy reassurance, emergency warnings, readable appointment cards, and post-booking task lists."],
      ["Success measures", "Faster appointment completion, fewer wrong-provider bookings, better clinic preparedness, lower patient anxiety, and improved follow-up adherence."],
      ["Handoff thinking", "The product needs careful states for urgency routing, no-availability recovery, accessibility, privacy messaging, and clinic-side notes."]
    ]
  },
  uber: {
    eyebrow: "Redesign Study / Uber",
    title: "Make subscription value, consent, and cancellation impossible to misunderstand.",
    summary: "This conceptual redesign responds to public concerns around membership signup clarity, billing consent, savings claims, and cancellation friction. The improved flow should make the financial decision visible before the user commits.",
    tags: ["Subscription UX", "Consent", "Trust", "Cancellation"],
    sections: [
      ["User problem", "Subscription prompts can feel high pressure when billing timing, actual savings, trial terms, and cancellation steps are not clear at the decision moment."],
      ["Design decision", "Move subscription education out of checkout pressure. Show cost, next billing date, real savings, and cancellation access before signup."],
      ["Key flows", "Membership offer, savings preview, consent confirmation, active membership dashboard, cancellation preview, and receipt state."],
      ["Interaction details", "Use a billing timeline, readable terms, confirmation checkbox, one-screen cancellation route, and a receipt-style membership summary."],
      ["Success measures", "Lower complaint rate, fewer accidental renewals, higher retained trust, and better subscription comprehension."],
      ["Handoff thinking", "Every recurring charge should have explicit copy, timestamp, next charge, reminder, and cancellation path states."]
    ]
  },
  airbnb: {
    eyebrow: "Redesign Study / Airbnb",
    title: "Make total cost, rules, checkout work, and trust visible during comparison.",
    summary: "This concept improves travel marketplace transparency by showing the real stay cost and guest obligations before the user becomes emotionally attached to a listing.",
    tags: ["Marketplace", "Price clarity", "Rules", "Comparison"],
    sections: [
      ["User problem", "Users compare listings emotionally, then discover fees, cleaning tasks, cancellation terms, or rules late in checkout."],
      ["Design decision", "Treat total price, house rules, cleaning expectations, cancellation, and host reliability as comparison data in search results."],
      ["Key flows", "Search results, price breakdown, rules preview, host trust, checkout tasks, booking review, and post-booking preparation."],
      ["Interaction details", "Use true-cost cards, rule intensity flags, checkout task previews, cancellation labels, and trust indicators."],
      ["Success measures", "Fewer booking surprises, lower cancellation from rule mismatch, stronger search-to-booking confidence, and better host quality signals."],
      ["Handoff thinking", "The search card component should support transparent fee, rule, and trust variants instead of one generic listing card."]
    ]
  },
  spotify: {
    eyebrow: "Redesign Study / Spotify",
    title: "Give listeners clear control over shuffle, discovery, repeats, and sponsored recommendations.",
    summary: "This concept makes listening modes explicit. Instead of ambiguous icons, users choose how adventurous or controlled the current session should be.",
    tags: ["Personalization", "Audio UX", "User control", "Premium experience"],
    sections: [
      ["User problem", "Listeners can feel that shuffle, smart recommendations, repeat behavior, and sponsored suggestions are happening without clear control."],
      ["Design decision", "Replace hidden mode behavior with named listening modes: playlist only, fewer repeats, discover similar, and sponsored recommendation controls."],
      ["Key flows", "Choose session mode, inspect why a track played, reduce repeats, manage recommendations, and save preferred listening behavior."],
      ["Interaction details", "Use mode chips, reason labels, history controls, sponsored labels, and reversible preference states."],
      ["Success measures", "Higher listening satisfaction, lower skip frustration, better trust in recommendations, and fewer complaints about unwanted suggestions."],
      ["Handoff thinking", "Recommendation states should be visible, reversible, and measurable without overloading the player."]
    ]
  },
  amazon: {
    eyebrow: "Redesign Study / Amazon",
    title: "Reduce sponsored-content fatigue and make Prime value easier to inspect.",
    summary: "This conceptual study focuses on clearer shopping trust, ad separation, seller quality, Prime value, and refund confidence across commerce and media surfaces.",
    tags: ["Commerce UX", "Trust filters", "Ad clarity", "Prime value"],
    sections: [
      ["User problem", "Dense sponsored placements, seller trust uncertainty, app complexity, video ads, and unclear Prime value can make the product feel noisy."],
      ["Design decision", "Create a trusted buying mode, clearer sponsored separation, seller quality filters, return confidence labels, and a Prime value dashboard."],
      ["Key flows", "Search, filter by trust, compare seller quality, inspect Prime benefit, manage media ad settings, and track refund status."],
      ["Interaction details", "Use ad-density controls, verified seller badges, easy-return filters, benefit usage cards, and clearer refund milestones."],
      ["Success measures", "Better trust in search results, lower ad fatigue, higher Prime value understanding, and fewer refund-status support needs."],
      ["Handoff thinking", "Commerce surfaces should separate paid placement, seller quality, fulfillment, return policy, and subscription value as distinct data layers."]
    ]
  },
  duolingo: {
    eyebrow: "Redesign Study / Duolingo",
    title: "Balance habit energy with deeper learning progress and calmer motivation controls.",
    summary: "This concept keeps the product engaging while giving learners more control over intensity, hearts, mistake recovery, grammar clarity, and true mastery.",
    tags: ["Learning UX", "Motivation", "Progress systems", "Personalization"],
    sections: [
      ["User problem", "Gamification can motivate, but learners may feel pushed by streaks, hearts, visual intensity, or XP goals that do not always reflect understanding."],
      ["Design decision", "Add a learning depth layer beside streaks. Show grammar recovery, weak-topic plans, mistake review, and motivation intensity controls."],
      ["Key flows", "Daily lesson, mistake review, weekly weak-topic plan, grammar recovery, mastery view, and motivation style settings."],
      ["Interaction details", "Use mastery cards, calm mode, mistake clusters, practice paths, confidence indicators, and opt-in high-energy celebration states."],
      ["Success measures", "Higher lesson completion with less frustration, stronger practice return, clearer learning progress, and better retention for serious learners."],
      ["Handoff thinking", "Motivation settings should be product-level preferences with measurable impact on retention, completion, and learner satisfaction."]
    ]
  }
};

const modal = document.querySelector("#case-detail-modal");
const modalContent = modal?.querySelector(".case-modal-content");
const closeControls = modal?.querySelectorAll("[data-modal-close]");
let lastFocusedCaseButton = null;

const renderCaseDetail = (detail) => `
  <div class="case-detail-hero">
    <div>
      <p class="eyebrow">${detail.eyebrow}</p>
      <h2 id="case-modal-title">${detail.title}</h2>
      <p>${detail.summary}</p>
      <div class="case-detail-meta">${detail.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
    </div>
    <div class="case-detail-visual">
      <div class="detail-device">
        <aside><span></span><span></span><span></span><span></span></aside>
        <main><span></span><span></span><span></span></main>
      </div>
      <div class="detail-board"><span></span><span></span><span></span></div>
      <div class="detail-phone"><span></span><i></i><span></span><span></span></div>
      <div class="detail-cursor"></div>
    </div>
  </div>
  <div class="case-detail-grid">
    ${detail.sections.map(([heading, text], index) => `
      <section class="case-detail-section ${index === 1 || index === 5 ? "case-detail-long" : ""}">
        <strong>${String(index + 1).padStart(2, "0")}</strong>
        <h3>${heading}</h3>
        <p>${text}</p>
      </section>
    `).join("")}
  </div>
`;

const openCaseModal = (caseId, trigger) => {
  const detail = caseDetails[caseId];
  if (!modal || !modalContent || !detail) return;
  lastFocusedCaseButton = trigger;
  modalContent.innerHTML = renderCaseDetail(detail);
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modal.querySelector(".case-modal-close")?.focus();
};

const closeCaseModal = () => {
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  lastFocusedCaseButton?.focus();
};

document.querySelectorAll("[data-case-modal]").forEach((button) => {
  button.addEventListener("click", () => openCaseModal(button.dataset.caseModal, button));
});

closeControls?.forEach((control) => {
  control.addEventListener("click", closeCaseModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal?.classList.contains("is-open")) {
    closeCaseModal();
  }
});
