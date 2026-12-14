let currentPage = location.hash.replace("#","") || "overview";

export function getPage() {
  return currentPage;
}

export function navigate(page) {
  currentPage = page;
  if (location.hash !== `#${page}`) history.pushState({page},"",`#${page}`);
  window.dispatchEvent(new Event("welema:navigate"));
}

window.addEventListener("popstate",()=>{
  currentPage = location.hash.replace("#","") || "overview";
  window.dispatchEvent(new Event("welema:navigate"));
});
