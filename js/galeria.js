const modal = document.querySelector(".fotos");
const carril = modal.querySelector(".fotos__carril");
const fotos = [...carril.querySelectorAll("img")];

function abrir(indice) {
  modal.showModal();
  carril.scrollTo({ left: indice * carril.clientWidth, behavior: "instant" });
}

const mover = (paso) => carril.scrollBy({ left: paso * carril.clientWidth, behavior: "smooth" });

document.querySelector(".ver-fotos button").addEventListener("click", () => abrir(0));
document.querySelectorAll(".tarjeta img").forEach((img) => {
  img.addEventListener("click", () => abrir(fotos.findIndex((f) => f.src === img.src)));
});

modal.querySelector(".fotos__cerrar").addEventListener("click", () => modal.close());
modal.querySelector(".fotos__flecha--antes").addEventListener("click", () => mover(-1));
modal.querySelector(".fotos__flecha--despues").addEventListener("click", () => mover(1));
modal.addEventListener("keydown", (e) => {
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  e.preventDefault();
  mover(e.key === "ArrowLeft" ? -1 : 1);
});
