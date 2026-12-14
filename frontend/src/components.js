export function statusBadge(label,state="neutral") {
  return `<span class="state-pill ${state}">${label}</span>`;
}

export function subnav(items=[]) {
  return `<nav class="subnav" aria-label="Navegação do setor">
    ${items.map(item=>`
      <button class="subnav-link" data-page="${item.page}">
        ${item.label}
      </button>
    `).join("")}
  </nav>`;
}

export function dataTable(headers=[],rows=[]) {
  return `<div class="data-table-wrap">
    <table class="data-table">
      <thead><tr>${headers.map(h=>`<th>${h}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(row=>`
        <tr>${row.map(cell=>`<td>${cell}</td>`).join("")}</tr>
      `).join("")}</tbody>
    </table>
  </div>`;
}

export function notice(title,message,type="warning") {
  return `<div class="toast ${type}">
    <strong>${title}</strong>
    <div>${message}</div>
  </div>`;
}

export function sectionTitle(title,description="") {
  return `<div class="section-header">
    <h2>${title}</h2>
    ${description?`<p>${description}</p>`:""}
  </div>`;
}
