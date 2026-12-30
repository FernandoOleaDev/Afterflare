# La calle y los efectos de Afterflare

El barrio del Olivo es un escenario ficticio construido al ejecutar el juego. La cámara puede recorrer la calzada y las aceras, girar en los dos sentidos y elevarse hasta ver los tejados. Las ventanas representan estancias iluminadas y las fachadas delimitan la zona transitable. La escala de los artículos, las trayectorias y los tiempos se han adaptado al encuadre del juego.

![Primer plano del encendido manual, capturado en Chrome](mechero.webp)

## De la geometría al fotograma

- [La calle](../src/street.ts) comparte coordenadas con los artículos, el vuelo, los restos y la cámara. El asfalto combina dos escalas de árido con mapas de normales, rugosidad, desgaste, líneas y pasos de peatones. Una segunda proyección de sombra conserva la silueta de las partes que se consumen.
- [Las 24 casas](../src/world/village.ts) incluyen aleros, persianas, toldos, balcones, cerámica y rejas. El material de las ventanas y la iluminación de las farolas cambian con la hora. [Los árboles](../src/world/garden.ts) combinan ramas tridimensionales y grupos de hojas con transparencia. [El paisaje](../src/world/vista.ts) incluye un campanario, viviendas y varias cadenas de montañas de menor detalle.
- [La atmósfera](../src/world/sky.ts) calcula el cielo según el rayo de visión. El sol, la luna, las estrellas y las nubes se evalúan en el shader. Las texturas de la calle describen superficies. No se carga ningún panorama ni vídeo de fondo.
- [La cámara](../src/camera.ts) sigue al emisor real, puede orbitar la pieza o se mueve con el usuario. [El postprocesado](../src/world/lens.ts) usa [UnrealBloomPass](https://threejs.org/docs/pages/UnrealBloomPass.html) de Three.js en equipos con renderizado en coma flotante. En otros equipos se omite el resplandor de pantalla. Una curva suaviza las altas luces y se convierte el resultado a sRGB.

## Llama, contacto y desgaste

El [mechero](../src/world/lighter.ts) ocupa una capa en primera persona. Al pulsar se genera una [llama volumétrica](../src/world/flame.ts). Cada paso transporta calor entre 16 000 celdas, con flotabilidad, viento, remolinos, entrada de aire y pérdida de calor. El shader integra la luz con 36 muestras por rayo. El código de [contacto](../src/ignition.ts) consulta la temperatura de esa rejilla en la dirección de la punta de la mecha. El calor acumulado decae al retirar el mechero.

La técnica de transporte se inspira en el capítulo [Fast Fluid Dynamics Simulation on the GPU](https://developer.nvidia.com/gpugems/gpugems/part-vi-beyond-triangles/chapter-38-fast-fluid-dynamics-simulation-gpu). Se estudió el volumen de [THREE.Fire](https://github.com/mattatz/THREE.Fire). La implementación propia permite consultar el campo térmico desde la lógica de juego. El campo de velocidad es una aproximación local. No resuelve la presión del aire, la química de la llama ni la interacción térmica de todo el barrio.

[La mecha](../src/products.ts) tiene un recorrido tridimensional, relieve helicoidal y fibras. El punto de emisión recorre esa curva mientras se acorta. [El material](../src/world/combustion.ts) cambia por zonas, con fisuras, pliegues, bordes al rojo, pérdida de recubrimiento y ceniza. Las bengalas se consumen a lo largo de cada varilla, la traca avanza de un extremo al otro y las baterías emiten desde las bocas de sus mallas. Los tiempos y perfiles de desgaste son artísticos.

[Las partículas](../src/fx.ts) se integran por subpasos con arrastre, gravedad y viento variable. El humo combina columnas de partículas 3D con ruido turbulento en láminas orientadas a cámara. Las [cenizas y los fragmentos](../src/world/ash.ts) tienen velocidad, giro, enfriamiento, rebotes y reposo. Se aproximan las colisiones con bordillos, calzada y planos de fachada. El mobiliario fino y cada hoja de los árboles quedan fuera del cálculo de colisión.

![Humo y restos depositados en la calzada](ceniza.webp)

## Sonido y grabación

[Web Audio](../src/audio.ts) sintetiza cada voz y las primeras reflexiones de la calle. La posición y orientación del oyente al producirse cada sonido afectan al nivel, la panorámica, el retardo y la pérdida de agudos. [La grabadora](../src/record.ts) recoge la salida de WebGL y la mezcla interna, sin activar el micrófono. Se necesita un navegador que permita capturar el lienzo y codificar con MediaRecorder. El fichero se guarda localmente como WebM o MP4 según compatibilidad.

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
