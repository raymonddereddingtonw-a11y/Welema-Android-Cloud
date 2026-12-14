import { initSortableTables } from "./table-enhancements.js";
import { initSubsectionTabs } from "./subsection-tabs.js";

let observer = null;
let scheduled = false;

function enhance(root = document) {
  initSubsectionTabs(root);
  initSortableTables(root);
}

export function initInterfaceObserver() {
  if (typeof document === "undefined" || observer) return;

  enhance(document);

  observer = new MutationObserver(records => {
    const hasNewContent = records.some(record =>
      [...record.addedNodes].some(node =>
        node.nodeType === Node.ELEMENT_NODE
      )
    );

    if (!hasNewContent || scheduled) return;
    scheduled = true;

    requestAnimationFrame(() => {
      scheduled = false;
      enhance(document);
    });
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
}
