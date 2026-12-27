// Contenido y números del simulador. Precios en pesos, tiempo en minutos, material en gramos.
{
const D = {
  casa:750, abono:400, deuda:3500, inicio:1700, dormir:7 * 60, tope:23 * 60,
  dias:['lunes','martes','miércoles','jueves','viernes','sábado','domingo'],

  // ---- materiales: temp recomendada, calor = °C a los que se ablanda (aprox.)
  mats:{
    pla:{ n:'PLA', kg:400, t:[190,220,230], calor:55, res:1, hum:1, txt:'Fácil y bonito. Se ablanda con el calor de un coche al sol.' },
    petg:{ n:'PETG', kg:420, t:[230,245,260], calor:70, res:1, hum:1.35, txt:'Aguanta más calor, agua y golpes. Suelta más hilos y se humedece más rápido.' },
    tpu:{ n:'TPU', kg:560, t:[215,230,245], calor:60, res:.8, hum:1.6, txt:'Flexible como hule. Pide ir despacio y estar muy seco.' },
  },
  colores:[['Rosa','#ef2b83'],['Azul','#2467e8'],['Verde','#1fa35c'],['Naranja','#ff7a1c'],['Blanco','#f3f1ea'],['Negro','#2a2a30']],

  // ---- catálogo de archivos. g y h con el perfil normal. ref = lo que la gente suele pagar. lic: libre, personal, socio
  depie:['patito', 'dragon', 'cactus', 'robot', 'heroe', 'dado', 'barco', 'lampara', 'calavera', 'trofeo'], // se imprimen siempre de pie: no se elige posición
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
  },
  // piezas de encargo
  refs:{
    coche:{ n:'Soporte de celular para coche', g:34, h:2.2, cabe:3, det:.2 }, gancho:{ n:'Gancho para bicicleta', g:52, h:3.4, cabe:2, det:.1, carga:true },
    tapa:{ n:'Tapa de control remoto', g:9, h:.7, cabe:6, det:.4 }, engrane:{ n:'Engrane de persiana', g:12, h:1, cabe:6, det:.5, carga:true },
    manguera:{ n:'Abrazadera de manguera', g:14, h:1, cabe:6, det:.1, carga:true }, funda:{ n:'Tope de hule para puerta', g:24, h:2.4, cabe:4, det:.1 },
    logo:{ n:'Llavero con logo', g:7, h:.45, cabe:12, det:.4 }, placa:{ n:'Placa para mascota', g:5, h:.35, cabe:14, det:.4 }, qr:{ n:'Porta código QR', g:24, h:1.5, cabe:4, det:.3 },
    trofeo:{ n:'Trofeo', g:58, h:4, cabe:2, det:.5 }, puerta:{ n:'Colgante de puerta', g:16, h:.9, cabe:4, det:.3 },
    escuela:{ n:'Llavero de la escuela', g:6, h:.4, cabe:12, det:.3, base:'llavero' }, perilla:{ n:'Perilla de ventilador', g:11, h:.9, cabe:6, det:.3 },
  },
  opin:{
    llavero:['Salieron 12 a la primera.','En 0.28 tarda menos y ni se nota.'], clip:['Le puse 16 y perfecto.','Mejor en PETG si lo doblas mucho.'], celular:['La uso diario.','Aguanta hasta tableta.'], patito:['A mi hija le encantó.','Con capa fina queda mejor.'],
    dragon:['Se mueve padrísimo.','Tardó toda la noche, y se llevó 100 gramos.'], cactus:['Se ve carísimo.'], robot:['Sin soportes se le caen los brazos.','Vale la membresía.'], heroe:['¡Idéntico!','Ojo: es solo para uso personal.'], dado:['Cumple.'], barco:['Buen modelo para probar ajustes.'], lampara:['Con soportes de árbol se limpian fácil.','Nueve horas, pero lo vale.'], calavera:['Me salió llena de hilos.','Le bajé 15 grados y quedó limpia.'],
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
    impresora:{ n:'Otra Colibrí Mini usada', p:3500, txt:'El doble de horas de máquina, y el doble de cosas que revisar.' },
  },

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
  },
  // revisiones: cada una cuesta 10 minutos y dice algo
  pistas:{
    salida:{ n:'Ver cómo sale el plástico', m:10 }, tocar:{ n:'Mover la cama con la mano', m:5 }, luz:{ n:'Ver la cama a contraluz', m:5 }, perfil:{ n:'Comparar los ajustes', m:5 }, abajo:{ n:'Ver la pieza por abajo', m:5 },
  },
  arreglos:{
    limpiar:{ n:'Limpiar la cama con alcohol', m:10, usa:'alcohol' }, apretar:{ n:'Apretar los tornillos y calibrar', m:30 }, secar:{ n:'Secar el filamento', m:5 }, destapar:{ n:'Destapar la boquilla', m:30 }, bajar:{ n:'Bajar la temperatura', m:5 }, subir:{ n:'Subir la temperatura', m:5 }, frenar:{ n:'Bajar la velocidad', m:5 }, soportar:{ n:'Ponerle soportes la próxima', m:5 },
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
    lluvia:{ n:'Ver el clima antes de pagar', por:'Con lluvia pasa mucha menos gente, y el lugar cuesta lo mismo.', hacer:'Revisar el pronóstico, y llevar lona.' },
  },

  // ---- encargos. need: mat permitidos, res mínima, cal mínima. ok = motivo correcto para decir que no
  motivos:{ cabe:'No cabe en mi impresora', seguro:'No sería seguro', permiso:'No tengo permiso para venderlo', tiempo:'No me alcanza el tiempo' },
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
  ],
  precios:{ medida:1.4, prisa:1.5, bolsa:[.6,1.3] }, // cuánto más pagan por algo hecho a su medida y por tenerlo rápido, y qué tan distinto es cada cliente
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
    kermes:{ n:'Kermés de la iglesia', x:'Te invitan a donar cinco piezas para la rifa. Irá mucha gente.', a:'Donar cinco piezas', b:'Esta vez no' },
  },
  mini:{ tope:60, min:60, porPieza:1.5 },
};
D.pieza = id => D.piezas[id] || D.refs[id];
if (typeof module !== 'undefined') module.exports = D; else self.DATOS = D;
}
