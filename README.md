# Afterflare

**[Jugar en el navegador](https://fernandooleadev.github.io/Afterflare/)** · [Descargar el HTML autónomo](https://github.com/FernandoOleaDev/Afterflare/raw/refs/heads/gh-pages/Afterflare.html) · [Vídeo de cuatro cohetes](docs/tanda-0.13.webm) · [Piezas y envases](docs/productos.md) · [Referencias](docs/referencias.md) · [Escena y combustión](docs/escena.md) · [Artículos y pruebas](docs/investigacion.md)

Simulador de pirotecnia en WebGL 2. Camina por un barrio mediterráneo, elige entre 139 artículos de nueve familias y prueba el encendido manual o automático. El viento afecta a la llama, el vuelo, el humo y las cenizas. Puedes crear tus propios cohetes en el taller. El navegador sintetiza el sonido estéreo y resuelve campos de calor, llama y humo a distintas escalas. Puedes parar el tiempo y caminar entre las chispas.

[![Color Show sobre el barrio del Olivo, captura de la aplicación en Chrome](docs/afterflare.webp)](https://fernandooleadev.github.io/Afterflare/)

## Abrir en local

Descarga [Afterflare.html](https://github.com/FernandoOleaDev/Afterflare/raw/refs/heads/gh-pages/Afterflare.html), guárdalo y ábrelo con doble clic en un navegador con WebGL 2. El escenario, los modelos, las miniaturas y el sonido funcionan sin conexión. Solo las fotos de las tiendas y los enlaces externos necesitan internet.

## Estrenos de la versión 0.14

[32 cohetes nuevos](https://fernandooleadev.github.io/Afterflare/?v=0.14#cohetes) · [24 baterías nuevas](https://fernandooleadev.github.io/Afterflare/?v=0.14#baterias) · [Guía visual de los 56 estrenos](docs/estrenos.md) · [Grabación de Gran Vía con sonido](docs/gran-via-0.14.webm)

Pulsa **C → Estrenos**. Elige una figura en el filtro para localizar tanto el cohete individual como los espectáculos donde aparece. La vista **Cielo** enseña un instante de la simulación. **Pieza** y **Envase** permiten girar los modelos. Elige **Seleccionar** y pulsa **Espacio**. Con **H** ocultas los controles durante el espectáculo.

[![Colección de cohetes con sus aperturas en la vista Cielo](docs/estrenos-0.14.webp)](https://fernandooleadev.github.io/Afterflare/?v=0.14#nuevos)

- [Saturno](https://fernandooleadev.github.io/Afterflare/?v=0.14#af-saturn) rodea el planeta azul con un anillo de oro. [Medusa](https://fernandooleadev.github.io/Afterflare/?v=0.14#af-jellyfish) deja caer los tentáculos. En [Espejismo](https://fernandooleadev.github.io/Afterflare/?v=0.14#af-ghost) la esfera se apaga, sigue expandiéndose a oscuras y vuelve en otro color.
- [Geometría nocturna](https://fernandooleadev.github.io/Afterflare/?v=0.14#af-geometria) da tiempo a mirar cada figura. [Hora dorada](https://fernandooleadev.github.io/Afterflare/?v=0.14#af-dorada) cruza dos barridos bajo una pareja de coronas. [Apoteosis](https://fernandooleadev.github.io/Afterflare/?v=0.14#af-apoteosis) mezcla 18 efectos en 66 disparos.
- El **Taller de cohetes** ofrece las 32 figuras y las siete formas anteriores. Las imágenes de las nuevas formas usan la paleta de referencia. La franja bajo el nombre muestra los colores elegidos para el lanzamiento.

Las 56 piezas son diseños de Afterflare. Las [referencias visuales y los límites de la simulación](docs/investigacion.md#figuras-y-baterías-de-014) explican cómo se han interpretado las exhibiciones.

## Lanzar varios cohetes

[Abre una fila de cuatro Color Show](https://fernandooleadev.github.io/Afterflare/?v=0.13&mediciones&cantidad=4&intervalo=0.5#color-show) y pulsa **Espacio**. Saldrán de uno en uno cada medio segundo. Cambia el selector a **A la vez** para repetir la tanda con salida simultánea.

[![Fila de cuatro cohetes en el asfalto con salidas cada medio segundo](docs/fila-0.13.webp)](docs/tanda-0.13.webm)

- **+** y **−** añaden o quitan cohetes. Caben hasta ocho.
- Para escoger cada punto, pulsa **Colocar** y haz clic en el asfalto. El primer clic sitúa el primer cohete y cada clic posterior añade otro. Si ya hay una fila preparada, los nuevos se suman a ella. Mientras colocas puedes elegir otros cohetes en la barra inferior o el catálogo.
- Los números indican el orden de salida. Pulsa **Listo**, elige **A la vez** o un intervalo de 0,1 a 3 segundos y pulsa **Lanzar**. El intervalo se aplica a los despegues. La altura y la duración de cada vuelo varían.
- Repite con **Espacio** o usa la papelera para volver a una pieza. El encendido con mechero es individual.

## Escuchar el vuelo desde la calle

En **Sonido → Retardo por distancia** ajusta el recorrido del sonido entre 1× y 4×. Al abrir el juego por primera vez, el valor es **2×**. El navegador recuerda los cambios si admite almacenamiento local. Los primeros 10 m siempre conservan el tiempo natural.

| Distancia hasta la cámara a 20 °C sin viento | 1× Real | 2× | 3× | 4× |
| --- | ---: | ---: | ---: | ---: |
| 4 m | 12 ms | 12 ms | 12 ms | 12 ms |
| 100 m | 291 ms | 554 ms | 816 ms | 1.078 ms |

1. Abre [Color Show](https://fernandooleadev.github.io/Afterflare/?v=0.13&mediciones#color-show) y pulsa **Espacio**. Oirás la mecha y la salida muy cerca. La cámara mira hacia arriba desde el mismo sitio. El destello y las primeras estrellas se ven antes de que llegue el golpe. A 90 m el ajuste inicial da unos 495 ms a 20 °C y sin viento.
2. En **Calle** (**R**) y **Seguimiento** (**T**) miras el cohete a 1,65 m del suelo. Con **J** puedes ver la altura de apertura, la cuenta atrás de la onda y el tiempo de llegada. El retardo depende del recorrido de cada sonido hasta la cámara y funciona también con el panel cerrado.
3. Prueba [Nitro de cerca](https://fernandooleadev.github.io/Afterflare/?mediciones#nitro). Camina con **WASD** y vuelve a lanzarlo desde más lejos. La rueda cambia el zoom sin desplazar el punto de escucha. Abre **Sonido** junto al altavoz para ver la distancia actual a la fuente.
4. Abre **Catálogo → Todos** con **C**. Entre las [40 piezas de la colección de Petardos CM](docs/modelos-0.9.jpg) puedes comparar el silbido de **Silba Skull**, las salvas de **81 Misiles**, el giro de **Abejas CM**, la apertura de **Space X** y los ritmos de las **Tracas valencianas 30 y 50**.

[![Distancia a la apertura de Color Show desde la cámara de seguimiento](docs/escucha-0.13.webp)](docs/investigacion.md#retardo-ajustable-y-tandas-en-013)

[En seguimiento a 1×](docs/seguimiento-0.12.webm) · [A pie de calle a 1×](docs/calle-0.12.webm) · [Nitro de cerca](docs/cerca-0.11.webm) · [Cómo medimos el desfase](docs/investigacion.md#retardo-ajustable-y-tandas-en-013)

## El despegue y la mecha

En **Color Show**, pulsa **Espacio**. Primero se oye el chisporroteo de la mecha. El soplido aumenta al levantarse el cohete, se apaga mientras el cuerpo sigue subiendo y la apertura se oye después de ver el destello. Prueba **Roncador** para escuchar el silbido o **Multicolor** para comparar con una apertura más discreta.

Con **L**, acerca la llama al extremo de la mecha y mantén pulsado. Las chispas siguen la inclinación del cordón a medida que se consume. Para ver la funda de transporte de Color Show o Thunder, abre la pieza en el visor 3D del catálogo.

[![Encendido de Color Show en la calle](docs/mecha-color-show.webp)](docs/handcolor-show-0.8.webm)

Grabaciones de la versión 0.8 en Chrome a 1280 × 800 con el sonido del juego, sin normalizar el volumen. Contienen destellos y sonidos intensos.

| Prueba | Vídeo |
| --- | --- |
| Encendido con mechero, de día | [Primer plano y seguimiento](docs/handcolor-show-0.8.webm) |
| Despegue y apertura, de noche | [Color Show](docs/color-show-0.8.webm) · [Roncador](docs/roncador-0.8.webm) |
| Comparación con la versión anterior | [Color Show en 0.7](docs/rocket-0.7.webm) · [Mediciones y referencias](docs/investigacion.md#el-sonido-del-despegue) |

## Otras pruebas en la calle

[Mechero en 0.7](docs/mechero-0.7.webm) · [Lanzamiento de seis petardos y dos tracas en 0.7](docs/strings-0.7.webm)

- En **Chen Chins**, ajusta la cantidad con **+** y **−**. Elige **Tirar**, **Montón** o **En fila** y pulsa **Espacio**. Prueba después **Bola Atómica** para comparar la rodadura con el salto de un tubo. Puedes usar hasta ocho petardos del mismo modelo.
- Selecciona **Traca 20 Chinos**, añade una segunda tira y pulsa **J**. El contador suma los estallidos de las dos. Hay diez tipos de traca y caben tres del mismo modelo. En Noches de Luz 500, 1500 y 5000 el motor agrupa el efecto en 48, 72 y 104 secciones por tira.
- **Mechero** abre una sola pieza. Mantén pulsado a un lado de la mecha y mueve el puntero de izquierda a derecha. La base de la llama sigue la boquilla y la punta se inclina. Prueba en calma y después con viento.
- En **Imperial**, pulsa **T** para seguir la fuente. La cámara se aparta durante el chorro y se acerca al terminar. Espera a que se enfríe el papel para ver el cartón deformado.

![Tres tubos Chen Chins en la calzada](docs/chen-chins.webp)

### Humo y granos

- **Polvos** o **B** abre tres montones de materiales virtuales. Mantén pulsado y arrastra para verter, selecciona el mechero con **L** y acerca la llama a un punto del montón. Prueba a dibujar dos islas, unirlas con un trazo y borrar un tramo con **X**. El calor solo pasa si encuentra contacto. Con **Espacio** se enciende automáticamente una zona que aún tenga material.
- **1**, **2** y **3** eligen Ámbar, Plata o Violeta. Cada uno tiene un color, una reacción y un residuo propios. Puedes combinarlos libremente. Para cambiar el ángulo, arrastra con el botón derecho o Mayús. Usa la rueda para acercarte. **B** o **Esc** vuelve al catálogo de lanzamiento. El botón **Limpiar** retira los montones, el humo y los restos.
- En la calle elige **Traca valenciana** y pulsa **T** para verla de cerca. Activa la cámara lenta con **V**. Observa qué partes de la cuerda se rompen y dónde caen las envolturas. Repite con **Espacio** para obtener otra disposición.
- En **Humo azul**, prueba la vista de seguimiento con viento cero y después con viento lateral. Con **P** puedes detener el tiempo mientras compruebas el contacto de la nube con el orificio. Con **U** cambias entre resolución automática y ultra. El límite de imagen en ultra es de 8,3 megapíxeles y puede afectar mucho a la fluidez, sobre todo con renderizado por software.

![Tres montones de polvos virtuales en la calzada](docs/polvos.webp)

## Catálogo y visor 3D

Pulsa **C** y escribe el nombre de una pieza o un efecto. Puedes filtrar por familia y guardar favoritos con el corazón. El navegador los conserva para ese sitio si el almacenamiento local está disponible. Pulsa una tarjeta para inspeccionar el artículo. **Seleccionar**, un doble clic o Intro lo llevan a la calle. Pulsa **I** durante el juego para examinar el modelo que tienes seleccionado. La inspección conserva el estado de la simulación. Durante una grabación el tiempo sigue su curso.

![Catálogo con miniaturas de los modelos y vista de un envase](docs/catalogo-0.9.webp)

- **Pieza** muestra la geometría del juego. **Envase** abre la presentación de venta cuando tiene un modelo independiente. Hay 139 piezas y 113 presentaciones adicionales.
- Arrastra el modelo para girarlo, usa la rueda para acercarte y mantén Mayús al arrastrar para desplazarlo. Un doble clic en el visor recupera el encuadre. En pantalla táctil puedes pellizcar para cambiar el aumento.
- **Fotos** cambia las miniaturas disponibles por fotografías de las tiendas. **Foto original → Comparar con el 3D** permite ampliar la foto a la vez que giras la pieza o su envase. El juego solo solicita imágenes externas al activar esas vistas. Si una tienda deja de servirlas, el modelo local sigue disponible.
- De los [139 artículos](docs/productos.md), 76 tienen una presentación comercial identificada, dos se basan en referencias relacionadas y 61 son diseños del juego. Hay 74 fichas con acceso a 72 fotografías distintas. Las proporciones se estimaron a partir del material público. Las ilustraciones se redibujaron y las caras ocultas se interpretaron.

## Para empezar

1. Selecciona **Nitro**, cambia a **Día** y pulsa **Mechero**. Mueve el puntero hasta el círculo y mantén pulsado para que la llama alcance la punta. El anillo muestra el calor acumulado. Después puedes acercarte a los restos.
2. Prueba **Color Show** de noche. En **Cámara**, elige **Seguimiento** y pulsa **Lanzar**. Para guardar el vuelo en un solo paso elige **Grabar demo**. El vídeo incluye el audio del juego y omite la interfaz.
3. Elige **Humo rosa**, deja el viento a cero y aumenta la velocidad cuando se forme la nube. Activa **Órbita** para ver el volumen desde otro ángulo.
4. Lanza **Kilauea** de noche, pulsa **V** dos veces para bajar a 0,25× y **P** para congelar las chispas. Acércate con la rueda y pulsa **.** para avanzar un fotograma.
5. Abre **Catálogo → Taller de cohetes**. Ponle nombre, selecciona forma, colores, papel, estela y color final. **Guardar** conserva el diseño en el navegador. **Usar cohete** lo coloca en la bandeja para la siguiente prueba.
6. Activa **Cámara → Mediciones** con **J**. Compara los vuelos de Abejitas, Ovni y Color Show. La gráfica muestra la altura en vuelo y conserva la altura de apertura del cohete. Para baterías y candelas muestra el más alto de los proyectiles activos. En esas dos familias, al desaparecer el último proyectil baja a cero y se conserva la altura máxima.

![Taller de cohetes](docs/taller.webp)

![Bote de humo azul en cámara de seguimiento](docs/humo-azul.webp)

| Control | Acción |
| --- | --- |
| B | Abrir o cerrar los polvos virtuales |
| U | Cambiar el límite de resolución de la imagen |
| Clic o toque en la escena | Lanzar en la zona elegida dentro del encuadre |
| Clic derecho o Mayús + clic | Colocar la pieza o el grupo en la calzada sin encenderlo |
| + y − | Cambiar el número de cohetes, petardos o tracas |
| L | Entrar o salir del primer plano con mechero |
| Arrastrar y WASD | Mirar y caminar. Mayús acelera y en pantalla táctil aparece un mando |
| Q y E | Bajar y subir la cámara libre |
| T, O, G y R | Seguimiento, órbita, mirador y calle |
| V | Alternar 1×, 0,5×, 0,25× y 0,1× |
| P | Pausar o reanudar la simulación. La cámara sigue disponible |
| . | Avanzar 1/60 s y quedar en pausa |
| J | Ver la evolución de la pieza y la distancia y el retardo de sus sonidos |
| H | Ocultar o recuperar la interfaz |
| Espacio | Lanzar o detener el efecto |
| 1–8 | Seleccionar una tarjeta visible |
| ← y → | Recorrer los artículos |
| C | Abrir el catálogo por familias |
| I | Examinar el modelo 3D, consultar referencias y ajustar el volumen |
| / | Buscar dentro del catálogo |
| Flechas, +, − y 0 | Con el visor enfocado, girar, cambiar el aumento y restablecer la vista |
| M y F | Silenciar y alternar la pantalla completa |
| Rueda del ratón | Cambiar el zoom |
| Esc | Cerrar el panel abierto o limpiar la escena |

El juego contiene destellos y sonidos intensos. El primer efecto es silencioso. Cada lanzamiento varía. Al terminar quedan restos hasta limpiar con Esc o cambiar de pieza. La grabación libre se inicia en **Cámara → Grabar vídeo** y termina en **Guardar vídeo**. La compatibilidad y la cadencia dependen del navegador y de la GPU.

## Cómo funciona

- El [escenario 3D](docs/escena.md) tiene calzada, aceras, árboles, casas, un campanario y relieve a distancia. Se calculan mapas de luz para calzada y fachadas, reflejos de la calle, sombras, luz volumétrica y destellos dinámicos.
- El [tejido y el papel](src/world/thermal.ts) intercambian calor entre celdas. La mecha se acorta a medida que reaccionan sus hebras. Las partes del envoltorio que pierden la sujeción se desprenden.
- Los granos incandescentes se fragmentan, rebotan y se enfrían. Los trozos de papel más calientes pierden superficie, desprenden humo y dejan restos al tocar el suelo.
- El [humo volumétrico](src/fluid/volume.ts) se calcula en la GPU con WebGL 2 y `EXT_color_buffer_float`. La rejilla de la boca intercambia fluido con la de la calle. Las estelas finas se transportan por separado hasta que se dispersan. Otra malla recoge las coronas aéreas. Con un renderizador por software se reduce la resolución. En equipos sin esa extensión se mantiene la versión de partículas.
- Los [cohetes y las alas](src/fx/flight.ts) responden al viento y cambian de actitud en vuelo. La [traca](src/fx/chain.ts) transmite la activación entre eslabones que pueden separarse y rodar por el suelo.
- Web Audio combina ruido filtrado, osciladores, retardos por distancia, reflejos de las fachadas, paneo estéreo y una respuesta al impulso generada para la calle. El juego no descarga muestras de sonido.
- Se estudiaron [Three.Quarks](https://docs.quarks.art/docs/getting-started) y [GPU Particle Fireworks](https://cdn.charliehoey.com/threejs-demos/gpu-particle-fireworks.html). El motor propio permite ajustar las trayectorias, la persistencia de los trazos y el encendido del humo para cada familia.
- Las fichas comerciales y los vídeos inspiran los efectos. El juego genera las texturas de los envases a partir de ilustraciones propias. Los tiempos, las distancias aparentes y el sonido se han adaptado al juego. La simulación carece de calibración física para usos reales. Consulta las [notas de análisis y sus límites](docs/referencias.md).

## Desarrollo

Con Node.js 24 y npm, instala las dependencias con `npm ci` y arranca Vite con `npm run dev`. La aplicación funciona desde una subruta y sirve todos los recursos de juego desde el mismo origen. Añade `#cohetes`, `#baterias`, `#nuevos`, `#catalogo`, `#traca`, `#humo` o `#polvos` a la URL local para abrir directamente una prueba. También puedes usar el identificador de otra pieza, por ejemplo `#nitro`. Con `?mediciones#color-show` entras en seguimiento con las mediciones visibles. Con `?mirador=185&mediciones#color-show` se abre el mirador. Los enlaces antiguos con `escucha` usan la posición de la cámara. Para abrir un grupo utiliza `?cantidad=6&modo=monton#chen-chins` o `?cantidad=2#traca-chinos`. Con `modo=fila` los petardos se colocan en paralelo. La opción `?ultra` activa la resolución alta desde el inicio.

| Comando | Comprobación |
| --- | --- |
| `npm test` | Catálogo, iconos, ciclos de vida, cámaras, propagación del sonido, movimiento, traca, conservación de material granular, transferencia de calor y masa desprendida |
| `npm run build` | Verificación de TypeScript y compilación en `dist/` |
| `npm run browser` | Interacción WebGL en Chrome, origen de cada emisión, contacto de la llama, navegación, control del tiempo, grabación, síntesis estéreo y lectura de densidad de humo con y sin viento |
| `AFTERFLARE_FLUID=1 npm run browser` | Añade la prueba de continuidad óptica del humo a distintos pasos de tiempo y con dos vientos |
| `npm run browser -- https://fernandooleadev.github.io/Afterflare/` | Prueba del sitio desplegado |
| `node scripts/sync.mjs` | Mide el desfase del destello y el sonido en las grabaciones de 0.9 a 0.12 con FFmpeg y ffprobe. |
| `node scripts/presentation.mjs` | Compara el fotograma de apertura y el inicio del golpe en la mezcla final de Chrome. También mide el desplazamiento del oyente durante el vuelo. |
| `node scripts/benchmark.mjs` | Mide el rendimiento de Color Show y Humo azul XXL en Chrome con un paso fijo de simulación. |
| `node scripts/recordings.mjs` | Compara el nivel del despegue con la apertura en tres vídeos guardados. Requiere FFmpeg. |
| `npm run portable` | Genera `dist/Afterflare.html` con los recursos de juego integrados para abrirlo sin conexión |
| `npm run skies` | Capturas de las aperturas y baterías nuevas mediante el simulador y su posprocesado |
| `npm run icons` | Renderizado de las miniaturas a partir de la geometría 3D |

Las pruebas de navegador y el generador de iconos necesitan Chrome instalado. El flujo de GitHub Actions está configurado para probar y publicar `main`. La rama `gh-pages` contiene la compilación estática y el HTML autónomo.

### Añadir una pieza

1. Para un estreno, usa [skyCollection.ts](src/skyCollection.ts) o añade un programa en [shows.ts](src/shows.ts). Para las demás piezas crea una entrada con identificador único en [src/catalog.ts](src/catalog.ts). Asigna familia, patrón, paleta, duración, descripción y referencia.
2. Para un comportamiento nuevo, amplía [src/fx.ts](src/fx.ts) y, si hace falta, el sintetizador en [src/audio.ts](src/audio.ts). El dibujado se concentra en [src/fx/render.ts](src/fx/render.ts).
3. Reutiliza o amplía la geometría de [src/products.ts](src/products.ts). Registra la referencia en [identity.ts](src/products/identity.ts) y decide si hace falta otro modelo en [package.ts](src/products/package.ts). Ejecuta `npm run icons`, incorpora las nuevas miniaturas y actualiza los recuentos en [check.mjs](scripts/check.mjs) y [browser.mjs](scripts/browser.mjs).
4. Documenta qué se observó en la referencia y qué se interpretó. Prueba los modos de día y noche, en calma y con viento.

Las licencias de Three.js, Lucide, Manrope y Barlow Condensed se incluyen en [public/licenses](public/licenses).
