// Contenido y números del simulador. Precios en pesos, tiempo en minutos, material en gramos.
{
const D = {
  casa:670, sube:[40, 28, 400], /* la vida se encarece: cuánto, cada cuántos días y hasta cuánto */ abono:400, deuda:3500, inicio:1700, dormir:7 * 60, tope:23 * 60,
  dias:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],

  // ---- materiales: temp recomendada, calor = °C a los que se ablanda (aprox.)
  mats:{
    pla:{ n:'PLA', kg:400, t:[190,220,230], calor:55, res:1, hum:1, txt:'Easy and good-looking. It softens in the heat of a car parked in the sun.' },
    petg:{ n:'PETG', kg:420, t:[230,245,260], calor:70, res:1, hum:1.35, txt:'Takes more heat, water and knocks. It strings more and soaks up moisture faster.' },
    tpu:{ n:'TPU', kg:560, t:[215,230,245], calor:60, res:.8, hum:1.6, txt:'Flexible, like rubber. It has to go slow and stay very dry.' },
  },
  colores:[['Pink','#ef2b83'],['Blue','#2467e8'],['Green','#1fa35c'],['Orange','#ff7a1c'],['White','#f3f1ea'],['Black','#2a2a30']],

  // ---- catálogo de archivos. g y h con el perfil normal. ref = lo que la gente suele pagar. lic: libre, personal, socio
  depie:['patito', 'dragon', 'cactus', 'robot', 'heroe', 'dado', 'barco', 'lampara', 'calavera', 'trofeo', 'pulpo', 'trompo', 'calabaza', 'esfera', 'rosa', 'lapicero', 'florero', 'alebrije', 'maqueta', 'cajita', 'pata', 'jardin', 'alfil'], // se imprimen siempre de pie: no se elige posición
  piezas:{
    llavero:{ n:'Star keychain', g:6, h:.4, cabe:12, ref:25, tag:'chico', gusto:1.15, det:.3, lic:'libre', cal:4.7, op:812, txt:'Prints fast and fills the bed.' },
    clip:{ n:'Cable clip', g:4, h:.3, cabe:16, ref:15, tag:'hogar', gusto:.75, det:.2, lic:'libre', cal:4.8, op:1204, txt:'Small and useful. Sells better in bulk.' },
    celular:{ n:'Phone stand', g:30, h:1.6, cabe:4, ref:65, tag:'hogar', gusto:1.05, det:.2, lic:'libre', cal:4.9, op:2310, txt:'Everyone has a phone that needs something to lean on.' },
    patito:{ n:'Rubber duck', g:22, h:1.5, cabe:6, ref:48, tag:'juguete', gusto:.95, det:.5, lic:'libre', cal:4.6, op:655, txt:'Cute, with no tricky parts.' },
    dragon:{ n:'Articulated dragon', g:101, h:8.5, cabe:1, ref:75, tag:'juguete', gusto:1.5, det:.6, lic:'libre', cal:4.9, op:9840, txt:'The one everybody asks for. Check how much it uses and how long it takes.' },
    cactus:{ n:'Cactus planter', g:48, h:3.2, cabe:2, ref:95, tag:'hogar', gusto:.8, det:.4, lic:'libre', cal:4.5, op:430, txt:'Decorative and weighs almost nothing.' },
    robot:{ n:'Collectible robot', g:40, h:3, cabe:3, ref:115, tag:'juguete', gusto:1.2, det:.8, sop:true, lic:'socio', cuota:120, cal:4.8, op:1530, txt:'Needs supports on the arms. Its author lets you sell it if you pay for a membership.' },
    heroe:{ n:'Movie hero', g:45, h:3.6, cabe:2, ref:120, tag:'juguete', gusto:1.5, det:.9, sop:true, lic:'personal', cal:5, op:7120, txt:'Gorgeous, and top rated.' },
    dado:{ n:'Giant die', g:35, h:2.3, cabe:4, ref:45, tag:'juguete', gusto:.5, det:.2, lic:'libre', cal:4.1, op:96, txt:'Easy to print. Few people buy it.' },
    barco:{ n:'Test boat', g:13, h:.8, cabe:6, ref:18, tag:'chico', gusto:.3, det:.6, lic:'libre', cal:4.9, op:15300, txt:'The most printed model in the world, used for calibration. That doesn\'t mean it sells.' },
    lampara:{ n:'Desk lamp', g:120, h:9, cabe:1, ref:290, tag:'hogar', gusto:.45, det:.5, sop:true, lic:'libre', cal:4.4, op:212, txt:'Expensive and slow. It doesn\'t sell often, but it pays well.' },
    calavera:{ n:'Sugar skull', g:18, h:1.4, cabe:6, ref:55, tag:'chico', gusto:.95, det:.7, lic:'libre', cal:4.3, op:288, malo:true, txt:'In technical settings it opens with the author\'s profile, which runs very hot. Several reviews mention stringing.' },
    pulpo:{ n:'Wiggly octopus', g:38, h:3.1, cabe:2, ref:70, tag:'juguete', gusto:1.25, det:.5, lic:'libre', cal:4.8, op:5210, txt:'Comes off the bed fully assembled, arms already moving.' },
    girador:{ n:'Fidget spinner', g:16, h:1.1, cabe:6, ref:38, tag:'chico', gusto:1, det:.3, lic:'libre', cal:4.4, op:1870, txt:'For restless hands. Kids and grown-ups both buy it.' },
    iman:{ n:'Axolotl magnet', g:9, h:.6, cabe:9, ref:32, tag:'chico', gusto:1.05, det:.5, lic:'libre', cal:4.7, op:960, txt:'Flat, fast and very Mexican.' },
    lapicero:{ n:'Pencil holder', g:62, h:4.1, cabe:2, ref:105, tag:'hogar', gusto:.85, det:.2, lic:'libre', cal:4.5, op:740, txt:'Handy at home and at the office. Few tricky parts.' },
    florero:{ n:'Twisted vase', g:54, h:3, cabe:2, ref:110, tag:'hogar', gusto:.9, det:.5, lic:'libre', cal:4.7, op:1330, txt:'Looks like it came from a fancy store. For dried flowers: water can seep between layers.' },
    alebrije:{ n:'Alebrije', g:58, h:4.8, cabe:1, ref:165, tag:'juguete', gusto:1.05, det:.9, sop:true, lic:'socio', cuota:150, cal:4.9, op:690, txt:'Needs supports and looks far better in several colors. Its author sells the membership.' },
    trompo:{ n:'Spinning top', g:24, h:1.7, cabe:4, ref:48, tag:'juguete', gusto:.9, det:.3, lic:'libre', cal:4.6, op:980, txt:'The old-fashioned kind, with a round tip so it spins on any floor.' },
    calabaza:{ n:'Jack-o\'-lantern', g:45, h:3.2, cabe:2, ref:85, tag:'hogar', gusto:1, det:.4, lic:'libre', cal:4.7, op:2640, temp:'muertos', txt:'Fits a battery candle. Sells in October and almost never after.' },
    pinata:{ n:'Seven-point piñata', g:30, h:2.5, cabe:3, ref:65, tag:'chico', gusto:1, det:.6, lic:'libre', cal:4.8, op:720, temp:'navidad', txt:'For hanging. In several colors it looks like the real thing.' },
    esfera:{ n:'Christmas ornament', g:15, h:1.3, cabe:6, ref:42, tag:'chico', gusto:1, det:.5, lic:'libre', cal:4.7, op:3150, temp:'navidad', txt:'Hollow and light. Nobody wants one in January.' },
    rosa:{ n:'Everlasting rose', g:20, h:1.8, cabe:4, ref:70, tag:'hogar', gusto:1, det:.8, lic:'libre', cal:4.8, op:4020, temp:'amor', txt:'Thin petals: a thick layer really shows.' },
    marco:{ n:'Photo frame', g:36, h:2.3, cabe:2, ref:85, tag:'hogar', gusto:.8, det:.5, lic:'libre', cal:4.5, op:1110, txt:'A safe gift. The buyer brings the photo.' },
  },
  // piezas de encargo
  refs:{
    coche:{ n:'Car phone mount', g:34, h:2.2, cabe:3, det:.2 }, gancho:{ n:'Bike hook', g:52, h:3.4, cabe:2, det:.1, carga:true },
    tapa:{ n:'Remote control cover', g:9, h:.7, cabe:6, det:.4 }, engrane:{ n:'Window blind gear', g:12, h:1, cabe:6, det:.5, carga:true },
    manguera:{ n:'Hose clamp', g:14, h:1, cabe:6, det:.1, carga:true }, funda:{ n:'Rubber door stop', g:24, h:2.4, cabe:4, det:.1 },
    logo:{ n:'Logo keychain', g:7, h:.45, cabe:12, det:.4 }, placa:{ n:'Pet tag', g:5, h:.35, cabe:14, det:.4 }, qr:{ n:'QR code stand', g:24, h:1.5, cabe:4, det:.3 },
    trofeo:{ n:'Trophy', g:58, h:4, cabe:2, det:.5 }, puerta:{ n:'Door hanger', g:16, h:.9, cabe:4, det:.3 },
    escuela:{ n:'School keychain', g:6, h:.4, cabe:12, det:.3, base:'llavero' }, perilla:{ n:'Fan knob', g:11, h:.9, cabe:6, det:.3 },
    corazon:{ n:'Wedding favor', g:7, h:.45, cabe:12, det:.5 }, maqueta:{ n:'House model', g:90, h:6.5, cabe:1, det:.7 }, cajita:{ n:'Circuit box', g:38, h:2.6, cabe:2, det:.4 }, letra:{ n:'Storefront letter', g:40, h:2.4, cabe:2, det:.2 },
    pata:{ n:'Chair foot', g:8, h:.8, cabe:8, det:.1 }, hebilla:{ n:'Backpack buckle', g:6, h:.5, cabe:8, det:.3, carga:true }, jardin:{ n:'Balcony planter', g:60, h:3.8, cabe:1, det:.2 }, alfil:{ n:'Chess piece', g:12, h:.9, cabe:8, det:.5 }, antifaz:{ n:'Mask', g:20, h:1.4, cabe:3, det:.4 },
  },
  // tamaño real: milímetros por unidad del modelo, sacado de su peso con el laminador
  mm:{ llavero:28.6, dragon:100, dado:36.5, pulpo:76.4, florero:60.6, pinata:63.6, coche:47.6, manguera:46.2, qr:36, perilla:27, letra:41.8, alfil:31.5, clip:26.4, cactus:45.1, barco:36.5, girador:44.9, alebrije:72, esfera:25.9, gancho:79.5, funda:55.3, trofeo:57.9, corazon:29.9, pata:23.8, antifaz:72.3, celular:46.3, robot:48, lampara:62, iman:49.1, trompo:36.6, rosa:44, tapa:43.1, logo:26.8, puerta:47.6, maqueta:77, hebilla:25.3, patito:38.5, heroe:46.2, calavera:30.7, lapicero:55.4, calabaza:50.5, marco:63.5, engrane:28.3, placa:31, escuela:28.6, cajita:45.1, jardin:62.2 },
  // con cara plana arriba: ahí el planchado sí luce
  planas:['llavero','qr','letra','placa','logo','puerta','tapa','corazon','cajita','maqueta','hebilla','escuela','perilla','engrane','marco','pata'],
  patrones:{ cuadricula:['Grid', 'The usual one. Fast and firm.'], giroide:['Gyroid', 'Waves that are equally strong in every direction. Takes a bit longer.'], adaptable:['Adaptive', 'Denser near the walls and open in the middle. Uses less and is a little weaker.'] },
  // las pruebas del banco de calibración: minutos, gramos y cómo se leen
  pruebas:{
  temp:{ n:'Temperature tower', m:45, g:16, x:'Seven floors, each 5 °C cooler than the one below. Look for the cleanest floor.', ver:'Strings between the columns and a sagging bridge mean too much heat. Cracks and a rough face mean too little.', q:'Which floor came out best?' },
  vol:{ n:'Volumetric speed', m:25, g:12, x:'A wall that prints faster and faster. Look for the height where the nozzle can no longer melt enough.', ver:'At the bottom the wall has an even shine. Move the line up to where it starts looking dull, with gaps.', q:'Where does it start to fail?' },
  pa:{ n:'Pressure advance', m:10, g:3, x:'Nine lines that go slow, fast and slow. Look for the most even one.', ver:'If the line gets fat when braking, it needs more advance. If it thins out, there\'s too much.', q:'Which line is the most even?' },
  flujo:{ n:'Flow', m:20, g:9, x:'Nine little squares, each with slightly more or less plastic. Look for the smoothest face.', ver:'Gaps between the lines mean too little plastic. Ridges and burrs mean too much.', q:'Which one has the smoothest face?' } },
  opin:{
    trompo:['Spins nice and steady.','The tip lasts longer with more walls.'], calabaza:['With orange PLA there\'s no need to paint it.','I got there late: by November nobody wanted it.'], pinata:['With four colors it looks like the real thing.','The points come out better with fine layers.'], esfera:['Six fit on the bed.','Start in November, December is too late.'], rosa:['Beautiful with 0.12 layers.','If the filament is damp it gets covered in strings.'], marco:['Lying down it needs no supports.'],
    llavero:['Got 12 on the first try.','At 0.28 it\'s faster and you can\'t even tell.'], clip:['I fit 16 and they came out perfect.','Better in PETG if you bend it a lot.'], celular:['I use it every day.','It even holds a tablet.'], patito:['My daughter loved it.','Looks better with fine layers.'],
    dragon:['It moves so well.','It took all night and used 100 grams.'], cactus:['Looks super expensive.'], robot:['Without supports the arms fall off.','Worth the membership.'], heroe:['Spitting image!','Careful: it\'s for personal use only.'], dado:['Does the job.'], barco:['A good model for testing settings.'], lampara:['Tree supports come off easily.','Nine hours, but worth it.'], calavera:['Mine came out covered in strings.','I dropped it 15 degrees and it came out clean.'], pulpo:['It comes out moving, like magic.','Don\'t pull on it before it cools.'], girador:['Spins for almost a minute.'], iman:['I stuck the magnet on with a drop of glue.'], lapicero:['It\'s been on my desk for years.'], florero:['It leaked with water. With dried flowers, beautiful.'], alebrije:['In four colors it\'s a whole other thing.','Take your time removing the supports.'],
  },

  // ---- ajustes
  perfiles:{ rapido:{ n:'Fast', capa:.28, vel:1.24, par:2, rel:15 }, normal:{ n:'Normal', capa:.2, vel:1, par:2, rel:15 }, fino:{ n:'Fine', capa:.12, vel:1, par:2, rel:15 }, fuerte:{ n:'Strong', capa:.2, vel:1, par:4, rel:40 } },
  capas:[.08,.12,.16,.2,.24,.28], vels:[[.5,'Silent'],[1,'Normal'],[1.24,'Sport'],[1.66,'Max']],

  // ---- tienda
  tienda:{
    alcohol:{ n:'Isopropyl alcohol', p:60, u:8, txt:'Cleans grease off the bed. Good for 8 cleanings.' },
    boquilla:{ n:'New nozzle', p:90, u:1, txt:'For when the old one won\'t unclog anymore.' },
    caja:{ n:'Airtight box with silica', p:180, solo:true, txt:'Your stored rolls barely pick up moisture.' },
    secador:{ n:'Filament dryer', p:850, solo:true, txt:'Dries a roll in 8 hours without tying up the printer.' },
    lona:{ n:'Stall canopy', p:220, solo:true, txt:'If it rains, your stall doesn\'t empty out.' },
    multi:{ n:'Colibrí Color', p:11000, txt:'25 cm bed and automatic color changes. Fits almost twice as much. To print in color you need rolls of two or more colors.' },
    cab:{ n:'Colibrí Quinteto', p:30000, txt:'Five toolheads, one per color. Wastes almost nothing when switching and runs a quarter faster. Here even a single color piece pays off.' },
    luz:{ n:'Shop electrical wiring', p:1800, solo:true, local:true, txt:'A dedicated circuit for the machines. With four or more printing at once, the old wiring trips.' },
    marca:{ n:'Register your brand', p:4500, solo:true, meta:'fijo', txt:'Logo, labels and registration. Businesses trust you more and haggle less.' },
    escaner:{ n:'3D scanner', p:9500, solo:true, meta:'cumple', txt:'Copies the shape of a broken part in minutes. Custom work pays you a fifth more.' },
    moto:{ n:'Used delivery scooter', p:18000, solo:true, meta:'local', txt:'Visiting businesses, delivering and shipping take half the time.' },
    impresora:{ n:'Another used Colibrí Mini', p:3500, txt:'Twice the machine hours, and twice the things to check.' },
  },

  // ---- el año: qué se busca en cada fecha. de y a = [mes, día]; sube = cuántas veces más se busca justo antes
  empieza:[2026, 8, 7], // el día 1 es lunes 7 de septiembre
  temporadas:[
    { id:'patrias', n:'Mexican Independence Day', de:[9,8], a:[9,15], fin:'September 15', gente:1.08, sube:{ trompo:2, cactus:1.5, iman:1.4 }, x:'People crave old-time toys and anything that looks Mexican.' },
    { id:'muertos', n:'Day of the Dead', de:[10,14], a:[11,2], fin:'November 2', gente:1.18, sube:{ calavera:2.4, calabaza:2.6, alebrije:1.7, lampara:1.3 }, x:'Altars, costumes and decorations. Skulls and pumpkins sell themselves until November 2.' },
    { id:'navidad', n:'Christmas', de:[11,28], a:[12,24], fin:'December 24', gente:1.35, sube:{ esfera:2.8, pinata:2.5, lampara:1.5, marco:1.5, alebrije:1.4, florero:1.4, robot:1.3 }, x:'The best time of the year. Decorations first, gifts in the last week.' },
    { id:'reyes', n:'Three Kings\' Day', de:[12,27], a:[1,5], fin:'the night of January 5', gente:1.25, sube:{ dragon:1.6, robot:2, pulpo:1.8, girador:1.6, trompo:1.8, patito:1.5 }, x:'Toys, toys and more toys. People buy until the very last night.' },
    { id:'cuesta', n:'The January slump', de:[1,8], a:[1,31], fin:'the end of January', gente:.78, paga:.9, sube:{}, x:'Everyone spent it all in December. Fewer people come by and they haggle more. Save money for these weeks.' },
    { id:'amor', n:'Valentine\'s Day', de:[2,3], a:[2,14], fin:'February 14', gente:1.15, sube:{ rosa:3, llavero:1.6, marco:1.5, lampara:1.4 }, x:'Little gifts. Anything with a name or sold as a pair is worth more.' },
    { id:'nino', n:'Children\'s Day', de:[4,20], a:[4,30], fin:'April 30', gente:1.2, sube:{ dragon:1.6, pulpo:1.9, girador:1.7, robot:1.8, trompo:1.8, patito:1.6 }, x:'Schools and families want small gifts in bulk.' },
    { id:'madres', n:'Mother\'s Day', de:[5,1], a:[5,10], fin:'May 10', gente:1.2, sube:{ marco:2.3, florero:2.2, rosa:2, cactus:1.8, lampara:1.6 }, x:'People give something nice for the home, and they look at the finish.' },
    { id:'clases', n:'Back to school', de:[8,17], a:[8,31], fin:'the end of August', gente:1.1, sube:{ lapicero:2.4, llavero:1.7, clip:1.6, girador:1.4 }, x:'Things for the backpack and the desk.' },
  ],
  // ---- tienda en línea, con nombre inventado
  linea:{ n:'Display case', max:6, por:.15, fijo:25, desde:299, paqs:[1, 3, 5, 10], plazo:2, sobre:[7, .1], caja:[19, .012], vuelve:45, tarda:5, cansa:22 },

  // ---- tu propio local: más espacio, un mostrador y alguien que te ayude
  local:{ compra:60000, renta:900, entra:4500, cuarto:3, cupo:6, L:{ id:'loc', n:'Your shop', paga:1.08, gusta:{ hogar:1.1, juguete:1.1, chico:.9 } } },
  turno:[10, 18],
  ayudantes:{
    nayeli:{ n:'Nayeli', cara:'#8a5bd0', sueldo:1150, m:25, error:.03, txt:'Studies design. Works slowly, but leaves everything clean and almost never breaks a piece.' },
    tono:{ n:'Toño', cara:'#1fa35c', sueldo:750, m:12, error:.12, txt:'A neighbor, very fast and charges less. Forgets not to touch the bed with bare fingers.' },
  },

  // ---- el día de venta: tres ratos, cada uno con otra gente
  tramos:[
    { n:'Morning', x:'They\'re out shopping and looking for useful things', gusta:{ hogar:1.45, juguete:.75, chico:.85 }, paga:1 },
    { n:'Midday', x:'Families with kids arrive', gusta:{ hogar:.8, juguete:1.4, chico:1.05 }, paga:1.04 },
    { n:'Afternoon', x:'Only bargain hunters and small-gift shoppers are left', gusta:{ hogar:.8, juguete:.85, chico:1.45 }, paga:.93 } ],
  // Situaciones del puesto. {p} es la pieza y {x} su precio. p = qué tan seguro sale bien ('q': depende del acabado).
  // vende:[cuántas, por cuánto del precio], gente: cambia cuánta gente falta por pasar, pierde: piezas, voz: llamadas que recuperas
  momentos:[
    { id:'rompe', h:'“Won\'t it break right away?”', x:'A lady turns {p} over and over in her hands.', ops:[
      ['It\'s unbreakable, take it',.6,{ t:'She took it, but you overpromised. If it breaks, she\'ll remember you.', vende:[1,1], fama:-.06, mal:1 },{ t:'“Everything breaks, dear.” She didn\'t believe you.' }],
      ['It\'s tough, but don\'t leave it in a hot car',.75,{ t:'She liked that you were honest. PLA softens in the heat of a closed car.', vende:[1,1], fama:.04 },{ t:'She wanted it for the car. She said she\'d come back.', fama:.02 }],
      ['Give it a squeeze, don\'t be shy','q',{ t:'She squeezed it, smiled and paid.', vende:[1,1] },{ t:'It split between two layers in her hand. An ugly finish almost always means a weak piece.', pierde:1, mal:1 }]] },
    { id:'mayoreo', n:5, h:'“I want five of these”', x:'They\'re for a classroom. How much for five of {p}? A single one is {x}.', ops:[
      ['Same price for each one',.3,{ t:'It didn\'t seem expensive. Five in one go!', vende:[5,1] },{ t:'Took one, just to see.', vende:[1,1] }],
      ['Pay for four, take five',.72,{ t:'Deal. You earn less per piece, but you sold five at once.', vende:[5,.8] },{ t:'Had to check with someone. Never came back.' }],
      ['Half price, so they\'re gone',.97,{ t:'An instant yes. When people accept that fast, you could almost always have asked for more.', vende:[5,.5] },{ t:'Got a phone call and left.' }]] },
    { id:'cambio', h:'They pay with a 500 bill', x:'They want {p}, at {x}, and you have no change.', ops:[
      ['Run to the juice stand for change',1,{ t:'You made the sale, but left the stall alone for a while. Better to bring change from home.', vende:[1,1], gente:.9 }],
      ['Ask for a bank transfer',.62,{ t:'The transfer came through. Sale closed.', vende:[1,1] },{ t:'No signal under all those canopies. They got tired of waiting.', gente:.96 }],
      ['They can pay later, on the way back',.35,{ t:'Came back and paid in full.', vende:[1,1] },{ t:'Never came by again.' }]] },
    { id:'viento', h:'The wind picks up', x:'The canopy snaps and the pieces start dancing on the table.', ops:[
      ['Keep selling, it\'ll pass',.45,{ t:'It passed on its own. You got lucky.' },{ t:'A gust knocked {p} to the ground.', pierde:2, mal:1 }],
      ['Tie the canopy down properly',1,{ t:'You lost a few minutes, but nothing moves now.', gente:.92 }],
      ['Hold the pieces down with filament rolls',.78,{ t:'It worked, and two people asked what those rolls were.', gente:1.05 },{ t:'A roll got loose and took a piece with it.', pierde:1, mal:1 }]] },
    { id:'vecina', h:'“Can you watch my stall a minute?”', x:'The lady who sells plants needs the restroom.', ops:[
      ['Sure, go ahead',.75,{ t:'She came back grateful and sent you her customers.', gente:1.12, fama:.02 },{ t:'She took half an hour. Oh well, that\'s how you make friends.', gente:.92, fama:.02 }],
      ['I can\'t right now',1,{ t:'She understood, but she won\'t recommend you.', fama:-.02 }]] },
    { id:'video', h:'“I make street market videos”', x:'A young guy wants to film your stall and asks for {p} as a gift.', ops:[
      ['Give it to him',.6,{ t:'He posted it right there and people started showing up.', pierde:1, gente:1.3, fama:.03 },{ t:'The video was seen by his mom and three friends.', pierde:1, mal:1 }],
      ['Film away, but no freebies',.45,{ t:'He liked how the table looks and filmed it anyway.', gente:1.14 },{ t:'He went to the stall across the way.' }],
      ['No, thanks',1,{ t:'You carried on with your day.' }]] },
    { id:'internet', h:'“It\'s half that price online”', x:'They show you something similar to {p} on their phone.', ops:[
      ['Here you can see it, touch it and take it home today','q',{ t:'They compared it in hand and took it. A good finish speaks for itself.', vende:[1,1] },{ t:'They looked closely, saw the layers and put it down.' }],
      ['I\'ll match that price',.92,{ t:'They took it. You made a sale, though there was almost nothing left for you.', vende:[1,.55] },{ t:'Not even then. They only wanted to compare.' }],
      ['I make it myself, and if it fails I\'ll replace it',.55,{ t:'The internet doesn\'t offer that. Paid full price.', vende:[1,1], fama:.03 },{ t:'They\'ll think about it.' }]] },
    { id:'nino', tag:['juguete','chico'], h:'“It\'s for my two-year-old”', x:'A dad already has {p} in his hand.', ops:[
      ['Sure, no problem',1,{ t:'He took it, but a small piece isn\'t for a two-year-old. That could cost her and you dearly.', vende:[1,1], fama:-.12, mal:1 }],
      ['It has small parts, better for older kids',.45,{ t:'He thanked you and bought it for his eight-year-old nephew.', vende:[1,1], fama:.06 },{ t:'He didn\'t buy, but he told his wife that you\'re upfront with people.', fama:.06 }]] },
    { id:'cobro', h:'“I\'m here for the market fee”', x:'A man asks for 20 pesos for the trash pickup. He has no badge.', ops:[
      ['Give him the 20',1,{ t:'He pocketed it without a word. The trash did get picked up.', paga:20 }],
      ['Can I get a receipt?',.6,{ t:'He said he\'d bring it later. He never came back.' },{ t:'He did have receipts, grumpily. You paid.', paga:20 }],
      ['No, I already paid for my spot',.4,{ t:'He shrugged and moved on to the next stall.' },{ t:'He was from the market board. He left two crates in front of your stall for a good while.', gente:.85, mal:1 }]] },
    { id:'copia', h:'Another stall sells the same thing', x:'Three canopies down they also have {p}, cheaper than yours.', ops:[
      ['Match their price for today',.8,{ t:'You sold one, for less profit. Later he dropped his again.', vende:[1,.7] },{ t:'He went even lower. Nobody wins like that.' }],
      ['Put something else up front',1,{ t:'Now people stop for something he doesn\'t have.', frente:1, gente:1.05 }],
      ['Stay as I am',.5,{ t:'Several people compared and came back to you.', vende:[1,1] },{ t:'A few stayed over there.', gente:.92 }]] },
    { id:'ronda', h:'Someone keeps circling your table', x:'A young guy has walked by three times, looks at {p} and asks nothing.', ops:[
      ['Say hi and offer to help',.6,{ t:'He was too shy to ask. He took it.', vende:[1,1] },{ t:'He said “just looking” and left.' }],
      ['Ignore him',.5,{ t:'He was just waiting for someone.' },{ t:'When you turned around, both he and the piece were gone.', pierde:1, mal:1 }],
      ['Pull everything closer to me',1,{ t:'Nothing went missing, but the table looks closed off and fewer people come over.', gente:.92 }]] },
    { id:'como', h:'“How do you make these?”', x:'A small crowd gathers in front of the table.', ops:[
      ['Trade secret',1,{ t:'They laughed and kept walking.' }],
      ['Show them the layers on a piece',.6,{ t:'They stared at the lines of each layer. One of them bought the sample.', vende:[1,1], fama:.04 },{ t:'They learned a lot and bought nothing. Now they know who you are.', fama:.05, gente:.95 }],
      ['Give them my number for orders',.7,{ t:'Two of them saved it. That\'s how customers begin.', fama:.05 },{ t:'One wrote it on a napkin and it blew away.' }]] },
  ],
  // ---- comer en el puesto: nombre, precio y cuántas llamadas recuperas. Precios de calle en 2026: tamal 25, taco de guisado 16, torta 80
  antojos:[
    [['A tamal',25,0],['Three steamed tacos',50,1],['A torta and a drink',95,3]],
    [['Corn on the cob',30,0],['Three stew tacos',50,1],['Stew tacos and a drink',70,2]],
    [['A quesadilla',30,0],['Tamal with atole',45,1],['A torta and a soda',100,3]],
  ],
  antojosBazar:[['Coffee and sweet bread',60,0],['A sandwich',95,1],['Baguette and fruit water',130,3]],
  // ---- lugares: dia 0 = lunes. gente = personas que pasan cerca
  lugares:[
    { id:'mie', dia:2, n:'Wednesday street market', gusta:{ hogar:1.35, juguete:.75, chico:1 }, quien:'Mostly neighbors come by, looking for useful things.', sitios:[['Edge',100,34],['Aisle',180,54]] },
    { id:'baz', dia:4, cada:14, resto:12, paga:1.5, fino:true, n:'Design bazaar', gusta:{ hogar:1.25, juguete:.9, chico:.9 }, quien:'They pay more, but they look hard at the finish. Only one Friday every two weeks.', sitios:[['Shared table',350,48],['Your own table',600,80]] },
    { id:'sab', dia:5, n:'Saturday street market', gusta:{ hogar:.85, juguete:1.4, chico:1.1 }, quien:'Families with kids come.', sitios:[['Edge',150,48],['Aisle',300,78]] },
    { id:'dom', dia:6, n:'Big Sunday street market', gusta:{ hogar:1, juguete:1.1, chico:1.2 }, quien:'A bit of everything, and lots of people.', sitios:[['Edge',200,60],['Aisle',400,100],['Entrance',700,150]] },
  ],
  regateo:[
    { t:'Already has the money in hand.', firme:.75, medio:.9 }, { t:'Their kid won\'t let go of the piece.', firme:.8, medio:.9 }, { t:'Glances at the stall next door.', firme:.12, medio:.45 },
    { t:'Counts their coins twice.', firme:.08, medio:.35 }, { t:'Says it\'s cheaper online.', firme:.35, medio:.6 }, { t:'Was already leaving and came back.', firme:.65, medio:.85 },
  ],

  // ---- fallas. tipo 'mala' termina fea; 'perdida' se pierde
  fallas:{
    floja:{ n:'The bed is loose', tipo:'perdida', ver:'One side of the first layer came out squashed and the other didn\'t even stick. The piece came off.', arreglo:'apretar',
      por:'The bed screws ship loose. If you don\'t tighten them, the bed sits crooked and the first layer doesn\'t stick evenly.', hacer:'Tighten the three screws and calibrate again.', url:'https://wiki.bambulab.com/en/a1-mini/manual/unboxing-a1-mini' },
    sucia:{ n:'Greasy bed', tipo:'perdida', ver:'The piece came loose halfway and the nozzle kept spitting plastic into the air.', arreglo:'limpiar',
      por:'Every time you touch the bed you leave finger grease on it, and the plastic can\'t grip anymore.', hacer:'Clean the bed with alcohol and hold it by the edges. If it still won\'t stick, wash it with warm water and dish soap.', url:'https://wiki.bambulab.com/en/a1-mini/maintenance/period-maintenance' },
    humedad:{ n:'Damp filament', tipo:'mala', ver:'It came out full of little strings, with a rough surface.', arreglo:'secar',
      por:'Filament absorbs water from the air. In the nozzle that water turns to steam and pushes out extra plastic.', hacer:'Dry it 8 hours in a dryer, or about 12 on the heated bed, and store it in a closed box.', url:'https://wiki.bambulab.com/en/filament-acc/filament/dry-filament' },
    temperatura:{ n:'Nozzle too hot', tipo:'mala', ver:'It came out full of strings between one part and another.', arreglo:'bajar',
      por:'With too much heat, plastic oozes out as the nozzle travels from side to side.', hacer:'Lower the temperature to what the material recommends.', url:'https://wiki.bambulab.com/en/knowledge-sharing/common-print-quality-problem' },
    fria:{ n:'Nozzle too cold', tipo:'mala', ver:'It came out dull and with gaps. The layers separate when you bend it.', arreglo:'subir',
      por:'If the plastic comes out too cold it doesn\'t flow well, and one layer doesn\'t fuse with the next.', hacer:'Raise the temperature to what the material recommends.', url:'https://help.prusa3d.com/article/under-extrusion_2007' },
    tapada:{ n:'Partly clogged nozzle', tipo:'mala', ver:'The layers came out thin, with gaps between lines.', arreglo:'destapar',
      por:'Residue builds up in the nozzle with use. Cheap filament with impurities clogs it faster.', hacer:'Unclog it with a cold pull, or replace it.', url:'https://wiki.bambulab.com/en/knowledge-sharing/how_to_avoid_nozzle_clogs' },
    velocidad:{ n:'Too fast', tipo:'mala', ver:'The layers came out thin, especially at the corners.', arreglo:'frenar', tambien:'subir',
      por:'At that speed not enough plastic can melt. Going fast calls for more heat, and even then there\'s a limit.', hacer:'Lower the speed, or raise the temperature a little.', url:'https://wiki.bambulab.com/en/filament-acc/filament/slice-param' },
    soportes:{ n:'Missing supports', tipo:'perdida', ver:'The parts hanging in the air sagged.', arreglo:'soportar',
      por:'The printer can\'t lay plastic on nothing. Anything that leans too far needs something underneath.', hacer:'Turn on supports for pieces with parts in the air.', url:'https://wiki.bambulab.com/en/software/bambu-studio/support' },
    esquinas:{ n:'The corners lifted', tipo:'mala', ver:'The base came out curved, like a boat. The corners peeled off the bed during the print.', arreglo:'bordear',
      por:'Plastic shrinks as it cools. On wide pieces, a draft cools the edges first and pulls them up.', hacer:'Add a brim to the base and close the window while printing.', url:'https://wiki.bambulab.com/en/knowledge-sharing/common-print-quality-problem' },
    nudo:{ n:'Tangled roll', tipo:'perdida', ver:'The piece stopped halfway, fine up to that point. The printer kept moving without laying plastic.', arreglo:'desenredar',
      por:'If you let go of the tip when changing rolls, one loop slips under another. Hours later it tightens and stops feeding.', hacer:'Never let go of the tip: tuck it into the hole in the spool when you store it.' },
    corrida:{ n:'Shifted layers', tipo:'mala', ver:'Halfway up, everything moved to one side and left a step.', arreglo:'tensar',
      por:'After hundreds of hours the belts loosen and the rails dry out. The head skips a step and everything after is offset.', hacer:'Tighten the belts and grease every few weeks of work.' },
  },
  // revisiones: cada una cuesta 10 minutos y dice algo
  // aparecen cuando ya pasaron los primeros días
  tarde:12, anchas:['marco', 'celular', 'logo', 'placa', 'qr', 'dragon', 'maqueta', 'puerta'],
  pistas:{
    salida:{ n:'See how the plastic comes out', m:10 }, tocar:{ n:'Wiggle the bed by hand', m:5 }, luz:{ n:'Look at the bed against the light', m:5 }, perfil:{ n:'Compare the settings', m:5 }, abajo:{ n:'Look at the piece from below', m:5 }, rollo:{ n:'Pull filament off the roll', m:5, tarde:1 }, correa:{ n:'Feel the belts', m:5, tarde:1 },
  },
  arreglos:{
    limpiar:{ n:'Clean the bed with alcohol', m:10, usa:'alcohol' }, apretar:{ n:'Tighten the screws and calibrate', m:30 }, secar:{ n:'Dry the filament', m:5 }, destapar:{ n:'Unclog the nozzle', m:30 }, bajar:{ n:'Lower the temperature', m:5 }, subir:{ n:'Raise the temperature', m:5 }, frenar:{ n:'Lower the speed', m:5 }, soportar:{ n:'Add supports next time', m:5 }, bordear:{ n:'Add a brim and close the window', m:5, tarde:1 }, desenredar:{ n:'Untangle the roll', m:10, tarde:1 }, tensar:{ n:'Tighten the belts and grease', m:25, tarde:1 },
  },
  // lecciones que no son fallas de máquina
  lecciones:{
    licencia:{ n:'The license matters too', por:'A free download isn\'t the same as permission to sell. Many files are for personal use only.', hacer:'Check the license before printing to sell, or pay the author\'s membership.', url:'https://wiki.bambulab.com/en/makerworld/faq' },
    calor:{ n:'PLA stays out of the sun', por:'PLA softens at around 55 °C, and a closed car in the sun gets hotter than that.', hacer:'Use PETG, or ASA if you have an enclosed printer.', url:'https://help.prusa3d.com/article/asa_1809' },
    capas:{ n:'Layers split apart', por:'A piece is weakest right between layers. If the load pulls in that direction, it snaps.', hacer:'Lay the piece down and add more walls and infill.', url:'https://wiki.bambulab.com/en/filament-acc/filament/slice-param' },
    alimentos:{ n:'Careful with food', por:'Between layers there are grooves where bacteria collect, and they don\'t wash out well.', hacer:'Don\'t sell printed pieces for repeated use with food.', url:'https://help.prusa3d.com/article/food-safe-fdm-printing_112313' },
    medidas:{ n:'Measure before printing', por:'One millimeter is enough for a replacement part not to fit.', hacer:'Ask for the original part or take measurements, and do a test.' },
    cupo:{ n:'Count the machine hours', por:'A big order can fill your printer for several days.', hacer:'Add up the hours before saying yes, and leave room for a failure.' },
    seguridad:{ n:'Some pieces shouldn\'t be made', por:'If someone\'s safety depends on the piece, a home print isn\'t enough.', hacer:'Say no and explain why.' },
    tamano:{ n:'Know your maximum size', por:'Your bed is 18 cm. Anything bigger has to be split and glued, and those are your hours.', hacer:'Check the measurements before accepting.' },
    flexible:{ n:'TPU goes slow', por:'Flexible material folds up inside the printer if you push it fast.', hacer:'Use silent speed and a very dry roll. It doesn\'t go through the color changer either.', url:'https://help.prusa3d.com/article/flexible-materials_2057' },
    costo:{ n:'Selling isn\'t always earning', por:'A piece that uses a lot of material and ties up the machine all night can leave you almost nothing.', hacer:'Look at how much it earns per machine hour, not just the price.' },
    empresas:{ n:'Go visit businesses', por:'A business buys when it sees how it helps them. Showing up with a sample and asking before pitching changes the conversation.', hacer:'Bring a well-made piece, talk to whoever decides and offer something for their problem.' },
    credito:{ n:'Selling isn\'t the same as getting paid', por:'Many companies pay days after delivery. Meanwhile, you\'ve already paid for the material.', hacer:'Ask for a deposit, and don\'t count on that money this week.' },
    volumen:{ n:'Bulk lowers the price', por:'Someone buying a lot expects to pay less for each one. It can still be worth it, because you fill the bed and pay for no stall.', hacer:'Work out your cost per piece before giving a bulk price.' },
    purga:{ n:'Color changes cost plastic', por:'At each change the nozzle dumps the previous color. It wastes about the same with one piece as with a full bed, and more with fine layers, because there are more changes.', hacer:'Fill the bed when you print in several colors.', url:'https://wiki.bambulab.com/en/software/bambu-studio/reduce-wasting-during-filament-change' },
    muestra:{ n:'Sample first', por:'If they all come out with the same mistake, you redo the whole job. A single piece tells you in time.', hacer:'Print one, show it and wait for the go-ahead before filling the bed.' },
    holgura:{ n:'Leave room for it to fit', por:'Plastic comes out a tiny bit fatter than in the drawing. If the lid is the same size as the box, it won\'t go in.', hacer:'Leave about two tenths of a millimeter between pieces that fit together, and test.', url:'https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135' },
    partes:{ n:'Big things are made in parts', por:'Just because it doesn\'t fit whole doesn\'t mean it can\'t be done. It depends on whether the client accepts seams.', hacer:'Ask if it can be made in parts and where the seams would show.' },
    detalle:{ n:'Fine layers for close-up pieces', por:'Layer lines show more on smooth surfaces and up close.', hacer:'Use a 0.12 layer, even if it takes longer, and charge for that time.' },
    marcas:{ n:'Badges have owners', por:'A team badge or a brand logo is registered. Selling them without permission can cost you your stall.', hacer:'Offer your own design in the same colors.' },
    anticipo:{ n:'Deposit first', por:'You put in the material and the hours before getting paid. With family and friends too.', hacer:'Ask for part of it up front, and say so from the start.' },
    luz:{ n:'How much power the place can take', por:'Every printer heats its bed at startup. Several together on one circuit trip the breaker and everything stops.', hacer:'Have an electrician put in a dedicated circuit before you grow.', url:'https://blog.prusa3d.com/es/como-construir-una-granja-de-impresion-3d-para-empresas-entrevista-con-zac-hartley_118000/' },
    temporada:{ n:'Seasonal things have a date', por:'An ornament is worth a lot on December 20 and almost nothing on the 26th.', hacer:'Print early, sell until the last day and don\'t get stuck with a pile.' },
    comision:{ n:'Flat fees eat cheap items', por:'The online store charges a percentage plus a fixed amount per sale. On a $30 piece, that takes almost everything.', hacer:'Sell small things in packs, and list only what can absorb the fee.' },
    empaque:{ n:'Packing is part of the job', por:'Packages get thrown and crushed on the way. Thin parts are the first to break.', hacer:'Use a padded box for delicate things. It costs less than a return.' },
    delegar:{ n:'Teach before you delegate', por:'Your helper can only solve what they already know. Anything else waits for you.', hacer:'Teach them one failure at a time, starting with the one that happens most.' },
    lluvia:{ n:'Check the weather before paying', por:'When it rains far fewer people come, and the spot costs the same.', hacer:'Check the forecast, and bring a canopy.' },
  },

  // ---- encargos. need: mat permitidos, res mínima, cal mínima. ok = motivo correcto para decir que no
  motivos:{ cabe:'It doesn\'t fit my printer', seguro:'It wouldn\'t be safe', permiso:'I don\'t have permission to sell it', tiempo:'I don\'t have enough time', pago:'I can\'t start without a deposit' },
  encargos:[
    { id:'perilla', medida:1, de:'Doña Meche', cara:'#c8543a', pieza:'perilla', n:1, dias:3, max:110, pide:'The knob on my fan broke. Can you make me one just like it?', preg:[['Can I borrow the broken one to measure it?','Of course, I have it right here in my bag.','medir'],['Does it get a lot of sun?','No, it\'s in the living room.'],['What color?','Whatever you have, dear.']], need:{ medir:1 }, lec:'medidas', bien:'A perfect fit! I\'m telling all my neighbors.', mal:'It doesn\'t fit. It\'s off by about a millimeter.' },
    { id:'coche', medida:1, de:'Memo, the taxi driver', cara:'#e0a01c', pieza:'coche', n:1, dias:4, max:190, pide:'I want a phone mount for my dashboard. I\'m on the road all day.', preg:[['Does the car sit in the sun?','Oh, all day. It gets like an oven.','calor'],['What phone do you have?','A big one, nothing special.'],['Any color in mind?','Black, if you can. If not, no big deal.']], need:{ mat:['petg'] }, lec:'calor', bien:'It\'s been days in the blazing sun and it hasn\'t budged.', mal:'It bent in the heat. It looks like chewing gum.' },
    { id:'tapa', medida:1, de:'Mr. Ramiro', cara:'#5a7fd0', pieza:'tapa', n:1, dias:3, max:90, pide:'My remote lost its battery cover. Can you make one?', preg:[['Can I keep the remote for a day?','Yes, just don\'t lose it.','medir'],['Do you use it a lot?','Every day, for the football.'],['Does the color matter?','No, as long as it closes.']], need:{ medir:1, cal:60 }, lec:'medidas', bien:'It closes perfectly! No more tape.', mal:'It\'s loose and the batteries fall out.' },
    { id:'gancho', de:'Itzel', cara:'#8a5bd0', pieza:'gancho', n:2, dias:4, max:260, pide:'I need two hooks to hang my bikes on the wall.', preg:[['How much does each bike weigh?','About 14 kilos.','carga'],['Is it indoors?','Yes, in the hallway.'],['How will you mount them?','With a wall plug and two screws.']], need:{ res:70 }, lec:'capas', bien:'I hung both and they don\'t move at all.', mal:'It snapped along a layer line. Luckily the bike landed on the couch.' },
    { id:'comida', de:'Paty, the baker', cara:'#ef6fa0', pieza:null, n:1, dias:4, max:250, no:'seguro', pide:'I want a set of cutters to use every day on my cookie dough.', preg:[['Will you wash and reuse them?','Yes, every day, for years.','comida'],['What size?','About 8 centimeters.'],['How many would it be?','About ten.']], lec:'alimentos', bien:'I didn\'t know that about the bacteria. Thanks for telling me, I\'ll recommend you.', mal:'A customer asked how I washed them and I didn\'t know what to say. I\'d rather return them.' },
    { id:'escuela', medida:1, de:'Ms. Sofía, the teacher', cara:'#2f9e76', pieza:'escuela', n:40, dias:4, max:640, pide:'It\'s 40 keychains for the school fair. Can you have them on time?', preg:[['Can the date be moved?','No, the fair has already been announced.'],['All the same?','Yes, all the same.'],['Can you leave a deposit?','I can leave you a third.','anticipo']], need:{ cal:45 }, lec:'cupo', bien:'They flew off the table at the fair! I\'ll call you next year.', mal:'The fair went without keychains. The kids asked.' },
    { id:'heroe', de:'Beto', cara:'#3b8fd8', pieza:null, n:1, dias:4, max:400, no:'permiso', pide:'Make me 10 of the hero from the new movie, to resell. I\'ll send you the file.', preg:[['Where did you get the file?','Online. It says “personal use only”.','permiso'],['When do you need them?','Whenever you can.'],['Are you going to resell them?','Yes, outside the movie theater.']], lec:'licencia', bien:'Oh, I hadn\'t even thought of that. If you have other robots, show me.', mal:'They took them from us for not having permission. I\'m returning them.' },
    { id:'manguera', medida:1, de:'Don Chuy', cara:'#6a9a35', pieza:'manguera', n:4, dias:3, max:200, pide:'Four clamps for my garden hose. It keeps falling off.', preg:[['Do they get sun and water?','Both, all year round.','calor'],['How thick is the hose?','I brought you a piece of it.'],['Does it get pulled a lot?','Well, I drag it all over the yard.','carga']], need:{ mat:['petg'], res:50 }, lec:'calor', bien:'Still there, nice and firm. Good work.', mal:'They all split open in the sun.' },
    { id:'engrane', medida:1, de:'Mrs. Lidia', cara:'#c04a6a', pieza:'engrane', n:1, dias:3, max:170, pide:'The gear on my roll-up shutter lost its teeth. They don\'t sell the part anymore.', preg:[['Do you have the old gear?','Yes, though it\'s missing teeth.','medir'],['Is the shutter heavy?','Quite heavy, it\'s a store shutter.','carga'],['Do you raise it every day?','Every morning.']], need:{ medir:1, res:65, cal:60 }, lec:'capas', bien:'It goes up like new! You saved my business.', mal:'After two days the teeth stripped.' },
    { id:'casco', de:'Emi', cara:'#d8642e', pieza:null, n:1, dias:5, max:600, no:'cabe', pide:'I want a full helmet, in a single piece, for my costume. Can you do it?', preg:[['How tall is it?','About 28 centimeters.','cabe'],['Can it be in glued parts?','No, I want it without seams.','cabe'],['When is it for?','In five days.']], lec:'tamano', bien:'Thanks for not wasting my time. Let me know when you have a bigger one.', mal:'It came in pieces. I asked for one piece.' },
    { id:'funda', de:'Nayeli', cara:'#4aa0a8', pieza:'funda', n:2, dias:5, max:210, pide:'Some door stops, but ones that won\'t scratch the floor. They should feel like rubber.', preg:[['Do they have to be flexible?','Yes, hard ones scratch the wood.','flexible'],['How many do you want?','Two.'],['Is there a rush?','Not much.']], need:{ mat:['tpu'] }, lec:'flexible', bien:'They grip perfectly and don\'t scratch a thing.', mal:'They\'re hard. They already scratched the floor.' },
    { id:'freno', de:'Toño', cara:'#7a5a48', pieza:null, n:1, dias:2, max:300, no:'seguro', pide:'The brake lever on my motorcycle broke. Can you print me one for today?', preg:[['Is it the one for the front wheel?','That\'s the one.','seguridad'],['Do they sell the original?','Yes, but it costs twice as much.'],['Do you ride on main roads?','Every day.']], lec:'seguridad', bien:'You\'re right. I\'d better buy the real one.', mal:'It broke when I braked. I got scraped up, but it could have been worse.' },
    { id:'boda', medida:1, de:'Karen and Luis', cara:'#e58aa8', pieza:'corazon', n:30, dias:6, max:640, pide:'We\'re getting married and want 30 favors with our names on them. Will you help us?', preg:[['Shall I make you a sample first?','Yes, please! It\'s “Karen” with a K, people always misspell it.','muestra'],['What color is the wedding?','Dusty pink, but any light color works.'],['Can you leave a deposit?','Sure, a third.','anticipo']], need:{ saber:'muestra', cal:55 }, lec:'muestra', bien:'Grandma took three! Thanks for showing us the first one.', mal:'It says “Caren”. All 30. We can\'t hand them out now.' },
    { id:'casita', medida:1, de:'Julián, architect', cara:'#5a7fd0', pieza:'maqueta', n:1, dias:5, max:560, pide:'I need a model of a house to show a client.', preg:[['Will they look at it up close?','Very close. I don\'t want the lines to show.','detalle'],['What color?','White, or the lightest you have.'],['Will it be handled?','No, it sits on a table.']], need:{ cal:86 }, lec:'detalle', bien:'It looks like plaster. The client signed that same day.', mal:'You can see every line. I can\'t show it like this.' },
    { id:'circuito', medida:1, de:'Raúl, engineer', cara:'#1c9c94', pieza:'cajita', n:2, dias:4, max:300, pide:'Two little boxes with lids for some circuits. Here are the measurements.', preg:[['Do the measurements include clearance for the lid?','No, they\'re exact. Does it need some?','holgura'],['Does the circuit get hot?','Barely warm.'],['Does the lid come off often?','Once a month.']], need:{ saber:'holgura', cal:55 }, lec:'holgura', bien:'The lid clicks right in. Perfect.', mal:'The lid won\'t go in even with a hammer.' },
    { id:'equipo', de:'Chava', cara:'#1fa35c', pieza:null, n:1, dias:4, max:450, no:'permiso', pide:'Make me 20 keychains with my team\'s badge to sell at the stadium.', preg:[['Did the club give you permission?','No, but everyone does it.','permiso'],['When is the match?','Sunday after next.'],['What size?','Like a big coin.']], lec:'marcas', bien:'Hmm, you\'re right. The team colors alone sell too.', mal:'The club\'s people showed up and took them all.' },
    { id:'ferula', de:'Mr. Benito', cara:'#7a5a48', pieza:null, n:1, dias:3, max:350, no:'seguro', pide:'I hurt my wrist. Can you print me a splint like the one in a video?', preg:[['Has a doctor seen it?','No, what for? It just needs to be held still.','seguridad'],['How long has it hurt?','Since Monday, and it\'s swollen.'],['Which hand is it?','The right one.']], lec:'seguridad', bien:'I went to the clinic and it was a fracture. Good thing you didn\'t make it.', mal:'It got worse. The doctor scolded me for wearing that.' },
    { id:'barberia', medida:1, de:'Navaja Barbershop', cara:'#2b2440', pieza:'letra', n:6, dias:6, max:880, pide:'I want my name on the storefront: NAVAJA, one meter long.', preg:[['Can it go letter by letter?','Yes, that\'s how we\'ll screw it on. 16 centimeters each.','partes'],['Does it get sun?','No, it\'s under the roof.'],['With light inside?','Not yet, maybe later.']], need:{ saber:'partes', cal:50 }, lec:'partes', bien:'You can see it from the corner. It looks amazing!', mal:'They came out tiny. I asked for one meter long.' },
    { id:'silla', de:'Doña Tere, from the diner', cara:'#c8543a', pieza:'pata', n:8, dias:4, max:260, pide:'My chairs squeak horribly. Can you make me eight little rubber feet?', preg:[['Soft, like rubber?','Yes, hard ones squeak just the same.','flexible'],['Are they all the same?','Yes, I measured them with my thumb.'],['Is the floor smooth?','It\'s tile.']], need:{ mat:['tpu'] }, lec:'flexible', bien:'So quiet! You can even hear the radio.', mal:'They squeak even worse. They\'re rock hard.' },
    { id:'mochila', de:'Fer', cara:'#8a5bd0', pieza:'hebilla', n:3, dias:2, max:130, pide:'My backpack buckle broke. Can you make me three, just in case?', preg:[['Do you carry a lot of weight?','All my books, about 8 kilos.','carga'],['How wide is the strap?','Two and a half fingers.'],['Does the color matter?','Black, please.']], need:{ res:60 }, lec:'capas', bien:'It held up all the way to the final exam.', mal:'It snapped on the bus and everything fell out.' },
    { id:'primo', de:'Your cousin Lalo', cara:'#e0a01c', pieza:null, n:1, dias:4, max:700, no:'pago', pide:'Favorite cousin! Make me 50 keychains for my business. I\'ll pay you later.', preg:[['Can you leave me some deposit?','What? We\'re family.','pago'],['When would you pay me?','When I sell them, don\'t worry.'],['What business is it?','I\'m still figuring that out.']], lec:'anticipo', bien:'OK, fine… I\'ll save up a bit and come back. Lesson learned.', mal:'Oh, cousin, I didn\'t sell them. I\'ll pay you next month, OK?' },
    { id:'balcon', de:'Mrs. Alma', cara:'#6a9a35', pieza:'jardin', n:2, dias:5, max:330, pide:'Two planters for my balcony. The ones from the market fall apart.', preg:[['Do they get direct sun?','All afternoon, and I water them every day.','calor'],['Do they need a hole at the bottom?','Yes, so the plant doesn\'t drown.'],['What will you plant?','Chili and mint.']], need:{ mat:['petg'] }, lec:'calor', bien:'They\'ve already given chilies and they\'re still standing straight.', mal:'They sagged in the sun, like candles.' },
    { id:'ajedrez', medida:1, de:'Chess club', cara:'#3a3942', pieza:'alfil', n:16, dias:5, max:520, pide:'We lost half a set in the move. It\'s 16 pieces. Can you do it?', preg:[['Can you lend me one to copy the size?','Sure, I\'ll send you a knight and a pawn.','medir'],['When is the tournament?','The weekend after next, it can\'t be moved.'],['All in one color?','Yes, the darkest you have.']], need:{ medir:1, cal:55 }, lec:'medidas', bien:'We can play now! We saved you a spot in the tournament.', mal:'They\'re huge. They don\'t fit on the squares.' },
    { id:'teatro', de:'Gaby, the drama teacher', cara:'#d8642e', pieza:'antifaz', n:6, dias:3, max:330, pide:'Six masks for Friday\'s play. The kids will be jumping a lot.', preg:[['Will you paint them?','No, just as they come out. They should look nice.','detalle'],['Are they for kids?','Ten-year-olds.'],['How do they tie on?','I\'ll thread a ribbon through them.']], need:{ cal:68 }, lec:'detalle', bien:'They got the biggest applause!', mal:'They scratch and look crooked. They used cardboard instead.' },
  ],
  precios:{ medida:1.4, prisa:1.5, conocido:1.1, bolsa:[.6,1.3] }, // cuánto más pagan por algo hecho a su medida y por tenerlo rápido, y qué tan distinto es cada cliente
  agenda:[3,5,8,9,11,12,15,16,19,21,23,25],

  // ---- la maestra, solo la primera semana
  maestra:{
    hola:'I\'m Tere. I\'ve been fixing gadgets since before any of this existed. I\'ll be with you for a week, then it\'s your turn.',
    armar:'First, your machine. It\'s used, but good. Put it together calmly and read each step.',
    primera:'Print something small that fits on the bed many times. Keychains are good to start with.',
    noche:'The machine doesn\'t sleep. Before you go to bed, leave it something long.',
    falla:'Don\'t get mad at the machine. Look at the piece, check one thing at a time and then decide.',
    puesto:'Tomorrow is Wednesday market day. Bring different things: if you only have one, whoever doesn\'t want it walks away.',
    precio:'Watch what you earn per machine hour. That\'s where the money hides.',
    encargo:'Someone wrote to you about an order. Before giving a price, ask what they want it for.',
    repisa:'What you print goes on your shelf. Tap it to see your pieces and set prices.',
    salir:'There\'s no market today, but businesses are open. Tap your bike, pick one and bring a piece that suits them.',
    adios:'You know the basics now. I\'ll come by less, but I\'ll leave you a tip when I notice something.',
  },
  // ---- empresas del barrio. abre: 3 formas de empezar [texto, interés, respuesta]. preg: [pregunta, respuesta, dato]
  empresas:[
    { id:'cafe', n:'La Esquina Café', de:'Rosa, the owner', cara:'#b5533c', hora:[9,13], pieza:'logo', cant:40, tope:26, paga:0, muestra:['llavero'], dolor:'getting people to come back', abre:[['I see you always have a line. Do you give anything to your regulars?',22,'You know, I don\'t, and I\'d like them to come back.'],['I do 3D printing. What do you want me to make?',-4,'Well… I don\'t know. What do you do?'],['I\'ll leave my catalog, call me.',-10,'Sure, leave it over there.']], preg:[['How many regulars do you have?','About 40, I know them by name.','cant'],['How much do you usually spend on a small gift?','No more than 25 pesos per person.','tope'],['Do you want your logo on it?','Of course! Otherwise, what\'s the point?','pieza']], bien:'Everyone asks where I had them made!' },
    { id:'vet', n:'Huellitas Vet Clinic', de:'Dr. Iván', cara:'#2f9e76', hora:[10,18], pieza:'placa', cant:30, tope:30, paga:0, muestra:['llavero','patito'], dolor:'pets not getting lost', abre:[['Do the pets you see have a tag with a phone number?',22,'Half of them don\'t. Then they get lost and there\'s nobody to call.'],['Would you buy some keychains?',-6,'I don\'t sell keychains, I sell kibble.'],['I have the best prices in the area.',-4,'Prices for what?']], preg:[['How many new pets come in each month?','About 30.','cant'],['Would you give them away or sell them?','I\'d sell them at 60, if they cost me half that.','tope'],['What shape do you want?','A little bone, with room for the name.','pieza']], bien:'This week\'s batch is already gone. People are thrilled.' },
    { id:'gym', n:'Titán Gym', de:'Karla', cara:'#e2563a', hora:[8,20], pieza:'trofeo', cant:6, tope:190, paga:0, muestra:['robot','dado','calavera'], dolor:'rewarding members', abre:[['How do you reward people who finish your monthly challenge?',22,'With applause. It\'d be nice to give them something to take home.'],['I brought you some keychains.',2,'Hmm, suppliers already give me those.'],['Can I put up my flyer?',-8,'Ask at the front desk.']], preg:[['How many people do you reward?','The top six.','cant'],['How much did you pay for trophies?','The metal ones are 200 each.','tope'],['Something small or something showy?','Showy, for the photo.','pieza']], bien:'They\'re in every photo. Incredible!' },
    { id:'taq', n:'El Güero Taco Shop', de:'Don Güero', cara:'#e0a01c', hora:[12,20], pieza:'qr', cant:12, tope:68, paga:0, muestra:['celular'], dolor:'keeping the menu clean', abre:[['Do your paper menus last?',22,'Last? Every month I print new ones because they\'re covered in salsa.'],['Are you interested in 3D printing?',-4,'We only do tacos here, my friend.'],['Shall I make you a plastic taco for the entrance?',4,'Ha, that\'d be fun, but I\'m in no hurry.']], preg:[['How many tables do you have?','Twelve.','cant'],['Do you have a phone menu?','Yes, with a code, but I stuck it on with tape.','pieza'],['How much do you spend on menus?','About 800 a month.','tope']], bien:'Nobody asks me for the paper menu anymore.' },
    { id:'inmo', n:'Techo Real Estate', de:'Lic. Andrea', cara:'#2467e8', hora:[10,17], pieza:'logo', cant:60, tope:32, paga:12, muestra:['llavero'], dolor:'looking good when handing over homes', abre:[['When you hand over a home, what do you put the keys in?',22,'An envelope. Now that you mention it, it looks cheap.'],['I make super cheap keychains.',2,'I\'m not after the cheapest, I want it to look good.'],['Is the owner in?',-6,'I handle that. What do you need?']], preg:[['How many handovers a year?','About 60.','cant'],['Is there a budget for this?','Up to 30 per piece, if they look classy.','tope'],['How do you pay?','By invoice, 12 days after delivery.','paga']], cal:80, bien:'Clients post the photo with their keychain. Exactly what I wanted.' },
    { id:'hotel', n:'Hotel Jacarandas', de:'Mr. Olmos', cara:'#8a5bd0', hora:[11,18], pieza:'puerta', cant:24, tope:52, paga:12, muestra:['cactus','lampara','celular'], dolor:'replacing what gets lost', abre:[['Do your “Do not disturb” signs go missing?',22,'Every week. And my supplier has a minimum of 500.'],['I\'ll print whatever you want.',0,'They all say that.'],['I\'m here to offer you souvenirs.',4,'We already have a gift shop.']], preg:[['How many rooms is it?','Twenty-four.','cant'],['What does your supplier charge you?','About 50 each.','tope'],['Do you take long to pay?','Twelve days, that\'s how admin works.','paga']], cal:70, bien:'They look better than the old ones. And I didn\'t have to order 500.' },
    { id:'dulce', n:'La Piñata Candy Store', de:'Lupita', cara:'#ef2b83', hora:[10,19], pieza:'patito', cant:20, tope:34, paga:0, muestra:['patito','llavero','calavera'], dolor:'selling something the shop across the street doesn\'t have', abre:[['What do kids ask for that you don\'t have?',22,'Little toys that aren\'t the same as always.'],['Would you let me sell in here?',-6,'No, sweetie, I\'m the one who sells here.'],['Are you interested in buying in bulk?',8,'Depends on what and how much.']], preg:[['How many would you take to try?','About 20, and if they sell I\'ll order more.','cant'],['How much would you sell them for?','55, so 33 at most for me.','tope'],['Which animal do they like most?','The duck, always the duck.','pieza']], bien:'They sold out in a weekend. Got more?' },
    { id:'esc', n:'Benito Juárez School', de:'Principal Salas', cara:'#1fa35c', hora:[8,13], pieza:'logo', cant:90, tope:22, paga:15, muestra:['llavero','robot'], dolor:'a graduation keepsake', abre:[['Do you have this year\'s graduation keepsake yet?',22,'Not yet, and parents are already asking.'],['I\'d like to teach a 3D class.',4,'Sounds good, but there\'s no budget right now.'],['I sell a bit of everything.',-8,'Selling isn\'t allowed in here.']], preg:[['How many students are graduating?','Ninety.','cant'],['How much do parents chip in?','About 22 pesos per child.','tope'],['When would you pay?','Fifteen days after delivery.','paga']], bien:'Some parents cried. I\'m counting on you for next year.' },
  ],
  // ---- lo que es de aquí, explicado para quien juega desde otro país. Todo lo local va junto, por si hay otra ciudad ----
  pais:{
    dinero:'Money in this game is Mexican pesos. $100 is about 5 or 6 US dollars, and a simple street meal costs between $50 and $100.',
    voces:{ // salen una sola vez, el primer día que aparecen, y se quedan en la lista de palabras
      tianguis:['Street market', 'A market set up in the street on certain days of the week. In Mexico it\'s called a tianguis. Everyone pays for their spot, sets up their stall and packs it away in the afternoon.'],
      bazar:['Bazaar', 'A smaller, more curated market where designers and craftspeople sell what they make.'],
      iman:['Axolotl', 'A little water animal with feathery gills. It lives in the canals of Xochimilco, in Mexico City, and people are very fond of it.'],
      alebrije:['Alebrije', 'A fantastic animal in very bright colors, a mix of several. It\'s a Mexican craft made of papier-mâché or wood.'],
      pinata:['Seven-point piñata', 'A colorful star full of candy that is hung up and broken with a stick at December parties.'],
      calavera:['Skull', 'On the Day of the Dead it isn\'t scary: it\'s a cheerful decoration to remember those who are gone.'],
      escuela:['School fair', 'In Mexico it\'s called a kermés: a school party with games, food and stalls to raise money.'],
      silla:['Diner', 'In Mexico it\'s called a fonda: a small, cheap restaurant with home-style food.'],
    },
    comida:['A tamal is filled corn dough, steamed. A torta is a big sandwich on white bread.', 'Corn on the cob comes with cream, cheese and chili. Guisado is the taco\'s filling, freshly cooked.', 'Atole is a hot, thick corn drink. A quesadilla is a folded tortilla, almost always with cheese.'],
    fechas:{
      patrias:'Mexico celebrates its independence on the night of September 15, with flags, music and food.',
      muertos:'On November 1 and 2, families set up an altar with flowers, food and photos to welcome their dead. It\'s a celebration, not a sad day.',
      reyes:'On the night of January 5, the Three Wise Men bring toys to the children.',
      cuesta:'In Mexico, January is called “the January slope”, because everything was already spent on the holidays.',
      nino:'In Mexico, children are celebrated on April 30, at home and at school.',
      madres:'In Mexico it\'s always May 10, whatever day of the week it falls on.',
    },
  },

  // ---- palabras del oficio, para quien nunca ha impreso ----
  palabras:[
    ['Filament','The plastic thread the printer uses. It comes in rolls and is sold by the kilo.'],
    ['PLA','The easiest filament. Good for almost everything, but it softens inside a car in the sun.'],
    ['PETG','Takes more heat and knocks than PLA. It strings more and looks a bit rougher.'],
    ['TPU','Flexible filament, like rubber. Prints slowly.'],
    ['Bed','The plate the piece sticks to while printing. It has to be clean.'],
    ['Nozzle','The hot tip where melted plastic comes out. It can clog with use.'],
    ['Layer','The piece is built floor by floor. Thin layers look better and take longer.'],
    ['Infill','The grid inside. Almost no piece is solid, to save plastic.'],
    ['Walls','The loops that form the edge. They add the most strength.'],
    ['Supports','Props that hold up whatever hangs in the air. They\'re removed and thrown away afterwards.'],
    ['Purge','The plastic thrown away when changing colors. It\'s almost the same for one piece as for many.'],
    ['Finish','How good the piece looks, from 0 to 100. People pay more for a good finish.'],
    ['License','Permission from whoever designed the file. Some let you sell the piece and others don\'t.'],
    ['Installment','What you pay every Sunday for the printer you owe. Miss two Sundays in a row and they take it.'],
  ],
  // ---- consejos: salen según lo que pasa en el taller. {x} se llena con el dato
  consejos:{
    temporada:['{x} is almost here. Find out what sells around then and start printing now.', 'fechas', 'See the dates'],
    linea:['What everyone in the neighborhood already has is new in another city. You can open an online store without paying rent.', 'linea', 'See the online store'],
    paquetes:['You have {x} to ship. If you miss the deadline, it\'s canceled and your rating drops.', 'linea', 'Ship packages'],
    local:['Your room is getting small and you owe nothing. A shop fits six printers and people walk in to buy. It also means paying rent.', 'local', 'See the shop'],
    ayuda:['Nobody minds the counter while you print. Someone part-time can collect pieces and sell for you.', 'local', 'Find a helper'],
    ensena:['You learned how to fix “{x}”. Teach it to your helper and they\'ll fix it without waiting for you.', 'local', 'Teach them'],
    fila:['While a printer is busy, you can queue up the next piece. It starts by itself as soon as you collect.', 'cuarto', 'Got it'],
    faltaPago:['You\'re {x} short for Sunday\'s payments. See what you can deliver or sell before then.', 'vender', 'See where to sell'],
    vence:['The order for {x} is due tomorrow and isn\'t complete yet.', 'mensajes', 'See the order'],
    resurte:['{x} wants to order again. Answer before they look for someone else.', 'mensajes', 'Answer'],
    pocoRollo:['You\'re low on filament: {x} g in total. Don\'t let it run out mid-piece.', 'tienda', 'Go to the store'],
    cama:['You\'ve done several prints without cleaning the bed. Finger grease makes the first layer peel off.', 'cuidar', 'Look after the printer'],
    boquilla:['The nozzle has worked a lot. Clean it inside before it clogs in the middle of the night.', 'cuidar', 'Look after the printer'],
    humedo:['One of your rolls has been open for days. Dry it before a long piece: on the bed it takes 12 hours.', 'tienda', 'See my rolls'],
    calle:['There\'s no market on weekdays, but businesses are open. Bring a well-made piece and go knock on doors.', 'barrio', 'See the neighborhood'],
    volver:['{x} asked for time to think. You can go back today, and they remember you.', 'barrio', 'Go to the neighborhood'],
    vecinos:['You have pieces sitting on the shelf. Post them to the neighbors and tomorrow you\'ll know if anyone wanted them.', 'piezas', 'See my pieces'],
    moda:['This week everyone wants “{x}”. Trends are short: print a few, not twenty.', 'catalogo', 'Browse files'],
    harto:['Almost everyone nearby already has “{x}”. Switch pieces for a few days and it\'ll sell again.', 'catalogo', 'Find another piece'],
    variedad:['Tomorrow is the {x} and you have few models. With three or four different ones more people stop.', 'catalogo', 'Browse files'],
    lluvia:['Tomorrow is the {x} and rain is expected. Get a cheap spot, or sell some other way.', 'vender', 'See where to sell'],
    barato:['At your price, each “{x}” earns you almost nothing. Raise it or print something else.', 'piezas', 'Change the price'],
    bazar:['There\'s a design bazaar on Friday. They pay more, but won\'t even look at ugly pieces. Print with fine layers.', 'catalogo', 'Browse files'],
    otra:['You can afford another printer now. It\'s worth it if yours can\'t keep up, not before.', 'tienda', 'See the store'],
    color:['You can afford the Colibrí Color now. Multicolor pieces are worth more, but every change uses material.', 'tienda', 'See the store'],
    abono:['You\'re comfortable this week. An extra payment cuts your debt and lets you sleep better.', 'cuentas', 'See my accounts'],
    respaldo:['Your game only lives in this browser. Copy your code and save it in a chat with yourself, in case you change phones.', 'respaldo', 'Save my game'],
    g1:['Fill the bed when you go to sleep. Those are machine hours that cost you no time.'],
    g2:['Let the bed cool before removing the piece. It comes off by itself and you don\'t mark it.'],
    g3:['If something fails, change one thing and try again. If you change three, you won\'t know which it was.'],
    g4:['More walls add more strength than more infill, and they almost always use less.'],
    g5:['Watch the first minutes of every print. Almost everything that goes wrong starts in the first layer.'],
    g6:['Always carry a piece in your bag. The best customer shows up in the tortilla line.'],
    g7:['Ask what they want it for before giving a price. Sometimes they need something cheaper, and sometimes something better.'],
    g8:['Keep ugly pieces for showing sizes. As samples of your work, only bring the good ones.'],
    g9:['When someone says it\'s expensive, ask compared to what. That\'s how you learn what matters to them.'],
    g10:['One returning customer is worth more than ten who ask. Meet the date even if you earn little.'],
  },
  // ---- imprevistos: dos caminos y cada uno cuesta algo
  eventos:{
    apagon:{ n:'The power went out', x:'The neighborhood lost power and it\'ll take a while. Your neighbor will lend you a generator for $90.', a:'Pay for the generator', b:'Wait four hours' },
    oferta:{ n:'Filament clearance', x:'A store is closing and selling good-brand PLA rolls for $250. No exchanges.', a:'Buy one', b:'Let it go' },
    rival:{ n:'Someone copied your stall', x:'Someone put out keychains just like yours, cheaper, two stalls away.', a:'Cut my keychain price 20%', b:'Keep the price and improve the finish' },
    video:{ n:'Someone wants to film you', x:'A young woman makes videos about neighborhood businesses. She wants a free piece and an hour of your time.', a:'Give her a piece', b:'Say no' },
    apren:{ n:'A neighbor wants to learn', x:'Leo, 16, asks to see how you work. He\'d help you clean and check your machine.', a:'Teach him for two hours', b:'I can\'t right now' },
    casa:{ n:'The water heater broke', x:'It needs fixing at home. It costs $280, or you can repair it yourself in four hours.', a:'Pay $280', b:'Fix it myself' },
    ruido:{ n:'The neighbor can\'t sleep', x:'Doña Chela says your printer rattles against her wall all night.', a:'Move it and add a pad, one hour', b:'Tell her it\'s barely audible' },
    cumple:{ n:'A last-minute party', x:'A mom needs eight small gifts for this afternoon. She pays 80% of their price, in cash.', a:'Sell her eight pieces', b:'Save them for the market' },
    ventila:{ n:'The printer\'s fan is rattling', x:'It\'s a small part. A replacement costs $140, or you can patiently clean and grease it.', a:'Buy the part', b:'Repair it, three hours' },
    curso:{ n:'The library invites you', x:'They want you to teach a group of teens to print. It\'s one afternoon and they give you $200 for the trip.', a:'Go and give the talk', b:'Thank them and stay at work' },
    kermes:{ n:'Church fair', x:'They invite you to donate five pieces for the raffle. Lots of people will be there.', a:'Donate five pieces', b:'Not this time' },
  },
  // ---- metas: algunas dejan algo en tu cuarto
  // ---- reto de la semana: se elige uno el lunes. fin = se revisa al cerrar el domingo
  retos:{
    fino:{ n:'Fine hands', x:'Sell 10 pieces with a very good finish.', meta:10, u:'pieces', da:'fama', tip:'Thin layers, clean bed and dry roll. It takes longer: set aside machine hours.' },
    surtido:{ n:'A bit of everything', x:'Sell 6 different models.', meta:6, u:'modelos', da:'rollo', tip:'What you\'ve already printed many times doesn\'t count twice. You need variety.' },
    sinrollo:{ n:'With what you have', x:'Sell $700 worth without buying a single roll.', meta:700, u:'pesos', da:'rollo', fin:true, tip:'Choose light pieces that earn more per gram.' },
    limpio:{ n:'Nothing in the trash', x:'Finish 8 prints and throw away less than 40 g.', meta:8, u:'prints', da:'dinero', fin:true, tip:'Check and look after the printer before every night.' },
    puertas:{ n:'Knock on three doors', x:'Visit 3 neighborhood businesses.', meta:3, u:'visitas', da:'fama', tip:'Check when each one opens and bring the right sample.' },
    caro:{ n:'Worth what it\'s worth', x:'Sell 12 pieces at least 15% above their normal price.', meta:12, u:'pieces', da:'dinero', tip:'Trending or seasonal items help, with a good finish.' },
    horas:{ n:'No rest', x:'Log 70 printing hours.', meta:70, u:'hours', da:'rollo', tip:'Nights count. Leave a big bed running before you sleep.' },
    palabra:{ n:'A promise is a promise', x:'Deliver 2 orders well.', meta:2, u:'encargos', da:'fama', tip:'Ask before charging, and don\'t accept more than you can fit.' },
  },
  premios:{ fama:'More reputation in the neighborhood', rollo:'A 1 kg roll of PLA', dinero:'$180' },
  metas:[
    { k:'retos', n:'I\'m in', x:'Complete five weekly challenges.' },
    { k:'primera', n:'Your first print', x:'Finish a print and keep it.' }, { k:'causa', n:'Good eye', x:'Find the cause of a failure.', deco:'cartel', da:'A poster for your wall' },
    { k:'variado', n:'Well-stocked shelf', x:'Have six different models for sale.' }, { k:'puesto', n:'A good market day', x:'Sell $600 in a single day at the stall.', deco:'luces', da:'A string of lights' },
    { k:'cumple', n:'Word of honor', x:'Deliver five orders well.' }, { k:'fijo', n:'Trusted by a client', x:'Get your first regular client.', deco:'planta', da:'A plant' },
    { k:'mes', n:'A full month', x:'Go four weeks without losing your printer.', deco:'diploma', da:'A diploma on the wall' }, { k:'libre', n:'Debt free', x:'Finish paying off your printer.', deco:'trofeo', da:'A trophy' },
    { k:'dos', n:'Double shift', x:'Have two printers.' }, { k:'casos', n:'Detective', x:'Discover six different failures.' }, { k:'fama', n:'Everyone knows you', x:'Reach a four-and-a-half-star reputation.', deco:'alfombra', da:'A new rug' },
    { k:'temp', n:'In time for the party', x:'Sell 15 pieces that are in season.' }, { k:'linea', n:'From here to another city', x:'Get paid for your first online sale.' }, { k:'estrellas', n:'Five stars', x:'Reach a 4.5 online rating.' },
    { k:'local', n:'Shutter up', x:'Rent your own shop.' }, { k:'equipo', n:'Not alone anymore', x:'Teach your helper three failures.' }, { k:'seis', n:'Full workshop', x:'Have six printers running at once.' },
    { k:'propio', n:'It\'s yours', x:'Buy the shop you work in.' }, { k:'fiel', n:'Old friends', x:'Deliver six orders to the same business.' },
    { k:'colores', n:'Full color', x:'Sell a multicolor piece.' }, { k:'cinco', n:'Client list', x:'Have four businesses as regular clients.' }, { k:'sabio', n:'Full notebook', x:'Collect 24 notes.' }, { k:'ahorro', n:'A cushion', x:'Save $15,000 without owing anything.' },
  ],
  mini:{ tope:60, min:60, porPieza:1.5 },
};
D.pieza = id => D.piezas[id] || D.refs[id];
if (typeof module !== 'undefined') module.exports = D; else self.DATOS = D;
}
