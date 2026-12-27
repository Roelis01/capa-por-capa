// Contenido y números del juego. Cambiar aquí el balance; lo usan el juego y las pruebas.
{
const DATA = {
  // Cada etapa multiplica la dureza y el precio de las piezas. Después de la 6 empieza otro universo.
  // La dureza y los costos de cada etapa se fijan al abrirla, según la fuerza de cada jugador (meta.js, anchor).
  // table y costs son el respaldo para partidas sin ese dato y para el reto del día.
  hp:{ table:[3,540,2.1e4,7.4e5,2.4e7,3.2e9,1.2e11], after:3, piece:[1,1.8,3,5,8,14] },
  val:{ base:1, grow:10, piece:[1,2,3.6,6.5,11,21] },
  weights:[10,6.5,4.2,2.6,1.4,.8],
  field:{ x:3.7, z0:-6.2, z1:6.7 }, // mitad del ancho, fondo y frente
  base:{ flow:1, rate:2.6, rad:1.1, time:22, count:17, spawn:2.5, val:1, gold:0, crit:0, cw:1.4, cv:.01, turboT:5, xp:1, big:0, boss:1, idle:1, reroll:0, choice:3, start:0, save:0, knot:0 },
  ease:{ from:6, each:.94, min:.12 }, // desde qué intento ayuda la práctica, cuánto y hasta dónde
  boss:{ at:[24,32,38,44,50,56], hp:[300,340,420,520,580,560], val:45, bonus:7, later:.8 },
  level:{ first:8, step:5 },
  gold:9, comboCap:60,
  scales:[
    { id:'escritorio', name:'El escritorio', boss:['robot','Robot de escritorio'], pieces:[['llavero','Llavero'],['patito','Patito'],['barco','Barquito'],['cactus','Cactus'],['dado','Dado gigante'],['dragon','Dragón']] },
    { id:'garaje', name:'El garaje', twist:'Cuidado con el espagueti: es plástico mal impreso y te gasta filamento.', boss:['moto','Motocicleta'], pieces:[['silla','Silla'],['lampara','Lámpara'],['casco','Casco'],['guitarra','Guitarra'],['bici','Bicicleta'],['caja','Caja de herramientas']] },
    { id:'calle', name:'La calle', twist:'Los pedidos se mueven hasta que les imprimes la primera capa y se pegan a la cama.', boss:['rueda','Rueda de la fortuna'], pieces:[['arbol','Árbol'],['buzon','Buzón'],['auto','Auto'],['taqueria','Puesto de tacos'],['camion','Camión'],['casa','Casa']] },
    { id:'ciudad', name:'La ciudad', twist:'Algunas piezas traen soportes: quítalos pasando la boquilla principal.', boss:['castillo','Castillo'], pieces:[['edificio','Edificio'],['piramide','Pirámide'],['fabrica','Fábrica'],['puente','Puente'],['torre','Rascacielos'],['estadio','Estadio']] },
    { id:'espacio', name:'El espacio', twist:'Sin gravedad, los pedidos flotan en círculos hasta que se pegan a la cama.', boss:['estacion','Estación espacial'], pieces:[['asteroide','Asteroide'],['satelite','Satélite'],['astronauta','Astronauta'],['ovni','Ovni'],['cohete','Cohete'],['base','Base lunar']] },
    { id:'cosmos', name:'El cosmos', twist:'Al terminar una pieza grande salen otras más chicas.', boss:['universo','El universo'], pieces:[['luna','Luna'],['planeta','Planeta'],['anillos','Planeta con anillos'],['sol','Estrella'],['galaxia','Galaxia'],['agujero','Agujero negro']] },
  ],
  // Cartas que se eligen durante la impresión. need: cuándo entran al mazo ('' = desde el inicio)
  cards:{
    hot:   { name:'Más calor',            icon:'flow',  text:'Con más temperatura, cada capa sale 35% más gruesa.' },
    wide:  { name:'Boquilla ancha',       icon:'rad',   text:'Alcanzas 16% más cama a la vez.' },
    fast:  { name:'Motor veloz',          icon:'rate',  text:'20% más capas por segundo.' },
    spool: { name:'Carrete extra',        icon:'time',  text:'+40 g ahora y medio gramo más por pieza terminada.' },
    boom:  { name:'Cama caliente',        icon:'boom',  text:'Al terminar una pieza, su calor le imprime capas a las vecinas.' },
    sat:   { name:'Extrusor extra',       icon:'sat',   text:'Otro cabezal imprime alrededor del tuyo.' },
    zap:   { name:'Hilos',                icon:'zap',   text:'Al terminar una pieza salen hilos de plástico que imprimen a las cercanas.', need:1 },
    trail: { name:'Goteo caliente',       icon:'trail', text:'La boquilla gotea y ese plástico sigue imprimiendo solo.', need:1 },
    drone: { name:'Dron impresor',        icon:'drone', text:'Un dron con boquilla busca pedidos y los imprime solo.', need:1 },
    echo:  { name:'Capa gruesa',          icon:'echo',  text:'Cada pocas capas sale una triple y mucho más ancha.', need:1 },
    mag:   { name:'Cama magnética',       icon:'mag',   text:'Acerca a tu boquilla los pedidos que aún no empiezas.', need:1 },
    rain:  { name:'Lluvia de encargos',   icon:'count', text:'Llegan 30% más pedidos y más seguido.', need:1 },
    gold:  { name:'Filamento de oro',     icon:'gold',  text:'8% más piezas doradas, que valen ×9.', need:1 },
    sweep: { name:'Barrido láser',        icon:'sweep', text:'Cada 4 segundos un láser cruza la cama y le imprime capas a todo.', need:1 },
  },
  // Materiales: se elige uno antes de imprimir. mul cambia lo que ya tienes; at es la etapa que lo abre
  drain:.45, // con la boquilla fuera de los pedidos solo se purga un poco de filamento
  materials:[
    { id:'pla',  name:'PLA',              temp:205, at:0, col:'#ff4f3a', mul:{},                   text:'Fácil y parejo. Nunca es mala idea.' },
    { id:'petg', name:'PETG',             temp:240, at:1, col:'#2fb8ff', mul:{ time:1.2, rate:.97 }, text:'El carrete trae 20% más gramos, con capas 3% más lentas.' },
    { id:'tpu',  name:'TPU flexible',     temp:225, at:2, col:'#ff7fc2', mul:{ cw:1.6, rad:1.08, flow:.93 }, text:'La racha aguanta 60% más y alcanzas 8% más cama, con capas 7% más finas.' },
    { id:'seda', name:'PLA seda',         temp:215, at:3, col:'#b48bff', mul:{ val:1.35, flow:.9 }, text:'Brilla y se vende 35% más caro. Capas 10% más finas.' },
    { id:'abs',  name:'ABS',              temp:250, at:4, col:'#ffb31f', mul:{ flow:1.15, time:.85 }, text:'Capas 15% más gruesas, pero el carrete trae 15% menos.' },
    { id:'cf',   name:'Fibra de carbono', short:'Carbono', temp:265, at:5, col:'#6f7896', mul:{ boss:1.8, val:.95 }, text:'Las gigantes se imprimen 80% más rápido. Todo vale 5% menos.' },
  ],
  cardMax:5,
  cardUp:{ cost:[4,7,11,16,24], each:.1 }, // mejora permanente de cada carta, con engranes
  // Fusiones: aparecen cuando las dos cartas llegan a nivel 2
  fusions:{
    chain: { of:['boom','zap'],    name:'Reacción en cadena', text:'Los hilos también reparten calor a las vecinas.' },
    ring:  { of:['sat','trail'],   name:'Anillo de lava',     text:'Tus extrusores extra también gotean y llegan más lejos.' },
    swarm: { of:['drone','echo'],  name:'Enjambre',           text:'El doble de drones y su plástico salpica.' },
    midas: { of:['gold','rain'],   name:'Lluvia de oro',      text:'Cada 5 segundos cae un puñado de piezas doradas.' },
    hole:  { of:['mag','sweep'],   name:'Agujero negro',      text:'El láser arrastra hacia ti todo lo que aún no empiezas.' },
    sun:   { of:['hot','wide'],    name:'Boquilla solar',     text:'Tu calor llega a toda la cama, con menos fuerza.' },
    motor: { of:['fast','spool'],  name:'Motor eterno',       text:'Cada 8 piezas terminadas recuperas 10 g.' },
  },
  // Árbol: [id, fila, columna, nombre, efecto, valor por nivel, niveles, costo, requisito, engranes?]
  anchor:{ hp:[1,4,8.5,14,22,22,44], cost:[1,4,13,34,90,170,400] }, treeGrow:1.8, costs:[1,86,5e3,1.2e6,1.5e8,4.4e9,1.2e11], costAfter:20,
  tree:[
    [
      ['f0',0,2,'Más calor','flow',1.3,5,5],
      ['r0',1,1,'Boquilla ancha','rad',.13,4,12,'f0'], ['cards',1,2,'Cartas de mejora','cards',1,1,30,'f0'], ['t0',1,3,'Carrete largo','time',2.5,4,12,'f0'],
      ['n0',2,0,'Más encargos','count',3,4,22,'r0'], ['s0',2,1,'Motor ágil','rate',1.14,4,26,'r0'], ['v0',2,3,'Mejor precio','val',1.3,5,24,'t0'], ['g0',2,4,'Piezas doradas','gold',.03,3,60,'v0'],
      ['zap',3,0,'Carta: Hilos','card','zap',1,90,'n0'], ['f1',3,2,'Resistencia nueva','flow',1.3,4,70,'cards'], ['c0',3,3,'Racha larga','cw',.25,3,50,'v0'], ['turbo',3,4,'Modo turbo','turbo',1,1,140,'g0'],
    ],[
      ['f2',0,2,'Bloque de latón','flow',1.32,5,16],
      ['trail',1,0,'Carta: Goteo','card','trail',1,40,'r1'], ['r1',1,1,'Punta de 0.8 mm','rad',.12,4,20,'f2'], ['v1',1,3,'Clientes fijos','val',1.3,5,20,'f2'], ['x1',1,4,'Crítico','crit',.06,4,40,'v1'],
      ['k1',2,0,'Tijeras','knot',1,1,60,'trail'], ['s1',2,1,'Correas tensas','rate',1.14,4,50,'r1'], ['drone',2,2,'Carta: Dron','card','drone',1,80,'f2'], ['n1',2,3,'Cama más grande','count',3,4,45,'v1'], ['b1',2,4,'Refuerzo','boss',1.35,3,70,'x1'],
      ['start',3,1,'Carta inicial','start',1,1,3,'s1',1], ['f3',3,2,'Extrusor directo','flow',1.32,4,90,'drone'], ['i1',3,3,'Taller en serie','idle',1.3,3,80,'n1'],
    ],[
      ['f4',0,2,'Boquilla de acero','flow',1.33,5,16],
      ['echo',1,0,'Carta: Capa gruesa','card','echo',1,40,'t2'], ['t2',1,1,'Carrete de 2 kilos','time',2.5,4,24,'f4'], ['v2',1,3,'Hechas a mano','val',1.32,5,20,'f4'], ['mag',1,4,'Carta: Cama magnética','card','mag',1,45,'v2'],
      ['q2',2,0,'Pedido grande','big',1,2,60,'echo'], ['c2',2,1,'Ritmo','cv',.006,4,50,'t2'], ['re',2,2,'Cambiar cartas','reroll',1,2,3,'f4',1], ['g2',2,3,'Baño de oro','gold',.025,4,55,'v2'], ['u2',2,4,'Turbo largo','turboT',1.2,3,70,'mag'],
      ['x2',3,1,'Puntería','crit',.06,4,90,'c2'], ['f5',3,2,'Doble engrane','flow',1.33,4,100,'re'], ['p2',3,3,'Cobro por entrega','spawn',1.2,4,80,'g2'],
    ],[
      ['f6',0,2,'Punta de rubí','flow',1.34,5,16],
      ['rain',1,0,'Carta: Lluvia','card','rain',1,40,'s3'], ['s3',1,1,'Motores sin freno','rate',1.13,4,26,'f6'], ['v3',1,3,'Contrato urbano','val',1.33,5,20,'f6'], ['gold',1,4,'Carta: Dorado','card','gold',1,45,'v3'],
      ['n3',2,0,'Obra completa','count',4,3,60,'rain'], ['l3',2,1,'Aprendizaje','xp',1.18,4,50,'s3'], ['ch',2,2,'Cuarta carta','choice',1,1,8,'f6',1], ['r3',2,3,'Punta de 1.2 mm','rad',.12,4,60,'v3'], ['b3',2,4,'Grúa','boss',1.35,3,70,'gold'],
      ['i3',3,1,'Turno de noche','idle',1.3,3,90,'l3'], ['f7',3,2,'Calor industrial','flow',1.34,4,110,'ch'], ['sv',3,3,'Sin desperdicio','save',.03,3,100,'r3'],
    ],[
      ['f8',0,2,'Plasma','flow',1.35,5,16],
      ['sweep',1,0,'Carta: Barrido láser','card','sweep',1,40,'t4'], ['t4',1,1,'Carrete orbital','time',3,4,24,'f8'], ['v4',1,3,'Tarifa espacial','val',1.34,5,20,'f8'], ['x4',1,4,'Precisión láser','crit',.06,4,45,'v4'],
      ['q4',2,0,'Carga pesada','big',1,2,60,'sweep'], ['c4',2,1,'Racha infinita','cw',.3,3,50,'t4'], ['start2',2,2,'Otra carta inicial','start',1,1,10,'f8',1], ['g4',2,3,'Polvo de estrellas','gold',.025,4,60,'v4'], ['u4',2,4,'Turbo solar','turboT',1.5,3,70,'x4'],
      ['i4',3,1,'Fábrica en órbita','idle',1.35,3,90,'c4'], ['f9',3,2,'Fusión fría','flow',1.35,4,110,'start2'], ['p4',3,3,'Encargos de Marte','spawn',1.2,4,90,'g4'],
    ],[
      ['fa',0,2,'Materia pura','flow',1.36,6,16],
      ['s5',1,1,'Motor de luz','rate',1.13,4,26,'fa'], ['v5',1,3,'Precio cósmico','val',1.35,6,20,'fa'],
      ['r5',2,0,'Horizonte','rad',.13,4,50,'s5'], ['l5',2,1,'Sabiduría','xp',1.18,4,50,'s5'], ['start3',2,2,'Tercera carta inicial','start',1,1,18,'fa',1], ['n5',2,3,'Big bang','count',4,4,60,'v5'], ['b5',2,4,'Gravedad','boss',1.4,3,70,'v5'],
      ['fb',3,2,'Todo a la vez','flow',1.36,6,110,'start3'],
    ],[
      ['zf',0,1,'Calor sin fin','flow',1.4,999,12], ['zv',0,2,'Precio sin fin','val',1.4,999,12], ['zi',0,3,'Taller sin fin','idle',1.3,999,12],
    ],
  ],
  laws:[
    { id:'flow', name:'Ley del calor',    text:'Cada capa es el triple de gruesa.',     eff:['flow',3] },
    { id:'val',  name:'Ley del precio',   text:'Todo vale el triple.',              eff:['val',3] },
    { id:'time', name:'Ley del tiempo',   text:'+100 g de filamento.',         eff:['time',10] },
    { id:'start',name:'Ley de la suerte', text:'Empiezas con una carta más.',        eff:['start',1] },
    { id:'idle', name:'Ley del descanso', text:'El taller gana el triple.',         eff:['idle',3] },
    { id:'count',name:'Ley de lo lleno',  text:'10 piezas más en la cama.',          eff:['count',10] },
  ],
  stars:[10,60,250,1000,4000], starVal:.01, // maestría de cada pieza
  shop:{ cost:18, g:1.2, rate:.0035, star:.3, hours:24 },
  // Misiones: how 'max' = en una sola impresión, 'sum' = acumulado
  missions:[
    { id:'done',  how:'max', text:n => `Termina ${n} piezas en una impresión`, n:s => 20 + s * 9 },
    { id:'total', how:'sum', text:n => `Termina ${n} piezas en total`,         n:s => 80 + s * 50 },
    { id:'combo', how:'max', text:n => `Llega a una racha de ${n}`,            n:s => 12 + s * 7 },
    { id:'gold',  how:'sum', text:n => `Termina ${n} piezas doradas`,          n:s => 4 + s * 4,  need:'gold' },
    { id:'turbo', how:'sum', text:n => `Activa el modo turbo ${n} veces`,      n:s => 3 + s,      need:'turbo' },
    { id:'cards', how:'sum', text:n => `Elige ${n} cartas`,                    n:s => 10 + s * 3, need:'cards' },
    { id:'best',  how:'max', text:n => `Sube una carta a nivel ${n}`,          n:s => s < 2 ? 3 : 4, need:'cards' },
    { id:'boss',  how:'sum', text:n => n === 1 ? 'Termina una pieza gigante' : `Termina ${n} piezas gigantes`, n:s => s < 1 ? 1 : 2 },
    { id:'fused', how:'sum', text:n => n === 1 ? 'Consigue una fusión' : `Consigue ${n} fusiones`, n:s => s < 3 ? 1 : 2, need:'fuse' },
    { id:'clean', how:'max', text:n => `Termina ${n} piezas sin tocar espagueti`, n:s => 18 + s * 7, need:'knots' },
  ],
  missionPay:[2,3],
};
DATA.nodes = {}; DATA.tree.forEach((sec, s) => sec.forEach(([id,row,col,name,eff,v,max,cost,req,gear]) => { DATA.nodes[id] = { id, s, row, col, name, eff, v, max, cost, req, gear:!!gear }; }));
DATA.pieces = DATA.scales.flatMap((s, i) => s.pieces.map(([id, name], k) => ({ id, name, s:i, k, i:i * 6 + k })));
if (typeof module !== 'undefined') module.exports = DATA; else self.DATA = DATA;
}
