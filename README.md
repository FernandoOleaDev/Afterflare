# Afterflare

**[Jugar en el navegador](https://fernandooleadev.github.io/Afterflare/)** · [Vista previa del HTML autónomo](https://htmlpreview.github.io/?https://raw.githubusercontent.com/FernandoOleaDev/Afterflare/gh-pages/Afterflare.html) · [Referencias visuales](docs/referencias.md) · [Creación de la escena](docs/escena.md)

Simulador de pirotecnia individual en WebGL 2. Elige entre 32 artículos, cambia la luz y comprueba cómo el viento desvía el vuelo y se lleva el humo. El sonido se sintetiza en el navegador al iniciar el primer lanzamiento.

[![Color Show sobre la calle de Afterflare, captura de la aplicación en Chrome](docs/afterflare.webp)](https://fernandooleadev.github.io/Afterflare/)

## Para empezar

Prueba **Color Show** de noche, **Nitro** de día y **Humo rosa** con el viento a cero. Mientras se forma la nube, abre el panel del viento y aumenta la velocidad hacia la izquierda. Para ver una secuencia larga, abre el catálogo y elige **Bogotá**. Puedes detenerla en cualquier momento.

| Control | Acción |
| --- | --- |
| Clic o toque en la escena | Lanzar en la zona elegida dentro del encuadre |
| Espacio | Lanzar o detener el efecto |
| 1–8 | Seleccionar una tarjeta visible |
| ← y → | Recorrer los artículos |
| C | Abrir el catálogo por familias |
| I | Consultar la ficha, las referencias y el volumen |
| M y F | Silenciar y alternar la pantalla completa |
| Rueda del ratón | Cambiar el zoom |
| Esc | Cerrar el panel abierto o limpiar la escena |

El juego contiene destellos y sonidos intensos. La pantalla inicial muestra un instante de la simulación en pausa. Cada lanzamiento nuevo tiene pequeñas variaciones.

## Cómo funciona

- Los modelos, vuelos y estelas son tridimensionales. La cámara encuadra el asfalto o el cielo según el artículo. Las fachadas y el horizonte proceden de [dos fondos generados para este proyecto](docs/escena.md), observados desde un punto fijo.
- La simulación actualiza las partículas con gravedad, arrastre, viento con rachas y rebotes. Three.js dibuja los grupos de chispas, los reflejos, el humo y sus sombras mediante instancias de WebGL. El humo combina nubes orientadas a la cámara y ruido procedural. Se ilumina con los destellos.
- Web Audio combina ruido filtrado, osciladores, retardos por distancia, paneo estéreo y una respuesta al impulso generada para la calle. El juego no descarga muestras de sonido.
- Se estudiaron [Three.Quarks](https://docs.quarks.art/docs/getting-started) y [GPU Particle Fireworks](https://cdn.charliehoey.com/threejs-demos/gpu-particle-fireworks.html). El motor propio permite ajustar las trayectorias, la persistencia de los trazos y el encendido del humo para cada familia.
- Las fichas comerciales y los vídeos inspiran los efectos. Los diseños de los envases son originales. Los tiempos, las distancias aparentes y el sonido se han adaptado al juego. La simulación carece de calibración física para usos reales. Consulta las [notas de análisis y sus límites](docs/referencias.md).

## Desarrollo

Con Node.js 24 y npm, instala las dependencias con `npm ci` y arranca Vite con `npm run dev`. La aplicación funciona desde una subruta y sirve todos los recursos de juego desde el mismo origen.

| Comando | Comprobación |
| --- | --- |
| `npm test` | Catálogo, iconos, ciclos de vida, señales de audio y liberación de partículas |
| `npm run build` | Verificación de TypeScript y compilación en `dist/` |
| `npm run browser` | Interacción WebGL en Chrome y renderizado de audio estéreo sin altavoces |
| `npm run browser -- https://fernandooleadev.github.io/Afterflare/` | Prueba del sitio desplegado |
| `npm run portable` | Genera `dist/Afterflare.html` con los recursos de juego integrados para abrirlo sin conexión |
| `npm run icons` | Renderizado de las miniaturas a partir de la geometría 3D |

Las pruebas de navegador y el generador de iconos necesitan Chrome instalado. GitHub Actions ejecuta las pruebas del motor y publica la compilación en Pages tras cada actualización de `main`.

### Añadir una pieza

1. Crea una entrada con identificador único en [src/catalog.ts](src/catalog.ts). Asigna familia, patrón, paleta, duración, descripción y referencia.
2. Para un comportamiento nuevo, amplía [src/fx.ts](src/fx.ts) y, si hace falta, el sintetizador en [src/audio.ts](src/audio.ts). El dibujado se concentra en [src/fx/render.ts](src/fx/render.ts).
3. Reutiliza o amplía la geometría de [src/products.ts](src/products.ts). Genera las miniaturas, incorpora el nuevo PNG y actualiza la cobertura del catálogo en [scripts/browser.mjs](scripts/browser.mjs).
4. Documenta qué se observó en la referencia y qué se interpretó. Prueba los modos de día y noche, en calma y con viento.

Las licencias de Three.js, Lucide, Manrope y Barlow Condensed se incluyen en [public/licenses](public/licenses).
