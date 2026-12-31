# De los artículos al simulador

Afterflare 0.14 combina modelos numéricos de gráficos interactivos y decisiones de dirección artística. El objetivo es que un cambio en el entorno tenga consecuencias observables durante una partida. Los datos del [catálogo visual](referencias.md) sirven para reconocer una familia y su efecto. Los parámetros internos son de juego. No se estiman composiciones, masas de carga, montajes, presiones de explosión ni distancias de seguridad.

## Calor, desgaste y desprendimiento

La tesis de Zeki Melek, [Interactive simulation of fire, burn and decomposition](https://oaktrust.library.tamu.edu/items/9ab95f7e-fe5b-4a12-8084-d3f69a9e176a), trata la relación entre el fuego y la pérdida de material. En Afterflare la llama del mechero tiene su propio campo de temperatura. La reacción del tejido se evalúa en otra malla que sigue el trenzado. La prueba de encendido consulta la temperatura en la dirección del extremo visible. La anchura del cordón interviene en la tolerancia de esa consulta.

El trabajo [Visual Simulation of Tearing Papers Taking Anisotropic Fiber Structure into Account](https://www.jstage.jst.go.jp/article/tievciieej/7/2/7_106/_article) representa conexiones mecánicas entre fibras. Para mantener la interacción, el [modelo térmico](../src/world/thermal.ts) usa una aproximación más sencilla. Las regiones conservan espesor variable, humedad, calor, papel, carbón y masa adherida. En cada paso de 1/96 s se intercambia calor con los vecinos. El viento local cambia el transporte. Al romperse una conexión se vuelve a explorar la hoja desde sus sujeciones. Las islas libres se desprenden y transfieren su posición y calor al sistema de fragmentos. La escala de la hoja es superior a la de una fibra individual. Ni la tensión ni la flexión se resuelven mediante elementos finitos.

**Cómo observarlo**. Abre Kilauea y cambia a Órbita. Baja la velocidad con V y pulsa P. Mira el borde entre papel impreso y cartón carbonizado. Pulsa el punto varias veces para observar el frente térmico y la ceniza que se suelta. En Nitro usa el mechero y retíralo antes de completar el anillo para observar el enfriamiento.

## Humo y sombras

[Visual Simulation of Smoke](https://graphics.stanford.edu/papers/smoke/), de Fedkiw, Stam y Jensen, estudia cómo mantener los remolinos del humo en mallas con resolución limitada. El [solver de WebGL](../src/fluid/dynamics.ts) transporta velocidad, calor, pigmento y densidad. Calcula rotacional y divergencia, itera sobre una presión auxiliar y corrige la velocidad. Los dominios tienen fronteras abiertas y aproximaciones de los sólidos de la calle. La discretización introduce difusión y pérdida de masa. El detalle menor que una celda se aproxima mediante ruido tridimensional.

El capítulo [Real-Time Simulation and Rendering of 3D Fluids](https://developer.nvidia.com/gpugems/gpugems3/part-v-physics-simulation/chapter-30-real-time-simulation-and-rendering-3d-fluids) aporta una referencia para el transporte en GPU. En este proyecto cada pasada recorre los cortes del volumen dispuestos sobre texturas 2D. [El cálculo de luz](../src/fluid/optics.ts) separa la iluminación de la nube y la transmisión hacia el observador. El artículo [A Hierarchical Volumetric Shadow Algorithm for Single Scattering](https://groups.csail.mit.edu/graphics/volumeshadows/) estudia la visibilidad de la luz en un medio. El juego integra muestras directas, sin la estructura jerárquica de ese artículo ni dispersión múltiple completa.

**Cómo observarlo**. Lanza Humo rosa de día con viento cero. Gira alrededor de la nube en pausa. Vuelve a 1× y cambia el rumbo del viento. El humo ya emitido deriva y deja una sombra desplazada respecto de la fuente. En una batería nocturna, las coronas iluminan el humo que persiste en altura.

## Movimiento y acústica

Las [notas de dinámica de cuerpos rígidos de David Baraff](https://www.cs.cmu.edu/~baraff/pbm/rigid1.pdf) son una referencia para separar estado, fuerzas e integración. Los [cuerpos en vuelo](../src/fx/flight.ts) responden al flujo relativo y a la gravedad. Una corona se abre cuando el cohete pierde suficiente velocidad ascendente. Las alas acumulan giro antes de elevarse, pierden sustentación y pueden caer girando. La [traca](../src/fx/chain.ts) combina transmisión entre vecinos, movilidad limitada por el cordón y cuerpos que se pueden soltar. Se conservan el orden artístico de las baterías y los patrones de color. Las colisiones usan superficies simplificadas.

El [método de fuentes imagen de Allen y Berkley](https://jontalle.web.engr.illinois.edu/Public/Allen-pdf/AllenBerkley79.pdf) sirve de referencia para los primeros retornos del sonido. [Web Audio](../src/audio.ts) mezcla el sonido directo con reflexiones aproximadas de la calle y una cola sintética. El timbre, el nivel y los retardos de cada voz dependen de la fuente y el oyente. Se limita la amplitud de la mezcla. El nivel digital carece de equivalencia con el nivel acústico de un artículo comercial.

**Cómo observarlo**. Prueba la Traca valenciana repetidas veces a 0,25×. Compara los lugares de los destellos con los restos. Después sigue Abejitas, Ojos locos y Color Show con T. Cambia la posición del observador y escucha con auriculares a volumen moderado.

![Eslabones separados en una prueba de la traca](traca.webp)

## Evidencia reproducible

Las pruebas de [materiales](../scripts/thermal.mjs), [trayectorias y traca](../scripts/flight.mjs) y [fluido](../scripts/flow.mjs) comprueban propiedades del sistema programado. La validación experimental de una pieza concreta exigiría medidas independientes y calibración. Las [capturas de la calle](escena.md) y el taller permiten evaluar la apariencia por separado.

## Qué cambió en 0.6

El trabajo [Physically-Based Interactive Sand Simulation](https://robotica.uv.es/~ignacio/papers/EG08/poster_EG08.pdf) motivó la elección de un modelo celular para los montones. El [código del lecho](../src/grains/bed.ts) compara pendientes, reparte material y transporta el estado térmico junto con las cantidades desplazadas. Usa una altura por celda. Las cavidades internas y las trayectorias de cada grano quedan fuera del modelo.

El [ejercicio de fuegos artificiales de la Universidad de Friburgo](https://cg.informatik.uni-freiburg.de/course_notes/sim_exercise_02_fireworks.pdf) propone tener en cuenta el momento lineal al dividir un cuerpo. Al abrirse una corona, Afterflare estima un peso visual para cada estrella, elimina la deriva media ponderada de las velocidades relativas y suma el movimiento heredado del centro. Esa aproximación evita que una figura se desplace solo por el muestreo aleatorio de los radios.

[Wavelet Turbulence for Fluid Simulation](https://www.tkim.graphics/WTURB/) y [Curl-Noise for Procedural Fluid Flow](https://www.cs.ubc.ca/~rbridson/docs/bridson-siggraph2007-curlnoise.pdf) ayudan a distinguir el flujo resuelto de los detalles a menor escala. El juego guarda desplazamientos transportados por el aire, limita el estiramiento acumulado y reduce la perturbación óptica cerca del orificio. No implementa la descomposición completa en ondículas. Las fuerzas de confinamiento de la vorticidad se aplican antes de resolver la presión. En los botes se impone el flujo en la cara abierta y se excluye el volumen del recipiente.

La [prueba de las fuentes](../scripts/origins.mjs) compara por separado la geometría y los puntos entregados al fluido. La [prueba del volumen](../scripts/flow.mjs) mide el campo después del transporte y comprueba la continuidad al recentrarlo. Una coordenada de emisión correcta no garantiza por sí sola el aspecto, el ritmo ni la dispersión de una nube real.

## El sonido del despegue

La salida de Color Show en 0.7 incluía el golpe de un tubo de batería. El nivel del despegue llegaba a superar el de la apertura. En 0.8 la boquilla emite un soplido de banda variable y pierde intensidad con la distancia. El golpe se reserva para la apertura en el cielo. [La prueba de vuelo](../scripts/flight.mjs) comprueba los nueve modelos con tres pasos temporales distintos. Verifica el arranque en reposo, el origen de la estela, el apagado del motor y una sola apertura posterior en altura. Los primeros destellos de una batería siguen un camino distinto.

Tomamos de [Animating Fire with Sound, Stanford](https://graphics.stanford.edu/~djames/publication/etc/) la idea de separar las variaciones lentas que provienen de la simulación del detalle a frecuencia de audio. Aquí el consumo de fibras modula la mecha y el estado del vuelo modula el motor. Los detalles rápidos se sintetizan en Web Audio. Las reflexiones cercanas usan las superficies del escenario y la cola lejana se reparte en grupos de ecos difusos.

Las grabaciones de campo sirven de referencia auditiva y espectral. Se escucharon el soplido de [ReadeOnly](https://freesound.org/people/ReadeOnly/sounds/186956/), el encendido de [derplayer](https://freesound.org/people/derplayer/sounds/587173/), los silbidos de [Rudmer_Rotteveel](https://freesound.org/people/Rudmer_Rotteveel/sounds/336008/) y [ReadeOnly](https://freesound.org/people/ReadeOnly/sounds/186933/) y los estampidos [a distancia](https://freesound.org/people/dobroide/sounds/5560/) y [con eco](https://freesound.org/people/dobroide/sounds/99200/) de dobroide. El juego y las demos solo contienen audio generado por el programa.

### Comparación de grabaciones

Para cada tramo se busca la ventana de mayor energía en la pista de audio. Se mezcla a mono a 24 kHz y se aplica una ventana de Hann de 1.024 muestras cada 5 ms. La diferencia en dB se calcula dentro de la misma toma. Los tiempos se cuentan desde el primer bloque de audio.

| Toma | Máximo de salida | Máximo de apertura | Salida respecto a apertura |
| --- | ---: | ---: | ---: |
| [Color Show 0.7](rocket-0.7.webm) | 1,221 s | 4,341 s | +0,17 dB |
| [Color Show 0.8](color-show-0.8.webm) | 2,216 s | 4,996 s | −11,27 dB |
| [Roncador 0.8](roncador-0.8.webm) | 1,941 s | 4,331 s | −12,25 dB |
| [Grabación de campo de Kolezan](https://freesound.org/people/Kolezan/sounds/132043/) | 0,561 s | 2,676 s | −14,42 dB |

La grabación de Kolezan es de otro cohete, en otro lugar y con otro micrófono. Sirve para comparar el contraste entre el primer soplido y el estallido. Las cifras dependen de la cámara, la toma aleatoria y la compresión. No representan niveles de presión sonora reales.

Con Node y FFmpeg, `node scripts/recordings.mjs` reproduce la comparación de los tres vídeos del repositorio. La [prueba de audio](../scripts/acoustics.mjs) usa otra trayectoria, fija, con 12 actualizaciones de una fuente móvil a 48 kHz. Comprueba el ataque, la continuidad del soplido, la diferencia espectral, la caída durante el ascenso por inercia, la ausencia de saturación y la liberación de las voces.

## Comprobaciones de la versión 0.8

[Physically Based Modeling and Animation of Fire](https://graphics.stanford.edu/~henrik/papers/fire/) estudia la evolución de los gases y el frente de llama. En el [mechero del juego](../src/world/flame.ts) el campo local se desplaza en sentido contrario al movimiento de la boquilla. El gas recién emitido sigue a la fuente mientras la zona caliente conserva parte de su movimiento. La [prueba de movimiento](../scripts/hand.mjs) invierte el sentido de desplazamiento a 30, 60 y 120 fotogramas por segundo y comprueba la recuperación al parar. La implementación de juego conserva un campo térmico simplificado.

Resultados en Chrome con WebGL 2 y GPU del Mac el 31 de diciembre de 2026.

- [Bocas y mechas](../scripts/origins.mjs). Se compararon 43 artículos en 86 poses, con 252 comprobaciones del extremo móvil, 1.230 muestras de emisión y 1.032 posiciones de salida. Se midió la coincidencia entre geometría y coordenadas del fluido.
- [Humo y estelas](../scripts/flow.mjs). Durante el arranque del bote, como mínimo el 99,94 % de la opacidad visible medida pertenecía a la región conectada con el orificio. Se repitió la escena en calma y con viento, a pasos de 8,33 y 116 ms. La máscara de dos estelas mostró continuidad en las 450 filas examinadas y una anchura máxima de 15 píxeles por estela en la imagen de prueba de 256 × 512. Es una medición de pantalla que depende del umbral y del encuadre.
- [Lanzamiento en grupo](../scripts/batch.mjs). Se comprobaron ocho Chen Chins, seis bolas, seis Terminators, tres tracas de 20 y dos de 48 grupos. Se verificaron la ubicación, la separación inicial de las tracas, el número de eventos, el contador y la finalización.
- [Materiales](../scripts/thermal.mjs). Los ensayos de las tres fuentes siguen el contacto térmico entre tapa, envoltura y cartón, el desprendimiento de papel y la deformación final. Los recortes que quedan fuera del cuerpo y los residuos granulares usan sistemas distintos.

## Mediciones de imagen y sonido en 0.9

Para comparar el sonido lejano usé como referencia la grabación [Distant fireworks de surrey_film](https://freesound.org/people/surrey_film/sounds/83292/) y dos registros de bpayri en València, [en la plaza](https://freesound.org/people/bpayri/sounds/195213/) y [a unos 1.000 m](https://freesound.org/people/bpayri/sounds/195211/). Sirvieron para trabajar la diferencia entre el ataque y la cola difusa, además de la pérdida de definición con la distancia. Se hicieron en condiciones distintas y no permiten estimar el nivel a partir de la distancia. El juego sintetiza el sonido en Web Audio y no distribuye esas grabaciones.

La [relación entre temperatura absoluta y velocidad del sonido](https://www.grc.nasa.gov/www/k-12/VirtualAero/BottleRocket/airplane/sound.html) se aplica a aire seco, con 331,3 m/s a 0 °C. Para el viento se usa una aproximación uniforme a lo largo de cada tramo. La [referencia del NIST sobre mediciones en exteriores](https://www.govinfo.gov/content/pkg/GOVPUB-C13-b5cbb87b2b0d5ded878df2bc887643eb/pdf/GOVPUB-C13-b5cbb87b2b0d5ded878df2bc887643eb.pdf#page=55) da contexto sobre la influencia del medio en la llegada de los impulsos. La [implementación](../src/acoustics/propagation.ts) resuelve la intersección del oyente con una esfera que se desplaza con el viento. La cámara puede moverse durante el trayecto. Se omiten los gradientes verticales de temperatura, la difracción detallada y la dispersión atmosférica por humedad.

Estas tomas históricas usan el antiguo micrófono fijo, retirado en 0.10. Se grabaron en Chrome con el grabador del simulador, a 1280 × 800, con el tiempo a 1× y a 20 °C. La primera columna identifica la posición horizontal del micrófono. La distancia al destello que indicó **J** incluye altura y deriva. Se conservan las pistas de vídeo y audio sin volver a codificar.

| Prueba | Distancia al destello | Destello | Ataque | Previsto | Grabado |
| --- | ---: | ---: | ---: | ---: | ---: |
| [Color Show a 300 m](color-show-300m-0.9.webm) | 302,0 m | 4,931 s | 5,798 s | 880 ms | 867 ms |
| [Nitro a 600 m](nitro-600m-0.9.webm) | 600,1 m | 1,445 s | 3,190 s | 1.749 ms | 1.745 ms |

Para repetir la medición, ejecuta [`node scripts/sync.mjs`](../scripts/sync.mjs) con FFmpeg y ffprobe. El programa utiliza los tiempos reales de los fotogramas, localiza el máximo de blanco intenso y busca el primer bloque de audio de 5 ms que supera el 10 % de la energía del bloque más fuerte. Ese criterio sirve para estas dos tomas aisladas. Los 13 y 4 ms de diferencia caben en un fotograma a 30 fps. La captura interna mide la sincronización entre pistas. La pantalla, los altavoces y los auriculares pueden añadir su propio retardo.

En otra prueba, [Web Audio a 48 kHz](../scripts/acoustics.mjs) renderiza un mismo impulso con la misma semilla y mide el inicio respecto a una fuente coincidente con el receptor. En calma, las diferencias a 100, 300 y 600 m fueron de 291, 874 y 1.748 ms. Las [pruebas de propagación](../scripts/propagation.mjs) cubren además altura, frío, viento frontal y lateral, movimiento del oyente, cámara lenta, pausa y cancelación.

### Humo que permanece tras la luz

Al revisar fotogramas de [Fireworks in summer](https://commons.wikimedia.org/wiki/File:Fireworks_in_summer.webm) se distingue el humo que vuelve a iluminarse cuando abre otra corona. En el juego se mantienen separados el brillo, el trazo de las estrellas y el pigmento que entregan al aire. El viento deforma las estelas mientras el volumen de la apertura se expande y pierde densidad. La referencia guio el aspecto de la dispersión. Los tiempos se ajustaron en el simulador y varían entre vuelos.

Con la semilla de las [pruebas de vuelo](../scripts/flight.mjs), Color Show emitió 108 muestras en el ascenso, 41 estelas de estrellas y 92 desprendimientos de humo en puntas. Roncador produjo 106, 29 y 143 respectivamente. Se comprueba que la última sección llegue a la apertura y que cada nube secundaria nazca en su destello. La [prueba de orígenes](../scripts/origins.mjs) revisó los 83 modelos en 166 poses, con 474 muestras de mecha, 2.561 inyecciones y 1.798 puntos de salida. Son comprobaciones del simulador y sus modelos virtuales.

## Escucha desde la cámara en 0.10

La [prueba de interfaz](../scripts/listener.mjs) abre Color Show con un enlace antiguo que pedía escuchar a 600 m. En Chrome, la pieza apareció a 4,0 m de la cámara, con 12 ms de recorrido. El zoom mantuvo la distancia. Al caminar hacia atrás pasó a 7,1 m y 21 ms. Con **R** la cámara regresó al inicio de la calle, a 24,0 m y 70 ms. Se comprueba también que las lecturas cambien en vuelo y al abrirse la corona.

![Prueba en seguimiento con la corona a 40,2 m](escucha-0.10.webp)

La [prueba de Web Audio](../scripts/acoustics.mjs) mide el ataque en las muestras de la señal estéreo a 48 kHz. El emisor está a 75 m en el momento del destello. Durante el trayecto se mueve la cámara y se cambia la posición del objeto emisor para comprobar que la onda sigue saliendo del lugar del destello.

| Cámara durante el recorrido | Llegada del sonido |
| --- | ---: |
| Inmóvil | 219 ms |
| Acercándose a 12 m/s | 211 ms |
| Alejándose a 12 m/s | 226 ms |
| Inmóvil, con 583 ms entre actualizaciones del mezclador | 219 ms |
| Corte a una cámara a 101 m | 294 ms |

La prueba del fotograma lento comprueba la programación anticipada del sonido. Una pausa de imagen sigue siendo visible. El audio ya entregado al dispositivo queda fuera del control de la simulación.

### Dos lanzamientos de Color Show

Son dos vuelos diferentes con la grabadora de la aplicación a velocidad normal. Las lecturas de ascenso son instantáneas tomadas durante el vuelo. La última columna mide directamente el intervalo entre el máximo de luz y el ataque en el WebM mediante [FFmpeg y ffprobe](../scripts/sync.mjs). No se ha vuelto a codificar ninguna pista.

| Cámara | Mecha | Ascenso | Apertura | Intervalo grabado |
| --- | ---: | ---: | ---: | ---: |
| [Seguimiento](seguimiento-0.10.webm) | 4,0 m · 12 ms | 26,4 m · 77 ms | 46,3 m · 135 ms | 128 ms |
| [Calle](calle-0.10.webm) | 24,0 m · 70 ms | 32,5 m · 95 ms | 49,5 m · 144 ms | 126 ms |

La diferencia de 7 y 18 ms cabe en el intervalo nominal de un fotograma a 30 fps. La captura interna no mide la latencia de los altavoces o los auriculares.

### Rendimiento en Chrome

Se usó [la misma prueba](../scripts/benchmark.mjs) para las dos versiones, con Chrome sin interfaz, Apple M4 Pro, ANGLE sobre Metal, 2560 × 1440 píxeles y la escena de noche. Cada prueba calienta 70 fotogramas, fija el paso de simulación a 1/60 s y mide el tiempo real de 645 fotogramas para el cohete y 520 para el humo. Para repetirla desde otra versión, ejecuta el script de 0.10 con el directorio de trabajo situado en la versión que se quiere medir.

| Prueba | 0.9, fps | 0.10, fps |
| --- | ---: | ---: |
| Color Show, primera pasada | 54,82 | 58,29 |
| Color Show, segunda pasada | 40,24 | 46,06 |
| Humo azul XXL, primera pasada | 42,47 | 41,91 |
| Humo azul XXL, segunda pasada | 28,28 | 30,23 |

Las medias de las dos pasadas fueron 47,5 y 52,2 fps para Color Show, y 35,4 y 36,1 fps para Humo azul XXL. La variación entre pasadas es considerable. El cohete mejoró en ambas. Para el humo la diferencia media es menor que la variación observada y una pasada fue algo más lenta. La [prueba de imagen del humo](../scripts/flow.mjs) compara la misma proyección con y sin descarte de bloques vacíos y comprueba los canales de cada píxel con una tolerancia de 0,00001.

## Sincronización en pantalla en 0.11

En una prueba de 0.10 con la cámara de seguimiento, la apertura a 37,6 m daba un recorrido de 110 ms. Chrome presentó la imagen unos 58,2 ms después de simular el destello. La señal de audio llegaba a los 110,7 ms respecto a la simulación. El intervalo que quedaba entre ambas salidas era de solo 52,5 ms. Al revisar únicamente la grabadora interna se perdía el efecto de presentar la imagen en pantalla.

En 0.11 el [reloj de presentación](../src/acoustics/display.ts) asocia al fotograma de apertura una medición de Element Timing. Web Audio ajusta la reserva del transitorio mientras sigue pendiente. Los metros y la velocidad de propagación se calculan independientemente de ese ajuste. También se retrasó la sacudida hasta el paso de la onda por la cámara.

Para repetir la prueba, ejecuta [`node scripts/presentation.mjs`](../scripts/presentation.mjs) con Chrome instalado. La prueba coloca una segunda marca de texto visible en el mismo fotograma del destello, observa los tiempos que entrega Chrome y descarta las fuentes de audio canceladas antes de comenzar. El inicio de la voz más el tiempo del compresor se convierte al reloj de la página mediante `getOutputTimestamp()`. La prueba exige una sola voz directa efectiva para el golpe y comprueba su tiempo de llegada.

| Vista | Distancia | Recorrido previsto | Imagen a sonido en Chrome |
| --- | ---: | ---: | ---: |
| Nitro de cerca | 1,0 m | 3 ms | 12,9 ms |
| Color Show en seguimiento | 100,5 m | 293 ms | 295,8 ms |
| Color Show desde la calle | 100,4 m | 292 ms | 288,6 ms |
| Color Show desde el mirador | 185,4 m | 540 ms | 542,5 ms |

Son cuatro lanzamientos distintos en Chrome sin interfaz a 1280 × 800. Los tiempos se estiman con el compositor y el reloj de salida del navegador. La prueba no mide físicamente la luz del monitor o la señal acústica de un altavoz. La latencia mínima de salida, la cola de presentación y los cambios bruscos de cámara durante el último bloque de audio limitan la precisión. Con la interfaz oculta o sin Element Timing se usa una estimación a partir de fotogramas recientes.

La [prueba de audio a 48 kHz](../scripts/acoustics.mjs) también simula un primer fotograma presentado con 83 ms de retraso. La señal de un impulso a 75 m aparece a los 302 ms desde el envío del fotograma, unos 219 ms después de la presentación simulada.

### Grabaciones de la aplicación

Estas tomas independientes conservan las pistas originales. La grabadora recibe el lienzo directamente y utiliza un reloj distinto al de presentación de la pantalla. [El análisis de los WebM](../scripts/sync.mjs) compara el máximo de luz con el primer bloque fuerte de audio.

| Toma | Recorrido previsto | Desfase de las pistas |
| --- | ---: | ---: |
| [Nitro de cerca](cerca-0.11.webm) | 3 ms | 52 ms |
| [Color Show en seguimiento](seguimiento-0.11.webm) | 226 ms | 235 ms |
| [Color Show desde el mirador](mirador-0.11.webm) | 575 ms | 599 ms |

En la toma cercana la diferencia de 49 ms supera un fotograma a 30 fps. Este archivo ilustra la diferencia entre el golpe cercano y los lejanos, pero carece de precisión para medir un recorrido de tres milisegundos.

## Desde el punto de lanzamiento en 0.12

En los dos vuelos de Color Show la cámara se quedó a 1,65 m de altura, con un desplazamiento medido inferior a un milímetro entre la primera emisión de la mecha y la apertura. Los dos encuadres siguen el vuelo girando hacia el cielo. La columna de distancia mide la línea recta entre la fuente y el oído. Incluye la deriva lateral del cohete.

| Prueba en Chrome a 1280 × 800 | Distancia a la mecha | Distancia al estallido | Tiempo de propagación calculado | Del destello al golpe en la mezcla |
| --- | ---: | ---: | ---: | ---: |
| Color Show en seguimiento | 4,1 m | 94,2 m | 275 ms | 275,3 ms |
| Color Show a pie de calle | 5,5 m | 99,3 m | 289 ms | 283,3 ms |
| Nitro de cerca | — | 1,0 m | 3 ms | 14,0 ms |

La [prueba en directo](../scripts/presentation.mjs) lee la energía de cada bloque de la mezcla después del compresor mediante un AudioWorklet. Cuenta como inicio el primer bloque que supera el 10 % de la energía máxima del golpe. Busca también en el intervalo que precede al sonido previsto para detectar golpes adelantados. Compara ese instante con el marcador de presentación del mismo fotograma mediante el reloj de salida de Chrome. Las cifras estiman la sincronización en el navegador. El monitor, la conexión de audio y los altavoces pueden añadir sus propias latencias.

En otros dos lanzamientos se guardaron las pistas de vídeo y audio que genera la aplicación. La [comprobación de las grabaciones](../scripts/sync.mjs) detecta el salto de luminosidad del primer destello. La corona puede ocupar más píxeles brillantes más tarde. El audio se analiza en bloques de 5 ms. El vídeo a 30 fps puede separar fotogramas más de 33 ms.

| Grabación | Tiempo de propagación calculado | Destello | Golpe | Diferencia |
| --- | ---: | ---: | ---: | ---: |
| [Seguimiento](seguimiento-0.12.webm) | 239 ms | 5,237 s | 5,500 s | 263 ms |
| [Calle](calle-0.12.webm) | 252 ms | 5,366 s | 5,627 s | 261 ms |

## Retardo ajustable y tandas en 0.13

Con una cámara inmóvil y sin viento, el juego divide la distancia en dos. Los primeros 10 m transcurren a velocidad natural. La duración del resto se multiplica por el factor elegido. En una [prueba de audio a 48 kHz](../scripts/acoustics.mjs) con la misma onda a 100 m se midieron 291 ms a 1×, 554 ms a 2× y 1.078 ms a 4×. A 4 m y 4× se midieron 12 ms. El valor de 2× está pensado para facilitar la percepción del intervalo entre destello y golpe.

En tres lanzamientos de Color Show diferentes, [la prueba en Chrome](../scripts/presentation.mjs) midió la salida de la mezcla después del compresor y el instante de presentación de la imagen. Se mantienen los límites de medición indicados en la sección anterior.

| Ajuste | Distancia al abrir | Retardo calculado | Retardo en la mezcla |
| --- | ---: | ---: | ---: |
| 1× | 79,7 m | 232 ms | 228,7 ms |
| 2× | 92,3 m | 509 ms | 503,5 ms |
| 4× | 84,4 m | 896 ms | 892,8 ms |

La [prueba de grupo](../scripts/rockets.mjs) cubre el despegue simultáneo de ocho modelos, el lanzamiento escalonado, la posición de las boquillas y la cancelación. La [prueba de vuelo](../scripts/salvo.mjs) verifica el origen del sonido y del humo, las aperturas y la liberación de recursos. La [prueba de interfaz](../scripts/rocket-controls.mjs) coloca un Thunder entre dos Color Show, repite la tanda y retira piezas.

[Grabación de la aplicación con cuatro Color Show, intervalo de 0,5 s y retardo 2×](tanda-0.13.webm).

## Figuras y baterías de 0.14

En la [exhibición Phoenix de Nagaoka de 2015, versión sin audio](https://commons.wikimedia.org/wiki/File%3ANagaoka_Festival_Fireworks_2015_Phoenix_20150802_%28No_audio_version%29.webm) se ve un cambio de escala entre 00:52 y 00:55. Mientras se apagan los puntos de las coronas superiores, los trazos inferiores se cruzan y asciende una nueva fila. Entre 02:20 y 02:27 se superponen arcos dorados antes de que desaparezca la caída anterior. **Hora dorada** traslada esas dos ideas a una sola vista desde la calle. Sus tiempos y posiciones se han elegido para el espacio del juego.

La [descripción de una batería publicada por Petardos CM](https://www.youtube.com/watch?v=UYu7lWxTEB0) combina abanicos, recorridos en Z y grupos verticales. El título y la descripción mencionan nombres de producto distintos. Solo se tomaron como referencia los tipos de formación. La [guía de Spirit of ’76](https://76fireworks.com/2018/06/01/fireworks-effects/) distingue el entramado del brocado, el movimiento de los peces y las ramas de la palmera. La [guía de Firework Crazy](https://fireworkscrazy.co.uk/a-guide-to-firework-effects/) ilustra la división en cruz de la crossette. Los nombres, los gráficos y los programas de estos 56 artículos se han creado para Afterflare.

### Del programa al vuelo

Los [programas](../src/shows.ts) agrupan 531 salidas. Las agrupaciones simultáneas comparten un instante de salida y cada proyectil conserva un vuelo independiente. Los rangos de altura, la dispersión y la escala son parámetros del mundo virtual. El instante de la apertura depende del [vuelo integrado](../src/fx/flight.ts). No se reproduce un vídeo ni se obliga a los puntos a recorrer una trayectoria dibujada.

En el momento de la apertura, [las figuras](../src/fx/figures.ts) distribuyen velocidades en el espacio. Se toma la orientación de la cámara en ese momento para que los dibujos se lean desde la calle, incluso al mirar hacia el cenit. El dibujo permanece en el mundo al mover la cámara. Es una concesión visual. El rozamiento, la gravedad, las fuerzas laterales y el viento deforman las figuras. En Géminis, Cinco soles y Cruz de Malta, cada ruptura secundaria parte de la posición alcanzada por el punto que se separa. Allí se generan su luz, su sonido y su humo.

La [vista Cielo](../scripts/skies.mjs) fotografía una ejecución con semilla fija, una lente frontal y un fondo nocturno limpio. En partida cambian la perspectiva, el viento y el azar. La [grabación de Gran Vía](gran-via-0.14.webm) muestra la aplicación en Chrome, con su salida WebGL y la mezcla de audio del juego. Las ilustraciones y efectos son aproximaciones artísticas. No se han calibrado contra mediciones instrumentales de artículos comerciales.

### Verificación

Las pruebas de [figuras](../scripts/figures.mjs) y [programas](../scripts/shows.mjs) comprueban la separación de las luces, las rupturas secundarias, la pausa de Espejismo, la coincidencia de las salidas simultáneas al cambiar la duración y la entrada de las aperturas en el encuadre. En Chrome, [la prueba de orígenes](../scripts/origins.mjs) recorrió 278 poses de los 139 artículos y contrastó 4.727 emisiones con los modelos. También se abrió el archivo autónomo sin red y se lanzaron Apoteosis y Saturno.
