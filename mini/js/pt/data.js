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
    { id:'escritorio', name:'A escrivaninha', boss:['robot','Robô de mesa'], pieces:[['llavero','Chaveiro'],['patito','Patinho'],['barco','Barquinho'],['cactus','Cacto'],['dado','Dado gigante'],['dragon','Dragão']] },
    { id:'garaje', name:'A garagem', twist:'Cuidado com o espaguete: é plástico mal impresso e gasta seu filamento.', boss:['moto','Motocicleta'], pieces:[['silla','Cadeira'],['lampara','Luminária'],['casco','Capacete'],['guitarra','Violão'],['bici','Bicicleta'],['caja','Caixa de ferramentas']] },
    { id:'calle', name:'A rua', twist:'Os pedidos se mexem até você imprimir a primeira camada e eles grudarem na mesa.', boss:['rueda','Roda-gigante'], pieces:[['arbol','Árvore'],['buzon','Caixa de correio'],['auto','Carro'],['taqueria','Barraca de tacos'],['camion','Caminhão'],['casa','Casa']] },
    { id:'ciudad', name:'A cidade', twist:'Algumas peças têm suportes: tire passando o bico principal.', boss:['castillo','Castelo'], pieces:[['edificio','Prédio'],['piramide','Pirâmide'],['fabrica','Fábrica'],['puente','Ponte'],['torre','Arranha-céu'],['estadio','Estádio']] },
    { id:'espacio', name:'O espaço', twist:'Sem gravidade, os pedidos flutuam em círculos até grudarem na mesa.', boss:['estacion','Estação espacial'], pieces:[['asteroide','Asteroide'],['satelite','Satélite'],['astronauta','Astronauta'],['ovni','OVNI'],['cohete','Foguete'],['base','Base lunar']] },
    { id:'cosmos', name:'O cosmos', twist:'Ao terminar uma peça grande saem outras menores.', boss:['universo','O universo'], pieces:[['luna','Lua'],['planeta','Planeta'],['anillos','Planeta com anéis'],['sol','Estrela'],['galaxia','Galáxia'],['agujero','Buraco negro']] },
  ],
  // Cartas que se eligen durante la impresión. need: cuándo entran al mazo ('' = desde el inicio)
  cards:{
    hot:   { name:'Mais calor',            icon:'flow',  text:'Com mais temperatura, cada camada sai 35% mais grossa.' },
    wide:  { name:'Bico largo',       icon:'rad',   text:'Você alcança 16% mais mesa de uma vez.' },
    fast:  { name:'Motor veloz',          icon:'rate',  text:'20% mais camadas por segundo.' },
    spool: { name:'Carretel extra',        icon:'time',  text:'+40 g agora e mais meio grama por peça terminada.' },
    boom:  { name:'Mesa quente',        icon:'boom',  text:'Ao terminar uma peça, o calor dela imprime camadas nas vizinhas.' },
    sat:   { name:'Extrusor extra',       icon:'sat',   text:'Outro cabeçote imprime em volta do seu.' },
    zap:   { name:'Fios',                icon:'zap',   text:'Ao terminar uma peça saem fios de plástico que imprimem as próximas.', need:1 },
    trail: { name:'Gotejo quente',       icon:'trail', text:'O bico pinga e esse plástico continua imprimindo sozinho.', need:1 },
    drone: { name:'Drone impressor',        icon:'drone', text:'Um drone com bico procura pedidos e imprime sozinho.', need:1 },
    echo:  { name:'Camada grossa',          icon:'echo',  text:'A cada poucas camadas sai uma tripla e muito mais larga.', need:1 },
    mag:   { name:'Mesa magnética',       icon:'mag',   text:'Aproxima do seu bico os pedidos que você ainda não começou.', need:1 },
    rain:  { name:'Chuva de pedidos',   icon:'count', text:'Chegam 30% mais pedidos e com mais frequência.', need:1 },
    gold:  { name:'Filamento de ouro',     icon:'gold',  text:'8% mais peças douradas, que valem ×9.', need:1 },
    sweep: { name:'Varredura a laser',        icon:'sweep', text:'A cada 4 segundos um laser cruza a mesa e imprime camadas em tudo.', need:1 },
  },
  // Materiales: se elige uno antes de imprimir. mul cambia lo que ya tienes; at es la etapa que lo abre
  drain:.45, // con la boquilla fuera de los pedidos solo se purga un poco de filamento
  materials:[
    { id:'pla',  name:'PLA',              temp:205, at:0, col:'#ff4f3a', mul:{},                   text:'Fácil e uniforme. Nunca é má ideia.' },
    { id:'petg', name:'PETG',             temp:240, at:1, col:'#2fb8ff', mul:{ time:1.2, rate:.97 }, text:'O carretel traz 20% mais gramas, com camadas 3% mais lentas.' },
    { id:'tpu',  name:'TPU flexível',     temp:225, at:2, col:'#ff7fc2', mul:{ cw:1.6, rad:1.08, flow:.93 }, text:'A sequência aguenta 60% mais e você alcança 8% mais mesa, com camadas 7% mais finas.' },
    { id:'seda', name:'PLA seda',         temp:215, at:3, col:'#b48bff', mul:{ val:1.35, flow:.9 }, text:'Brilha e vende 35% mais caro. Camadas 10% mais finas.' },
    { id:'abs',  name:'ABS',              temp:250, at:4, col:'#ffb31f', mul:{ flow:1.15, time:.85 }, text:'Camadas 15% mais grossas, mas o carretel traz 15% menos.' },
    { id:'cf',   name:'Fibra de carbono', short:'Carbono', temp:265, at:5, col:'#6f7896', mul:{ boss:1.8, val:.95 }, text:'As gigantes imprimem 80% mais rápido. Tudo vale 5% menos.' },
  ],
  cardMax:5,
  cardUp:{ cost:[4,7,11,16,24], each:.1 }, // mejora permanente de cada carta, con engranes
  // Fusiones: aparecen cuando las dos cartas llegan a nivel 2
  fusions:{
    chain: { of:['boom','zap'],    name:'Reação em cadeia', text:'Os fios também espalham calor para as vizinhas.' },
    ring:  { of:['sat','trail'],   name:'Anel de lava',     text:'Seus extrusores extras também pingam e chegam mais longe.' },
    swarm: { of:['drone','echo'],  name:'Enxame',           text:'O dobro de drones e o plástico deles respinga.' },
    midas: { of:['gold','rain'],   name:'Chuva de ouro',      text:'A cada 5 segundos cai um punhado de peças douradas.' },
    hole:  { of:['mag','sweep'],   name:'Buraco negro',      text:'O laser arrasta até você tudo o que ainda não começou.' },
    sun:   { of:['hot','wide'],    name:'Bico solar',     text:'Seu calor chega à mesa toda, com menos força.' },
    motor: { of:['fast','spool'],  name:'Motor eterno',       text:'A cada 8 peças terminadas você recupera 10 g.' },
  },
  // Árbol: [id, fila, columna, nombre, efecto, valor por nivel, niveles, costo, requisito, engranes?]
  anchor:{ hp:[1,4,8.5,14,22,22,44], cost:[1,4,13,34,90,170,400] }, treeGrow:1.8, costs:[1,86,5e3,1.2e6,1.5e8,4.4e9,1.2e11], costAfter:20,
  tree:[
    [
      ['f0',0,2,'Mais calor','flow',1.3,5,5],
      ['r0',1,1,'Bico largo','rad',.13,4,12,'f0'], ['cards',1,2,'Cartas de melhoria','cards',1,1,30,'f0'], ['t0',1,3,'Carretel longo','time',2.5,4,12,'f0'],
      ['n0',2,0,'Mais pedidos','count',3,4,22,'r0'], ['s0',2,1,'Motor ágil','rate',1.14,4,26,'r0'], ['v0',2,3,'Melhor preço','val',1.3,5,24,'t0'], ['g0',2,4,'Peças douradas','gold',.03,3,60,'v0'],
      ['zap',3,0,'Carta: Fios','card','zap',1,90,'n0'], ['f1',3,2,'Resistência nova','flow',1.3,4,70,'cards'], ['c0',3,3,'Sequência longa','cw',.25,3,50,'v0'], ['turbo',3,4,'Modo turbo','turbo',1,1,140,'g0'],
    ],[
      ['f2',0,2,'Bloco de latão','flow',1.32,5,16],
      ['trail',1,0,'Carta: Gotejo','card','trail',1,40,'r1'], ['r1',1,1,'Bico de 0.8 mm','rad',.12,4,20,'f2'], ['v1',1,3,'Clientes fixos','val',1.3,5,20,'f2'], ['x1',1,4,'Crítico','crit',.06,4,40,'v1'],
      ['k1',2,0,'Tesoura','knot',1,1,60,'trail'], ['s1',2,1,'Correias esticadas','rate',1.14,4,50,'r1'], ['drone',2,2,'Carta: Drone','card','drone',1,80,'f2'], ['n1',2,3,'Mesa maior','count',3,4,45,'v1'], ['b1',2,4,'Reforço','boss',1.35,3,70,'x1'],
      ['start',3,1,'Carta inicial','start',1,1,3,'s1',1], ['f3',3,2,'Extrusor direto','flow',1.32,4,90,'drone'], ['i1',3,3,'Oficina em série','idle',1.3,3,80,'n1'],
    ],[
      ['f4',0,2,'Bico de aço','flow',1.33,5,16],
      ['echo',1,0,'Carta: Camada grossa','card','echo',1,40,'t2'], ['t2',1,1,'Carretel de 2 quilos','time',2.5,4,24,'f4'], ['v2',1,3,'Feitas à mão','val',1.32,5,20,'f4'], ['mag',1,4,'Carta: Mesa magnética','card','mag',1,45,'v2'],
      ['q2',2,0,'Pedido grande','big',1,2,60,'echo'], ['c2',2,1,'Ritmo','cv',.006,4,50,'t2'], ['re',2,2,'Trocar cartas','reroll',1,2,3,'f4',1], ['g2',2,3,'Banho de ouro','gold',.025,4,55,'v2'], ['u2',2,4,'Turbo longo','turboT',1.2,3,70,'mag'],
      ['x2',3,1,'Pontaria','crit',.06,4,90,'c2'], ['f5',3,2,'Engrenagem dupla','flow',1.33,4,100,'re'], ['p2',3,3,'Pagamento por entrega','spawn',1.2,4,80,'g2'],
    ],[
      ['f6',0,2,'Bico de rubi','flow',1.34,5,16],
      ['rain',1,0,'Carta: Chuva','card','rain',1,40,'s3'], ['s3',1,1,'Motores sem freio','rate',1.13,4,26,'f6'], ['v3',1,3,'Contrato urbano','val',1.33,5,20,'f6'], ['gold',1,4,'Carta: Dourado','card','gold',1,45,'v3'],
      ['n3',2,0,'Obra completa','count',4,3,60,'rain'], ['l3',2,1,'Aprendizado','xp',1.18,4,50,'s3'], ['ch',2,2,'Quarta carta','choice',1,1,8,'f6',1], ['r3',2,3,'Bico de 1.2 mm','rad',.12,4,60,'v3'], ['b3',2,4,'Guindaste','boss',1.35,3,70,'gold'],
      ['i3',3,1,'Turno da noite','idle',1.3,3,90,'l3'], ['f7',3,2,'Calor industrial','flow',1.34,4,110,'ch'], ['sv',3,3,'Sem desperdício','save',.03,3,100,'r3'],
    ],[
      ['f8',0,2,'Plasma','flow',1.35,5,16],
      ['sweep',1,0,'Carta: Varredura a laser','card','sweep',1,40,'t4'], ['t4',1,1,'Carretel orbital','time',3,4,24,'f8'], ['v4',1,3,'Tarifa espacial','val',1.34,5,20,'f8'], ['x4',1,4,'Precisão laser','crit',.06,4,45,'v4'],
      ['q4',2,0,'Carga pesada','big',1,2,60,'sweep'], ['c4',2,1,'Sequência infinita','cw',.3,3,50,'t4'], ['start2',2,2,'Outra carta inicial','start',1,1,10,'f8',1], ['g4',2,3,'Poeira de estrelas','gold',.025,4,60,'v4'], ['u4',2,4,'Turbo solar','turboT',1.5,3,70,'x4'],
      ['i4',3,1,'Fábrica em órbita','idle',1.35,3,90,'c4'], ['f9',3,2,'Fusão fria','flow',1.35,4,110,'start2'], ['p4',3,3,'Pedidos de Marte','spawn',1.2,4,90,'g4'],
    ],[
      ['fa',0,2,'Matéria pura','flow',1.36,6,16],
      ['s5',1,1,'Motor de luz','rate',1.13,4,26,'fa'], ['v5',1,3,'Preço cósmico','val',1.35,6,20,'fa'],
      ['r5',2,0,'Horizonte','rad',.13,4,50,'s5'], ['l5',2,1,'Sabedoria','xp',1.18,4,50,'s5'], ['start3',2,2,'Terceira carta inicial','start',1,1,18,'fa',1], ['n5',2,3,'Big bang','count',4,4,60,'v5'], ['b5',2,4,'Gravidade','boss',1.4,3,70,'v5'],
      ['fb',3,2,'Tudo de uma vez','flow',1.36,6,110,'start3'],
    ],[
      ['zf',0,1,'Calor sem fim','flow',1.4,999,12], ['zv',0,2,'Preço sem fim','val',1.4,999,12], ['zi',0,3,'Oficina sem fim','idle',1.3,999,12],
    ],
  ],
  laws:[
    { id:'flow', name:'Lei do calor',    text:'Cada camada é três vezes mais grossa.',     eff:['flow',3] },
    { id:'val',  name:'Lei do preço',   text:'Tudo vale o triplo.',              eff:['val',3] },
    { id:'time', name:'Lei do tempo',   text:'+100 g de filamento.',         eff:['time',10] },
    { id:'start',name:'Lei da sorte', text:'Você começa com uma carta a mais.',        eff:['start',1] },
    { id:'idle', name:'Lei do descanso', text:'A oficina ganha o triplo.',         eff:['idle',3] },
    { id:'count',name:'Lei da fartura',  text:'Mais 10 peças na mesa.',          eff:['count',10] },
  ],
  stars:[10,60,250,1000,4000], starVal:.01, // maestría de cada pieza
  shop:{ cost:18, g:1.2, rate:.0035, star:.3, hours:24 },
  // Misiones: how 'max' = en una sola impresión, 'sum' = acumulado
  missions:[
    { id:'done',  how:'max', text:n => `Termine ${n} peças em uma impressão`, n:s => 20 + s * 9 },
    { id:'total', how:'sum', text:n => `Termine ${n} peças no total`,         n:s => 80 + s * 50 },
    { id:'combo', how:'max', text:n => `Chegue a uma sequência de ${n}`,            n:s => 12 + s * 7 },
    { id:'gold',  how:'sum', text:n => `Termine ${n} peças douradas`,          n:s => 4 + s * 4,  need:'gold' },
    { id:'turbo', how:'sum', text:n => `Ative o modo turbo ${n} vezes`,      n:s => 3 + s,      need:'turbo' },
    { id:'cards', how:'sum', text:n => `Escolha ${n} cartas`,                    n:s => 10 + s * 3, need:'cards' },
    { id:'best',  how:'max', text:n => `Suba uma carta ao nível ${n}`,          n:s => s < 2 ? 3 : 4, need:'cards' },
    { id:'boss',  how:'sum', text:n => n === 1 ? 'Termine uma peça gigante' : `Termine ${n} peças gigantes`, n:s => s < 1 ? 1 : 2 },
    { id:'fused', how:'sum', text:n => n === 1 ? 'Consiga uma fusão' : `Consiga ${n} fusões`, n:s => s < 3 ? 1 : 2, need:'fuse' },
    { id:'clean', how:'max', text:n => `Termine ${n} peças sem tocar em espaguete`, n:s => 18 + s * 7, need:'knots' },
  ],
  missionPay:[2,3],
};
DATA.nodes = {}; DATA.tree.forEach((sec, s) => sec.forEach(([id,row,col,name,eff,v,max,cost,req,gear]) => { DATA.nodes[id] = { id, s, row, col, name, eff, v, max, cost, req, gear:!!gear }; }));
DATA.pieces = DATA.scales.flatMap((s, i) => s.pieces.map(([id, name], k) => ({ id, name, s:i, k, i:i * 6 + k })));
if (typeof module !== 'undefined') module.exports = DATA; else self.DATA = DATA;
}
