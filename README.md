# Mai · Mis 15 años

Invitación estática para el sábado 23 de enero de 2027 a las 21:00, hora de Argentina. Usa HTML, CSS y JavaScript. Las fotos, el audio y las fuentes se sirven desde el proyecto.

## Probar en local

Desde la carpeta del proyecto, iniciá un servidor HTTP con Python 3.

```sh
python3 -m http.server 3000
```

Abrí `http://localhost:3000/`. Tocá el sello para abrir la invitación e iniciar la música. El botón con la nota musical permite pausarla y volver a reproducirla.

## Publicar en GitHub Pages

1. Subí el contenido de esta carpeta a la raíz del repositorio, incluidos `assets/`, `css/`, `js/` y `mai-15.ics`.
2. En GitHub, abrí **Settings → Pages**.
3. En **Build and deployment**, elegí **Deploy from a branch**. Seleccioná la rama que contiene los archivos y la carpeta **/ (root)**. Guardá.
4. Cuando termine la publicación, abrí la URL que muestra GitHub Pages y probá el sello, el audio, las cinco fotos y los botones. El botón de calendario abre Google Calendar con el evento precompletado. La hora de fin sugerida es editable antes de guardar.

## Archivos

- `index.html` contiene los textos, los datos del salón y los enlaces a Maps y WhatsApp.
- `css/styles.css` define el diseño responsive, el sobre y el movimiento. Respeta la preferencia de movimiento reducido.
- `js/invitation.js` controla la apertura, la música, la cuenta regresiva y la galería.
- `assets/photos/` contiene las cinco fotos en WebP. Cada una tiene una versión de hasta 1200 px de ancho y una miniatura de hasta 480 px. Las versiones ampliadas conservan el encuadre completo. La conversión corrige la orientación EXIF y retira los metadatos.
- `assets/audio/titanium.mp3` es el archivo de audio adjunto.
- `assets/fonts/` contiene Great Vibes y Cormorant Garamond, con sus licencias SIL OFL.
- `mai-15.ics` contiene el evento. Las 21:00 del sábado en Argentina equivalen a las 00:00 UTC del domingo 24 de enero.

Para cambiar la fecha, actualizá el texto y el atributo `datetime` del HTML, `eventStart` en JavaScript las fechas del enlace de Google Calendar en el HTML y `DTSTART` en el archivo `.ics`.
