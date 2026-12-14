function compareValues(a, b, direction) {
  const left = String(a ?? "").trim();
  const right = String(b ?? "").trim();

  const leftNumber = Number(left.replace(",", "."));
  const rightNumber = Number(right.replace(",", "."));

  const numeric = left !== "" && right !== "" &&
    Number.isFinite(leftNumber) && Number.isFinite(rightNumber);

  const result = numeric
    ? leftNumber - rightNumber
    : left.localeCompare(right, undefined, { numeric: true, sensitivity: "base" });

  return direction === "desc" ? -result : result;
}

export function initSortableTables(root = document) {
  root.querySelectorAll("table[data-wm-sortable]").forEach(table => {
    if (table.dataset.wmSortableReady) return;
    table.dataset.wmSortableReady = "true";

    const body = table.tBodies[0];
    if (!body) return;

    table.querySelectorAll("th[data-sort-column]").forEach((heading, index) => {
      heading.tabIndex = 0;
      heading.setAttribute("role", "button");
      heading.setAttribute("aria-sort", "none");

      function sort() {
        const current = heading.dataset.sortDirection === "asc" ? "desc" : "asc";
        table.querySelectorAll("th[data-sort-column]").forEach(item => {
          item.dataset.sortDirection = "";
          item.setAttribute("aria-sort", "none");
        });

        heading.dataset.sortDirection = current;
        heading.setAttribute("aria-sort", current === "asc" ? "ascending" : "descending");

        const rows = [...body.rows];
        rows.sort((rowA, rowB) => {
          const cellA = rowA.cells[index];
          const cellB = rowB.cells[index];
          return compareValues(cellA?.dataset.sortValue ?? cellA?.textContent,
            cellB?.dataset.sortValue ?? cellB?.textContent, current);
        });
        rows.forEach(row => body.append(row));
      }

      heading.addEventListener("click", sort);
      heading.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          sort();
        }
      });
    });
  });
}
