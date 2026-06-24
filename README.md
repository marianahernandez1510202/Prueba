# Coescaling Consulting plataforma de capacitaciones

Prueba técnica 
## ¿Qué hace el proyecto?

Página web estática que presenta el catálogo de capacitaciones de Coescaling. Cada capacitación muestra:
- Nombre del instructor 
- Categoría 
- Descripción breve
- Duración y fecha de sesión
- Botón de acceso a la grabación de Zoom (abre modal)

## Características

- **Búsqueda en tiempo real** — filtra por título, instructor, descripción o categoría con debounce de 300ms
- **Filtros por categoría** — generados dinámicamente desde los datos
- **Modal de grabación** — muestra el enlace de Zoom con accesibilidad por teclado (Escape para cerrar)
- **Responsive** — adaptado para móvil, tablet y escritorio
- **Sin dependencias** — HTML + CSS + JS vanilla, no requiere instalar nada

## Estructura de archivos

```
pruebaTecnica/
├── index.html          # Estructura principal de la página
├── css/
│   └── styles.css      # Todos los estilos (custom properties, grid, cards, modal)
├── js/
│   ├── data.js         # Datos de las capacitaciones (array + config de colores)
│   └── main.js         # Lógica: renderizado, filtros, búsqueda, modal
└── README.md
```

## Cómo correr el proyecto

No requiere servidor ni dependencias. Abre directamente en el navegador:

```
Doble clic en index.html
```

O desde VS Code con la extensión **Live Server**:
1. Instala la extensión Live Server en VS Code
2. Clic derecho sobre `index.html` → **Open with Live Server**

