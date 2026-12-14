export function initSubsectionTabs(root = document) {
  root.querySelectorAll("[data-wm-tabs]").forEach(group => {
    if (group.dataset.wmTabsReady) return;
    group.dataset.wmTabsReady = "true";

    const buttons = [...group.querySelectorAll("[data-wm-tab]")];
    const panels = [...group.querySelectorAll("[data-wm-tab-panel]")];
    if (!buttons.length || !panels.length) return;

    function activate(name, moveFocus = false) {
      buttons.forEach(button => {
        const active = button.dataset.wmTab === name;
        button.setAttribute("aria-selected", String(active));
        button.tabIndex = active ? 0 : -1;
        if (active && moveFocus) button.focus();
      });

      panels.forEach(panel => {
        const active = panel.dataset.wmTabPanel === name;
        panel.hidden = !active;
      });
    }

    buttons.forEach((button, index) => {
      button.setAttribute("role", "tab");
      button.setAttribute("aria-selected", "false");
      button.tabIndex = -1;
      button.addEventListener("click", () => activate(button.dataset.wmTab));

      button.addEventListener("keydown", event => {
        if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
        event.preventDefault();

        let next = index;
        if (event.key === "ArrowRight") next = (index + 1) % buttons.length;
        if (event.key === "ArrowLeft") next = (index - 1 + buttons.length) % buttons.length;
        if (event.key === "Home") next = 0;
        if (event.key === "End") next = buttons.length - 1;

        activate(buttons[next].dataset.wmTab, true);
      });
    });

    panels.forEach(panel => {
      panel.setAttribute("role", "tabpanel");
    });

    const initial = buttons.find(button => button.dataset.wmTab === group.dataset.wmDefault)
      || buttons[0];
    activate(initial.dataset.wmTab);
  });
}
