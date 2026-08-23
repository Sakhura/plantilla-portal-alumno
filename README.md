# Plantilla de Portal — Alumnos

Punto de partida pa' que cada alumno arme su propio portafolio: sitio estático (HTML + CSS + JavaScript + Bootstrap 5), con datos separados del HTML y arquitectura pensada para crecer con un backend real más adelante.

Esta plantilla llega **en blanco a propósito** — no es un ejemplo terminado, es el esqueleto. Para ver una versión completamente desarrollada, con la explicación paso a paso de *por qué* está construida así, revisa [`portafolio_muestra_agosto2026`](../portafolio_muestra_agosto2026) en este mismo `D:\repos\educativos\`.

## Cómo usarla

1. **Copia esta carpeta** a un repo nuevo (no trabajes directo sobre la plantilla — crea tu propio repo a partir de ella).
2. **Edita [`js/data.js`](js/data.js)**: ahí van tus proyectos, habilidades y experiencia. No toques el HTML para agregar contenido — todo se genera desde ese archivo.
3. **Cambia la paleta en [`css/style.css`](css/style.css)**: el bloque de variables (`:root { ... }`) está al principio del archivo, bien marcado. Cambiar 8-10 valores ahí cambia todo el sitio de estilo — **hazlo siempre**, no entregues el tema tal cual viene.
4. **Reemplaza los `TODO` en los `.html`**: nombre, rol, hero, cifras, footer — búscalos con `Ctrl+F` "TODO" en cada archivo dentro de `portafolio/`.
5. **Prueba localmente**: abre `portafolio/index.html` directo en el navegador, o levanta un servidor simple:
   ```bash
   npx serve portafolio
   ```
6. **Publica**: `netlify.toml` ya viene configurado para que el dominio raíz muestre `portafolio/index.html` sin mover archivos — solo conecta el repo en Netlify (*Add new site → Import an existing project*).

## Estructura

```
├── portafolio/        # Las 5 páginas del sitio
│   ├── index.html
│   ├── proyectos.html
│   ├── habilidades.html
│   ├── experiencia.html
│   └── contacto.html
├── css/
│   └── style.css      # Reset + tokens + componentes + utilidades
├── js/
│   ├── data.js         # TU CONTENIDO va acá — proyectos, habilidades, experiencia
│   └── script.js       # El motor: render, filtros, validación (no debieras necesitar tocarlo)
└── netlify.toml        # Configuración de despliegue
```

## ¿Y si quiero un backend de verdad?

Esta plantilla es solo el frontend — a propósito, así sirve sin importar qué lenguaje de backend uses. Para conectar una base de datos real, sigue el patrón de estos dos repos (mismo curso, dos lenguajes):

- [`portafolio_conexionBD_java`](../portafolio_conexionBD_java) — JSP + JDBC + MySQL
- [`portafolio_conexionBD_php`](../portafolio_conexionBD_php) — PHP + MySQL

La idea pedagógica (ver el detalle completo en `portafolio_muestra_agosto2026`): el mismo contenido que hoy vive en `js/data.js` pasa a vivir en una tabla de base de datos, y es tu backend el que genera el HTML en el servidor en vez de JavaScript en el navegador.

> ⚠️ **En cuanto agregues un backend, agrega también tu propio `.gitignore` para las credenciales.** Ni `portafolio_conexionBD_java` ni `portafolio_conexionBD_php` suben su archivo de configuración real (`config.properties` / `config.php`) — solo un `config.*.example` sin datos reales, con el archivo real listado en `.gitignore` desde el principio. Copia ese mismo patrón apenas crees tu archivo de conexión a la base de datos: **nunca subas tu usuario/contraseña de MySQL a GitHub**, ni siquiera a un repo privado.

## Checklist antes de entregar

- [ ] Contenido real definido en `js/data.js` (nada de "Nombre del Proyecto 1")
- [ ] Paleta de colores cambiada en `css/style.css` (no el tema por defecto)
- [ ] Todos los `TODO` de los `.html` reemplazados
- [ ] Título y meta-descripción de cada página actualizados (`<title>`, `<meta name="description">`)
- [ ] Formularios probados: validación con datos correctos e incorrectos
- [ ] Sitio probado en el navegador (desktop y celular — usa las devtools)
- [ ] Publicado en Netlify o GitHub Pages, con el link funcionando
- [ ] Si agregaste backend: tu archivo de configuración real está en `.gitignore` y **nunca se commiteó** (revisa con `git log --all -- ruta/a/tu/config`)

## Stack

`HTML5` · `CSS3` (custom properties, sin preprocesador) · `Bootstrap 5` · `JavaScript` (vanilla, sin frameworks)
