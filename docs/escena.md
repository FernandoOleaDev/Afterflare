# La calle y los efectos de Afterflare

El barrio del Olivo es un escenario ficticio construido al ejecutar el juego. La cámara puede recorrer la calzada y las aceras, girar en los dos sentidos y elevarse hasta ver los tejados. Las ventanas representan estancias iluminadas y las fachadas delimitan la zona transitable. La escala de los artículos, las trayectorias y los tiempos se han adaptado al encuadre del juego.

![Primer plano del encendido manual, capturado en Chrome](mechero.webp)

## De la geometría al fotograma

- [La calle](../src/street.ts) comparte coordenadas con los artículos, el vuelo, los restos y la cámara. El asfalto combina dos escalas de árido con mapas de normales, rugosidad, desgaste, líneas y pasos de peatones. Una segunda proyección de sombra conserva la silueta de las partes que se consumen.
- [Las 24 casas](../src/world/village.ts) incluyen aleros, persianas, toldos, balcones, cerámica y rejas. El material de las ventanas y la iluminación de las farolas cambian con la hora. [Los árboles](../src/world/garden.ts) combinan ramas tridimensionales y grupos de hojas con transparencia. [El paisaje](../src/world/vista.ts) incluye un campanario, viviendas y varias cadenas de montañas de menor detalle.
- [La atmósfera](../src/world/sky.ts) calcula el cielo según el rayo de visión. El sol, la luna, las estrellas y las nubes se evalúan en el shader. Las texturas de la calle describen superficies. No se carga ningún panorama ni vídeo de fondo.
- [La cámara](../src/camera.ts) sigue al emisor real, puede orbitar la pieza o se mueve con el usuario. [El postprocesado](../src/world/lens.ts) usa [UnrealBloomPass](https://threejs.org/docs/pages/UnrealBloomPass.html) de Three.js en equipos con renderizado en coma flotante. En otros equipos se omite el resplandor de pantalla. En el primer plano, la distancia de enfoque sigue la punta de la mecha. Se calcula un círculo de confusión a partir de la profundidad y se descartan muestras que cruzan el contorno de un objeto cercano. Una curva suaviza las altas luces antes de convertir el resultado a sRGB.
- La cámara usa tiempo real. La simulación puede avanzar a cuatro velocidades, detenerse o dar pasos de 1/60 s. Durante la pausa puedes moverte con WASD, orbitar con O y usar la rueda para inspeccionar el fuego.

## Llama, contacto y desgaste

El [mechero](../src/world/lighter.ts) ocupa una capa en primera persona. Al pulsar se genera una [llama volumétrica](../src/world/flame.ts). Se transportan calor y velocidad en 25 344 celdas (24 × 44 × 24) con integración por punto medio y seis iteraciones de presión por paso. El cálculo incluye flotabilidad, viento, remolinos y enfriamiento. El shader integra la luz con 64 muestras por rayo. El código de [contacto](../src/ignition.ts) consulta la temperatura de esa rejilla en la dirección de la punta de la mecha. El calor acumulado decae al retirar el mechero.

La técnica de transporte se inspira en el capítulo [Fast Fluid Dynamics Simulation on the GPU](https://developer.nvidia.com/gpugems/gpugems/part-vi-beyond-triangles/chapter-38-fast-fluid-dynamics-simulation-gpu). Se estudió el volumen de [THREE.Fire](https://github.com/mattatz/THREE.Fire). La implementación propia permite consultar el campo térmico desde la lógica de juego. También se revisó [Three.js Fire Pro](https://github.com/dgreenheck/threejs-fire-pro/blob/main/README.md), orientado a WebGPU. Aquí se usa WebGL 2 para el render y la CPU para el campo de calor de la llama. La presión es una corrección numérica de la velocidad local. La química real y la interacción térmica de todo el barrio están fuera del modelo.

[La mecha](../src/products.ts) tiene un recorrido tridimensional, relieve helicoidal y fibras. El punto de emisión recorre esa curva mientras se acorta. [El material](../src/world/combustion.ts) cambia por zonas, con fisuras, pliegues, bordes al rojo, pérdida de recubrimiento y ceniza. Las bengalas se consumen a lo largo de cada varilla, la traca avanza de un extremo al otro y las baterías emiten desde las bocas de sus mallas. [Los remates de cartón](../src/products/paper.ts) tienen pliegues, bordes enrollados y fibras que siguen el extremo del cordón. Los tiempos y perfiles de desgaste son artísticos.

![Frente de la mecha visto en pausa y con zoom](mecha.webp)

## Humo volumétrico en WebGL 2

El [volumen](../src/fluid/volume.ts) usa 663 552 celdas. La GPU trabaja con 96 cortes dispuestos en un atlas de 12 × 8. Dos destinos de color guardan velocidad y calor por un lado y pigmento y densidad por otro. En el encendido manual la malla abarca 72 cm virtuales de ancho. Al arrancar el efecto se reasigna al entorno del artículo, con una escala diferente para cada familia.

[El cálculo del flujo](../src/fluid/dynamics.ts) transporta esas cantidades por el campo de velocidades, corrige la difusión con un paso limitado de MacCormack y aproxima la presión con diez iteraciones de Jacobi. Se añaden flotabilidad y vorticidad. La calzada, las aceras y las fachadas se aproximan mediante planos. Cuando se corta la emisión, el dominio puede desplazarse con el viento. La referencia de partida fue [Real-Time Simulation and Rendering of 3D Fluids, GPU Gems 3](https://developer.nvidia.com/gpugems/gpugems3/part-v-physics-simulation/chapter-30-real-time-simulation-and-rendering-3d-fluids).

[La iluminación](../src/fluid/optics.ts) calcula la transmisión de la luz del sol dentro del volumen y añade luz del cielo, las farolas y el destello. Cada rayo termina en la superficie opaca más próxima, al salir del dominio o al alcanzar suficiente opacidad. Se recorren hasta 110 muestras. Una segunda consulta desde el pavimento proyecta la sombra de la nube. El detalle fino usa ruido tridimensional que se desplaza con el flujo.

![Humo con luz solar, visto desde la cámara inicial](humo.webp)

[La prueba de GPU](../scripts/flow.mjs) lee el campo de densidad al empezar y 34 pasos más tarde. Comprueba ascenso, pérdida de densidad, orientación del desplazamiento lateral y estabilidad en calma. En el juego no se leen los resultados de vuelta a la CPU.

## Chispas y residuos

[Las partículas](../src/fx.ts) se integran por subpasos con arrastre, gravedad y viento variable. Los granos pueden partirse en otros más pequeños, enfriarse, rebotar y producir nuevas chispas en el impacto. [El render](../src/fx/render.ts) conserva las estelas y suaviza las líneas finas. Se consultaron las referencias de [chispas de SideFX](https://www.sidefx.com/docs/houdini/pyro/sparks.html) y [líneas prefiltradas de GPU Gems 2](https://developer.nvidia.com/gpugems/gpugems2/part-iii-high-quality-rendering/chapter-22-fast-prefiltered-lines). El humo aéreo, las emisiones pequeñas y el detalle fuera de la malla se representan con partículas 3D orientadas hacia la cámara. Las [cenizas y los fragmentos](../src/world/ash.ts) tienen velocidad, giro, enfriamiento, rebotes y reposo. El papel puede seguir ardiendo en el suelo y desprender pequeñas bocanadas de humo hasta enfriarse. Se aproximan las colisiones con bordillos, calzada y planos de fachada. El mobiliario fino y cada hoja de los árboles quedan fuera del cálculo de colisión.

![Humo y restos depositados en la calzada](ceniza.webp)

## Sonido y grabación

[Web Audio](../src/audio.ts) sintetiza cada voz y las primeras reflexiones de la calle. Los restos que golpean el suelo generan breves ruidos filtrados. La pausa suspende el contexto de audio. La velocidad cambia el tono y la duración de los sonidos nuevos, sin recalcular los ya iniciados. La posición y orientación del oyente al producirse cada sonido afectan al nivel, la panorámica, el retardo y la pérdida de agudos. [La grabadora](../src/record.ts) recoge la salida de WebGL y la mezcla interna, sin activar el micrófono. Se necesita un navegador que permita capturar el lienzo y codificar con MediaRecorder. El fichero se guarda localmente como WebM o MP4 según compatibilidad.

## Materiales

Las siguientes superficies de [Poly Haven](https://polyhaven.com/license) se distribuyen bajo CC0. Se convirtieron a WebP de 1024 × 1024 para el juego. La escena completa se sirve desde el proyecto y también va incluida en el archivo autónomo.

| Superficie | Autoría | Mapas |
| --- | --- | --- |
| [Asphalt 03](https://polyhaven.com/a/asphalt_03) | Charlotte Baglioni y Dario Barresi | Color, normal OpenGL y rugosidad |
| [Aerial Asphalt 01](https://polyhaven.com/a/aerial_asphalt_01) | Rob Tuytel | Color |
| [Concrete Pavement 02](https://polyhaven.com/a/concrete_pavement_02) | Charlotte Baglioni | Color y normal OpenGL |
| [White Stucco 02](https://polyhaven.com/a/white_stucco_02) | Dimitrios Savva | Color |
| [White Sandstone Bricks](https://polyhaven.com/a/white_sandstone_bricks) | Rob Tuytel | Color |
| [Roof Tiles](https://polyhaven.com/a/roof_tiles) | Stephan Seeliger | Color |
