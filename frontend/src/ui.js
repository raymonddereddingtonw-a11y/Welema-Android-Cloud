export function metric(label,value,note="",span="span-3") {
  return `<article class="metric ${span}">
    <div class="metric-label">${label}</div>
    <div class="metric-value">${value}</div>
    <div class="metric-note">${note}</div>
  </article>`;
}

export function panel(title,content,span="span-6") {
  return `<section class="panel ${span}"><h2>${title}</h2>${content}</section>`;
}

export function infoRow(label,value) {
  return `<div class="info-row"><span>${label}</span><strong>${value}</strong></div>`;
}

export function emptyNote(message) {
  return `<div class="empty-note">${message}</div>`;
}
