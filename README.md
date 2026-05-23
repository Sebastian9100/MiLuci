# Digital Birthday Gift - "Mi Luci" 💖

Una experiencia web romántica, estética e interactiva creada como un regalo especial de 15 años. Esta página ha sido diseñada para ser un espacio cálido, cinemático y emocional.

## Características Principales

- **Diseño Aesthetic:** Paleta de colores pastel, glassmorphism suave, efectos glow y tipografía elegante.
- **Animaciones fluidas:** Efectos de tipeo, partículas flotantes (estrellas y corazones en Canvas), y transiciones suaves usando GSAP.
- **Microinteracciones:** Cartas interactivas, botones elegantes, y una atmósfera inmersiva.
- **Completamente Vanilla:** Sin frameworks pesados. Construido con HTML5, CSS3, y JavaScript moderno para garantizar el mejor rendimiento.
- **Mobile-First:** Se ve increíble en teléfonos, tablets y escritorio.

---

## Estructura del Proyecto

```plaintext
/MainLuci
│
├── index.html       # Estructura principal y escenas
├── styles.css       # Estilos, variables CSS, animaciones
├── script.js        # Lógica, estado, Canvas y GSAP
│
├── /assets          # Carpeta para recursos multimedia
│   ├── /images      # Imágenes decorativas, polaroids, etc.
│   ├── /music       # Archivos de audio (ej. music.mp3)
│   ├── /icons       # Iconos adicionales si no usas FontAwesome
│   └── /decor       # Elementos decorativos (moños, estrellas)
│
└── README.md        # Documentación del proyecto
```

---

## Cómo Personalizar la Experiencia

### 1. Cambiar los textos de las cartas
Abre el archivo `script.js` y busca la variable `lettersContent` al principio del archivo. Allí podrás modificar el título y el contenido de cada una de las cartas.

### 2. Cambiar la Música
1. Coloca tu canción favorita en la carpeta `assets/music/` (preferiblemente en formato `.mp3`).
2. Abre `index.html`.
3. Busca la etiqueta `<audio>` cerca de la línea 20.
4. Cambia la ruta en `<source src="assets/music/tu_cancion.mp3">` para que coincida con el nombre de tu archivo.

### 3. Modificar Colores
Abre `styles.css` y modifica las variables `:root` en la parte superior. Puedes cambiar los colores pasteles por cualquier otro tono que prefieras.

---

## Despliegue en GitHub Pages

Este proyecto está optimizado para subirse fácilmente a GitHub Pages:

1. Crea un repositorio en GitHub (puede ser público o privado).
2. Sube todos los archivos de esta carpeta al repositorio.
3. En GitHub, ve a la pestaña **Settings** (Configuración) de tu repositorio.
4. Navega a la sección **Pages** en la barra lateral izquierda.
5. Bajo **Source**, selecciona `Deploy from a branch`.
6. Selecciona la rama `main` (o `master`) y la carpeta `/(root)`.
7. Haz clic en **Save**. En un par de minutos, tu página estará en vivo y lista para ser compartida.

---

*Hecho con cariño para una noche inolvidable.* ✨
