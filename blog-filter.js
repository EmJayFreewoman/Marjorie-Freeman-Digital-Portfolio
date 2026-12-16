/* ============================================================
   Blog filter: two levels, category → topic.

   The taxonomy (what you can filter by) lives in one place below.
   To rename a label, change it here. Posts reference the ids,
   so a label change never requires editing the posts.

   A topic can sit under more than one category
   (for example, "Process & Workflow Design").
   ============================================================ */

const TOPICS = {
  "brand-voice":           "Brand Voice & Editorial Style",
  "thought-leadership":    "Thought Leadership",
  "timely-content":        "Timely & Trending Content",
  "martech-stack":         "MarTech Stack",
  "workflow-design":       "Process & Workflow Design",
  "reporting":             "Reporting & Dashboards",
  "kpis":                  "KPIs & Measurement",
  "stakeholder-alignment": "Stakeholder Alignment",
  "cms-web-publishing":    "CMS & Web Publishing",
  "web-fundamentals":      "Web Development Fundamentals",
  "generative-ai":         "Generative AI & LLMs",
  "ai-governance":         "AI Governance",
  "ai-assisted-workflows": "AI-Assisted Workflows",
};

const CATEGORIES = {
  "content-strategy": {
    label: "Content Strategy",
    topics: ["brand-voice", "thought-leadership", "timely-content"],
  },
  "marketing-operations": {
    label: "Marketing Operations",
    topics: ["martech-stack", "workflow-design"],
  },
  "data-analytics": {
    label: "Data Analytics",
    topics: ["reporting", "kpis"],
  },
  "program-management": {
    label: "Cross-Functional Program Management",
    topics: ["workflow-design", "stakeholder-alignment"],
  },
  "martech-cms": {
    label: "Marketing Technology & CMS",
    topics: ["cms-web-publishing", "web-fundamentals"],
  },
  "ai-content-intelligence": {
    label: "AI & Content Intelligence",
    topics: ["generative-ai", "ai-governance", "ai-assisted-workflows"],
  },
};

/* ---------- Everything below runs the filter. ---------- */

const categoryRow = document.getElementById("category-filters");
const topicRow = document.getElementById("topic-filters");
const status = document.getElementById("filter-status");
const posts = Array.from(document.querySelectorAll("#post-list .post"));

// What's currently selected. null = "All".
let activeCategory = null;
let activeTopic = null;

// Turns a post's space-separated attribute into a list of ids.
function idsOf(post, attribute) {
  return (post.dataset[attribute] || "").split(" ").filter(Boolean);
}

function makeButton(label, isPressed, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "filter-btn";
  button.textContent = label;
  button.setAttribute("aria-pressed", String(isPressed));
  button.addEventListener("click", onClick);
  return button;
}

function renderCategoryButtons() {
  categoryRow.replaceChildren(
    makeButton("All", activeCategory === null, () => selectCategory(null)),
    ...Object.entries(CATEGORIES).map(([id, category]) =>
      makeButton(category.label, activeCategory === id, () => selectCategory(id))
    )
  );
}

function renderTopicButtons() {
  if (activeCategory === null) {
    topicRow.hidden = true;
    topicRow.replaceChildren();
    return;
  }
  topicRow.hidden = false;
  topicRow.replaceChildren(
    makeButton("All topics", activeTopic === null, () => selectTopic(null)),
    ...CATEGORIES[activeCategory].topics.map((id) =>
      makeButton(TOPICS[id], activeTopic === id, () => selectTopic(id))
    )
  );
}

function applyFilter() {
  let shown = 0;
  posts.forEach((post) => {
    const inCategory = activeCategory === null || idsOf(post, "categories").includes(activeCategory);
    const hasTopic = activeTopic === null || idsOf(post, "topics").includes(activeTopic);
    post.hidden = !(inCategory && hasTopic);
    if (!post.hidden) shown++;
  });

  if (shown === 0) {
    status.textContent = "No posts here yet. Check back soon.";
  } else {
    status.textContent = `Showing ${shown} of ${posts.length} posts`;
  }
}

function selectCategory(id) {
  activeCategory = id;
  activeTopic = null; // a new category starts with all of its topics
  // Keep the choice in the address bar, so a pillar page can link to e.g. blog.html#content-strategy
  history.replaceState(null, "", id ? `#${id}` : location.pathname);
  update();
}

function selectTopic(id) {
  activeTopic = id;
  update();
}

function update() {
  renderCategoryButtons();
  renderTopicButtons();
  applyFilter();
}

// Start from the category in the address bar, if there is one,
// and follow it if it changes (for example, the browser's Back button).
function readCategoryFromAddress() {
  const fromHash = location.hash.slice(1);
  activeCategory = CATEGORIES[fromHash] ? fromHash : null;
  activeTopic = null;
  update();
}

window.addEventListener("hashchange", readCategoryFromAddress);
readCategoryFromAddress();
