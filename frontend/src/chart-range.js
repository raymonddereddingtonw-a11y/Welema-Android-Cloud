const ranges = [
  { id: "1h", label: "1 HORA", duration: 60 * 60 * 1000 },
  { id: "24h", label: "24 HORAS", duration: 24 * 60 * 60 * 1000 },
  { id: "7d", label: "7 DIAS", duration: 7 * 24 * 60 * 60 * 1000 },
  { id: "30d", label: "30 DIAS", duration: 30 * 24 * 60 * 60 * 1000 },
  { id: "all", label: "TUDO", duration: Infinity }
];

export function filterChartRange(points, rangeId, now = Date.now()) {
  if (!Array.isArray(points)) return [];

  const range = ranges.find(item => item.id === rangeId) || ranges[0];
  if (range.duration === Infinity) return points.slice();

  const threshold = now - range.duration;
  return points.filter(point => {
    const timestamp = new Date(point.timestamp).getTime();
    return Number.isFinite(timestamp) && timestamp >= threshold && timestamp <= now;
  });
}

export function createChartRangeControls(container, points, onChange) {
  if (!container) return () => {};

  container.replaceChildren();
  const controls = document.createElement("div");
  controls.className = "wm-chart-range";
  controls.setAttribute("role", "group");
  controls.setAttribute("aria-label", "Intervalo do gráfico");

  let active = "24h";

  function select(rangeId) {
    active = rangeId;
    controls.querySelectorAll("button").forEach(button => {
      const selected = button.dataset.range === active;
      button.setAttribute("aria-pressed", String(selected));
    });
    if (typeof onChange === "function") {
      onChange(filterChartRange(points, active));
    }
  }

  ranges.forEach(range => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = range.label;
    button.dataset.range = range.id;
    button.addEventListener("click", () => select(range.id));
    controls.append(button);
  });

  container.append(controls);
  select(active);
  return select;
}
