const preguntas = document.querySelector(".preguntas");

document.querySelectorAll(".js-preguntas").forEach((enlace) => {
  enlace.addEventListener("click", (e) => {
    e.preventDefault();
    preguntas.showModal();
  });
});

preguntas.addEventListener("click", (e) => {
  // un clic sobre el propio dialog es un clic fuera del panel
  const caja = preguntas.getBoundingClientRect();
  const afuera = e.clientX < caja.left || e.clientX > caja.right || e.clientY < caja.top || e.clientY > caja.bottom;
  if (e.target === preguntas && afuera) preguntas.close();
});
preguntas.querySelector(".preguntas__cerrar").addEventListener("click", () => preguntas.close());
