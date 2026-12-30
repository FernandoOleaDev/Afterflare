# De los artículos al simulador

Afterflare 0.4 combina modelos numéricos de gráficos interactivos y decisiones de dirección artística. El objetivo es que un cambio en el entorno tenga consecuencias observables durante una partida. Los datos del [catálogo visual](referencias.md) sirven para reconocer una familia y su efecto. Los parámetros internos son de juego. No se estiman composiciones, masas de carga, montajes, presiones de explosión ni distancias de seguridad.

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
