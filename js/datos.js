// Contenido y números del simulador. Precios en pesos, tiempo en minutos, material en gramos.
{
const D = {
  casa:670, sube:[40, 28, 400], /* la vida se encarece: cuánto, cada cuántos días y hasta cuánto */ abono:400, deuda:3500, inicio:1700, dormir:7 * 60, tope:23 * 60,
  dias:['lunes','martes','miércoles','jueves','viernes','sábado','domingo'],

  // ---- materiales: temp recomendada, calor = °C a los que se ablanda (aprox.)
  mats:{
    pla:{ n:'PLA', kg:400, t:[190,220,230], calor:55, res:1, hum:1, txt:'Fácil y bonito. Se ablanda con el calor de un coche al sol.' },
    petg:{ n:'PETG', kg:420, t:[230,245,260], calor:70, res:1, hum:1.35, txt:'Aguanta más calor, agua y golpes. Suelta más hilos y se humedece más rápido.' },
    tpu:{ n:'TPU', kg:560, t:[215,230,245], calor:60, res:.8, hum:1.6, txt:'Flexible como hule. Pide ir despacio y estar muy seco.' },
  },
  colores:[['Rosa','#ef2b83'],['Azul','#2467e8'],['Verde','#1fa35c'],['Naranja','#ff7a1c'],['Blanco','#f3f1ea'],['Negro','#2a2a30']],

  // ---- catálogo de archivos. g y h con el perfil normal. ref = lo que la gente suele pagar. lic: libre, personal, socio
  depie:['patito', 'dragon', 'cactus', 'robot', 'heroe', 'dado', 'barco', 'lampara', 'calavera', 'trofeo', 'pulpo', 'trompo', 'calabaza', 'esfera', 'rosa', 'lapicero', 'florero', 'alebrije', 'maqueta', 'cajita', 'pata', 'jardin', 'alfil'], // se imprimen siempre de pie: no se elige posición
  piezas:{
    llavero:{ n:'Llavero de estrella', g:6, h:.4, cabe:12, ref:25, tag:'chico', gusto:1.15, det:.3, lic:'libre', cal:4.7, op:812, txt:'Sale rápido y llena la cama.' },
    clip:{ n:'Clip para cables', g:4, h:.3, cabe:16, ref:15, tag:'hogar', gusto:.75, det:.2, lic:'libre', cal:4.8, op:1204, txt:'Pequeño y útil. Se vende mejor en montón.' },
    celular:{ n:'Base para celular', g:30, h:1.6, cabe:4, ref:65, tag:'hogar', gusto:1.05, det:.2, lic:'libre', cal:4.9, op:2310, txt:'Todo el mundo tiene un celular que recargar en algo.' },
    patito:{ n:'Patito', g:22, h:1.5, cabe:6, ref:48, tag:'juguete', gusto:.95, det:.5, lic:'libre', cal:4.6, op:655, txt:'Simpático y sin partes difíciles.' },
    dragon:{ n:'Dragón articulado', g:101, h:8.5, cabe:1, ref:75, tag:'juguete', gusto:1.5, det:.6, lic:'libre', cal:4.9, op:9840, txt:'El que todos piden. Mira bien cuánto gasta y cuánto tarda.' },
    cactus:{ n:'Maceta de cactus', g:48, h:3.2, cabe:2, ref:95, tag:'hogar', gusto:.8, det:.4, lic:'libre', cal:4.5, op:430, txt:'Decora y casi no pesa.' },
    robot:{ n:'Robot de colección', g:40, h:3, cabe:3, ref:115, tag:'juguete', gusto:1.2, det:.8, sop:true, lic:'socio', cuota:120, cal:4.8, op:1530, txt:'Lleva soportes en los brazos. Su autor permite vender si pagas su membresía.' },
    heroe:{ n:'Héroe de película', g:45, h:3.6, cabe:2, ref:120, tag:'juguete', gusto:1.5, det:.9, sop:true, lic:'personal', cal:5, op:7120, txt:'Precioso, y con la mejor calificación.' },
    dado:{ n:'Dado gigante', g:35, h:2.3, cabe:4, ref:45, tag:'juguete', gusto:.5, det:.2, lic:'libre', cal:4.1, op:96, txt:'Fácil de imprimir. Pocos lo compran.' },
    barco:{ n:'Barquito de prueba', g:13, h:.8, cabe:6, ref:18, tag:'chico', gusto:.3, det:.6, lic:'libre', cal:4.9, op:15300, txt:'El más impreso del mundo, para calibrar. Eso no quiere decir que se venda.' },
    lampara:{ n:'Lámpara de escritorio', g:120, h:9, cabe:1, ref:290, tag:'hogar', gusto:.45, det:.5, sop:true, lic:'libre', cal:4.4, op:212, txt:'Pieza cara y lenta. Se vende poco, pero deja bien.' },
    calavera:{ n:'Calaverita', g:18, h:1.4, cabe:6, ref:55, tag:'chico', gusto:.95, det:.7, lic:'libre', cal:4.3, op:288, malo:true, txt:'En ajustes técnicos se abre con el perfil del autor, que viene muy caliente. Varias opiniones hablan de hilos.' },
    pulpo:{ n:'Pulpo de brazos móviles', g:38, h:3.1, cabe:2, ref:70, tag:'juguete', gusto:1.25, det:.5, lic:'libre', cal:4.8, op:5210, txt:'Sale armado de la cama, con los brazos ya sueltos.' },
    girador:{ n:'Giradedos', g:16, h:1.1, cabe:6, ref:38, tag:'chico', gusto:1, det:.3, lic:'libre', cal:4.4, op:1870, txt:'Para manos inquietas. Lo compran chicos y grandes.' },
    iman:{ n:'Imán de ajolote', g:9, h:.6, cabe:9, ref:32, tag:'chico', gusto:1.05, det:.5, lic:'libre', cal:4.7, op:960, txt:'Plano, rápido y muy de aquí.' },
    lapicero:{ n:'Portalápices', g:62, h:4.1, cabe:2, ref:105, tag:'hogar', gusto:.85, det:.2, lic:'libre', cal:4.5, op:740, txt:'Útil en casa y en la oficina. Pocas partes difíciles.' },
    florero:{ n:'Florero torcido', g:54, h:3, cabe:2, ref:110, tag:'hogar', gusto:.9, det:.5, lic:'libre', cal:4.7, op:1330, txt:'Se ve de tienda cara. Para flores secas: con agua puede gotear entre capas.' },
    alebrije:{ n:'Alebrije', g:58, h:4.8, cabe:1, ref:165, tag:'juguete', gusto:1.05, det:.9, sop:true, lic:'socio', cuota:150, cal:4.9, op:690, txt:'Lleva soportes y luce mucho más a varios colores. Su autora vende la membresía.' },
    trompo:{ n:'Trompo', g:24, h:1.7, cabe:4, ref:48, tag:'juguete', gusto:.9, det:.3, lic:'libre', cal:4.6, op:980, txt:'De los de antes, con punta redonda para que baile en cualquier piso.' },
    calabaza:{ n:'Calabaza con cara', g:45, h:3.2, cabe:2, ref:85, tag:'hogar', gusto:1, det:.4, lic:'libre', cal:4.7, op:2640, temp:'muertos', txt:'Cabe una vela de pila. Se vende en octubre y casi nunca más.' },
    pinata:{ n:'Piñata de siete picos', g:30, h:2.5, cabe:3, ref:65, tag:'chico', gusto:1, det:.6, lic:'libre', cal:4.8, op:720, temp:'navidad', txt:'Para colgar. Con varios colores se ve como las de verdad.' },
    esfera:{ n:'Esfera para el árbol', g:15, h:1.3, cabe:6, ref:42, tag:'chico', gusto:1, det:.5, lic:'libre', cal:4.7, op:3150, temp:'navidad', txt:'Hueca y ligera. Nadie la busca en enero.' },
    rosa:{ n:'Rosa que no se marchita', g:20, h:1.8, cabe:4, ref:70, tag:'hogar', gusto:1, det:.8, lic:'libre', cal:4.8, op:4020, temp:'amor', txt:'Pétalos delgados: se nota mucho si la capa es gruesa.' },
    marco:{ n:'Marco para foto', g:36, h:2.3, cabe:2, ref:85, tag:'hogar', gusto:.8, det:.5, lic:'libre', cal:4.5, op:1110, txt:'Regalo seguro. La foto la pone quien lo compra.' },
  },
  // piezas de encargo
  refs:{
    coche:{ n:'Soporte de celular para coche', g:34, h:2.2, cabe:3, det:.2 }, gancho:{ n:'Gancho para bicicleta', g:52, h:3.4, cabe:2, det:.1, carga:true },
    tapa:{ n:'Tapa de control remoto', g:9, h:.7, cabe:6, det:.4 }, engrane:{ n:'Engrane de persiana', g:12, h:1, cabe:6, det:.5, carga:true },
    manguera:{ n:'Abrazadera de manguera', g:14, h:1, cabe:6, det:.1, carga:true }, funda:{ n:'Tope de hule para puerta', g:24, h:2.4, cabe:4, det:.1 },
    logo:{ n:'Llavero con logo', g:7, h:.45, cabe:12, det:.4 }, placa:{ n:'Placa para mascota', g:5, h:.35, cabe:14, det:.4 }, qr:{ n:'Porta código QR', g:24, h:1.5, cabe:4, det:.3 },
    trofeo:{ n:'Trofeo', g:58, h:4, cabe:2, det:.5 }, puerta:{ n:'Colgante de puerta', g:16, h:.9, cabe:4, det:.3 },
    escuela:{ n:'Llavero de la escuela', g:6, h:.4, cabe:12, det:.3, base:'llavero' }, perilla:{ n:'Perilla de ventilador', g:11, h:.9, cabe:6, det:.3 },
    corazon:{ n:'Recuerdo de boda', g:7, h:.45, cabe:12, det:.5 }, maqueta:{ n:'Maqueta de casa', g:90, h:6.5, cabe:1, det:.7 }, cajita:{ n:'Caja para circuito', g:38, h:2.6, cabe:2, det:.4 }, letra:{ n:'Letra para fachada', g:40, h:2.4, cabe:2, det:.2 },
    pata:{ n:'Pata para silla', g:8, h:.8, cabe:8, det:.1 }, hebilla:{ n:'Hebilla de mochila', g:6, h:.5, cabe:8, det:.3, carga:true }, jardin:{ n:'Maceta para balcón', g:60, h:3.8, cabe:1, det:.2 }, alfil:{ n:'Pieza de ajedrez', g:12, h:.9, cabe:8, det:.5 }, antifaz:{ n:'Antifaz', g:20, h:1.4, cabe:3, det:.4 },
  },
  // tamaño real: milímetros por unidad del modelo, sacado de su peso con el laminador
  mm:{ llavero:28.6, dragon:100, dado:36.5, pulpo:76.4, florero:60.6, pinata:63.6, coche:47.6, manguera:46.2, qr:36, perilla:27, letra:41.8, alfil:31.5, clip:26.4, cactus:45.1, barco:36.5, girador:44.9, alebrije:72, esfera:25.9, gancho:79.5, funda:55.3, trofeo:57.9, corazon:29.9, pata:23.8, antifaz:72.3, celular:46.3, robot:48, lampara:62, iman:49.1, trompo:36.6, rosa:44, tapa:43.1, logo:26.8, puerta:47.6, maqueta:77, hebilla:25.3, patito:38.5, heroe:46.2, calavera:30.7, lapicero:55.4, calabaza:50.5, marco:63.5, engrane:28.3, placa:31, escuela:28.6, cajita:45.1, jardin:62.2 },
  // con cara plana arriba: ahí el planchado sí luce
  planas:['llavero','qr','letra','placa','logo','puerta','tapa','corazon','cajita','maqueta','hebilla','escuela','perilla','engrane','marco','pata'],
  patrones:{ cuadricula:['Cuadrícula', 'La de siempre. Rápida y firme.'], giroide:['Giroide', 'Ondas que aguantan igual por todos lados. Tarda un poco más.'], adaptable:['Adaptable', 'Más cerrado junto a las paredes y abierto en medio. Gasta menos y aguanta un poco menos.'] },
  // las pruebas del banco de calibración: minutos, gramos y cómo se leen
  pruebas:{
  temp:{ n:'Torre de temperatura', m:45, g:16, x:'Siete pisos, cada uno 5 °C más frío que el de abajo. Se busca el piso más limpio.', ver:'Los hilos entre las columnas y el puente colgado son de demasiado calor. Las grietas y la cara áspera, de poco calor.', q:'¿Qué piso quedó mejor?' },
  vol:{ n:'Velocidad volumétrica', m:25, g:12, x:'Una pared que se imprime cada vez más rápido. Se busca la altura donde la boquilla ya no alcanza a derretir.', ver:'Abajo la pared brilla pareja. Sube la línea hasta donde empieza a verse opaca, con huecos.', q:'¿Dónde empieza a fallar?' },
  pa:{ n:'Avance de presión', m:10, g:3, x:'Nueve líneas que van lento, rápido y lento. Se busca la más pareja.', ver:'Si la línea engorda al frenar, falta avance. Si se adelgaza al frenar, sobra.', q:'¿Cuál es la línea más pareja?' },
  flujo:{ n:'Flujo', m:20, g:9, x:'Nueve cuadritos, cada uno con un poco más o menos de plástico. Se busca la cara más lisa.', ver:'Si se ven rendijas entre las líneas, falta plástico. Si hay lomos y rebabas, sobra.', q:'¿Cuál tiene la cara más lisa?' } },
  opin:{
    trompo:['Baila parejito.','La punta con más paredes dura más.'], calabaza:['Con PLA naranja no hace falta pintarla.','Llegué tarde: en noviembre ya nadie la quiso.'], pinata:['Con cuatro colores se ve de verdad.','Los picos salen mejor con capa fina.'], esfera:['Caben seis en la cama.','Empieza en noviembre, en diciembre ya no alcanzas.'], rosa:['Preciosa con capa de 0.12.','Con humedad se llena de hilos.'], marco:['Acostado no necesita soportes.'],
    llavero:['Salieron 12 a la primera.','En 0.28 tarda menos y ni se nota.'], clip:['Le puse 16 y perfecto.','Mejor en PETG si lo doblas mucho.'], celular:['La uso diario.','Aguanta hasta tableta.'], patito:['A mi hija le encantó.','Con capa fina queda mejor.'],
    dragon:['Se mueve padrísimo.','Tardó toda la noche, y se llevó 100 gramos.'], cactus:['Se ve carísimo.'], robot:['Sin soportes se le caen los brazos.','Vale la membresía.'], heroe:['¡Idéntico!','Ojo: es solo para uso personal.'], dado:['Cumple.'], barco:['Buen modelo para probar ajustes.'], lampara:['Con soportes de árbol se limpian fácil.','Nueve horas, pero lo vale.'], calavera:['Me salió llena de hilos.','Le bajé 15 grados y quedó limpia.'], pulpo:['Sale moviéndose, parece magia.','No lo jales antes de que enfríe.'], girador:['Gira casi un minuto.'], iman:['Le pegué el imán con una gota de pegamento.'], lapicero:['Aguanta años en mi escritorio.'], florero:['Con agua me goteó. Con flores secas, precioso.'], alebrije:['A cuatro colores es otra cosa.','Quita los soportes con calma.'],
  },

  // ---- ajustes
  perfiles:{ rapido:{ n:'Rápido', capa:.28, vel:1.24, par:2, rel:15 }, normal:{ n:'Normal', capa:.2, vel:1, par:2, rel:15 }, fino:{ n:'Fino', capa:.12, vel:1, par:2, rel:15 }, fuerte:{ n:'Resistente', capa:.2, vel:1, par:4, rel:40 } },
  capas:[.08,.12,.16,.2,.24,.28], vels:[[.5,'Silencioso'],[1,'Normal'],[1.24,'Deportivo'],[1.66,'Máximo']],

  // ---- tienda
  tienda:{
    alcohol:{ n:'Alcohol isopropílico', p:60, u:8, txt:'Limpia la grasa de la cama. Alcanza para 8 limpiezas.' },
    boquilla:{ n:'Boquilla nueva', p:90, u:1, txt:'Para cuando la vieja ya no se destapa.' },
    caja:{ n:'Caja hermética con sílica', p:180, solo:true, txt:'Tus rollos guardados casi no se humedecen.' },
    secador:{ n:'Secador de filamento', p:850, solo:true, txt:'Seca un rollo en 8 horas sin ocupar la impresora.' },
    lona:{ n:'Lona para el puesto', p:220, solo:true, txt:'Si llueve, tu puesto no se queda vacío.' },
    multi:{ n:'Colibrí Color', p:11000, txt:'Cama de 25 cm y cambio de color solo. Cabe casi el doble. Para imprimir a color necesitas rollos de dos colores o más.' },
    cab:{ n:'Colibrí Quinteto', p:30000, txt:'Cinco cabezales, uno por color. Casi no tira material al cambiar y va una cuarta parte más rápido. Aquí una sola pieza a color ya deja.' },
    luz:{ n:'Instalación eléctrica del local', p:1800, solo:true, local:true, txt:'Un circuito propio para las máquinas. Con cuatro o más imprimiendo a la vez, la instalación vieja se bota.' },
    marca:{ n:'Registrar tu marca', p:4500, solo:true, meta:'fijo', txt:'Logotipo, etiquetas y registro. Los negocios te reciben con más confianza y te regatean menos.' },
    escaner:{ n:'Escáner 3D', p:9500, solo:true, meta:'cumple', txt:'Copia la forma de una pieza rota en minutos. Por lo que se hace a la medida te pagan un quinto más.' },
    moto:{ n:'Moto de reparto usada', p:18000, solo:true, meta:'local', txt:'Visitar negocios, entregar y llevar paquetes te toma la mitad del tiempo.' },
    impresora:{ n:'Otra Colibrí Mini usada', p:3500, txt:'El doble de horas de máquina, y el doble de cosas que revisar.' },
  },

  // ---- el año: qué se busca en cada fecha. de y a = [mes, día]; sube = cuántas veces más se busca justo antes
  empieza:[2026, 8, 7], // el día 1 es lunes 7 de septiembre
  temporadas:[
    { id:'patrias', n:'Fiestas patrias', de:[9,8], a:[9,15], fin:'el 15 de septiembre', gente:1.08, sube:{ trompo:2, cactus:1.5, iman:1.4 }, x:'Se antojan los juguetes de antes y lo que se ve mexicano.' },
    { id:'muertos', n:'Día de Muertos', de:[10,14], a:[11,2], fin:'el 2 de noviembre', gente:1.18, sube:{ calavera:2.4, calabaza:2.6, alebrije:1.7, lampara:1.3 }, x:'Ofrendas, disfraces y adornos. Calaveras y calabazas se venden solas hasta el 2 de noviembre.' },
    { id:'navidad', n:'Navidad', de:[11,28], a:[12,24], fin:'el 24 de diciembre', gente:1.35, sube:{ esfera:2.8, pinata:2.5, lampara:1.5, marco:1.5, alebrije:1.4, florero:1.4, robot:1.3 }, x:'La mejor época del año. Adornos primero y regalos en la última semana.' },
    { id:'reyes', n:'Día de Reyes', de:[12,27], a:[1,5], fin:'la noche del 5 de enero', gente:1.25, sube:{ dragon:1.6, robot:2, pulpo:1.8, girador:1.6, trompo:1.8, patito:1.5 }, x:'Juguetes, juguetes y juguetes. Se compra hasta la última noche.' },
    { id:'cuesta', n:'La cuesta de enero', de:[1,8], a:[1,31], fin:'a fin de enero', gente:.78, paga:.9, sube:{}, x:'Todos gastaron en diciembre. Pasa menos gente y regatea más. Guarda dinero para estas semanas.' },
    { id:'amor', n:'14 de febrero', de:[2,3], a:[2,14], fin:'el 14 de febrero', gente:1.15, sube:{ rosa:3, llavero:1.6, marco:1.5, lampara:1.4 }, x:'Detalles para regalar. Lo que lleva nombre o viene en pareja vale más.' },
    { id:'nino', n:'Día del Niño', de:[4,20], a:[4,30], fin:'el 30 de abril', gente:1.2, sube:{ dragon:1.6, pulpo:1.9, girador:1.7, robot:1.8, trompo:1.8, patito:1.6 }, x:'Escuelas y familias buscan regalitos por montón.' },
    { id:'madres', n:'Día de las Madres', de:[5,1], a:[5,10], fin:'el 10 de mayo', gente:1.2, sube:{ marco:2.3, florero:2.2, rosa:2, cactus:1.8, lampara:1.6 }, x:'Se regala algo bonito para la casa, y se fijan en el acabado.' },
    { id:'clases', n:'Regreso a clases', de:[8,17], a:[8,31], fin:'a fin de agosto', gente:1.1, sube:{ lapicero:2.4, llavero:1.7, clip:1.6, girador:1.4 }, x:'Cosas para la mochila y el escritorio.' },
  ],
  // ---- tienda en línea, con nombre inventado
  linea:{ n:'Vitrina', max:6, por:.15, fijo:25, desde:299, paqs:[1, 3, 5, 10], plazo:2, sobre:[7, .1], caja:[19, .012], vuelve:45, tarda:5, cansa:22 },

  // ---- tu propio local: más espacio, un mostrador y alguien que te ayude
  local:{ compra:60000, renta:900, entra:4500, cuarto:3, cupo:6, L:{ id:'loc', n:'Tu local', paga:1.08, gusta:{ hogar:1.1, juguete:1.1, chico:.9 } } },
  turno:[10, 18],
  ayudantes:{
    nayeli:{ n:'Nayeli', cara:'#8a5bd0', sueldo:1150, m:25, error:.03, txt:'Estudia diseño. Va despacio, pero deja todo limpio y casi nunca rompe una pieza.' },
    tono:{ n:'Toño', cara:'#1fa35c', sueldo:750, m:12, error:.12, txt:'Vecino, muy rápido y cobra menos. Se le olvida no tocar la cama con los dedos.' },
  },

  // ---- el día de venta: tres ratos, cada uno con otra gente
  tramos:[
    { n:'Mañana', x:'Andan de compras y buscan cosas útiles', gusta:{ hogar:1.45, juguete:.75, chico:.85 }, paga:1 },
    { n:'Mediodía', x:'Llegan familias con niños', gusta:{ hogar:.8, juguete:1.4, chico:1.05 }, paga:1.04 },
    { n:'Tarde', x:'Quedan los que buscan gangas y detallitos', gusta:{ hogar:.8, juguete:.85, chico:1.45 }, paga:.93 } ],
  // Situaciones del puesto. {p} es la pieza y {x} su precio. p = qué tan seguro sale bien ('q': depende del acabado).
  // vende:[cuántas, por cuánto del precio], gente: cambia cuánta gente falta por pasar, pierde: piezas, voz: llamadas que recuperas
  momentos:[
    { id:'rompe', h:'«¿Y no se rompe luego luego?»', x:'Una señora le da vueltas a {p}.', ops:[
      ['Es irrompible, llévesela',.6,{ t:'Se la llevó, pero prometiste de más. Si se rompe, se va a acordar de ti.', vende:[1,1], fama:-.06, mal:1 },{ t:'«Todo se rompe, joven». No te creyó.' }],
      ['Aguanta, pero no la deje en el carro al sol',.75,{ t:'Le gustó que fueras derecho. El PLA se ablanda con el calor de un carro cerrado.', vende:[1,1], fama:.04 },{ t:'La quería justo para el carro. Quedó en volver.', fama:.02 }],
      ['Apriétela usted, sin miedo','q',{ t:'La apretó, sonrió y la pagó.', vende:[1,1] },{ t:'Se abrió entre dos capas en su mano. Un acabado feo casi siempre es una pieza débil.', pierde:1, mal:1 }]] },
    { id:'mayoreo', n:5, h:'«Quiero cinco iguales»', x:'Son para un salón de clases. Pregunta en cuánto le dejas cinco de {p}. Una sola está en {x}.', ops:[
      ['Al mismo precio cada una',.3,{ t:'No le pareció caro. ¡Cinco de un jalón!', vende:[5,1] },{ t:'Se llevó una, para ver.', vende:[1,1] }],
      ['Págueme cuatro y llévese cinco',.72,{ t:'Trato hecho. Ganas menos por pieza, pero vendiste cinco de una vez.', vende:[5,.8] },{ t:'Lo iba a consultar. No regresó.' }],
      ['A mitad de precio, para que se acaben',.97,{ t:'Dijo que sí al instante. Cuando aceptan tan rápido, casi siempre había para pedir más.', vende:[5,.5] },{ t:'Le hablaron por teléfono y se fue.' }]] },
    { id:'cambio', h:'Te pagan con un billete de 500', x:'Quieren {p}, en {x}, y no traes cambio.', ops:[
      ['Correr con el de los jugos por cambio',1,{ t:'Vendiste, pero dejaste solo el puesto un rato. Conviene traer cambio de casa.', vende:[1,1], gente:.9 }],
      ['Pedirle que transfiera',.62,{ t:'Llegó la transferencia. Venta cerrada.', vende:[1,1] },{ t:'No había señal entre tantas lonas. Se cansó de esperar.', gente:.96 }],
      ['Que lo pague al rato, de regreso',.35,{ t:'Regresó y te pagó completo.', vende:[1,1] },{ t:'Ya no volvió a pasar.' }]] },
    { id:'viento', h:'Se soltó el aire', x:'La lona truena y las piezas empiezan a bailar en la mesa.', ops:[
      ['Seguir vendiendo, ahorita se quita',.45,{ t:'Se quitó solo. Tuviste suerte.' },{ t:'Una ráfaga tiró {p} al piso.', pierde:2, mal:1 }],
      ['Amarrar bien la lona',1,{ t:'Perdiste unos minutos, pero ya no se mueve nada.', gente:.92 }],
      ['Detener las piezas con rollos de filamento',.78,{ t:'Funcionó, y dos personas preguntaron qué eran esos rollos.', gente:1.05 },{ t:'Un rollo rodó y se llevó una pieza.', pierde:1, mal:1 }]] },
    { id:'vecina', h:'«¿Me cuidas mi puesto tantito?»', x:'La señora de las plantas tiene que ir al baño.', ops:[
      ['Claro, vaya',.75,{ t:'Regresó agradecida y te mandó a sus clientas.', gente:1.12, fama:.02 },{ t:'Se tardó media hora. Ni modo, así se hacen vecinos.', gente:.92, fama:.02 }],
      ['Ahorita no puedo',1,{ t:'Lo entendió, pero no te va a recomendar.', fama:-.02 }]] },
    { id:'video', h:'«Hago videos de tianguis»', x:'Un muchacho quiere grabar tu puesto y te pide {p} de regalo.', ops:[
      ['Regalársela',.6,{ t:'Lo subió ahí mismo y empezó a llegar gente.', pierde:1, gente:1.3, fama:.03 },{ t:'El video lo vieron su mamá y tres amigos.', pierde:1, mal:1 }],
      ['Que grabe, pero sin regalo',.45,{ t:'Le gustó cómo se ve la mesa y lo grabó de todos modos.', gente:1.14 },{ t:'Se fue al puesto de enfrente.' }],
      ['No, gracias',1,{ t:'Seguiste en lo tuyo.' }]] },
    { id:'internet', h:'«En internet está a la mitad»', x:'Te enseña en su celular algo parecido a {p}.', ops:[
      ['Aquí la ve, la toca y se la lleva hoy','q',{ t:'La comparó en la mano y se la llevó. Un buen acabado se defiende solo.', vende:[1,1] },{ t:'La miró de cerca, vio las capas y la dejó.' }],
      ['Se la dejo a ese precio',.92,{ t:'Se la llevó. Vendiste, aunque casi no te quedó nada.', vende:[1,.55] },{ t:'Ni así. Solo quería comparar.' }],
      ['La hago yo, y si falla se la cambio',.55,{ t:'Eso no se lo da internet. Pagó completo.', vende:[1,1], fama:.03 },{ t:'Lo va a pensar.' }]] },
    { id:'nino', tag:['juguete','chico'], h:'«Es para mi niña de dos años»', x:'Un papá ya trae {p} en la mano.', ops:[
      ['Sí, sin problema',1,{ t:'Se la llevó, pero una pieza chica no es para una niña de dos años. Eso le puede costar caro a ella y a ti.', vende:[1,1], fama:-.12, mal:1 }],
      ['Tiene partes chicas, mejor para más grandes',.45,{ t:'Te dio las gracias y la compró para su sobrino de ocho.', vende:[1,1], fama:.06 },{ t:'No compró, pero le contó a su esposa que aquí sí avisan.', fama:.06 }]] },
    { id:'cobro', h:'«Vengo por la cooperación»', x:'Un señor pide 20 pesos para la basura. No trae gafete.', ops:[
      ['Darle los 20',1,{ t:'Los guardó sin decir nada. La basura sí la recogieron.', paga:20 }],
      ['¿Me da un recibo?',.6,{ t:'Dijo que luego lo traía. No volvió.' },{ t:'Sí traía recibo, y de mala gana. Pagaste.', paga:20 }],
      ['No, ya pagué mi lugar',.4,{ t:'Alzó los hombros y siguió con el de junto.' },{ t:'Era de la mesa directiva. Te puso dos cajas enfrente un buen rato.', gente:.85, mal:1 }]] },
    { id:'copia', h:'Otro puesto vende lo mismo', x:'A tres lonas de aquí también tienen {p}, a menor precio que el tuyo.', ops:[
      ['Igualar su precio por hoy',.8,{ t:'Vendiste una, con menos ganancia. Al rato él la bajó otra vez.', vende:[1,.7] },{ t:'Él la bajó más. Así nadie gana.' }],
      ['Poner otra cosa al frente',1,{ t:'Ahora se detienen por algo que él no tiene.', frente:1, gente:1.05 }],
      ['Quedarme igual',.5,{ t:'Varios compararon y regresaron contigo.', vende:[1,1] },{ t:'Unos cuantos se quedaron allá.', gente:.92 }]] },
    { id:'ronda', h:'Alguien ronda mucho tu mesa', x:'Un muchacho ya pasó tres veces, mira {p} y no pregunta nada.', ops:[
      ['Saludarlo y ofrecerle ayuda',.6,{ t:'Le daba pena preguntar. Se la llevó.', vende:[1,1] },{ t:'Dijo «solo estoy viendo» y se fue.' }],
      ['No hacerle caso',.5,{ t:'Solo estaba esperando a alguien.' },{ t:'Cuando volteaste, ya no estaba él ni la pieza.', pierde:1, mal:1 }],
      ['Jalar todo hacia mí',1,{ t:'No faltó nada, pero la mesa se ve cerrada y se acerca menos gente.', gente:.92 }]] },
    { id:'como', h:'«¿Y esto cómo lo hacen?»', x:'Se juntó un grupito frente a la mesa.', ops:[
      ['Es secreto del negocio',1,{ t:'Se rieron y siguieron caminando.' }],
      ['Enseñarles las capas con una pieza',.6,{ t:'Se quedaron viendo las líneas de cada capa. Una se llevó la muestra.', vende:[1,1], fama:.04 },{ t:'Aprendieron mucho y no compraron nada. Ya saben quién eres.', fama:.05, gente:.95 }],
      ['Darles mi número para encargos',.7,{ t:'Lo guardaron dos. Así empiezan los clientes.', fama:.05 },{ t:'Uno lo apuntó en una servilleta y se le voló.' }]] },
  ],
  // ---- comer en el puesto: nombre, precio y cuántas llamadas recuperas. Precios de calle en 2026: tamal 25, taco de guisado 16, torta 80
  antojos:[
    [['Un tamal',25,0],['Tres tacos de canasta',50,1],['Una torta con agua',95,3]],
    [['Un elote',30,0],['Tres tacos de guisado',50,1],['Tacos de guisado con agua',70,2]],
    [['Una quesadilla',30,0],['Tamal con atole',45,1],['Una torta con refresco',100,3]],
  ],
  antojosBazar:[['Un café con pan',60,0],['Un sándwich',95,1],['Baguette con agua de sabor',130,3]],
  // ---- lugares: dia 0 = lunes. gente = personas que pasan cerca
  lugares:[
    { id:'mie', dia:2, n:'Tianguis del miércoles', gusta:{ hogar:1.35, juguete:.75, chico:1 }, quien:'Pasan sobre todo vecinas y vecinos que buscan cosas útiles.', sitios:[['Orilla',100,34],['Pasillo',180,54]] },
    { id:'baz', dia:4, cada:14, resto:12, paga:1.5, fino:true, n:'Bazar de diseño', gusta:{ hogar:1.25, juguete:.9, chico:.9 }, quien:'Pagan más, pero se fijan mucho en el acabado. Solo es un viernes cada dos semanas.', sitios:[['Mesa compartida',350,48],['Mesa propia',600,80]] },
    { id:'sab', dia:5, n:'Tianguis del sábado', gusta:{ hogar:.85, juguete:1.4, chico:1.1 }, quien:'Vienen familias con niños.', sitios:[['Orilla',150,48],['Pasillo',300,78]] },
    { id:'dom', dia:6, n:'Tianguis grande del domingo', gusta:{ hogar:1, juguete:1.1, chico:1.2 }, quien:'Pasa de todo, y mucha gente.', sitios:[['Orilla',200,60],['Pasillo',400,100],['Entrada',700,150]] },
  ],
  regateo:[
    { t:'Ya trae el dinero en la mano.', firme:.75, medio:.9 }, { t:'Su hijo no suelta la pieza.', firme:.8, medio:.9 }, { t:'Voltea a ver el puesto de al lado.', firme:.12, medio:.45 },
    { t:'Cuenta sus monedas dos veces.', firme:.08, medio:.35 }, { t:'Dice que en internet está más barato.', firme:.35, medio:.6 }, { t:'Ya se estaba yendo y regresó.', firme:.65, medio:.85 },
  ],

  // ---- fallas. tipo 'mala' termina fea; 'perdida' se pierde
  fallas:{
    floja:{ n:'La cama está floja', tipo:'perdida', ver:'Un lado de la primera capa quedó aplastado y el otro ni se pegó. La pieza se soltó.', arreglo:'apretar',
      por:'Los tornillos de la cama vienen flojos para el transporte. Si no los aprietas, la cama queda chueca y la primera capa no pega parejo.', hacer:'Apretar los tres tornillos y volver a calibrar.', url:'https://wiki.bambulab.com/en/a1-mini/manual/unboxing-a1-mini' },
    sucia:{ n:'Cama con grasa', tipo:'perdida', ver:'La pieza se despegó a la mitad y la boquilla siguió tirando plástico al aire.', arreglo:'limpiar',
      por:'Cada vez que tocas la cama le dejas grasa de los dedos, y el plástico ya no se agarra.', hacer:'Limpiar la cama con alcohol y agarrarla de las orillas. Si ni así pega, lavarla con agua tibia y jabón de trastes.', url:'https://wiki.bambulab.com/en/a1-mini/maintenance/period-maintenance' },
    humedad:{ n:'Filamento húmedo', tipo:'mala', ver:'Salió llena de hilitos, con la superficie rasposa.', arreglo:'secar',
      por:'El filamento absorbe agua del aire. En la boquilla esa agua se vuelve vapor y empuja plástico de más.', hacer:'Secarlo 8 horas en un secador, o unas 12 sobre la cama caliente, y guardarlo en caja cerrada.', url:'https://wiki.bambulab.com/en/filament-acc/filament/dry-filament' },
    temperatura:{ n:'Boquilla muy caliente', tipo:'mala', ver:'Salió llena de hilitos entre una parte y otra.', arreglo:'bajar',
      por:'Con demasiada temperatura el plástico escurre cuando la boquilla viaja de un lado a otro.', hacer:'Bajar la temperatura a la que recomienda el material.', url:'https://wiki.bambulab.com/en/knowledge-sharing/common-print-quality-problem' },
    fria:{ n:'Boquilla muy fría', tipo:'mala', ver:'Salió opaca y con huecos. Las capas se separan al doblarla.', arreglo:'subir',
      por:'Si el plástico sale con poca temperatura, no fluye bien y una capa no se funde con la otra.', hacer:'Subir la temperatura a la que recomienda el material.', url:'https://help.prusa3d.com/article/under-extrusion_2007' },
    tapada:{ n:'Boquilla medio tapada', tipo:'mala', ver:'Las capas salieron ralas, con huecos entre líneas.', arreglo:'destapar',
      por:'Con el uso se juntan residuos en la boquilla. El filamento barato con impurezas la tapa más rápido.', hacer:'Destaparla con un jalón en frío, o cambiarla.', url:'https://wiki.bambulab.com/en/knowledge-sharing/how_to_avoid_nozzle_clogs' },
    velocidad:{ n:'Demasiado rápido', tipo:'mala', ver:'Las capas salieron ralas, sobre todo en las esquinas.', arreglo:'frenar', tambien:'subir',
      por:'A esa velocidad no alcanza a derretirse suficiente plástico. Ir rápido pide más temperatura, y aun así hay un límite.', hacer:'Bajar la velocidad, o subir un poco la temperatura.', url:'https://wiki.bambulab.com/en/filament-acc/filament/slice-param' },
    soportes:{ n:'Faltaron soportes', tipo:'perdida', ver:'Las partes que van en el aire se colgaron.', arreglo:'soportar',
      por:'La impresora no puede poner plástico sobre nada. Lo que sale muy inclinado necesita algo debajo.', hacer:'Activar soportes en piezas con partes en el aire.', url:'https://wiki.bambulab.com/en/software/bambu-studio/support' },
    esquinas:{ n:'Se levantaron las esquinas', tipo:'mala', ver:'La base quedó curva, como lancha. Las esquinas se despegaron de la cama mientras imprimía.', arreglo:'bordear',
      por:'El plástico se encoge al enfriarse. En piezas anchas, una corriente de aire enfría las orillas antes y las jala hacia arriba.', hacer:'Ponerle un borde a la base (brim) y cerrar la ventana mientras imprime.', url:'https://wiki.bambulab.com/en/knowledge-sharing/common-print-quality-problem' },
    nudo:{ n:'Rollo enredado', tipo:'perdida', ver:'La pieza se quedó a la mitad, bien hecha hasta ahí. La impresora siguió moviéndose sin soltar plástico.', arreglo:'desenredar',
      por:'Al cambiar de rollo, si sueltas la punta, una vuelta se mete debajo de otra. Horas después se aprieta y ya no avanza.', hacer:'No soltar nunca la punta: atorarla en el agujero del carrete al guardarlo.' },
    corrida:{ n:'Capas recorridas', tipo:'mala', ver:'A media altura todo se movió hacia un lado. Quedó un escalón.', arreglo:'tensar',
      por:'Con cientos de horas, las correas se aflojan y las guías se secan. El cabezal pierde un paso y lo demás sale corrido.', hacer:'Tensar las correas y engrasar cada pocas semanas de trabajo.' },
  },
  // revisiones: cada una cuesta 10 minutos y dice algo
  // aparecen cuando ya pasaron los primeros días
  tarde:12, anchas:['marco', 'celular', 'logo', 'placa', 'qr', 'dragon', 'maqueta', 'puerta'],
  pistas:{
    salida:{ n:'Ver cómo sale el plástico', m:10 }, tocar:{ n:'Mover la cama con la mano', m:5 }, luz:{ n:'Ver la cama a contraluz', m:5 }, perfil:{ n:'Comparar los ajustes', m:5 }, abajo:{ n:'Ver la pieza por abajo', m:5 }, rollo:{ n:'Jalar el filamento del rollo', m:5, tarde:1 }, correa:{ n:'Tocar las correas', m:5, tarde:1 },
  },
  arreglos:{
    limpiar:{ n:'Limpiar la cama con alcohol', m:10, usa:'alcohol' }, apretar:{ n:'Apretar los tornillos y calibrar', m:30 }, secar:{ n:'Secar el filamento', m:5 }, destapar:{ n:'Destapar la boquilla', m:30 }, bajar:{ n:'Bajar la temperatura', m:5 }, subir:{ n:'Subir la temperatura', m:5 }, frenar:{ n:'Bajar la velocidad', m:5 }, soportar:{ n:'Ponerle soportes la próxima', m:5 }, bordear:{ n:'Ponerle un borde a la base y cerrar la ventana', m:5, tarde:1 }, desenredar:{ n:'Desenredar el rollo', m:10, tarde:1 }, tensar:{ n:'Tensar las correas y engrasar', m:25, tarde:1 },
  },
  // lecciones que no son fallas de máquina
  lecciones:{
    licencia:{ n:'La licencia también cuenta', por:'Descargar gratis no es lo mismo que tener permiso de vender. Muchos archivos son solo para uso personal.', hacer:'Revisar la licencia antes de imprimir para vender, o pagar la membresía del autor.', url:'https://wiki.bambulab.com/en/makerworld/faq' },
    calor:{ n:'El PLA no va al sol', por:'El PLA se ablanda desde unos 55 °C, y un coche cerrado al sol pasa de eso.', hacer:'Usar PETG, o ASA si tienes impresora cerrada.', url:'https://help.prusa3d.com/article/asa_1809' },
    capas:{ n:'Las capas se abren', por:'Una pieza es más débil justo entre capa y capa. Si la carga jala en esa dirección, truena.', hacer:'Acostar la pieza y ponerle más paredes y relleno.', url:'https://wiki.bambulab.com/en/filament-acc/filament/slice-param' },
    alimentos:{ n:'Cuidado con la comida', por:'Entre capa y capa quedan ranuras donde se juntan bacterias, y no se lavan bien.', hacer:'No vender piezas impresas para uso repetido con comida.', url:'https://help.prusa3d.com/article/food-safe-fdm-printing_112313' },
    medidas:{ n:'Medir antes de imprimir', por:'Un milímetro basta para que una refacción no entre.', hacer:'Pedir la pieza original o tomar medidas, y hacer una prueba.' },
    cupo:{ n:'Contar las horas de máquina', por:'Un pedido grande puede llenar tu impresora varios días.', hacer:'Sumar horas antes de decir que sí, y dejar espacio para una falla.' },
    seguridad:{ n:'Hay piezas que no se hacen', por:'Si de la pieza depende que alguien no se lastime, una impresión casera no es suficiente.', hacer:'Decir que no y explicar por qué.' },
    tamano:{ n:'Conocer tu tamaño máximo', por:'Tu cama mide 18 cm. Lo más grande hay que partirlo y pegarlo, y eso son horas tuyas.', hacer:'Revisar medidas antes de aceptar.' },
    flexible:{ n:'El TPU va despacio', por:'El material flexible se dobla dentro de la impresora si lo empujas rápido.', hacer:'Usar velocidad silenciosa y el rollo bien seco. Tampoco pasa por el cambiador de colores.', url:'https://help.prusa3d.com/article/flexible-materials_2057' },
    costo:{ n:'Vender no siempre es ganar', por:'Una pieza que gasta mucho material y ocupa la máquina toda la noche puede dejarte casi nada.', hacer:'Ver cuánto te deja por hora de máquina, no solo el precio.' },
    empresas:{ n:'A las empresas se les visita', por:'Un negocio compra cuando ve cómo le sirve a él. Llegar con una muestra y preguntar antes de ofrecer cambia la plática.', hacer:'Llevar una pieza bien hecha, hablar con quien decide y proponer algo para su problema.' },
    credito:{ n:'Vender no es lo mismo que cobrar', por:'Muchas empresas pagan días después de recibir. Mientras, tú ya gastaste el material.', hacer:'Pedir anticipo, y no contar con ese dinero para la semana.' },
    volumen:{ n:'El mayoreo baja el precio', por:'Quien compra muchas espera pagar menos por cada una. Aun así puede convenirte, porque llenas la cama y no pagas lugar.', hacer:'Calcular tu costo por pieza antes de dar precio de mayoreo.' },
    purga:{ n:'Cambiar de color gasta', por:'En cada cambio la boquilla tira el color anterior. Gasta casi lo mismo con una pieza que con la cama llena, y más si las capas son finas, porque hay más cambios.', hacer:'Llenar la cama cuando imprimas a varios colores.', url:'https://wiki.bambulab.com/en/software/bambu-studio/reduce-wasting-during-filament-change' },
    muestra:{ n:'Primero una muestra', por:'Si todas salen con el mismo error, repites el trabajo completo. Una sola pieza te lo dice a tiempo.', hacer:'Imprimir una, enseñarla y esperar el visto bueno antes de llenar la cama.' },
    holgura:{ n:'Dejar espacio para que entre', por:'El plástico sale un poquito más gordo que en el dibujo. Si la tapa mide lo mismo que la caja, no entra.', hacer:'Dejar unas dos décimas de milímetro entre piezas que se juntan, y probar.', url:'https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135' },
    partes:{ n:'Lo grande se hace por partes', por:'Que algo no quepa entero no quiere decir que no se pueda. Depende de si el cliente acepta las uniones.', hacer:'Preguntar si puede ir en partes y dónde se verían las uniones.' },
    detalle:{ n:'Capa fina para lo que se mira de cerca', por:'Las líneas de cada capa se notan más en superficies suaves y a corta distancia.', hacer:'Usar una capa de 0.12, aunque tarde más, y cobrar ese tiempo.' },
    marcas:{ n:'Los escudos tienen dueño', por:'El escudo de un equipo o el logo de una marca están registrados. Venderlos sin permiso te puede costar el puesto.', hacer:'Ofrecer un diseño propio con los mismos colores.' },
    anticipo:{ n:'Primero el anticipo', por:'El material y las horas los pones tú antes de cobrar. Con la familia y los amigos también.', hacer:'Pedir una parte por adelantado, y decirlo desde el principio.' },
    luz:{ n:'Cuánta luz aguanta el lugar', por:'Cada impresora calienta su cama al empezar. Varias juntas en el mismo circuito botan la pastilla y se detiene todo.', hacer:'Poner un circuito propio con un electricista antes de crecer.', url:'https://blog.prusa3d.com/es/como-construir-una-granja-de-impresion-3d-para-empresas-entrevista-con-zac-hartley_118000/' },
    temporada:{ n:'Lo de temporada tiene fecha', por:'Una esfera vale mucho el 20 de diciembre y casi nada el 26.', hacer:'Imprimir antes, vender hasta el último día y no quedarse con montones.' },
    comision:{ n:'El cargo fijo se come lo barato', por:'La tienda en línea cobra un porcentaje y además una cantidad fija por venta. En una pieza de $30, casi todo se va en eso.', hacer:'Vender lo chico en paquetes, y subir solo lo que aguanta la comisión.' },
    empaque:{ n:'Empacar también es parte del trabajo', por:'En el camino lo avientan y lo aplastan. Las partes delgadas son las primeras en romperse.', hacer:'Usar caja con relleno para lo delicado. Cuesta menos que una devolución.' },
    delegar:{ n:'Enseñar antes de delegar', por:'Quien te ayuda solo puede resolver lo que ya sabe. Lo que no, te espera parado.', hacer:'Enseñarle una falla a la vez, empezando por la que más se repite.' },
    lluvia:{ n:'Ver el clima antes de pagar', por:'Con lluvia pasa mucha menos gente, y el lugar cuesta lo mismo.', hacer:'Revisar el pronóstico, y llevar lona.' },
  },

  // ---- encargos. need: mat permitidos, res mínima, cal mínima. ok = motivo correcto para decir que no
  motivos:{ cabe:'No cabe en mi impresora', seguro:'No sería seguro', permiso:'No tengo permiso para venderlo', tiempo:'No me alcanza el tiempo', pago:'Sin anticipo no puedo empezar' },
  encargos:[
    { id:'perilla', medida:1, de:'Doña Meche', cara:'#c8543a', pieza:'perilla', n:1, dias:3, max:110, pide:'Se rompió la perilla de mi ventilador. ¿Me haces una igual?', preg:[['¿Me presta la rota para medirla?','Claro, aquí la traigo en la bolsa.','medir'],['¿Le da mucho el sol?','No, está en la sala.'],['¿De qué color?','Del que tengas, hijito.']], need:{ medir:1 }, lec:'medidas', bien:'¡Quedó al centavo! Le voy a decir a mis vecinas.', mal:'No entra. Le falta como un milímetro.' },
    { id:'coche', medida:1, de:'Memo, el del taxi', cara:'#e0a01c', pieza:'coche', n:1, dias:4, max:190, pide:'Quiero un soporte de celular para el tablero. Todo el día ando en la calle.', preg:[['¿El coche se queda al sol?','Uy, todo el día. Se pone como horno.','calor'],['¿Qué celular tienes?','Uno grande, normal.'],['¿Lo quieres de algún color?','Negro, si se puede. Si no, no importa.']], need:{ mat:['petg'] }, lec:'calor', bien:'Lleva días al rayo del sol y ni se inmuta.', mal:'Se dobló con el calor. Parece chicle.' },
    { id:'tapa', medida:1, de:'Sr. Ramiro', cara:'#5a7fd0', pieza:'tapa', n:1, dias:3, max:90, pide:'Mi control ya no tiene la tapa de las pilas. ¿Se puede?', preg:[['¿Me deja el control un día?','Sí, nomás no me lo pierdas.','medir'],['¿Lo usa mucho?','Diario, para el futbol.'],['¿Importa el color?','No, mientras cierre.']], need:{ medir:1, cal:60 }, lec:'medidas', bien:'¡Cierra perfecto! Ya no traigo cinta.', mal:'Queda floja y se le salen las pilas.' },
    { id:'gancho', de:'Itzel', cara:'#8a5bd0', pieza:'gancho', n:2, dias:4, max:260, pide:'Necesito dos ganchos para colgar mis bicis en la pared.', preg:[['¿Cuánto pesa cada bici?','Como 14 kilos.','carga'],['¿Es dentro de casa?','Sí, en el pasillo.'],['¿Cómo los vas a fijar?','Con taquete y dos tornillos.']], need:{ res:70 }, lec:'capas', bien:'Ya colgué las dos y no se mueven nada.', mal:'Tronó por la línea de una capa. Por suerte la bici cayó en el sillón.' },
    { id:'comida', de:'Paty, repostera', cara:'#ef6fa0', pieza:null, n:1, dias:4, max:250, no:'seguro', pide:'Quiero un juego de moldes para usarlos diario con mi masa de galletas.', preg:[['¿Los vas a lavar y reusar?','Sí, todos los días, por años.','comida'],['¿Qué tamaño?','De unos 8 centímetros.'],['¿Cuántos serían?','Unos diez.']], lec:'alimentos', bien:'No sabía eso de las bacterias. Gracias por decirme, te voy a recomendar.', mal:'Una clienta preguntó con qué los lavaba y no supe qué decir. Mejor te los regreso.' },
    { id:'escuela', medida:1, de:'Maestra Sofía', cara:'#2f9e76', pieza:'escuela', n:40, dias:4, max:640, pide:'Son 40 llaveros para la kermés de la escuela. ¿Los tienes a tiempo?', preg:[['¿La fecha se puede mover?','No, la kermés ya está anunciada.'],['¿Todos iguales?','Sí, iguales.'],['¿Puede dejar anticipo?','Puedo dejarte la tercera parte.','anticipo']], need:{ cal:45 }, lec:'cupo', bien:'¡Volaron en la kermés! El próximo año te busco.', mal:'La kermés fue sin llaveros. Los niños preguntaron.' },
    { id:'heroe', de:'Beto', cara:'#3b8fd8', pieza:null, n:1, dias:4, max:400, no:'permiso', pide:'Hazme 10 del héroe de la película nueva, para revender. Te paso el archivo.', preg:[['¿De dónde sacaste el archivo?','De internet, dice «solo uso personal».','permiso'],['¿Para cuándo?','Cuando puedas.'],['¿Los vas a revender?','Sí, afuera del cine.']], lec:'licencia', bien:'Ah, ni lo había pensado. Si tienes otros robots, enséñamelos.', mal:'Nos los quitaron por no tener permiso. Te los regreso.' },
    { id:'manguera', medida:1, de:'Don Chuy', cara:'#6a9a35', pieza:'manguera', n:4, dias:3, max:200, pide:'Cuatro abrazaderas para la manguera del jardín, que ya se me cayó.', preg:[['¿Les da el sol y el agua?','Las dos cosas, todo el año.','calor'],['¿Qué tan gruesa es la manguera?','Aquí te traje un pedazo.'],['¿Jala mucho?','Pues la arrastro por todo el patio.','carga']], need:{ mat:['petg'], res:50 }, lec:'calor', bien:'Ahí siguen, firmes. Buen trabajo.', mal:'Con el sol se abrieron todas.' },
    { id:'engrane', medida:1, de:'Sra. Lidia', cara:'#c04a6a', pieza:'engrane', n:1, dias:3, max:170, pide:'El engrane de mi persiana perdió los dientes. Ya no venden la refacción.', preg:[['¿Trae el engrane viejo?','Sí, aunque le faltan dientes.','medir'],['¿La persiana es pesada?','Bastante, es de las de tienda.','carga'],['¿La sube diario?','Todas las mañanas.']], need:{ medir:1, res:65, cal:60 }, lec:'capas', bien:'¡Sube como nueva! Me salvaste el negocio.', mal:'A los dos días se le barrieron los dientes.' },
    { id:'casco', de:'Emi', cara:'#d8642e', pieza:null, n:1, dias:5, max:600, no:'cabe', pide:'Quiero un casco completo, de una sola pieza, para mi disfraz. ¿Lo haces?', preg:[['¿Cuánto mide de alto?','Unos 28 centímetros.','cabe'],['¿Puede ir en partes pegadas?','No, lo quiero sin uniones.','cabe'],['¿Para cuándo es?','En cinco días.']], lec:'tamano', bien:'Gracias por no hacerme perder el tiempo. Cuando tengas una más grande, me avisas.', mal:'Llegó en pedazos. Yo lo pedí de una pieza.' },
    { id:'funda', de:'Nayeli', cara:'#4aa0a8', pieza:'funda', n:2, dias:5, max:210, pide:'Unos topes para puerta, pero que no rayen el piso. Que se sientan de hule.', preg:[['¿Tienen que ser flexibles?','Sí, si son duros rayan la madera.','flexible'],['¿Cuántos quieres?','Dos.'],['¿Hay prisa?','No mucha.']], need:{ mat:['tpu'] }, lec:'flexible', bien:'Agarran perfecto y no rayan nada.', mal:'Están duros. Ya rayaron el piso.' },
    { id:'freno', de:'Toño', cara:'#7a5a48', pieza:null, n:1, dias:2, max:300, no:'seguro', pide:'Se rompió la palanca del freno de mi moto. ¿Me la imprimes para hoy?', preg:[['¿Es la que frena la llanta de adelante?','Esa mera.','seguridad'],['¿Venden la original?','Sí, pero cuesta el doble.'],['¿La usas en avenida?','Diario.']], lec:'seguridad', bien:'Tienes razón. Mejor compro la buena.', mal:'Se rompió al frenar. Salí raspado, pero pudo ser peor.' },
    { id:'boda', medida:1, de:'Karen y Luis', cara:'#e58aa8', pieza:'corazon', n:30, dias:6, max:640, pide:'Nos casamos y queremos 30 recuerdos con nuestros nombres. ¿Nos ayudas?', preg:[['¿Les hago primero uno de muestra?','¡Sí, por favor! Es «Karen» con K, siempre lo escriben mal.','muestra'],['¿De qué color es la boda?','Rosa viejo, pero cualquiera claro nos gusta.'],['¿Pueden dejar anticipo?','Claro, la tercera parte.','anticipo']], need:{ saber:'muestra', cal:55 }, lec:'muestra', bien:'¡La abuela se llevó tres! Gracias por enseñarnos el primero.', mal:'Dice «Caren». Los 30. Ya no los podemos repartir.' },
    { id:'casita', medida:1, de:'Arq. Julián', cara:'#5a7fd0', pieza:'maqueta', n:1, dias:5, max:560, pide:'Necesito la maqueta de una casa para enseñársela a un cliente.', preg:[['¿La van a ver de cerca?','Muy de cerca. No quiero que se noten las líneas.','detalle'],['¿De qué color?','Blanca, o lo más claro que tengas.'],['¿Es para tocarla?','No, va sobre una mesa.']], need:{ cal:86 }, lec:'detalle', bien:'Parece de yeso. El cliente firmó ese mismo día.', mal:'Se ven todas las rayas. Así no la puedo enseñar.' },
    { id:'circuito', medida:1, de:'Ing. Raúl', cara:'#1c9c94', pieza:'cajita', n:2, dias:4, max:300, pide:'Dos cajitas con tapa para unos circuitos. Aquí están las medidas.', preg:[['¿Las medidas ya llevan espacio para la tapa?','No, son las exactas. ¿Hay que dejarle?','holgura'],['¿Se calienta el circuito?','Apenas tibio.'],['¿La tapa se quita seguido?','Una vez al mes.']], need:{ saber:'holgura', cal:55 }, lec:'holgura', bien:'La tapa entra con un clic. Perfecto.', mal:'La tapa no entra ni a golpes.' },
    { id:'equipo', de:'Chava', cara:'#1fa35c', pieza:null, n:1, dias:4, max:450, no:'permiso', pide:'Hazme 20 llaveros con el escudo de mi equipo para vender en el estadio.', preg:[['¿El club te dio permiso?','No, pero todos lo hacen.','permiso'],['¿Cuándo es el partido?','El otro domingo.'],['¿De qué tamaño?','Como una moneda grande.']], lec:'marcas', bien:'Mmm, tienes razón. Con los puros colores también se venden.', mal:'Llegaron los del club y nos los quitaron todos.' },
    { id:'ferula', de:'Sr. Benito', cara:'#7a5a48', pieza:null, n:1, dias:3, max:350, no:'seguro', pide:'Me lastimé la muñeca. ¿Me imprimes una férula como la de un video?', preg:[['¿Ya lo vio un médico?','No, para qué, si nomás es inmovilizarla.','seguridad'],['¿Desde cuándo le duele?','Desde el lunes, y está hinchada.'],['¿Para qué mano es?','La derecha.']], lec:'seguridad', bien:'Fui a la clínica y era una fractura. Qué bueno que no la hiciste.', mal:'Se me puso peor. El doctor me regañó por ponerme eso.' },
    { id:'barberia', medida:1, de:'Barbería Navaja', cara:'#2b2440', pieza:'letra', n:6, dias:6, max:880, pide:'Quiero mi nombre en la fachada: NAVAJA, de un metro de largo.', preg:[['¿Puede ir letra por letra?','Sí, así lo atornillamos. Cada una de 16 centímetros.','partes'],['¿Le da el sol?','No, está bajo el techo.'],['¿Con luz por dentro?','Todavía no, quizá después.']], need:{ saber:'partes', cal:50 }, lec:'partes', bien:'Se ve desde la esquina. ¡Quedó de lujo!', mal:'Salieron chiquitas. Yo pedí un metro de largo.' },
    { id:'silla', de:'Doña Tere, la de la fonda', cara:'#c8543a', pieza:'pata', n:8, dias:4, max:260, pide:'Mis sillas rechinan horrible. ¿Me haces ocho gomitas para las patas?', preg:[['¿Que sean blandas, como hule?','Sí, si son duras rechinan igual.','flexible'],['¿Son todas iguales?','Sí, las medí con el pulgar.'],['¿El piso es liso?','De mosaico.']], need:{ mat:['tpu'] }, lec:'flexible', bien:'¡Qué silencio! Hasta se oye la radio.', mal:'Rechinan peor. Están bien duras.' },
    { id:'mochila', de:'Fer', cara:'#8a5bd0', pieza:'hebilla', n:3, dias:2, max:130, pide:'Se me rompió el broche de la mochila. ¿Me haces tres, por si acaso?', preg:[['¿Cargas mucho peso?','Todos los libros, como 8 kilos.','carga'],['¿De qué ancho es la correa?','De dos dedos y medio.'],['¿Importa el color?','Negro mejor.']], need:{ res:60 }, lec:'capas', bien:'Aguantó hasta el examen final.', mal:'Tronó en el camión y se me cayó todo.' },
    { id:'primo', de:'Tu primo Lalo', cara:'#e0a01c', pieza:null, n:1, dias:4, max:700, no:'pago', pide:'¡Primo del alma! Hazme 50 llaveros para mi negocio. Luego te los pago.', preg:[['¿Me dejas algo de anticipo?','¿Cómo crees? Somos familia.','pago'],['¿Cuándo me pagarías?','Cuando los venda, no te apures.'],['¿Qué negocio es?','Todavía lo estoy pensando.']], lec:'anticipo', bien:'Bueno, ya… junto un dinerito y te busco. Me sirve de lección.', mal:'Ay, primo, no los vendí. Te los pago el mes que entra, ¿sí?' },
    { id:'balcon', de:'Señora Alma', cara:'#6a9a35', pieza:'jardin', n:2, dias:5, max:330, pide:'Dos macetas para mi balcón. Las del mercado se me deshacen.', preg:[['¿Les pega el sol directo?','Toda la tarde, y las riego diario.','calor'],['¿Llevan agujero abajo?','Sí, para que no se ahogue la planta.'],['¿Qué va a sembrar?','Chile y hierbabuena.']], need:{ mat:['petg'] }, lec:'calor', bien:'Ya dieron chiles y siguen derechitas.', mal:'Se ladearon con el sol, como vela.' },
    { id:'ajedrez', medida:1, de:'Club de ajedrez', cara:'#3a3942', pieza:'alfil', n:16, dias:5, max:520, pide:'Perdimos medio juego en la mudanza. Son 16 piezas. ¿Se puede?', preg:[['¿Me prestan una para copiar el tamaño?','Claro, te mando un caballo y un peón.','medir'],['¿Para cuándo es el torneo?','El otro fin de semana, no se mueve.'],['¿Todas de un color?','Sí, del más oscuro que tengas.']], need:{ medir:1, cal:55 }, lec:'medidas', bien:'¡Ya podemos jugar! Te guardamos un lugar en el torneo.', mal:'Quedaron enormes. No caben en las casillas.' },
    { id:'teatro', de:'Profe Gaby', cara:'#d8642e', pieza:'antifaz', n:6, dias:3, max:330, pide:'Seis antifaces para la obra del viernes. Van a brincar mucho.', preg:[['¿Los pinta usted?','No, tal como salgan. Que se vean bonitos.','detalle'],['¿Son para niños?','De diez años.'],['¿Con qué se amarran?','Les paso un listón.']], need:{ cal:68 }, lec:'detalle', bien:'¡Se llevaron el aplauso más grande!', mal:'Raspan y se ven chuecos. Usaron cartulina.' },
  ],
  precios:{ medida:1.4, prisa:1.5, conocido:1.1, bolsa:[.6,1.3] }, // cuánto más pagan por algo hecho a su medida y por tenerlo rápido, y qué tan distinto es cada cliente
  agenda:[3,5,8,9,11,12,15,16,19,21,23,25],

  // ---- la maestra, solo la primera semana
  maestra:{
    hola:'Soy Tere. Arreglo aparatos desde antes de que existiera esto. Te acompaño una semana y luego te toca a ti.',
    armar:'Primero, tu máquina. Es usada, pero buena. Ármala con calma y lee cada paso.',
    primera:'Imprime algo chico que quepa muchas veces en la cama. Los llaveros son buenos para empezar.',
    noche:'La máquina no duerme. Antes de acostarte, déjale algo largo.',
    falla:'No te enojes con la máquina. Mira la pieza, revisa una cosa a la vez y luego decide.',
    puesto:'Mañana es miércoles de tianguis. Lleva cosas distintas: si solo traes una, el que no la quiera se va.',
    precio:'Fíjate en lo que te deja por hora de máquina. Ahí se esconde el dinero.',
    encargo:'Te escribieron para un encargo. Antes de dar precio, pregunta para qué lo quieren.',
    repisa:'Lo que imprimes queda en tu repisa. Tócala para ver tus piezas y ponerles precio.',
    salir:'Hoy no hay tianguis, pero los negocios abren. Toca tu bici, elige uno y lleva una pieza que le sirva.',
    adios:'Ya sabes lo básico. Ahora vendré menos, pero te dejo un consejo cuando vea algo.',
  },
  // ---- empresas del barrio. abre: 3 formas de empezar [texto, interés, respuesta]. preg: [pregunta, respuesta, dato]
  empresas:[
    { id:'cafe', n:'Café La Esquina', de:'Rosa, la dueña', cara:'#b5533c', hora:[9,13], pieza:'logo', cant:40, tope:26, paga:0, muestra:['llavero'], dolor:'que la gente regrese', abre:[['Vi que siempre tiene fila. ¿Le regala algo a quien viene seguido?',22,'Fíjate que no, y sí me gustaría que regresaran.'],['Imprimo en 3D. ¿Qué quiere que le haga?',-4,'Pues… no sé. ¿Qué haces?'],['Le dejo mi catálogo y me llama.',-10,'Sí, déjalo por ahí.']], preg:[['¿Cuántos clientes frecuentes tiene?','Como 40, los conozco por nombre.','cant'],['¿Cuánto suele gastar en un regalito?','No más de 25 pesos por persona.','tope'],['¿Quiere que lleve su logo?','¡Claro! Si no, ¿para qué?','pieza']], bien:'¡Todos preguntan dónde los mandé a hacer!' },
    { id:'vet', n:'Veterinaria Huellitas', de:'Dr. Iván', cara:'#2f9e76', hora:[10,18], pieza:'placa', cant:30, tope:30, paga:0, muestra:['llavero','patito'], dolor:'que las mascotas no se pierdan', abre:[['¿Las mascotas que atiende traen placa con teléfono?',22,'La mitad no. Luego se pierden y no hay a quién llamar.'],['¿Me compra unos llaveros?',-6,'No vendo llaveros, vendo croquetas.'],['Tengo los mejores precios de la zona.',-4,'¿Precios de qué?']], preg:[['¿Cuántas mascotas nuevas llegan al mes?','Unas 30.','cant'],['¿Las regalaría o las vendería?','Las vendo a 60, si me cuestan la mitad.','tope'],['¿De qué forma las quiere?','De huesito, con espacio para el nombre.','pieza']], bien:'Ya se me acabaron las de la semana. La gente feliz.' },
    { id:'gym', n:'Gimnasio Titán', de:'Karla', cara:'#e2563a', hora:[8,20], pieza:'trofeo', cant:6, tope:190, paga:0, muestra:['robot','dado','calavera'], dolor:'premiar a su gente', abre:[['¿Cómo premia a los que cumplen su reto del mes?',22,'Con un aplauso. Estaría bien algo que se lleven.'],['Le traigo llaveritos.',2,'Mmm, de esos ya me regalan los proveedores.'],['¿Me deja pegar mi anuncio?',-8,'Pregunta en recepción.']], preg:[['¿A cuántas personas premia?','A los seis primeros lugares.','cant'],['¿Cuánto pagaba por trofeos?','Los de metal salen en 200 cada uno.','tope'],['¿Algo chico o que luzca?','Que luzca, para la foto.','pieza']], bien:'Salieron en todas las fotos. ¡Qué bárbaro!' },
    { id:'taq', n:'Taquería El Güero', de:'Don Güero', cara:'#e0a01c', hora:[12,20], pieza:'qr', cant:12, tope:68, paga:0, muestra:['celular'], dolor:'que el menú no se le manche', abre:[['¿Sus menús de papel le duran?',22,'¡Qué van a durar! Cada mes imprimo otros llenos de salsa.'],['¿Le interesa la impresión 3D?',-4,'Aquí puro taco, joven.'],['¿Le hago un taco de plástico para la entrada?',4,'Ja, estaría bueno, pero no me urge.']], preg:[['¿Cuántas mesas tiene?','Doce.','cant'],['¿Ya tiene menú en el celular?','Sí, con código, pero lo pegué con cinta.','pieza'],['¿Cuánto gasta en menús?','Como 800 al mes.','tope']], bien:'Ya nadie me pide el menú de papel.' },
    { id:'inmo', n:'Inmobiliaria Techo', de:'Lic. Andrea', cara:'#2467e8', hora:[10,17], pieza:'logo', cant:60, tope:32, paga:12, muestra:['llavero'], dolor:'verse bien al entregar casas', abre:[['Cuando entrega una casa, ¿en qué da las llaves?',22,'En un sobre. Ahora que lo dices, se ve pobre.'],['Hago llaveros baratísimos.',2,'No busco lo más barato, busco que se vea bien.'],['¿Está el dueño?',-6,'Yo veo eso. ¿Qué necesitas?']], preg:[['¿Cuántas entregas al año?','Unas 60.','cant'],['¿Hay presupuesto para esto?','Hasta 30 por pieza, si se ven finos.','tope'],['¿Cómo pagan?','Con factura, a 12 días de recibir.','paga']], cal:80, bien:'Los clientes suben la foto con su llavero. Justo eso quería.' },
    { id:'hotel', n:'Hotel Jacarandas', de:'Sr. Olmos', cara:'#8a5bd0', hora:[11,18], pieza:'puerta', cant:24, tope:52, paga:12, muestra:['cactus','lampara','celular'], dolor:'reponer lo que se pierde', abre:[['¿Se le pierden los letreros de «No molestar»?',22,'Cada semana. Y el proveedor me pide mínimo 500.'],['Le imprimo lo que quiera.',0,'Eso me dicen todos.'],['Vengo a ofrecerle souvenirs.',4,'Ya tenemos tienda de recuerdos.']], preg:[['¿Cuántos cuartos son?','Veinticuatro.','cant'],['¿A cuánto se los da su proveedor?','Como a 50 cada uno.','tope'],['¿Tardan en pagar?','Doce días, así es la administración.','paga']], cal:70, bien:'Se ven mejor que los de antes. Y no tuve que pedir 500.' },
    { id:'dulce', n:'Dulcería La Piñata', de:'Lupita', cara:'#ef2b83', hora:[10,19], pieza:'patito', cant:20, tope:34, paga:0, muestra:['patito','llavero','calavera'], dolor:'vender algo que no tenga la de enfrente', abre:[['¿Qué le piden los niños que no tenga?',22,'Juguetitos que no sean los mismos de siempre.'],['¿Me deja vender aquí adentro?',-6,'No, mi vida, aquí vendo yo.'],['¿Le interesa comprar por mayoreo?',8,'Depende de qué y a cuánto.']], preg:[['¿Cuántos se llevaría para probar?','Unos 20, y si se venden pido más.','cant'],['¿En cuánto los vendería?','En 55, así que a mí a 33 como mucho.','tope'],['¿Qué animalito gusta más?','El patito, siempre el patito.','pieza']], bien:'Se vendieron en un fin de semana. ¿Tienes más?' },
    { id:'esc', n:'Colegio Benito Juárez', de:'Director Salas', cara:'#1fa35c', hora:[8,13], pieza:'logo', cant:90, tope:22, paga:15, muestra:['llavero','robot'], dolor:'un recuerdo de graduación', abre:[['¿Ya tiene el recuerdo de graduación de este año?',22,'Todavía no, y los papás ya están preguntando.'],['Quiero dar una clase de 3D.',4,'Suena bien, pero ahorita no hay presupuesto.'],['Vendo de todo un poco.',-8,'Aquí no se puede vender adentro.']], preg:[['¿Cuántos alumnos salen?','Noventa.','cant'],['¿Cuánto aportan los papás?','Unos 22 pesos por niño.','tope'],['¿Cuándo pagarían?','Quince días después de la entrega.','paga']], bien:'Hubo papás que lloraron. Ya cuento contigo para el otro año.' },
  ],
  // ---- lo que es de aquí, explicado para quien juega desde otro país. Todo lo local va junto, por si hay otra ciudad ----
  pais:{
    dinero:'El dinero del juego son pesos mexicanos. $100 son unos 5 o 6 dólares, y una comida sencilla en la calle cuesta entre $50 y $100.',
    voces:{ // salen una sola vez, el primer día que aparecen, y se quedan en la lista de palabras
      tianguis:['Tianguis', 'Un mercado que se pone en la calle ciertos días de la semana. Cada quien paga por su lugar, arma su puesto y lo quita en la tarde.'],
      bazar:['Bazar', 'Un mercado más pequeño y cuidado, donde diseñadores y artesanos venden lo que hacen.'],
      iman:['Ajolote', 'Un animalito de agua con branquias como plumas. Vive en los canales de Xochimilco, en la Ciudad de México, y la gente le tiene mucho cariño.'],
      alebrije:['Alebrije', 'Un animal fantástico de colores muy vivos, mezcla de varios. Es una artesanía mexicana, de cartón o de madera.'],
      pinata:['Piñata de siete picos', 'Una estrella de colores llena de dulces, que se cuelga y se rompe con un palo en las fiestas de diciembre.'],
      calavera:['Calavera', 'En Día de Muertos no da miedo: es un adorno alegre para recordar a los que ya no están.'],
      escuela:['Kermés', 'Una fiesta de la escuela con juegos, comida y puestos, para juntar dinero.'],
      silla:['Fonda', 'Un restaurante chiquito y barato, de comida casera.'],
    },
    comida:['Un tamal es masa de maíz rellena y cocida al vapor. Una torta es un sándwich grande en pan blanco.', 'Un elote es una mazorca de maíz con crema, queso y chile. El guisado es el relleno del taco, recién cocinado.', 'El atole es una bebida caliente y espesa de maíz. La quesadilla es una tortilla doblada, casi siempre con queso.'],
    fechas:{
      patrias:'México celebra su independencia la noche del 15 de septiembre, con banderas, música y comida.',
      muertos:'El 1 y 2 de noviembre las familias ponen un altar con flores, comida y fotos para recibir a sus muertos. Es una fiesta, no un día triste.',
      reyes:'La noche del 5 de enero, los Reyes Magos les traen juguetes a los niños.',
      cuesta:'Así se le dice en México a enero, cuando ya se gastó todo en las fiestas.',
      nino:'En México, el 30 de abril se festeja a los niños en la casa y en la escuela.',
      madres:'En México siempre es el 10 de mayo, caiga en el día que caiga.',
    },
  },

  // ---- palabras del oficio, para quien nunca ha impreso ----
  palabras:[
    ['Filamento','El plástico en hilo que usa la impresora. Viene en rollos y se vende por kilo.'],
    ['PLA','El filamento más fácil. Sirve para casi todo, pero se ablanda dentro de un coche al sol.'],
    ['PETG','Aguanta más calor y golpes que el PLA. Saca más hilitos y se ve menos fino.'],
    ['TPU','Filamento flexible, como hule. Se imprime despacio.'],
    ['Cama','La placa donde se pega la pieza mientras se imprime. Tiene que estar limpia.'],
    ['Boquilla','La punta caliente por donde sale el plástico derretido. Con el uso se puede tapar.'],
    ['Capa','La pieza se hace por pisos. Capas delgadas se ven mejor y tardan más.'],
    ['Relleno','La rejilla de adentro. Casi ninguna pieza va maciza, para no gastar de más.'],
    ['Paredes','Las vueltas que forman la orilla. Son lo que más fuerza da.'],
    ['Soportes','Apoyos que sostienen lo que queda en el aire. Luego se quitan y se tiran.'],
    ['Purga','El plástico que se tira al cambiar de color. Es casi igual con una pieza que con muchas.'],
    ['Acabado','Qué tan bonita sale la pieza, de 0 a 100. La gente paga más por un buen acabado.'],
    ['Licencia','El permiso de quien diseñó el archivo. Algunos te dejan vender la pieza y otros no.'],
    ['Abono','Lo que pagas cada domingo por la impresora que debes. Con dos domingos seguidos sin pagar, se la llevan.'],
  ],
  // ---- consejos: salen según lo que pasa en el taller. {x} se llena con el dato
  consejos:{
    temporada:['Falta poco para {x}. Busca qué se vende en esas fechas y empieza a imprimir desde ahora.', 'fechas', 'Ver las fechas'],
    linea:['Lo que en el barrio ya todos tienen, en otra ciudad no lo conocen. Puedes abrir una tienda en línea sin pagar renta.', 'linea', 'Ver la tienda en línea'],
    paquetes:['Tienes {x} por enviar. Si se te pasa el plazo, se cancela y baja tu calificación.', 'linea', 'Enviar paquetes'],
    local:['Tu cuarto ya te queda chico y no debes nada. En un local caben seis impresoras y la gente entra a comprar. También se paga renta.', 'local', 'Ver el local'],
    ayuda:['Nadie atiende el mostrador mientras imprimes. Alguien de medio tiempo recoge piezas y vende por ti.', 'local', 'Buscar ayudante'],
    ensena:['Aprendiste a resolver «{x}». Si se lo enseñas a quien te ayuda, lo arregla sin esperarte.', 'local', 'Enseñarle'],
    fila:['Cuando una impresora está ocupada, puedes dejar formada la siguiente pieza. Empieza sola en cuanto recoges.', 'cuarto', 'Entendido'],
    faltaPago:['Te faltan {x} para los pagos del domingo. Mira qué puedes entregar o vender antes.', 'vender', 'Ver dónde vender'],
    vence:['El pedido de {x} se entrega mañana y todavía no está completo.', 'mensajes', 'Ver el pedido'],
    resurte:['{x} quiere volver a pedirte. Contéstale antes de que busque a otro.', 'mensajes', 'Contestar'],
    pocoRollo:['Te queda poco filamento: {x} g en total. Que no se acabe a media pieza.', 'tienda', 'Ir a la tienda'],
    cama:['Llevas varias impresiones sin limpiar la cama. La grasa de los dedos hace que se despegue la primera capa.', 'cuidar', 'Cuidar la impresora'],
    boquilla:['La boquilla ya trabajó bastante. Límpiala por dentro antes de que se tape en plena noche.', 'cuidar', 'Cuidar la impresora'],
    humedo:['Uno de tus rollos lleva días abierto. Sécalo antes de una pieza larga: sobre la cama tarda 12 horas.', 'tienda', 'Ver mis rollos'],
    calle:['Entre semana no hay tianguis, pero los negocios sí abren. Lleva una pieza bien hecha y ve a tocar puertas.', 'barrio', 'Ver el barrio'],
    volver:['{x} te pidió tiempo para pensarlo. Hoy ya puedes volver, y se acuerda de ti.', 'barrio', 'Ir al barrio'],
    vecinos:['Tienes piezas guardadas en la repisa. Publícalas con los vecinos y mañana sabes si alguien las quiso.', 'piezas', 'Ver mis piezas'],
    moda:['Esta semana todos buscan «{x}». La moda dura poco: imprime unas cuantas, no veinte.', 'catalogo', 'Buscar archivos'],
    harto:['En el barrio ya casi todos tienen «{x}». Cambia de pieza unos días y se vuelve a vender.', 'catalogo', 'Buscar otra pieza'],
    variedad:['Mañana hay {x} y llevas pocos modelos. Con tres o cuatro distintos se detiene más gente.', 'catalogo', 'Buscar archivos'],
    lluvia:['Mañana hay {x} y dicen que llueve. Pide un lugar barato, o vende por otro lado.', 'vender', 'Ver dónde vender'],
    barato:['Con tu precio, cada «{x}» casi no te deja nada. Súbele o imprime otra cosa.', 'piezas', 'Cambiar el precio'],
    bazar:['El viernes hay bazar de diseño. Pagan más, pero las piezas feas ni las miran. Imprime con capa fina.', 'catalogo', 'Buscar archivos'],
    otra:['Ya te alcanza para otra impresora. Conviene si la que tienes no se da abasto, no antes.', 'tienda', 'Ver la tienda'],
    color:['Ya te alcanza para la Colibrí Color. Las piezas a varios colores valen más, pero cada cambio gasta material.', 'tienda', 'Ver la tienda'],
    abono:['Vas holgado esta semana. Un abono extra te quita deuda y te deja dormir mejor.', 'cuentas', 'Ver mis cuentas'],
    respaldo:['Tu partida solo vive en este navegador. Copia tu código y guárdalo en un chat contigo, por si cambias de celular.', 'respaldo', 'Guardar mi partida'],
    g1:['Llena la cama cuando te vayas a dormir. Son horas de máquina que no te cuestan tiempo.'],
    g2:['Deja que la cama se enfríe antes de despegar la pieza. Sale sola y no la marcas.'],
    g3:['Si algo falla, cambia una sola cosa y vuelve a probar. Si cambias tres, no sabrás cuál era.'],
    g4:['Más paredes dan más fuerza que más relleno, y casi siempre gastan menos.'],
    g5:['Mira los primeros minutos de cada impresión. Casi todo lo que sale mal empieza en la primera capa.'],
    g6:['Lleva siempre una pieza en la bolsa. El mejor cliente aparece en la fila de las tortillas.'],
    g7:['Pregunta para qué lo quieren antes de dar precio. A veces necesitan algo más barato, y a veces algo mejor.'],
    g8:['Guarda las piezas feas para mostrar tamaños. Como muestra de tu trabajo, solo lleva las buenas.'],
    g9:['Cuando alguien te diga que está caro, pregunta contra qué lo compara. Ahí aprendes qué le importa.'],
    g10:['Un cliente que vuelve vale más que diez que preguntan. Cumple la fecha aunque ganes poco.'],
  },
  // ---- imprevistos: dos caminos y cada uno cuesta algo
  eventos:{
    apagon:{ n:'Se fue la luz', x:'La colonia se quedó sin luz y van a tardar. Tu vecino te presta su planta por $90.', a:'Pagar la planta', b:'Esperar cuatro horas' },
    oferta:{ n:'Filamento en remate', x:'Una tienda cierra y vende rollos de PLA de buena marca a $250. No hay cambios.', a:'Comprar uno', b:'Dejarlo pasar' },
    rival:{ n:'Te copiaron el puesto', x:'Alguien puso llaveros iguales a los tuyos, más baratos, a dos puestos del tuyo.', a:'Bajar mis llaveros 20%', b:'Mantener el precio y mejorar el acabado' },
    video:{ n:'Te quieren grabar', x:'Una chica hace videos de negocios del barrio. Quiere una pieza regalada y una hora de tu tiempo.', a:'Regalarle una pieza', b:'Decirle que no' },
    apren:{ n:'Un vecino quiere aprender', x:'Leo, de 16 años, pide ver cómo trabajas. Te ayudaría a limpiar y revisar tu máquina.', a:'Enseñarle dos horas', b:'Ahora no puedo' },
    casa:{ n:'Se descompuso el boiler', x:'En tu casa hace falta arreglarlo. Cuesta $280, o puedes repararlo tú en cuatro horas.', a:'Pagar $280', b:'Repararlo yo' },
    ruido:{ n:'La vecina no puede dormir', x:'Doña Chela dice que tu impresora suena toda la noche contra su pared.', a:'Moverla y ponerle una base, una hora', b:'Decirle que casi no suena' },
    cumple:{ n:'Una fiesta de último minuto', x:'Una mamá necesita ocho regalitos para hoy en la tarde. Paga 80% de lo que valen, en efectivo.', a:'Venderle ocho piezas', b:'Guardarlas para el tianguis' },
    ventila:{ n:'Truena el ventilador de la impresora', x:'Es una pieza chica. La refacción cuesta $140, o puedes limpiarla y engrasarla con calma.', a:'Comprar la refacción', b:'Repararla, tres horas' },
    curso:{ n:'Te invitan a la biblioteca', x:'Quieren que enseñes a imprimir a un grupo de jóvenes. Es una tarde y dan $200 para el camión.', a:'Ir a dar la plática', b:'Agradecer y quedarme a trabajar' },
    kermes:{ n:'Kermés de la iglesia', x:'Te invitan a donar cinco piezas para la rifa. Irá mucha gente.', a:'Donar cinco piezas', b:'Esta vez no' },
  },
  // ---- metas: algunas dejan algo en tu cuarto
  // ---- reto de la semana: se elige uno el lunes. fin = se revisa al cerrar el domingo
  retos:{
    fino:{ n:'Manos finas', x:'Vende 10 piezas con muy buen acabado.', meta:10, u:'piezas', da:'fama', tip:'Capa delgada, cama limpia y rollo seco. Tarda más: aparta horas de máquina.' },
    surtido:{ n:'De todo un poco', x:'Vende 6 modelos distintos.', meta:6, u:'modelos', da:'rollo', tip:'Lo que ya imprimiste muchas veces no cuenta doble. Hace falta variar.' },
    sinrollo:{ n:'Con lo que hay', x:'Vende $700 sin comprar ni un rollo.', meta:700, u:'pesos', da:'rollo', fin:true, tip:'Elige piezas ligeras, que dejen más por cada gramo.' },
    limpio:{ n:'Nada a la basura', x:'Termina 8 impresiones y tira menos de 40 g.', meta:8, u:'impresiones', da:'dinero', fin:true, tip:'Revisa y cuida la impresora antes de cada noche.' },
    puertas:{ n:'Toca tres puertas', x:'Visita 3 negocios del barrio.', meta:3, u:'visitas', da:'fama', tip:'Mira a qué hora abre cada uno y lleva la muestra correcta.' },
    caro:{ n:'Vale lo que vale', x:'Vende 12 piezas al menos 15% arriba de su precio normal.', meta:12, u:'piezas', da:'dinero', tip:'Sirve lo que está de moda o de temporada, con buen acabado.' },
    horas:{ n:'Que no descanse', x:'Junta 70 horas de impresión.', meta:70, u:'horas', da:'rollo', tip:'Las noches cuentan. Deja puesta una cama grande antes de dormir.' },
    palabra:{ n:'Lo prometido', x:'Entrega bien 2 encargos.', meta:2, u:'encargos', da:'fama', tip:'Pregunta antes de cobrar, y no aceptes más de lo que cabe.' },
  },
  premios:{ fama:'Más fama en el barrio', rollo:'Un rollo de PLA de 1 kg', dinero:'$180' },
  metas:[
    { k:'retos', n:'Le entro', x:'Cumple cinco retos de la semana.' },
    { k:'primera', n:'Tu primera impresión', x:'Termina una impresión y guárdala.' }, { k:'causa', n:'Buen ojo', x:'Encuentra la causa de una falla.', deco:'cartel', da:'Un cartel para tu pared' },
    { k:'variado', n:'Repisa surtida', x:'Ten seis modelos distintos a la venta.' }, { k:'puesto', n:'Buen día de tianguis', x:'Vende $600 en un solo día de puesto.', deco:'luces', da:'Una tira de luces' },
    { k:'cumple', n:'Palabra de honor', x:'Entrega bien cinco encargos.' }, { k:'fijo', n:'Cliente de confianza', x:'Consigue tu primer cliente fijo.', deco:'planta', da:'Una planta' },
    { k:'mes', n:'Un mes completo', x:'Pasa cuatro semanas sin perder tu impresora.', deco:'diploma', da:'Un diploma en la pared' }, { k:'libre', n:'Sin deudas', x:'Termina de pagar tu impresora.', deco:'trofeo', da:'Un trofeo' },
    { k:'dos', n:'Doble turno', x:'Ten dos impresoras.' }, { k:'casos', n:'Detective', x:'Descubre seis fallas distintas.' }, { k:'fama', n:'Todos te conocen', x:'Llega a cuatro estrellas y media de fama.', deco:'alfombra', da:'Una alfombra nueva' },
    { k:'temp', n:'A tiempo para la fiesta', x:'Vende 15 piezas que se buscan por la temporada.' }, { k:'linea', n:'De aquí a otra ciudad', x:'Cobra tu primera venta en línea.' }, { k:'estrellas', n:'Cinco estrellas', x:'Llega a 4.5 de calificación en línea.' },
    { k:'local', n:'Con la cortina arriba', x:'Renta tu propio local.' }, { k:'equipo', n:'Ya no estás solo', x:'Enséñale tres fallas a quien te ayuda.' }, { k:'seis', n:'Taller lleno', x:'Ten seis impresoras trabajando a la vez.' },
    { k:'propio', n:'Es tuyo', x:'Compra el local donde trabajas.' }, { k:'fiel', n:'De toda la vida', x:'Entrégale seis pedidos al mismo negocio.' },
    { k:'colores', n:'A todo color', x:'Vende una pieza de varios colores.' }, { k:'cinco', n:'Cartera de clientes', x:'Ten cuatro negocios como clientes fijos.' }, { k:'sabio', n:'Cuaderno lleno', x:'Junta 24 apuntes.' }, { k:'ahorro', n:'Colchoncito', x:'Junta $15,000 sin deber nada.' },
  ],
  mini:{ tope:60, min:60, porPieza:1.5 },
};
D.pieza = id => D.piezas[id] || D.refs[id];
if (typeof module !== 'undefined') module.exports = D; else self.DATOS = D;
}
