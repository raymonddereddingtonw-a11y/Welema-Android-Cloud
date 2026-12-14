export async function getStatus() {
 const response = await fetch("/api/status", {
  cache: "no-store"
 });

 if (!response.ok) {
  throw new Error("API indisponível");
 }

 return await response.json();
}

export async function getHealth() {
 const response = await fetch("/health", {
  cache: "no-store"
 });

 if (!response.ok) {
  throw new Error("Servidor indisponível");
 }

 return await response.json();
}
