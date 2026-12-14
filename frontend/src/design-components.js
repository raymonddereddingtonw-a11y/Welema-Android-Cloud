function createElement(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

export function createInfoCard(label, value, detail = "") {
  const card = createElement("article", "wm-info-card wm-surface");
  const heading = createElement("span", "wm-info-label", label);
  const main = createElement("strong", "wm-info-value", value);
  card.append(heading, main);

  if (detail) {
    card.append(createElement("span", "wm-info-detail", detail));
  }
  return card;
}

export function createSectionHeading(title, subtitle = "") {
  const section = createElement("header", "wm-section-heading");
  section.append(createElement("h2", "", title));

  if (subtitle) {
    section.append(createElement("p", "wm-muted", subtitle));
  }
  return section;
}

export function createStatusIndicator(label, state = "pending") {
  const allowed = ["online", "offline", "pending", "warning"];
  const safeState = allowed.includes(String(state).toLowerCase())
    ? String(state).toLowerCase()
    : "pending";

  const indicator = createElement("span", `wm-status-indicator ${safeState}`);
  indicator.append(createElement("span", "wm-status-dot"));
  indicator.append(createElement("span", "", label));
  indicator.setAttribute("role", "status");
  return indicator;
}

export function createEmptyState(title, description) {
  const box = createElement("div", "wm-empty-state");
  box.append(
    createElement("strong", "", title),
    createElement("p", "", description)
  );
  return box;
}
