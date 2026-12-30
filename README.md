# Afterflare

**[Jugar en el navegador](https://htmlpreview.github.io/?https://raw.githubusercontent.com/FernandoOleaDev/Afterflare/gh-pages/Afterflare.html)** · [Descargar el HTML autónomo](https://github.com/FernandoOleaDev/Afterflare/raw/refs/heads/gh-pages/Afterflare.html) · [Demo de 22 segundos](docs/Afterflare.webm) · [Vuelo de Color Show](docs/Color-Show.webm) · [Referencias](docs/referencias.md) · [Escena y combustión](docs/escena.md)

Simulador de pirotecnia individual en WebGL 2. Camina por un barrio mediterráneo, elige entre 32 artículos de nueve familias y prueba el encendido manual o automático. El viento afecta a la llama, el vuelo, el humo y las cenizas. El navegador calcula el sonido estéreo y simula dos volúmenes de fluido, uno para el fuego y otro para el humo. Puedes parar el tiempo y caminar entre las chispas.

[![Color Show sobre el barrio del Olivo, captura de la aplicación en Chrome](docs/afterflare.webp)](https://htmlpreview.github.io/?https://raw.githubusercontent.com/FernandoOleaDev/Afterflare/gh-pages/Afterflare.html)

## Para empezar

1. Selecciona **Nitro**, cambia a **Día** y pulsa **Mechero**. Mueve el puntero hasta el círculo y mantén pulsado para que la llama alcance la punta. El anillo muestra el calor acumulado. Después puedes acercarte a los restos.
2. Prueba **Color Show** de noche. En **Cámara**, elige **Seguimiento** y pulsa **Lanzar**. Para guardar el vuelo en un solo paso elige **Grabar demo**. El vídeo incluye el audio del juego y omite la interfaz.
3. Elige **Humo rosa**, deja el viento a cero y aumenta la velocidad cuando se forme la nube. Activa **Órbita** para ver el volumen desde otro ángulo.
4. Lanza **Kilauea** de noche, pulsa **V** dos veces para bajar a 0,25× y **P** para congelar las chispas. Acércate con la rueda y pulsa **.** para avanzar un fotograma.

![Humo rosa con viento lateral y sombra en la calzada](docs/humo.webp)

| Control | Acción |
| --- | --- |
| Clic o toque en la escena | Lanzar en la zona elegida dentro del encuadre |
| Clic derecho o Mayús + clic | Colocar una pieza en la calzada sin encenderla |
| L | Entrar o salir del primer plano con mechero |
| Arrastrar y WASD | Mirar y caminar. Mayús acelera y en pantalla táctil aparece un mando |
| Q y E | Bajar y subir la cámara libre |
| T, O y R | Seguimiento, órbita y vista inicial |
| V | Alternar 1×, 0,5×, 0,25× y 0,1× |
| P | Pausar o reanudar la simulación. La cámara sigue disponible |
| . | Avanzar 1/60 s y quedar en pausa |
| H | Ocultar o recuperar la interfaz |
| Espacio | Lanzar o detener el efecto |
| 1–8 | Seleccionar una tarjeta visible |
| ← y → | Recorrer los artículos |
| C | Abrir el catálogo por familias |
| I | Consultar la ficha, las referencias y el volumen |
| M y F | Silenciar y alternar la pantalla completa |
| Rueda del ratón | Cambiar el zoom |
| Esc | Cerrar el panel abierto o limpiar la escena |

El juego contiene destellos y sonidos intensos. El primer efecto es silencioso. Cada lanzamiento varía. Al terminar quedan restos hasta limpiar con Esc o cambiar de pieza. La grabación libre se inicia en **Cámara → Grabar vídeo** y termina en **Guardar vídeo**. La compatibilidad y la cadencia dependen del navegador y de la GPU.

## Cómo funciona

- El [escenario 3D](docs/escena.md) tiene calzada, aceras, árboles, casas, un campanario y relieve a distancia. La iluminación, las sombras y el postprocesado cambian con el entorno.
- El mechero genera un campo local de calor. La llama ilumina el cordón trenzado. La emisión sigue el frente de combustión y las superficies cambian a medida que se consumen.
- Los granos incandescentes se fragmentan, rebotan y se enfrían. Los trozos de papel más calientes pierden superficie, desprenden humo y dejan restos al tocar el suelo.
- El [humo volumétrico](src/fluid/volume.ts) se calcula en la GPU con WebGL 2 y `EXT_color_buffer_float`. La malla de 96 × 72 × 96 celdas se usa primero en el encendido manual y luego alrededor del efecto a ras de suelo. El humo lejano y las emisiones que quedan fuera de la malla usan partículas. En equipos sin esa extensión se mantiene la versión de partículas.
- Web Audio combina ruido filtrado, osciladores, retardos por distancia, paneo estéreo y una respuesta al impulso generada para la calle. El juego no descarga muestras de sonido.
- Se estudiaron [Three.Quarks](https://docs.quarks.art/docs/getting-started) y [GPU Particle Fireworks](https://cdn.charliehoey.com/threejs-demos/gpu-particle-fireworks.html). El motor propio permite ajustar las trayectorias, la persistencia de los trazos y el encendido del humo para cada familia.
- Las fichas comerciales y los vídeos inspiran los efectos. Los diseños de los envases son originales. Los tiempos, las distancias aparentes y el sonido se han adaptado al juego. La simulación carece de calibración física para usos reales. Consulta las [notas de análisis y sus límites](docs/referencias.md).

## Desarrollo

Con Node.js 24 y npm, instala las dependencias con `npm ci` y arranca Vite con `npm run dev`. La aplicación funciona desde una subruta y sirve todos los recursos de juego desde el mismo origen.

| Comando | Comprobación |
| --- | --- |
| `npm test` | Catálogo, iconos, ciclos de vida, señales de audio y liberación de partículas |
| `npm run build` | Verificación de TypeScript y compilación en `dist/` |
| `npm run browser` | Interacción WebGL en Chrome, contacto de la llama, navegación, control del tiempo, grabación, síntesis estéreo y lectura de densidad de humo con y sin viento |
| `npm run browser -- https://fernandooleadev.github.io/Afterflare/` | Prueba del sitio desplegado |
| `npm run portable` | Genera `dist/Afterflare.html` con los recursos de juego integrados para abrirlo sin conexión |
| `npm run icons` | Renderizado de las miniaturas a partir de la geometría 3D |

Las pruebas de navegador y el generador de iconos necesitan Chrome instalado. El flujo de GitHub Actions está configurado para probar y publicar `main`. La rama `gh-pages` contiene la compilación estática y el HTML autónomo.

### Añadir una pieza

1. Crea una entrada con identificador único en [src/catalog.ts](src/catalog.ts). Asigna familia, patrón, paleta, duración, descripción y referencia.
2. Para un comportamiento nuevo, amplía [src/fx.ts](src/fx.ts) y, si hace falta, el sintetizador en [src/audio.ts](src/audio.ts). El dibujado se concentra en [src/fx/render.ts](src/fx/render.ts).
3. Reutiliza o amplía la geometría de [src/products.ts](src/products.ts). Genera las miniaturas, incorpora el nuevo PNG y actualiza la cobertura del catálogo en [scripts/browser.mjs](scripts/browser.mjs).
4. Documenta qué se observó en la referencia y qué se interpretó. Prueba los modos de día y noche, en calma y con viento.

Las licencias de Three.js, Lucide, Manrope y Barlow Condensed se incluyen en [public/licenses](public/licenses).
