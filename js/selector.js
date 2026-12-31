// Solo para elegir versión: quitar antes de pasar a main.
const versiones = [
  ["index.html", "Actual"],
  ["autoagenda.html", "Nueva"],
  ["corta.html", "Corta"],
];
// Cloudflare sirve las páginas sin ".html"
const actual = location.pathname.split("/").pop().replace(".html", "") || "index";
const barra = document.createElement("nav");
barra.setAttribute("aria-label", "Elegir versión");
barra.style.cssText = "position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:100;display:flex;gap:4px;padding:4px;border-radius:999px;background:#fff;box-shadow:0 6px 24px rgba(0,0,0,.25);white-space:nowrap";

versiones.forEach(([archivo, nombre]) => {
  const enlace = document.createElement("a");
  const elegida = archivo === `${actual}.html`;
  enlace.href = archivo;
  enlace.textContent = nombre;
  if (elegida) enlace.setAttribute("aria-current", "page");
  enlace.style.cssText = `padding:8px 14px;border-radius:999px;text-decoration:none;font-size:.9rem;font-weight:600;${elegida ? "background:#0f3d46;color:#fff" : "color:#0f3d46"}`;
  barra.append(enlace);
});
document.body.append(barra);
