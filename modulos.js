const header = document.querySelector("header");
const nav = document.querySelector("#nav");
const footer = document.querySelector(".footer");

if (header) {
  header.innerHTML = `
    <h1>Mundo Esponja</h1>
    <p>Las mejores esponjas para tu cocina, baño y auto</p>
  `;
}

if (nav) {
  nav.innerHTML = `
    <ul>
      <li><a href="index.html">Inicio</a></li>
      <li><a href="nosotros.html">Nosotros</a></li>
      <li><a href="contacto.html">Contacto</a></li>
    </ul>
  `;
}

if (footer) {
  footer.innerHTML = `
    <p>&copy; 2026 Mundo Esponja - Limpieza simple y efectiva</p>
  `;
}
