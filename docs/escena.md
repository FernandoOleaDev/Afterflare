# La calle y los efectos de Afterflare

**Versión 0.14.0** · [Volver al proyecto](../README.md)

El barrio del Olivo es un escenario ficticio que Afterflare construye en el navegador. La calzada, las casas, los árboles, los artículos y los restos comparten un sistema de coordenadas 3D. Al caminar junto a una tienda cambia lo que se ve tras el cristal. Al subir con un cohete aparecen las cubiertas, el campanario y las laderas que antes tapaban las fachadas.

La escala, los tiempos, los perfiles de vuelo y las reacciones de los materiales se han ajustado para el juego. La simulación describe el aspecto y el movimiento de los efectos. Sus unidades térmicas y sus parámetros de vuelo carecen de valor predictivo para artículos reales.

![Primer plano del encendido manual, capturado en Chrome](mechero.webp)

## El visor y las piezas

El [visor 3D](../src/studio.ts) usa una cámara ortográfica, sombras y luces de estudio. La geometría de cada [pieza](../src/products.ts) es la que se coloca en la calle antes de encenderla. El visor crea un ejemplar independiente para poder girarlo sin alterar la posición ni la temperatura del que se está simulando. Al cerrar la ficha se liberan las mallas y texturas de esa copia.

Los [envases](../src/products/package.ts) incluyen estuches con tapas y solapas, cartones troquelados, fundas, blísteres y surtidos. En la vista de una batería cerrada se ve la cubierta de papel. En la pieza se ven las bocas que el juego utiliza durante el disparo. Amazon comparte una única boca entre sus emisiones. La superficie térmica de Kilauea sigue las seis caras del cuerpo y la de Yellowstone, el cilindro.

El [generador de miniaturas](../scripts/icons.mjs) dibuja en WebGL a 1152 × 864 y reduce la imagen con transparencia a 384 × 288. Las [fichas de referencia](productos.md) explican qué pudo comprobarse en fotografías comerciales y qué se interpretó. La comparación de fotografías se activa desde el catálogo y queda separada de las texturas del juego.

## El barrio, desde el suelo hasta la sierra

[La calle](../src/street.ts) combina mapas de color, normales y rugosidad de asfalto con una capa de reparaciones generada al arrancar. Dos escaneados de Poly Haven aportan variaciones de árido y relieve. Hay gravilla con geometría independiente a ras de suelo. El [mobiliario](../src/world/furniture.ts) incluye bancos y papeleras con obstáculos para la cámara a pie. Las grietas se ramifican a distintas escalas. El desgaste de las rodadas, las juntas, el árido y la pintura alteran el brillo de la calzada. Las tapas de registro, las rejillas y las piezas del bordillo tienen geometría propia.

A la distancia del mechero aparecen detalles más pequeños. El juego genera un mapa de altura de 512 × 512 texeles con fragmentos de árido irregulares. Las diferencias de altura entre vecinos dan la inclinación de cada faceta. Al mover la cámara, la altura desplaza ligeramente el punto donde se consulta la textura. El tamaño que ocupa cada píxel en el suelo determina cuánto detalle se conserva para reducir el parpadeo al alejarse.

[Las 24 casas](../src/world/village.ts) se organizan en cuatro manzanas. Las fachadas tienen huecos, jambas, persianas, toldos, rejas, balcones, áticos y aleros. Los números de portal, las placas de calle y los rótulos se pintan en un atlas de cerámica. Los cables aéreos unen soportes de las casas mediante tubos curvos. Cuando un cable ocupa menos de un píxel, el material compensa su grosor aparente con transparencia.

Las ventanas combinan estancias apagadas y encendidas, visillos, persianas y distintas tonalidades de luz. En algunos escaparates, el rayo de visión se cruza con una caja de poca profundidad para dar paralaje al fondo del local. Los marcos quedan delante y los visillos permanecen junto al cristal. Los interiores se observan desde la calle y no son transitables.

[La vegetación](../src/world/garden.ts) incluye troncos, ramas, frutos, alcorques y hojas secas plegadas sobre la acera. Las copas y las palmas combinan geometría curva con texturas que dejan pasar la luz entre las hojas. En [el paisaje](../src/world/vista.ts), las casas, los cortijos y los cipreses se apoyan en el mismo relieve que forma la sierra. La iglesia y el campanario se pueden ver desde distintos ángulos. La geometría pierde detalle en los barrios alejados.

## Qué luz se calcula al cargar

El [horneado de iluminación](../src/world/irradiance.ts) se ejecuta en la GPU a partir de las mallas del barrio. La escena estática se procesa antes de añadir los artículos móviles. En la configuración de mayor resolución se crea un mapa de 1536 × 3072 texeles que reúne la calzada, las aceras y las dos fachadas.

1. Dos cámaras ortográficas miden la profundidad de las fachadas. Así se distingue la distancia hasta una ventana retranqueada de la distancia hasta un balcón.
2. Una distribución de 32 direcciones sobre el hemisferio estima cuánta luz del cielo bloquean los edificios y la vegetación. Cada muestra se pondera por su orientación respecto a la superficie. La versión intermedia usa 16 direcciones y la de renderizado por CPU usa 6.
3. Cada una de las 14 farolas aporta dos vistas de profundidad, una hacia el suelo y otra hacia la fachada. Se acumula cuánta luz llegaría sin obstáculos y cuánta queda tras considerar toldos, cornisas, barandillas y hojas.
4. El mapa filtrado conserva la oclusión ambiental y la luz de las farolas. Los mapas intermedios de profundidad se liberan. Las casas también tienen sombras de contacto en los salientes y el barrio lejano dispone de su propia proyección de sombras.

[Los materiales de la calle](../src/world/lamps.ts) consultan ese mapa al dibujar la escena. La luz difusa bajo un balcón disminuye aunque la cámara se mueva. Los reflejos brillantes, en cambio, siguen dependiendo de la posición del observador, la normal de la superficie y las farolas próximas.

El juego captura además ambas hileras de casas de día y de noche en luz lineal. Para reflejarlas en el asfalto y los cristales, calcula dónde cortaría el rayo reflejado el plano de la fachada. La rugosidad determina cuánto se difumina la muestra. Estas capturas contienen fachadas, árboles, farolas y escaparates estáticos. Los objetos que pasan después y las explosiones no aparecen como imágenes especulares en ellas. Los destellos sí iluminan la escena y el aire mediante luces dinámicas.

## Qué cambia en cada fotograma

[El cielo](../src/world/sky.ts) se evalúa según la dirección de la mirada. El sombreado calcula estrellas, relieve aparente de la luna, dispersión alrededor de los astros y una capa de nubes sobre una superficie curva. La neblina junto al horizonte recoge parte de la luz del pueblo. La escena no necesita un panorama fotográfico ni un vídeo de fondo.

La transición entre noche y día mezcla la luz direccional, la luz del cielo y del suelo, la niebla, los interiores, las farolas y los reflejos. El mapa de sombras del sol usa filtrado PCF y alcanza 4096 × 4096 texeles. Una [proyección local de 384 × 384](../src/world/shadow.ts) sigue la silueta del artículo sobre el asfalto y recoge los cambios de forma de la mecha y del envoltorio.

[El aire](../src/world/air.ts) y el humo del efecto se calculan por separado. El primer paso integra 54 muestras entre el observador y la escena visible, más próximas entre sí cerca de la cámara. Consulta la sombra del sol para formar haces entre obstáculos, incorpora la luz de las farolas y responde al destello activo. La densidad ambiental disminuye con la altura. El cálculo se realiza a resolución reducida y se filtra al componerlo con la imagen.

[La lente](../src/world/lens.ts) conserva la luz en alto rango dinámico cuando WebGL 2 permite renderizar en coma flotante. En primer plano, la distancia de enfoque sigue la punta de la mecha. El desenfoque usa la profundidad para evitar que el fondo invada el borde de una fibra cercana. Después se combinan el resplandor de las fuentes intensas, la adaptación de color al día o la noche y una curva que comprime las altas luces. El último paso codifica la imagen en sRGB.

[La cámara](../src/camera.ts) puede recorrer el barrio, orbitar la pieza, seguir al emisor y encuadrar la expansión de la copa a partir de los puntos luminosos que siguen activos. Su reloj es independiente del de la simulación. A 1×, 0,5×, 0,25× y 0,1× se puede cambiar de perspectiva. En pausa se puede mover la cámara y avanzar el mundo en pasos de 1/60 s.

## Encendido, mecha y material

[El mechero](../src/world/lighter.ts) ocupa una capa en primera persona. La [llama](../src/world/flame.ts) usa una rejilla local de 24 × 44 × 24 celdas que la CPU puede consultar durante el encendido. Cada paso transporta velocidad, calor y un trazador de vida más corta. El flujo responde al movimiento de la fuente, el viento, la flotabilidad, los remolinos y el enfriamiento. Seis iteraciones de Gauss-Seidel con sobrerrelajación corrigen la velocidad a partir de la presión. La GPU integra hasta 64 muestras por rayo para dibujar la llama.

[El contacto](../src/ignition.ts) combina la distancia en pantalla con la temperatura que encuentra el rayo hacia la punta de la mecha. La transferencia varía entre fibras. Si se retira el mechero, el calor acumulado disminuye. Al encender en automático, el juego inicia el mismo modelo de propagación sin exigir apuntar con el mechero.

[La mecha](../src/products.ts) sigue una curva tridimensional. El tejido combina relieve helicoidal, hebras cruzadas, tinte irregular y fibras sueltas. El [modelo térmico](../src/world/thermal.ts) separa 112 posiciones longitudinales y 12 hebras. El calor avanza a lo largo de cada hebra y pasa a las contiguas. La posición del frente determina dónde aparecen la llama, las chispas y el humo. Los [remates de papel](../src/products/paper.ts) siguen la curva al acortarse el cordón.

En los cohetes, la longitud de la curva expuesta cambia la escala del cálculo térmico. Dos encendidos de la misma fibra en el mismo estado avanzan igual en vista manual y automática. La densidad varía por secciones y por hebra. La masa que se pierde durante cada paso alimenta el brillo y el siseo. La tangente local del cordón orienta la primera salida de chispas y humo. A continuación los transportan el integrador de partículas y la rejilla de fluido.

![Primer plano del cordón de Color Show aislado en el visor de prueba](cordon-color-show.webp)

![Frente de la mecha visto en pausa y con zoom](mecha.webp)

[La superficie del artículo](../src/world/material.ts) se representa mediante una lámina de 112 × 88 celdas. La tapa de una batería dispone de otra rejilla de 112 × 112. En pasos de 1/96 s se actualizan por separado el calor, la humedad, el papel sin consumir, el carbón y la cantidad de material que sigue unido. El grosor local, los vecinos calientes y la dirección del aire influyen en la evolución. El calor puede seguir propagándose después de terminar la emisión.

El modelo comprueba qué zonas conservan una conexión con los puntos de sujeción. Cuando se rompe la última unión, la parte aislada se desprende y alimenta el sistema de fragmentos. En las piezas con soporte rígido queda una capa carbonizada. Por eso el final de una emisión puede dejar a la vista un tubo, una tapa o un armazón ennegrecido. El área arrancada se representa con una muestra de fragmentos para limitar el coste.

[El sombreado del material](../src/world/combustion.ts) lee una versión compacta de esos campos. El papel se contrae, se curva según la diferencia entre zonas vecinas y deja ver fibras y bordes incandescentes. La pérdida de soporte determina qué zonas desaparecen. La llama de superficie intenta permanecer en una zona caliente conectada hasta que se agota allí el material.

En Imperial, Kilauea y Yellowstone, la tapa intercambia calor con su perímetro. Desde allí el calor puede pasar a la envoltura y al cartón. Los dos últimos tienen campos de masa independientes. La altura del soporte cambia al perder rigidez y la inclinación depende del lado más dañado. Este modelo de deformación es aproximado. No resuelve tensiones elásticas en una lámina continua.

| Inicio | Durante el chorro | Tras el enfriamiento |
| --- | --- | --- |
| ![Imperial en reposo](imperial-inicio.webp) | ![Chorro de Imperial](imperial-chorro.webp) | ![Cartón y cenizas](imperial-final.webp) |

## Material granular

El [lecho de granos](../src/grains/bed.ts) cubre una parcela de 144 × 104 celdas que se actualiza a 90 pasos por segundo simulado. Cada celda almacena tres inventarios independientes, residuo, relieve y calor. Si el desnivel local supera el límite de reposo, el material cae hacia una de ocho vecinas. El cálculo tiene en cuenta la mayor distancia en diagonal y conserva las proporciones de las capas al moverlas.

El puntero se proyecta sobre los triángulos del relieve actual. El contacto con la llama aporta energía en el punto alcanzado. El calor se intercambia entre celdas y se pierde al enfriarse, con un sesgo según el viento. La reacción consume material y deja parte de su masa en forma de residuo. El porcentaje de masa perdida descuenta lo retirado con el borrador. El relieve, el color y los granos dibujados se recalculan a partir de ese mismo estado.

El [laboratorio](../src/grains/lab.ts) busca máximos locales de actividad. Hasta seis celdas alimentan el humo, las chispas y las cenizas y dos alimentan los campos de llama. Se evitan así fuentes situadas entre dos montones. Los [granos de residuo](../src/grains/residue.ts) salen de una celda concreta y restan masa de ella. Pueden volver al relieve al aterrizar o cruzar un borde abierto. Esta escena no emplea el emisor de trozos de papel. El modelo representa alturas y mezclas por celda. No calcula contactos individuales entre todos los granos, química ni presión de combustión. Los materiales y los valores son ficticios.

![Contacto inicial en el centro de la superficie y muestras laterales separadas](polvos-encendido.webp)

## Movimiento y familias de efectos

La [guía de estrenos](estrenos.md) muestra los 32 efectos del cielo añadidos en 0.14, junto con 24 baterías que los combinan. Cada batería define una serie de salidas y deja que el vuelo determine el punto y el instante de apertura.

- **Petardos.** El [grupo](../src/batch.ts) dispone de hasta ocho [cuerpos](../src/fx/toss.ts) con dos masas por tubo o extremos coincidentes para la esfera. En subpasos de hasta 1/180 s actúan gravedad, arrastre y fricción. Cinco iteraciones de restricciones corrigen separaciones y contactos. Los extremos del tubo reciben impulsos distintos y eso cambia el giro. Al perder una pieza, las cercanas pueden saltar. Cada curva de mecha, su punto caliente, su humo y su sonido se transforman con el cuerpo que se mueve. La fila y el montón se dejan asentar antes de encenderlos.
- **Cohetes, candelas y baterías.** [El vuelo](../src/fx/flight.ts) depende de la velocidad relativa al aire, la resistencia, la gravedad y pequeñas variaciones de dirección. Cada cohete individual arranca en reposo. El mismo valor de empuje gobierna la aceleración, [el chorro](../src/fx/motor.ts), el calor que llega al borde de la envoltura y el sonido de la boquilla móvil. El primer soplido carece del golpe y el destello radial de las baterías. El motor se extingue y el cohete conserva su velocidad. La pérdida de velocidad ascendente determina cuándo se abre la copa. Las baterías combinan un ritmo propio con variaciones entre disparos. Cada salida calienta la zona de la tapa correspondiente a su boca.
- **Alas y discos.** El giro, la inclinación y la pérdida de sustentación modifican la posición y la orientación del cuerpo. Las alas pueden elevarse, volcar, caer y volver a apoyarse. El disco terrestre gira y se desliza sobre el plano de contacto.
- **Tracas.** [Cada eslabón](../src/fx/chain.ts) tiene un cuerpo móvil. La señal recorre los enlaces en orden mientras cada pieza puede desplazarse, girar, rebotar o recibir un impulso de otra. La posición actual del cuerpo determina dónde se produce su efecto y dónde se oye. La [cuerda en zigzag](../src/products/garland.ts) se apoya en nudos y extremos medidos en los modelos. Los enlaces pueden romperse. Al desaparecer cada cilindro, cinco fragmentos conservan parte de su velocidad. El mapa de sombras acompaña el centro del conjunto, incluida la fase de caída de los restos.
- **Bengalas, fuentes y humo.** Las cinco varillas de las bengalas tienen frentes independientes. En las fuentes y los botes de humo, la emisión sostenida aporta calor cerca de la salida. El resto del recubrimiento responde al calor que recibe de las zonas vecinas.

![Traca en cámara de seguimiento](traca.webp)

## Cohetes en grupo

La [disposición](../src/rocketPlan.ts) guarda el artículo y la posición de cada cohete sobre el suelo. La numeración sigue el orden de colocación. La rueda del ratón, la cámara y la pausa conservan esos puntos. Al repetir la tanda se genera un vuelo nuevo para cada pieza.

El [grupo](../src/rocketGroup.ts) estima la duración de las mechas sobre una copia de su estado térmico y programa los encendidos para coordinar los despegues. Cada mecha se consume en el simulador. La salida simultánea espera a que se consuman todas. Los intervalos se resuelven con la precisión del paso de simulación. La cámara encuadra el grupo. El medidor de vuelo sigue al cohete más alto en ascenso y cada sonido viaja desde su emisor individual.

Se conserva el máximo detalle del modelo principal. Los demás usan la misma silueta y geometría de encendido con menos detalle. Cuando coinciden más de dos coronas, disminuye el muestreo de estelas largas y polvo luminoso. Cada estrella mantiene su trayectoria y cada cohete genera su propia apertura.

## Humo volumétrico

Las [anclas](../src/products/anchors.ts) pertenecen a los modelos. La boca del bote, el escape del cohete y las puntas de las varillas se transforman con la misma matriz que la geometría. En los botes, un segundo punto del borde permite recuperar el radio del cilindro. La pared bloquea el paso del fluido y se restituye el flujo de la abertura después de proyectar la velocidad. Los emisores continuos reparten la densidad entre los subpasos de cada fotograma. La corrección de presión no convierte una fuente sostenida en un pulso entrecortado.

[El sistema de humo](../src/fluid/volume.ts) mantiene tres volúmenes locales. Pueden coexistir la última voluta de la mecha, la nube de la calle y la estela aérea. Los dominios grandes se activan según se necesitan.

| Zona | Rejilla habitual | Rejilla al detectar renderizado por CPU | Iteraciones de Jacobi por paso |
| --- | --- | --- | --- |
| Mecha y primer plano | 96 × 72 × 96 | 40 × 32 × 40 | 14 |
| Calzada y artículo | 128 × 96 × 128 | 40 × 32 × 40 | 14 |
| Columna aérea | 104 × 160 × 104 | 40 × 64 × 40 | 10 |

Cada rejilla se distribuye en cortes dentro de una textura 2D. La GPU conserva velocidad y calor en un destino de renderizado, pigmento y densidad en otro. [El cálculo del flujo](../src/fluid/dynamics.ts) transporta esas cantidades, aplica una corrección limitada de MacCormack para reducir la pérdida de detalle y calcula la vorticidad y la divergencia. Tras aproximar la presión mediante Jacobi, resta su gradiente al campo de velocidad.

La rejilla de primer plano se recentra en pasos enteros conservando las celdas comunes. Al pasar de mecha a chorro, el humo residual se remuestrea en la nueva escala. En botes, fuentes y polvos, cada muestra de la boca se inyecta una sola vez. Las dos mallas intercambian pigmento, calor y velocidad en la zona de solape. Las emisiones de distintas mechas se mantienen separadas. Si se llena el búfer de impulsos se combina el par más cercano conservando el pigmento integrado. Sus presiones se resuelven por separado. Al cesar la emisión, una nube puede desplazarse con el viento. Los límites son abiertos y el humo que sale de los dominios deja de resolverse. No se simula el aire de todo el barrio como un único fluido.

[La óptica del humo](../src/fluid/optics.ts) calcula la transmisión de luz y el sombreado dentro de la nube. El rayo de cámara toma hasta 204 muestras por volumen y termina al encontrar una superficie opaca, salir de la rejilla o perder suficiente transmisión. Un ruido tridimensional que acompaña al flujo aporta detalle por debajo del tamaño de celda. Para las superficies receptoras próximas al suelo, otro recorrido de 32 muestras estima la sombra de la nube hacia el sol o una farola. La sombra puede verse también sobre una fachada baja.

![Humo con luz solar visto en seguimiento](humo-azul.webp)

La [estela de cada cohete](../src/fluid/wake.ts) mantiene una línea de elementos que se desplazan con el aire y envejecen. La sección de cada tramo es gaussiana. El radio de la estela naciente ya no depende del tamaño de las celdas que se usan para la corona. Los segmentos solo enlazan muestras del mismo emisor. El rastro del motor se atenúa durante el ascenso. El viento y un campo local de remolinos deforman los tramos después de su emisión. Este campo se obtiene calculando el rotacional de un potencial vectorial sobre una rejilla periódica e interpolando el resultado a dos escalas.

La [apertura](../src/fx.ts) entrega una nube central al volumen superior. Las estrellas con estela depositan trazos nuevos en su trayectoria. Cuando una de ellas se fragmenta, el estallido secundario deja humo justo donde se produjo el destello. La luz de otra apertura puede iluminar el pigmento que aún está en suspensión. El presupuesto visual es de 12.288 segmentos. Si se llena, el dibujado da prioridad a los más recientes.

![Humo tras la apertura](humo-0.9.webp)

## Chispas, cenizas y restos

[Las partículas](../src/fx.ts) evolucionan en subpasos con arrastre, gravedad y viento variable. Los granos pueden partirse, enfriarse, rebotar y producir nuevas chispas al impactar. [El render de las estelas](../src/fx/render.ts) proyecta los dos extremos del intervalo de exposición y reparte la luz a lo largo del recorrido. Los segmentos ya emitidos pueden seguir derivando cuando se apaga la punta.

[Los fragmentos](../src/world/flakes.ts) conservan pliegues, bordes rotos y partes del estampado. [El movimiento de los restos](../src/world/ash.ts) depende del área que presentan al aire. Un trozo de papel de canto ofrece menos resistencia que uno de cara. El empuje descentrado modifica su giro y, con ello, la resistencia del instante siguiente. Al aterrizar puede conservar su orientación y seguir perdiendo calor. Los restos calientes pueden soltar humo y las manchas de carbonilla quedan sobre el pavimento. El juego reutiliza los lotes de restos más antiguos en sesiones largas.

![Humo y restos depositados en la calzada](ceniza.webp)

## Altura y punto de escucha

En los cohetes grandes el integrador permite arcos más altos. Las ráfagas, el arrastre y las variaciones de cada vuelo siguen determinando dónde se abre la corona. Los metros corresponden a la escala del juego. Las alturas de los artículos comerciales no están certificadas por estas pruebas.

En **Calle** y **Seguimiento**, la cámara observa los cohetes desde el punto de lanzamiento, con los ojos a 1,65 m del suelo. Solo giran la vista y el encuadre. Para mantener la orientación cuando el cohete pasa por la vertical se conserva como referencia la dirección inicial hacia la base. El núcleo luminoso se apaga rápidamente. La intensidad de cada segmento de la estela depende de cuándo lo dejó la estrella, lo que evita que los primeros segmentos vuelvan a blanquear el centro.

En el **Mirador** se fija un trípode por encima del barrio. La cámara gira y ajusta la focal al seguir el objeto. Solo el control de distancia horizontal mueve el trípode. El selector admite entre 65 y 260 m. La altura del mirador, la del objeto y su deriva también intervienen en el tiempo de llegada. Desde esta vista los petardos se encienden sobre la calle.

![Apertura a más de 250 metros desde el mirador](mirador-0.11.webp)

## Sonido y grabación

[Web Audio](../src/audio.ts) sintetiza los transitorios, el ruido filtrado, los tonos, las crepitaciones y las colas graves. El clic del mechero, la llama, la mecha y los impactos de papel tienen voces distintas. Para evitar que una lluvia de fragmentos sature la mezcla, se selecciona un contacto destacado en cada intervalo breve.

[Las fuentes procedurales](../src/acoustics/textures.ts) combinan bandas de ruido, resonancias variables y grupos de impulsos breves. El motor usa una voz continua y recibe nuevas posiciones desde el integrador. Durante el ascenso, una segunda voz sigue el roce con el aire. Su nivel depende de la velocidad relativa al viento y decae al perder velocidad. Ambas voces reciben el desplazamiento Doppler calculado con tiempos de llegada sucesivos. El crepitar de las puntas de Color Show parte de la posición de las estrellas al fragmentarse. En los lanzamientos en grupo, cada mecha tiene su propio canal de control.

El oído está en la cámara 3D que dibuja el fotograma. Despliega **Sonido** para ver la distancia en línea recta a la fuente y el tiempo que tardaría en llegar un sonido emitido ahora. El panel toma como referencia la pieza, el objeto en vuelo o el último foco de sonido. **J** conserva el retardo calculado para la llegada del estallido. Si te mueves después, ambas lecturas pueden ser distintas. El zoom óptico mantiene el punto de escucha. Puedes ajustar la temperatura del aire entre −10 y 40 °C.

![Sonido desde la cámara y mediciones de la apertura](escucha-0.13.webp)

[La propagación](../src/acoustics/propagation.ts) asigna un metro a cada unidad de escena. Cada pulso conserva su posición de emisión. En **1× Real**, la onda se expande a la velocidad estimada para aire seco y el viento desplaza su centro. De **1,1×** a **4×**, el retardo aumenta solo en el tramo posterior a los primeros 10 m. El juego arranca a **2×** y recuerda la preferencia del navegador. La estimación del efecto Doppler sigue usando la velocidad física. En los ecos se cuenta una sola vez el tramo inicial, aunque haya un rebote. Se calcula cuándo alcanzará a la cámara, teniendo en cuenta su velocidad. Un corte de cámara reinicia la estimación de velocidad y mantiene las ondas en curso.

Tras enviar a WebGL el fotograma del destello, el juego reserva el golpe en Web Audio. Cuando el navegador admite Element Timing, el [reloj de presentación](../src/acoustics/display.ts) toma como referencia el texto del botón de lanzamiento pintado en el mismo fotograma. Mientras llega ese dato se usa una estimación basada en fotogramas recientes. También se usa esa estimación si la interfaz está oculta o el navegador carece de ese dato. La grabación interna toma directamente la imagen del lienzo y aplica la compensación del codificador.

La sacudida de la cámara se atenúa con la distancia y espera a la llegada de la onda incluso con el sonido silenciado. En el intervalo **J** indica «Onda en camino». Si cambian la trayectoria, la orientación o el tiempo de llegada, el juego puede reprogramar el mismo sonido mientras siga pendiente. Los últimos milisegundos están sujetos a la cola de audio del dispositivo. También varían la panorámica, la pérdida de agudos y las diferencias entre los dos oídos. En el motor y los silbidos, la variación del tiempo de viaje entre emisiones determina el cambio de tono.

Las primeras reflexiones reutilizan la misma señal que el sonido directo. Las fachadas tienen una extensión limitada y el retorno se debilita por encima de los aleros. En los estallidos también intervienen el pavimento y el extremo de la calle. Una respuesta estéreo generada para la sesión aporta la reverberación tardía mediante convolución. El modelo aproxima el espacio acústico sin calcular la propagación entre cada balcón, hoja y ventana.

La pausa suspende el contexto de audio. El cambio de velocidad modifica el tono y la duración de las voces nuevas. El motor, el siseo y el silbido reciben los cambios de velocidad en la siguiente actualización. El tiempo que falta para que llegue cada onda pendiente sigue la velocidad de simulación. Los últimos milisegundos ya programados en Web Audio mantienen su horario. [La grabadora](../src/record.ts) solicita el lienzo WebGL a 30 fotogramas por segundo y añade la mezcla interna disponible. No solicita acceso al micrófono, la cámara ni el escritorio. El archivo se guarda localmente como WebM o MP4 según los formatos que admita MediaRecorder.

## Rendimiento, límites y comprobaciones

Para dibujar el humo, la GPU identifica qué bloques del volumen contienen densidad y evita el trabajo en aire vacío. La sierra se divide en sectores para descartar la geometría que queda fuera de cámara. De noche se omiten los cálculos exclusivos del sol. Estas optimizaciones conservan la resolución de imagen y de las rejillas. Consulta las [pruebas de rendimiento y sonido](investigacion.md#escucha-desde-la-cámara-en-010).

- La configuración completa requiere WebGL 2 y destinos de renderizado en coma flotante. Sin la extensión correspondiente, el juego usa partículas orientadas hacia la cámara para el humo y prescinde del resplandor HDR y los pasos volumétricos que requieren profundidad.
- Si [el detector de renderizado por software](../src/world/device.ts) reconoce un controlador que rasteriza en CPU, se reducen el tamaño de la imagen, las sombras y las rejillas de humo. La resolución efectiva también depende de la ventana y de las capacidades del dispositivo.
- Si el navegador pierde el contexto de WebGL, [el simulador](../src/simulator.ts) suspende la imagen y el sonido. Cuando el navegador lo recupera, se vuelven a calcular los mapas de iluminación y los reflejos. También se recrean los volúmenes de humo y el postprocesado. Se cancela el efecto que estaba en curso.
- Las colisiones con la calle usan aproximaciones de la calzada, los bordillos y los planos de fachada. Los cables, la forja, los muebles y las hojas individuales no forman una malla completa de colisión. El modelo térmico está limitado a las piezas y sus restos. El barrio no se incendia.
- Las [pruebas térmicas](../scripts/thermal.mjs) comprueban enfriamiento, propagación entre hebras, costuras, desprendimientos y conservación del soporte. Las [pruebas de vuelo](../scripts/flight.mjs) revisan viento cruzado, alas, tracas y seguimiento de cámara. La [prueba del flujo](../scripts/flow.mjs) lee la densidad al empezar y 34 pasos más tarde para comparar ascenso, dispersión y deriva. Estas comprobaciones evalúan la coherencia interna del juego.

La [prueba de las bocas](../scripts/origins.mjs) compara la malla, la punta de la mecha y los puntos entregados al fluido en dos poses por artículo. La prueba de flujo lee el campo de densidad dentro del recipiente y encima del orificio con varios intervalos de tiempo. También se ensayan [diez modelos de traca](../scripts/garland.mjs), con 32 colocaciones adicionales de la valenciana 50 para detectar solapamientos al desplegarla, y se comprueba que [las muestras aisladas](../scripts/grains.mjs) conserven su masa cuando se enciende la central.

## Materiales


Las siguientes superficies de [Poly Haven](https://polyhaven.com/license) se distribuyen bajo CC0. Se convirtieron a WebP de 1024 × 1024 para el juego. La escena completa se sirve desde el proyecto y también va incluida en el archivo autónomo.

| Superficie | Autoría | Mapas |
| --- | --- | --- |
| [Asphalt 07](https://polyhaven.com/a/asphalt_07) | Charlotte Baglioni | Color y desplazamiento |
| [Asphalt 02](https://polyhaven.com/a/asphalt_02) | Rob Tuytel | Color |
| [Asphalt 03](https://polyhaven.com/a/asphalt_03) | Charlotte Baglioni y Dario Barresi | Color, normal OpenGL y rugosidad |
| [Aerial Asphalt 01](https://polyhaven.com/a/aerial_asphalt_01) | Rob Tuytel | Color |
| [Concrete Pavement 02](https://polyhaven.com/a/concrete_pavement_02) | Charlotte Baglioni | Color y normal OpenGL |
| [White Stucco 02](https://polyhaven.com/a/white_stucco_02) | Dimitrios Savva | Color |
| [White Sandstone Bricks](https://polyhaven.com/a/white_sandstone_bricks) | Rob Tuytel | Color |
| [Roof Tiles](https://polyhaven.com/a/roof_tiles) | Stephan Seeliger | Color |
