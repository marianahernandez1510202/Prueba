/* Íconos SVG reutilizables para las tarjetas */
const SVG_CLOCK = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`;
const SVG_CALENDAR = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`;
const SVG_PLAY = `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="5 3 19 12 5 21 5 3"/></svg>`;

/* ---- Estado de la aplicación ---- */
const state = {
  filtroActivo: "all",
  textoBusqueda: ""
};

/* ============================================================
   INICIALIZACIÓN
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  generarFiltros();
  renderizarTarjetas();
  inicializarBusqueda();
  inicializarModal();
  inicializarHamburger();
  inicializarBackToTop();
  actualizarStatHero();
});

/* ============================================================
   ESTADÍSTICAS DEL HERO
   ============================================================ */
function actualizarStatHero() {
  const el = document.getElementById("stat-cursos");
  if (el) el.textContent = capacitaciones.length;
}

/* ============================================================
   FILTROS DE CATEGORÍA
   ============================================================ */

/* Genera los botones de filtro a partir de las categorías únicas del array */
function generarFiltros() {
  const categorias   = [...new Set(capacitaciones.map(c => c.categoria))];
  const contenedor   = document.getElementById("filter-buttons");
  const btnTodos     = contenedor.querySelector('[data-filter="all"]');

  btnTodos.addEventListener("click", () => aplicarFiltro("all", btnTodos));

  categorias.forEach(cat => {
    const btn = document.createElement("button");
    btn.className        = "filter-btn";
    btn.dataset.filter   = cat;
    btn.textContent      = cat;
    btn.addEventListener("click", () => aplicarFiltro(cat, btn));
    contenedor.appendChild(btn);
  });
}

/* Actualiza el estado y re-renderiza al seleccionar un filtro */
function aplicarFiltro(filtro, btnClickeado) {
  state.filtroActivo = filtro;

  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btnClickeado.classList.add("active");

  renderizarTarjetas();
}

/* ============================================================
   BÚSQUEDA
   ============================================================ */
function inicializarBusqueda() {
  const input    = document.getElementById("search-input");
  const clearBtn = document.getElementById("search-clear");
  let   timeout;

  input.addEventListener("input", e => {
    clearTimeout(timeout);

    /* Debounce de 300 ms para no filtrar en cada tecla */
    timeout = setTimeout(() => {
      state.textoBusqueda = e.target.value.toLowerCase().trim();
      clearBtn.classList.toggle("hidden", state.textoBusqueda === "");
      renderizarTarjetas();
    }, 300);
  });

  clearBtn.addEventListener("click", () => {
    input.value = "";
    state.textoBusqueda = "";
    clearBtn.classList.add("hidden");
    renderizarTarjetas();
    input.focus();
  });
}

/* ============================================================
   FILTRADO DE DATOS
   ============================================================ */
function obtenerCursosFiltrados() {
  return capacitaciones.filter(curso => {
    const coincideCategoria =
      state.filtroActivo === "all" || curso.categoria === state.filtroActivo;

    const coincideBusqueda =
      !state.textoBusqueda ||
      curso.titulo.toLowerCase().includes(state.textoBusqueda)      ||
      curso.instructor.toLowerCase().includes(state.textoBusqueda)  ||
      curso.descripcion.toLowerCase().includes(state.textoBusqueda) ||
      curso.categoria.toLowerCase().includes(state.textoBusqueda);

    return coincideCategoria && coincideBusqueda;
  });
}

/* ============================================================
   RENDERIZADO DE TARJETAS
   ============================================================ */
function renderizarTarjetas() {
  const cursos      = obtenerCursosFiltrados();
  const grid        = document.getElementById("courses-grid");
  const contador    = document.getElementById("results-count");
  const estadoVacio = document.getElementById("empty-state");

  /* Limpiar grid */
  grid.innerHTML = "";

  if (cursos.length === 0) {
    estadoVacio.classList.remove("hidden");
    contador.innerHTML = `Mostrando <strong>0</strong> capacitaciones`;
    return;
  }

  estadoVacio.classList.add("hidden");

  const plural = cursos.length === 1 ? "capacitación" : "capacitaciones";
  contador.innerHTML = `Mostrando <strong>${cursos.length}</strong> ${plural}`;

  /* Crear y agregar cada tarjeta con su retardo de animación */
  cursos.forEach((curso, indice) => {
    const tarjeta = crearTarjeta(curso, indice);
    grid.appendChild(tarjeta);
  });
}

/* ============================================================
   CREACIÓN DE TARJETA
   ============================================================ */
function crearTarjeta(curso, indice) {
  const config   = categoriasConfig[curso.categoria] || { color: "#00d4b4", bg: "rgba(0,212,180,0.14)" };
  const iniciales = obtenerIniciales(curso.instructor);

  const article = document.createElement("article");
  article.className    = "card";
  article.style.animationDelay = `${indice * 0.07}s`;
  article.setAttribute("role", "listitem");

  article.innerHTML = `
    <!-- Contenido (izquierda) -->
    <div class="card__content">
      <p class="card__source">Capacitación Coescaling</p>
      <h2 class="card__title">${curso.titulo}</h2>
      <div class="card__instructor">
        <div class="instructor-avatar" style="background:${config.color}" aria-hidden="true">${iniciales}</div>
        <span>${curso.instructor}</span>
      </div>
      <span class="card__category" style="color:${config.color}; border-color:${config.color}">
        ${curso.categoria}
      </span>
      <p class="card__description">${curso.descripcion}</p>
      <div class="card__footer">
        <span class="card__available">
          <span class="available-dot"></span>
          ${SVG_CLOCK} ${curso.duracion} &nbsp;&middot;&nbsp; ${curso.fecha}
        </span>
        <button class="card__play-btn" onclick="abrirModal(${curso.id})" aria-label="Ver grabación de ${curso.titulo}">
          ${SVG_PLAY} Ver grabación
        </button>
      </div>
    </div>
    <!-- Miniatura con gradiente (derecha) -->
    <div class="card__thumb" style="background: linear-gradient(145deg, ${curso.gradiente[0]}, ${curso.gradiente[1]})">
      <div class="card__icon" aria-hidden="true">${config.svg}</div>
    </div>
  `;

  return article;
}

/* Extrae las iniciales del nombre completo (máx. 2 caracteres) */
function obtenerIniciales(nombre) {
  return nombre
    .split(" ")
    .map(p => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/* ============================================================
   MODAL DE GRABACIÓN
   ============================================================ */
function inicializarModal() {
  const modal   = document.getElementById("zoom-modal");
  const overlay = document.getElementById("modal-overlay");
  const closeBtn = document.getElementById("modal-close");

  overlay.addEventListener("click", cerrarModal);
  closeBtn.addEventListener("click", cerrarModal);

  /* Acceso con teclado: cerrar con Escape */
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      cerrarModal();
    }
  });

  /* Clic en el placeholder de video también abre el enlace */
  document.getElementById("zoom-modal").addEventListener("click", e => {
    if (e.target.closest(".modal__video")) {
      const link = document.getElementById("modal-link");
      if (link.href && link.href !== "#") window.open(link.href, "_blank");
    }
  });
}

/* Rellena y muestra el modal con los datos del curso seleccionado */
function abrirModal(idCurso) {
  const curso  = capacitaciones.find(c => c.id === idCurso);
  const config = categoriasConfig[curso.categoria] || { color: "#00d4b4", bg: "rgba(0,212,180,0.14)" };
  const modal  = document.getElementById("zoom-modal");

  document.getElementById("modal-title").textContent      = curso.titulo;
  document.getElementById("modal-instructor").textContent = `Instructor: ${curso.instructor}`;
  document.getElementById("modal-link").href              = curso.zoomLink;

  const badge = document.getElementById("modal-category");
  badge.textContent       = curso.categoria;
  badge.style.color       = config.color;
  badge.style.background  = config.bg;

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";

  /* Enfocar el botón de cierre para accesibilidad */
  setTimeout(() => document.getElementById("modal-close").focus(), 100);
}

/* Oculta el modal */
function cerrarModal() {
  document.getElementById("zoom-modal").classList.add("hidden");
  document.body.style.overflow = "";
}

/* closeModal es alias para usarse desde el HTML heredado */
function closeModal() { cerrarModal(); }

/* ============================================================
   MENÚ HAMBURGER (MÓVIL)
   ============================================================ */
function inicializarHamburger() {
  const btn     = document.getElementById("hamburger");
  const mobileNav = document.getElementById("mobile-nav");

  btn.addEventListener("click", () => {
    const abierto = !mobileNav.classList.contains("hidden");
    mobileNav.classList.toggle("hidden", abierto);
    btn.setAttribute("aria-expanded", String(!abierto));
  });

  /* Cerrar al hacer clic en un enlace del menú */
  mobileNav.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      mobileNav.classList.add("hidden");
      btn.setAttribute("aria-expanded", "false");
    });
  });
}

/* ============================================================
   BOTÓN VOLVER ARRIBA
   ============================================================ */
function inicializarBackToTop() {
  const btn = document.getElementById("back-to-top");

  window.addEventListener("scroll", () => {
    btn.classList.toggle("hidden", window.scrollY < 400);
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ============================================================
   RESET DE FILTROS (llamado desde HTML en el estado vacío)
   ============================================================ */
function resetFilters() {
  document.getElementById("search-input").value = "";
  document.getElementById("search-clear").classList.add("hidden");
  state.textoBusqueda = "";
  aplicarFiltro("all", document.querySelector('[data-filter="all"]'));
}
