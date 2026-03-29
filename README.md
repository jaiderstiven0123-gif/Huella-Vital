# Huella Vital

Sitio web informativo de temática veterinaria con navegación por secciones, apartados dedicados a razas de perros y gatos, guía básica de alimentación y una página independiente de contacto.

## Contenido del sitio

- Encabezado con identidad visual y menú de navegación
- Secciones informativas sobre bienestar animal
- Botones interactivos para mostrar una sola raza a la vez
- Cuatro razas de perros con características y orientación alimentaria
- Cuatro razas de gatos con características y orientación alimentaria
- Página de contacto independiente con correo, número telefónico y enlace de GitHub
- Diseño responsivo para escritorio, tablet y móvil

## Estructura de archivos

```text
huella-vital/
├── assets/
│   └── images/
│       ├── animales/
│       └── logo.png
├── contacto.html
├── contacto.js
├── descargar_imagenes.py
├── index.html
├── script.js
├── styles.css
└── README.md
```

## Cómo visualizarlo en tu equipo

1. Descarga o clona el repositorio.
2. Abre la carpeta del proyecto.
3. Ejecuta `index.html` en tu navegador.
4. Para la página de contacto, abre `contacto.html` o navega desde el menú.

## Cómo subirlo a GitHub

1. Crea un repositorio nuevo en GitHub.
2. Sube todos los archivos y carpetas del proyecto.
3. Verifica que `index.html` quede en la raíz del repositorio.
4. Haz tu primer commit y push.
5. Si quieres publicarlo con GitHub Pages, entra a la configuración del repositorio.
6. En la sección de Pages, selecciona la rama principal y la carpeta raíz.
7. Guarda los cambios y espera a que GitHub genere la URL pública.

## Personalización rápida

### Correo y teléfono

En `contacto.html` puedes reemplazar estos datos por los tuyos:

- `contacto@huellavitalvet.com`
- `+57 300 123 4567`

En `contacto.js` también puedes cambiar el correo destino del formulario.

### Enlace del repositorio

En `contacto.html` reemplaza:

```html
https://github.com/tu-usuario/huella-vital
```

por el enlace real de tu repositorio.

### Imágenes de animales

El sitio está configurado para funcionar de inmediato con URLs públicas estables.

Si deseas dejar todas las imágenes en local:

1. Ejecuta `python descargar_imagenes.py`
2. Abre `script.js`
3. Cambia la línea:

```javascript
const modoImagenes = "remoto";
```

por:

```javascript
const modoImagenes = "local";
```

Con eso, las imágenes se cargarán desde `assets/images/animales/`.

## Tecnologías usadas

- HTML5
- CSS3
- JavaScript

## Sugerencia de publicación

Antes de subir el sitio, revisa que el enlace de GitHub, el correo y el número telefónico estén actualizados con tus datos.
