// ============================
// COURSE CONFIG (SWAP-AND-GO)
// ============================
const course_config = {
  course_title: "Mission & Relationships",
  eyebrow: "COURSE",
  course_subtitle: "Get your life together by finding your mission and building a relationship that lasts.",

  bullets: [
    "Identify what you were put on this Earth to do",
    "Learn how to execute your mission daily",
    "Build and maintain relationships from a place of strength and confidence"
  ],

  meta_hours: "2.5+",
  meta_lessons: "25",

  price: "$50",
  price_note: "one-time purchase",

  guarantee_note: "7-day no-BS refund policy.",
  refund_text: "Yes. 7 days. If it’s not for you, request a refund.",

  trust_text: "Built by Success and Brawn. No hype. Just results and standards.",

  details: [
    "Instant access after purchase",
    "Watch on phone, tablet, or desktop",
    "High Quality HD Video"
  ],

  features: [
    "How to build a life that doesn’t orbit other people’s emotions, approval, or chaos.",
    "How attraction, respect, and connection actually work long-term — not what sounds nice on podcasts.",
    "How to show up grounded, decisive, and calm — without performing, posturing, or chasing validation.",
    "How to set standards that don’t require explaining, negotiating, or arguing."
  ],

  // put your Teachable checkout link here
  buy_url: "https://susscessandbrawn.teachable.com/l/pdp/mission-relationships-build-your-life-first-let-relationships-follow",

  hero_image: "img/mission-relationship-thumbnail.webp",

  for_list: [
    "you’re tired of feeling lost in life",
    "you are hungry for success but have no idea where to start",
    "you want a long lasting relationship with the woman of your dreams"
  ],

  for_list_2: [
    "You want your life to stop feeling scattered and reaction-based.",
    "You’re done letting relationships derail your focus and momentum.",
    "You want clarity, direction, and standards you can actually live by."
  ],

  not_for_list: [
    "You want validation, attention, or “quick fixes” for deeper issues.",
    "You’re looking for manipulation tactics or dating gimmicks.",
    "You aren’t ready to put your mission ahead of comfort."
  ],

  final_title: "Stop consuming. Start building.",
  final_subtitle: "You don’t need more information. You need a plan and standards.",
  final_note: "Instant access • lifetime access • start today",

  footer_note: "No fluff. No hype. Just execution.",
  footer_links: {
    terms: "https://successandbrawn.com/terms-of-service/",
    privacy: "https://successandbrawn.com/privacy-policy//",
    contact: "https://successandbrawn.com/contact/"
  }
};

// ============================
// DOM HELPERS
// ============================
function set_text(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function set_href(id, value) {
  const el = document.getElementById(id);
  if (el) el.setAttribute("href", value);
}

function set_src(id, value) {
  const el = document.getElementById(id);
  if (el) el.setAttribute("src", value);
}

function set_list(id, items) {
  const el = document.getElementById(id);
  if (!el || !Array.isArray(items)) return;
  el.innerHTML = "";
  items.forEach(function (item) {
    const li = document.createElement("li");
    li.textContent = item;
    el.appendChild(li);
  });
}

// ============================
// APPLY CONFIG
// ============================
(function apply_config() {
  // title
  document.title = course_config.course_title + " | Success & Brawn";

  set_text("course_title", course_config.course_title);
  set_text("eyebrow", course_config.eyebrow);
  set_text("course_subtitle", course_config.course_subtitle);

  set_text("bullet_1", course_config.bullets[0] || "");
  set_text("bullet_2", course_config.bullets[1] || "");
  set_text("bullet_3", course_config.bullets[2] || "");

  set_text("meta_hours", course_config.meta_hours);
  set_text("meta_lessons", course_config.meta_lessons);

  set_text("price", course_config.price);
  set_text("price_note", course_config.price_note);

  set_text("mobile_price", course_config.price);
  set_text("mobile_price_note", course_config.price_note);

  set_text("guarantee_note", course_config.guarantee_note);
  set_text("refund_text", course_config.refund_text);
  set_text("trust_text", course_config.trust_text);

  set_text("detail_1", course_config.details[0] || "");
  set_text("detail_2", course_config.details[1] || "");
  set_text("detail_3", course_config.details[2] || "");

  set_text("feature_1", course_config.features[0] || "");
  set_text("feature_2", course_config.features[1] || "");
  set_text("feature_3", course_config.features[2] || "");
  set_text("feature_4", course_config.features[3] || "");

  set_src("hero_image", course_config.hero_image);

  set_list("for_list", course_config.for_list);
  set_list("for_list_2", course_config.for_list_2);
  set_list("not_for_list", course_config.not_for_list);

  set_text("final_title", course_config.final_title);
  set_text("final_subtitle", course_config.final_subtitle);
  set_text("final_note", course_config.final_note);

  set_text("footer_note", course_config.footer_note);

  set_href("footer_terms", course_config.footer_links.terms);
  set_href("footer_privacy", course_config.footer_links.privacy);
  set_href("footer_contact", course_config.footer_links.contact);

  // CTAs
  const buy = course_config.buy_url;
  set_href("nav_buy_btn", buy);
  set_href("hero_buy_btn", buy);
  set_href("card_buy_btn", buy);
  set_href("mid_buy_btn", buy);
  set_href("final_buy_btn", buy);
  set_href("mobile_buy_btn", buy);

  // year
  set_text("year", String(new Date().getFullYear()));
})();

// ============================
// ACCORDION (CURRICULUM + FAQ)
// ============================
function wire_accordion(container_id) {
  const container = document.getElementById(container_id);
  if (!container) return;

  const items = container.querySelectorAll(".accordion-item");
  items.forEach(function (item) {
    const btn = item.querySelector(".accordion-btn");
    if (!btn) return;

    btn.addEventListener("click", function () {
      item.classList.toggle("is-open");
    });
  });
}

wire_accordion("accordion");
wire_accordion("faq_accordion");

// ============================
// MOBILE STICKY CTA SHOW/HIDE
// Show after user scrolls past hero
// ============================
(function sticky_cta_logic() {
  const sticky = document.getElementById("mobile-sticky-cta");
  const hero = document.querySelector(".hero");
  if (!sticky || !hero) return;

  function toggle_sticky() {
    const hero_bottom = hero.getBoundingClientRect().bottom;
    if (hero_bottom < 0) {
      sticky.style.display = "block";
    } else {
      sticky.style.display = "";
    }
  }

  document.addEventListener("scroll", toggle_sticky, { passive: true });
  toggle_sticky();
})();