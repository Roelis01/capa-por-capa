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
    { id:'escritorio', name:'The desk', boss:['robot','Desk robot'], pieces:[['llavero','Keychain'],['patito','Rubber duck'],['barco','Little boat'],['cactus','Cactus'],['dado','Giant die'],['dragon','Dragon']] },
    { id:'garaje', name:'The garage', twist:'Watch out for spaghetti: it\'s badly printed plastic and it eats your filament.', boss:['moto','Motorcycle'], pieces:[['silla','Chair'],['lampara','Lamp'],['casco','Helmet'],['guitarra','Guitar'],['bici','Bicycle'],['caja','Toolbox']] },
    { id:'calle', name:'The street', twist:'Orders move around until you print their first layer and they stick to the bed.', boss:['rueda','Ferris wheel'], pieces:[['arbol','Tree'],['buzon','Mailbox'],['auto','Car'],['taqueria','Taco stand'],['camion','Truck'],['casa','Home']] },
    { id:'ciudad', name:'The city', twist:'Some pieces have supports: remove them by passing the main nozzle over them.', boss:['castillo','Castle'], pieces:[['edificio','Building'],['piramide','Pyramid'],['fabrica','Factory'],['puente','Bridge'],['torre','Skyscraper'],['estadio','Stadium']] },
    { id:'espacio', name:'Space', twist:'With no gravity, orders float in circles until they stick to the bed.', boss:['estacion','Space station'], pieces:[['asteroide','Asteroid'],['satelite','Satellite'],['astronauta','Astronaut'],['ovni','UFO'],['cohete','Rocket'],['base','Moon base']] },
    { id:'cosmos', name:'The cosmos', twist:'When you finish a big piece, smaller ones come out.', boss:['universo','The universe'], pieces:[['luna','Moon'],['planeta','Planet'],['anillos','Ringed planet'],['sol','Star'],['galaxia','Galaxy'],['agujero','Black hole']] },
  ],
  // Cartas que se eligen durante la impresión. need: cuándo entran al mazo ('' = desde el inicio)
  cards:{
    hot:   { name:'More heat',            icon:'flow',  text:'With more heat, each layer comes out 35% thicker.' },
    wide:  { name:'Wide nozzle',       icon:'rad',   text:'You cover 16% more bed at once.' },
    fast:  { name:'Fast motor',          icon:'rate',  text:'20% more layers per second.' },
    spool: { name:'Extra spool',        icon:'time',  text:'+40 g now and half a gram more per finished piece.' },
    boom:  { name:'Hot bed',        icon:'boom',  text:'When a piece is finished, its heat prints layers on its neighbors.' },
    sat:   { name:'Extra extruder',       icon:'sat',   text:'Another head prints around yours.' },
    zap:   { name:'Strings',                icon:'zap',   text:'When a piece is finished, plastic strings shoot out and print nearby ones.', need:1 },
    trail: { name:'Hot drip',       icon:'trail', text:'The nozzle drips and that plastic keeps printing by itself.', need:1 },
    drone: { name:'Printer drone',        icon:'drone', text:'A drone with a nozzle finds orders and prints them by itself.', need:1 },
    echo:  { name:'Thick layer',          icon:'echo',  text:'Every few layers a triple, much wider one comes out.', need:1 },
    mag:   { name:'Magnetic bed',       icon:'mag',   text:'Pulls orders you haven\'t started toward your nozzle.', need:1 },
    rain:  { name:'Order rain',   icon:'count', text:'30% more orders arrive, and more often.', need:1 },
    gold:  { name:'Golden filament',     icon:'gold',  text:'8% more golden pieces, worth ×9.', need:1 },
    sweep: { name:'Laser sweep',        icon:'sweep', text:'Every 4 seconds a laser crosses the bed and prints layers on everything.', need:1 },
  },
  // Materiales: se elige uno antes de imprimir. mul cambia lo que ya tienes; at es la etapa que lo abre
  drain:.45, // con la boquilla fuera de los pedidos solo se purga un poco de filamento
  materials:[
    { id:'pla',  name:'PLA',              temp:205, at:0, col:'#ff4f3a', mul:{},                   text:'Easy and even. Never a bad idea.' },
    { id:'petg', name:'PETG',             temp:240, at:1, col:'#2fb8ff', mul:{ time:1.2, rate:.97 }, text:'The spool holds 20% more grams, with layers 3% slower.' },
    { id:'tpu',  name:'Flexible TPU',     temp:225, at:2, col:'#ff7fc2', mul:{ cw:1.6, rad:1.08, flow:.93 }, text:'The streak lasts 60% longer and you cover 8% more bed, with layers 7% thinner.' },
    { id:'seda', name:'Silk PLA',         temp:215, at:3, col:'#b48bff', mul:{ val:1.35, flow:.9 }, text:'It shines and sells for 35% more. Layers 10% thinner.' },
    { id:'abs',  name:'ABS',              temp:250, at:4, col:'#ffb31f', mul:{ flow:1.15, time:.85 }, text:'Layers 15% thicker, but the spool holds 15% less.' },
    { id:'cf',   name:'Carbon fiber', short:'Carbon', temp:265, at:5, col:'#6f7896', mul:{ boss:1.8, val:.95 }, text:'Giants print 80% faster. Everything is worth 5% less.' },
  ],
  cardMax:5,
  cardUp:{ cost:[4,7,11,16,24], each:.1 }, // mejora permanente de cada carta, con engranes
  // Fusiones: aparecen cuando las dos cartas llegan a nivel 2
  fusions:{
    chain: { of:['boom','zap'],    name:'Chain reaction', text:'Strings also spread heat to neighbors.' },
    ring:  { of:['sat','trail'],   name:'Ring of lava',     text:'Your extra extruders also drip and reach farther.' },
    swarm: { of:['drone','echo'],  name:'Swarm',           text:'Twice the drones, and their plastic splashes.' },
    midas: { of:['gold','rain'],   name:'Golden rain',      text:'Every 5 seconds a handful of golden pieces falls.' },
    hole:  { of:['mag','sweep'],   name:'Black hole',      text:'The laser drags everything you haven\'t started toward you.' },
    sun:   { of:['hot','wide'],    name:'Solar nozzle',     text:'Your heat reaches the whole bed, with less power.' },
    motor: { of:['fast','spool'],  name:'Eternal motor',       text:'Every 8 finished pieces you get back 10 g.' },
  },
  // Árbol: [id, fila, columna, nombre, efecto, valor por nivel, niveles, costo, requisito, engranes?]
  anchor:{ hp:[1,4,8.5,14,22,22,44], cost:[1,4,13,34,90,170,400] }, treeGrow:1.8, costs:[1,86,5e3,1.2e6,1.5e8,4.4e9,1.2e11], costAfter:20,
  tree:[
    [
      ['f0',0,2,'More heat','flow',1.3,5,5],
      ['r0',1,1,'Wide nozzle','rad',.13,4,12,'f0'], ['cards',1,2,'Upgrade cards','cards',1,1,30,'f0'], ['t0',1,3,'Long spool','time',2.5,4,12,'f0'],
      ['n0',2,0,'More orders','count',3,4,22,'r0'], ['s0',2,1,'Agile motor','rate',1.14,4,26,'r0'], ['v0',2,3,'Better price','val',1.3,5,24,'t0'], ['g0',2,4,'Golden pieces','gold',.03,3,60,'v0'],
      ['zap',3,0,'Card: Strings','card','zap',1,90,'n0'], ['f1',3,2,'New heater','flow',1.3,4,70,'cards'], ['c0',3,3,'Long streak','cw',.25,3,50,'v0'], ['turbo',3,4,'Turbo mode','turbo',1,1,140,'g0'],
    ],[
      ['f2',0,2,'Brass block','flow',1.32,5,16],
      ['trail',1,0,'Card: Drip','card','trail',1,40,'r1'], ['r1',1,1,'0.8 mm tip','rad',.12,4,20,'f2'], ['v1',1,3,'Regular clients','val',1.3,5,20,'f2'], ['x1',1,4,'Critical','crit',.06,4,40,'v1'],
      ['k1',2,0,'Scissors','knot',1,1,60,'trail'], ['s1',2,1,'Tight belts','rate',1.14,4,50,'r1'], ['drone',2,2,'Card: Drone','card','drone',1,80,'f2'], ['n1',2,3,'Bigger bed','count',3,4,45,'v1'], ['b1',2,4,'Boost','boss',1.35,3,70,'x1'],
      ['start',3,1,'Starting card','start',1,1,3,'s1',1], ['f3',3,2,'Direct extruder','flow',1.32,4,90,'drone'], ['i1',3,3,'Assembly line','idle',1.3,3,80,'n1'],
    ],[
      ['f4',0,2,'Steel nozzle','flow',1.33,5,16],
      ['echo',1,0,'Card: Thick layer','card','echo',1,40,'t2'], ['t2',1,1,'2-kilo spool','time',2.5,4,24,'f4'], ['v2',1,3,'Handmade','val',1.32,5,20,'f4'], ['mag',1,4,'Card: Magnetic bed','card','mag',1,45,'v2'],
      ['q2',2,0,'Big order','big',1,2,60,'echo'], ['c2',2,1,'Rhythm','cv',.006,4,50,'t2'], ['re',2,2,'Swap cards','reroll',1,2,3,'f4',1], ['g2',2,3,'Gold plating','gold',.025,4,55,'v2'], ['u2',2,4,'Long turbo','turboT',1.2,3,70,'mag'],
      ['x2',3,1,'Aim','crit',.06,4,90,'c2'], ['f5',3,2,'Dual gear','flow',1.33,4,100,'re'], ['p2',3,3,'Pay on delivery','spawn',1.2,4,80,'g2'],
    ],[
      ['f6',0,2,'Ruby tip','flow',1.34,5,16],
      ['rain',1,0,'Card: Rain','card','rain',1,40,'s3'], ['s3',1,1,'Unlimited motors','rate',1.13,4,26,'f6'], ['v3',1,3,'City contract','val',1.33,5,20,'f6'], ['gold',1,4,'Card: Golden','card','gold',1,45,'v3'],
      ['n3',2,0,'Full project','count',4,3,60,'rain'], ['l3',2,1,'Learning','xp',1.18,4,50,'s3'], ['ch',2,2,'Fourth card','choice',1,1,8,'f6',1], ['r3',2,3,'1.2 mm tip','rad',.12,4,60,'v3'], ['b3',2,4,'Crane','boss',1.35,3,70,'gold'],
      ['i3',3,1,'Night shift','idle',1.3,3,90,'l3'], ['f7',3,2,'Industrial heat','flow',1.34,4,110,'ch'], ['sv',3,3,'Zero waste','save',.03,3,100,'r3'],
    ],[
      ['f8',0,2,'Plasma','flow',1.35,5,16],
      ['sweep',1,0,'Card: Laser sweep','card','sweep',1,40,'t4'], ['t4',1,1,'Orbital spool','time',3,4,24,'f8'], ['v4',1,3,'Space rate','val',1.34,5,20,'f8'], ['x4',1,4,'Laser precision','crit',.06,4,45,'v4'],
      ['q4',2,0,'Heavy load','big',1,2,60,'sweep'], ['c4',2,1,'Endless streak','cw',.3,3,50,'t4'], ['start2',2,2,'Another starting card','start',1,1,10,'f8',1], ['g4',2,3,'Stardust','gold',.025,4,60,'v4'], ['u4',2,4,'Solar turbo','turboT',1.5,3,70,'x4'],
      ['i4',3,1,'Orbital factory','idle',1.35,3,90,'c4'], ['f9',3,2,'Cold fusion','flow',1.35,4,110,'start2'], ['p4',3,3,'Orders from Mars','spawn',1.2,4,90,'g4'],
    ],[
      ['fa',0,2,'Pure matter','flow',1.36,6,16],
      ['s5',1,1,'Light motor','rate',1.13,4,26,'fa'], ['v5',1,3,'Cosmic price','val',1.35,6,20,'fa'],
      ['r5',2,0,'Horizon','rad',.13,4,50,'s5'], ['l5',2,1,'Wisdom','xp',1.18,4,50,'s5'], ['start3',2,2,'Third starting card','start',1,1,18,'fa',1], ['n5',2,3,'Big bang','count',4,4,60,'v5'], ['b5',2,4,'Gravity','boss',1.4,3,70,'v5'],
      ['fb',3,2,'Everything at once','flow',1.36,6,110,'start3'],
    ],[
      ['zf',0,1,'Endless heat','flow',1.4,999,12], ['zv',0,2,'Endless price','val',1.4,999,12], ['zi',0,3,'Endless workshop','idle',1.3,999,12],
    ],
  ],
  laws:[
    { id:'flow', name:'Law of heat',    text:'Each layer is three times thicker.',     eff:['flow',3] },
    { id:'val',  name:'Law of price',   text:'Everything is worth triple.',              eff:['val',3] },
    { id:'time', name:'Law of time',   text:'+100 g of filament.',         eff:['time',10] },
    { id:'start',name:'Law of luck', text:'You start with one more card.',        eff:['start',1] },
    { id:'idle', name:'Law of rest', text:'The workshop earns triple.',         eff:['idle',3] },
    { id:'count',name:'Law of plenty',  text:'10 more pieces on the bed.',          eff:['count',10] },
  ],
  stars:[10,60,250,1000,4000], starVal:.01, // maestría de cada pieza
  shop:{ cost:18, g:1.2, rate:.0035, star:.3, hours:24 },
  // Misiones: how 'max' = en una sola impresión, 'sum' = acumulado
  missions:[
    { id:'done',  how:'max', text:n => `Finish ${n} pieces in one print`, n:s => 20 + s * 9 },
    { id:'total', how:'sum', text:n => `Finish ${n} pieces in total`,         n:s => 80 + s * 50 },
    { id:'combo', how:'max', text:n => `Reach a streak of ${n}`,            n:s => 12 + s * 7 },
    { id:'gold',  how:'sum', text:n => `Finish ${n} golden pieces`,          n:s => 4 + s * 4,  need:'gold' },
    { id:'turbo', how:'sum', text:n => `Trigger turbo mode ${n} times`,      n:s => 3 + s,      need:'turbo' },
    { id:'cards', how:'sum', text:n => `Choose ${n} cards`,                    n:s => 10 + s * 3, need:'cards' },
    { id:'best',  how:'max', text:n => `Raise a card to level ${n}`,          n:s => s < 2 ? 3 : 4, need:'cards' },
    { id:'boss',  how:'sum', text:n => n === 1 ? 'Finish a giant piece' : `Finish ${n} giant pieces`, n:s => s < 1 ? 1 : 2 },
    { id:'fused', how:'sum', text:n => n === 1 ? 'Get a fusion' : `Get ${n} fusions`, n:s => s < 3 ? 1 : 2, need:'fuse' },
    { id:'clean', how:'max', text:n => `Finish ${n} pieces without touching spaghetti`, n:s => 18 + s * 7, need:'knots' },
  ],
  missionPay:[2,3],
};
DATA.nodes = {}; DATA.tree.forEach((sec, s) => sec.forEach(([id,row,col,name,eff,v,max,cost,req,gear]) => { DATA.nodes[id] = { id, s, row, col, name, eff, v, max, cost, req, gear:!!gear }; }));
DATA.pieces = DATA.scales.flatMap((s, i) => s.pieces.map(([id, name], k) => ({ id, name, s:i, k, i:i * 6 + k })));
if (typeof module !== 'undefined') module.exports = DATA; else self.DATA = DATA;
}
