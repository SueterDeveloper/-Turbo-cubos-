# Gran Premio Loco

## Carpetas
- `index.html`: la página del juego
- `css/`: diseño del menú y del marcador
- `js/`: `motor` (cámara y luces), `pista`, `karts`, `menu`, `obstaculos`, `juego`
- `assets/modelos/`: personaje, pelota y trampolín
- `assets/img/`: texturas (puedes cambiarlas conservando el nombre)

## Subirlo a tu web
Sube la carpeta completa sin cambiar su estructura y abre `index.html`.
Necesita internet para cargar la librería three.js.
Si lo abres con doble clic funciona, pero sin texturas. Para verlas en tu computadora, ejecuta `python -m http.server` dentro de la carpeta y entra a http://localhost:8000

## Activar el modo en línea (Firebase)
1. En console.firebase.google.com crea un proyecto y agrega una app web.
2. En Authentication, activa el método **Anónimo**. En Authentication > Configuración > Dominios autorizados, agrega el dominio de tu web.
3. Crea una **Realtime Database** y en la pestaña Reglas pega el contenido de `reglas-firebase.json`.
4. Copia los datos de tu app en `js/firebase-config.js` (revisa que incluya `databaseURL`).
5. Sube la carpeta. Tú pulsas **Crear sala**, compartes el código y los demás pulsan **Unirme**.

## Modelos pirata
`assets/modelos/pirata.js` trae modelos de Kenney Pirate Kit (CC0), ya con color; funcionan también con doble clic. Los muros vuelven a usar `assets/img/muro.png`.
