// Contenido y números del simulador. Precios en pesos, tiempo en minutos, material en gramos.
{
const D = {
  casa:670, sube:[40, 28, 400], /* la vida se encarece: cuánto, cada cuántos días y hasta cuánto */ abono:400, deuda:3500, inicio:1700, dormir:7 * 60, tope:23 * 60,
  dias:['segunda','terça','quarta','quinta','sexta','sábado','domingo'],

  // ---- materiales: temp recomendada, calor = °C a los que se ablanda (aprox.)
  mats:{
    pla:{ n:'PLA', kg:400, t:[190,220,230], calor:55, res:1, hum:1, txt:'Fácil e bonito. Amolece com o calor de um carro no sol.' },
    petg:{ n:'PETG', kg:420, t:[230,245,260], calor:70, res:1, hum:1.35, txt:'Aguenta mais calor, água e pancadas. Solta mais fios e pega umidade mais rápido.' },
    tpu:{ n:'TPU', kg:560, t:[215,230,245], calor:60, res:.8, hum:1.6, txt:'Flexível como borracha. Pede para ir devagar e estar bem seco.' },
  },
  colores:[['Rosa','#ef2b83'],['Azul','#2467e8'],['Verde','#1fa35c'],['Laranja','#ff7a1c'],['Branco','#f3f1ea'],['Preto','#2a2a30']],

  // ---- catálogo de archivos. g y h con el perfil normal. ref = lo que la gente suele pagar. lic: libre, personal, socio
  depie:['patito', 'dragon', 'cactus', 'robot', 'heroe', 'dado', 'barco', 'lampara', 'calavera', 'trofeo', 'pulpo', 'trompo', 'calabaza', 'esfera', 'rosa', 'lapicero', 'florero', 'alebrije', 'maqueta', 'cajita', 'pata', 'jardin', 'alfil'], // se imprimen siempre de pie: no se elige posición
  piezas:{
    llavero:{ n:'Chaveiro de estrela', g:6, h:.4, cabe:12, ref:25, tag:'chico', gusto:1.15, det:.3, lic:'libre', cal:4.7, op:812, txt:'Sai rápido e enche a mesa.' },
    clip:{ n:'Clipe para cabos', g:4, h:.3, cabe:16, ref:15, tag:'hogar', gusto:.75, det:.2, lic:'libre', cal:4.8, op:1204, txt:'Pequeno e útil. Vende melhor em quantidade.' },
    celular:{ n:'Suporte de celular', g:30, h:1.6, cabe:4, ref:65, tag:'hogar', gusto:1.05, det:.2, lic:'libre', cal:4.9, op:2310, txt:'Todo mundo tem um celular para apoiar em algum lugar.' },
    patito:{ n:'Patinho', g:22, h:1.5, cabe:6, ref:48, tag:'juguete', gusto:.95, det:.5, lic:'libre', cal:4.6, op:655, txt:'Simpático e sem partes difíceis.' },
    dragon:{ n:'Dragão articulado', g:101, h:8.5, cabe:1, ref:75, tag:'juguete', gusto:1.5, det:.6, lic:'libre', cal:4.9, op:9840, txt:'O que todo mundo pede. Olhe bem quanto gasta e quanto demora.' },
    cactus:{ n:'Vaso de cacto', g:48, h:3.2, cabe:2, ref:95, tag:'hogar', gusto:.8, det:.4, lic:'libre', cal:4.5, op:430, txt:'Decora e quase não pesa.' },
    robot:{ n:'Robô de coleção', g:40, h:3, cabe:3, ref:115, tag:'juguete', gusto:1.2, det:.8, sop:true, lic:'socio', cuota:120, cal:4.8, op:1530, txt:'Leva suportes nos braços. O autor permite vender se você pagar a assinatura dele.' },
    heroe:{ n:'Herói de filme', g:45, h:3.6, cabe:2, ref:120, tag:'juguete', gusto:1.5, det:.9, sop:true, lic:'personal', cal:5, op:7120, txt:'Lindo, e com a melhor avaliação.' },
    dado:{ n:'Dado gigante', g:35, h:2.3, cabe:4, ref:45, tag:'juguete', gusto:.5, det:.2, lic:'libre', cal:4.1, op:96, txt:'Fácil de imprimir. Pouca gente compra.' },
    barco:{ n:'Barquinho de teste', g:13, h:.8, cabe:6, ref:18, tag:'chico', gusto:.3, det:.6, lic:'libre', cal:4.9, op:15300, txt:'O mais impresso do mundo, para calibrar. Isso não quer dizer que venda.' },
    lampara:{ n:'Luminária de mesa', g:120, h:9, cabe:1, ref:290, tag:'hogar', gusto:.45, det:.5, sop:true, lic:'libre', cal:4.4, op:212, txt:'Peça cara e lenta. Vende pouco, mas rende bem.' },
    calavera:{ n:'Caveirinha', g:18, h:1.4, cabe:6, ref:55, tag:'chico', gusto:.95, det:.7, lic:'libre', cal:4.3, op:288, malo:true, txt:'Nos ajustes técnicos abre com o perfil do autor, que vem muito quente. Várias avaliações falam de fios.' },
    pulpo:{ n:'Polvo de braços móveis', g:38, h:3.1, cabe:2, ref:70, tag:'juguete', gusto:1.25, det:.5, lic:'libre', cal:4.8, op:5210, txt:'Sai montado da mesa, com os braços já soltos.' },
    girador:{ n:'Fidget spinner', g:16, h:1.1, cabe:6, ref:38, tag:'chico', gusto:1, det:.3, lic:'libre', cal:4.4, op:1870, txt:'Para mãos inquietas. Crianças e adultos compram.' },
    iman:{ n:'Ímã de axolote', g:9, h:.6, cabe:9, ref:32, tag:'chico', gusto:1.05, det:.5, lic:'libre', cal:4.7, op:960, txt:'Plano, rápido e bem daqui.' },
    lapicero:{ n:'Porta-lápis', g:62, h:4.1, cabe:2, ref:105, tag:'hogar', gusto:.85, det:.2, lic:'libre', cal:4.5, op:740, txt:'Útil em casa e no escritório. Poucas partes difíceis.' },
    florero:{ n:'Vaso torcido', g:54, h:3, cabe:2, ref:110, tag:'hogar', gusto:.9, det:.5, lic:'libre', cal:4.7, op:1330, txt:'Parece de loja cara. Para flores secas: com água pode pingar entre as camadas.' },
    alebrije:{ n:'Alebrije', g:58, h:4.8, cabe:1, ref:165, tag:'juguete', gusto:1.05, det:.9, sop:true, lic:'socio', cuota:150, cal:4.9, op:690, txt:'Leva suportes e fica muito melhor em várias cores. A autora vende a assinatura.' },
    trompo:{ n:'Pião', g:24, h:1.7, cabe:4, ref:48, tag:'juguete', gusto:.9, det:.3, lic:'libre', cal:4.6, op:980, txt:'Daqueles de antigamente, com ponta redonda para rodar em qualquer piso.' },
    calabaza:{ n:'Abóbora com rosto', g:45, h:3.2, cabe:2, ref:85, tag:'hogar', gusto:1, det:.4, lic:'libre', cal:4.7, op:2640, temp:'muertos', txt:'Cabe uma vela de pilha. Vende em outubro e quase nunca mais.' },
    pinata:{ n:'Pinhata de sete pontas', g:30, h:2.5, cabe:3, ref:65, tag:'chico', gusto:1, det:.6, lic:'libre', cal:4.8, op:720, temp:'navidad', txt:'Para pendurar. Com várias cores parece as de verdade.' },
    esfera:{ n:'Bola para a árvore', g:15, h:1.3, cabe:6, ref:42, tag:'chico', gusto:1, det:.5, lic:'libre', cal:4.7, op:3150, temp:'navidad', txt:'Oca e leve. Ninguém procura em janeiro.' },
    rosa:{ n:'Rosa que não murcha', g:20, h:1.8, cabe:4, ref:70, tag:'hogar', gusto:1, det:.8, lic:'libre', cal:4.8, op:4020, temp:'amor', txt:'Pétalas finas: dá para notar muito se a camada for grossa.' },
    marco:{ n:'Porta-retrato', g:36, h:2.3, cabe:2, ref:85, tag:'hogar', gusto:.8, det:.5, lic:'libre', cal:4.5, op:1110, txt:'Presente certeiro. A foto é por conta de quem compra.' },
  },
  // piezas de encargo
  refs:{
    coche:{ n:'Suporte de celular para carro', g:34, h:2.2, cabe:3, det:.2 }, gancho:{ n:'Gancho para bicicleta', g:52, h:3.4, cabe:2, det:.1, carga:true },
    tapa:{ n:'Tampa de controle remoto', g:9, h:.7, cabe:6, det:.4 }, engrane:{ n:'Engrenagem de persiana', g:12, h:1, cabe:6, det:.5, carga:true },
    manguera:{ n:'Abraçadeira de mangueira', g:14, h:1, cabe:6, det:.1, carga:true }, funda:{ n:'Batente de borracha para porta', g:24, h:2.4, cabe:4, det:.1 },
    logo:{ n:'Chaveiro com logo', g:7, h:.45, cabe:12, det:.4 }, placa:{ n:'Plaquinha para pet', g:5, h:.35, cabe:14, det:.4 }, qr:{ n:'Porta-código QR', g:24, h:1.5, cabe:4, det:.3 },
    trofeo:{ n:'Troféu', g:58, h:4, cabe:2, det:.5 }, puerta:{ n:'Aviso de porta', g:16, h:.9, cabe:4, det:.3 },
    escuela:{ n:'Chaveiro da escola', g:6, h:.4, cabe:12, det:.3, base:'llavero' }, perilla:{ n:'Botão de ventilador', g:11, h:.9, cabe:6, det:.3 },
    corazon:{ n:'Lembrancinha de casamento', g:7, h:.45, cabe:12, det:.5 }, maqueta:{ n:'Maquete de casa', g:90, h:6.5, cabe:1, det:.7 }, cajita:{ n:'Caixa para circuito', g:38, h:2.6, cabe:2, det:.4 }, letra:{ n:'Letra para fachada', g:40, h:2.4, cabe:2, det:.2 },
    pata:{ n:'Pé para cadeira', g:8, h:.8, cabe:8, det:.1 }, hebilla:{ n:'Fivela de mochila', g:6, h:.5, cabe:8, det:.3, carga:true }, jardin:{ n:'Vaso para varanda', g:60, h:3.8, cabe:1, det:.2 }, alfil:{ n:'Peça de xadrez', g:12, h:.9, cabe:8, det:.5 }, antifaz:{ n:'Máscara', g:20, h:1.4, cabe:3, det:.4 },
  },
  // tamaño real: milímetros por unidad del modelo, sacado de su peso con el laminador
  mm:{ llavero:28.6, dragon:100, dado:36.5, pulpo:76.4, florero:60.6, pinata:63.6, coche:47.6, manguera:46.2, qr:36, perilla:27, letra:41.8, alfil:31.5, clip:26.4, cactus:45.1, barco:36.5, girador:44.9, alebrije:72, esfera:25.9, gancho:79.5, funda:55.3, trofeo:57.9, corazon:29.9, pata:23.8, antifaz:72.3, celular:46.3, robot:48, lampara:62, iman:49.1, trompo:36.6, rosa:44, tapa:43.1, logo:26.8, puerta:47.6, maqueta:77, hebilla:25.3, patito:38.5, heroe:46.2, calavera:30.7, lapicero:55.4, calabaza:50.5, marco:63.5, engrane:28.3, placa:31, escuela:28.6, cajita:45.1, jardin:62.2 },
  // con cara plana arriba: ahí el planchado sí luce
  planas:['llavero','qr','letra','placa','logo','puerta','tapa','corazon','cajita','maqueta','hebilla','escuela','perilla','engrane','marco','pata'],
  patrones:{ cuadricula:['Grade', 'O de sempre. Rápido e firme.'], giroide:['Giroide', 'Ondas que aguentam igual por todos os lados. Demora um pouco mais.'], adaptable:['Adaptável', 'Mais fechado perto das paredes e aberto no meio. Gasta menos e aguenta um pouco menos.'] },
  // las pruebas del banco de calibración: minutos, gramos y cómo se leen
  pruebas:{
  temp:{ n:'Torre de temperatura', m:45, g:16, x:'Sete andares, cada um 5 °C mais frio que o de baixo. Procura-se o andar mais limpo.', ver:'Os fios entre as colunas e a ponte caída são de calor demais. As rachaduras e a face áspera, de calor de menos.', q:'Qual andar ficou melhor?' },
  vol:{ n:'Velocidade volumétrica', m:25, g:12, x:'Uma parede que imprime cada vez mais rápido. Procura-se a altura em que o bico já não consegue derreter.', ver:'Embaixo a parede brilha por igual. Suba a linha até onde começa a ficar opaca, com buracos.', q:'Onde começa a falhar?' },
  pa:{ n:'Avanço de pressão', m:10, g:3, x:'Nove linhas que vão devagar, rápido e devagar. Procura-se a mais uniforme.', ver:'Se a linha engorda ao frear, falta avanço. Se afina ao frear, sobra.', q:'Qual é a linha mais uniforme?' },
  flujo:{ n:'Fluxo', m:20, g:9, x:'Nove quadradinhos, cada um com um pouco mais ou menos de plástico. Procura-se a face mais lisa.', ver:'Se aparecem frestas entre as linhas, falta plástico. Se há calombos e rebarbas, sobra.', q:'Qual tem a face mais lisa?' } },
  opin:{
    trompo:['Roda certinho.','A ponta com mais paredes dura mais.'], calabaza:['Com PLA laranja nem precisa pintar.','Cheguei tarde: em novembro ninguém mais quis.'], pinata:['Com quatro cores fica igual de verdade.','As pontas saem melhor com camada fina.'], esfera:['Cabem seis na mesa.','Comece em novembro, em dezembro já não dá tempo.'], rosa:['Linda com camada de 0.12.','Com umidade enche de fios.'], marco:['Deitado não precisa de suportes.'],
    llavero:['Saíram 12 de primeira.','Em 0.28 demora menos e nem se nota.'], clip:['Coloquei 16 e ficou perfeito.','Melhor em PETG se você dobra muito.'], celular:['Uso todo dia.','Aguenta até tablet.'], patito:['Minha filha adorou.','Com camada fina fica melhor.'],
    dragon:['Mexe que é uma maravilha.','Demorou a noite toda, e levou 100 gramas.'], cactus:['Parece caríssimo.'], robot:['Sem suportes os braços caem.','Vale a assinatura.'], heroe:['Idêntico!','Atenção: é só para uso pessoal.'], dado:['Cumpre.'], barco:['Bom modelo para testar ajustes.'], lampara:['Com suportes de árvore limpa fácil.','Nove horas, mas vale a pena.'], calavera:['A minha saiu cheia de fios.','Baixei 15 graus e ficou limpa.'], pulpo:['Sai se mexendo, parece mágica.','Não puxe antes de esfriar.'], girador:['Gira quase um minuto.'], iman:['Colei o ímã com uma gota de cola.'], lapicero:['Está há anos na minha mesa.'], florero:['Com água pingou. Com flores secas, lindo.'], alebrije:['Em quatro cores é outra coisa.','Tire os suportes com calma.'],
  },

  // ---- ajustes
  perfiles:{ rapido:{ n:'Rápido', capa:.28, vel:1.24, par:2, rel:15 }, normal:{ n:'Normal', capa:.2, vel:1, par:2, rel:15 }, fino:{ n:'Fino', capa:.12, vel:1, par:2, rel:15 }, fuerte:{ n:'Resistente', capa:.2, vel:1, par:4, rel:40 } },
  capas:[.08,.12,.16,.2,.24,.28], vels:[[.5,'Silencioso'],[1,'Normal'],[1.24,'Esportivo'],[1.66,'Máximo']],

  // ---- tienda
  tienda:{
    alcohol:{ n:'Álcool isopropílico', p:60, u:8, txt:'Limpa a gordura da mesa. Dá para 8 limpezas.' },
    boquilla:{ n:'Bico novo', p:90, u:1, txt:'Para quando o velho já não desentope.' },
    caja:{ n:'Caixa hermética com sílica', p:180, solo:true, txt:'Seus rolos guardados quase não pegam umidade.' },
    secador:{ n:'Secador de filamento', p:850, solo:true, txt:'Seca um rolo em 8 horas sem ocupar a impressora.' },
    lona:{ n:'Lona para a barraca', p:220, solo:true, txt:'Se chover, sua barraca não fica vazia.' },
    multi:{ n:'Colibrí Color', p:11000, txt:'Mesa de 25 cm e troca de cor sozinha. Cabe quase o dobro. Para imprimir em cores você precisa de rolos de duas cores ou mais.' },
    cab:{ n:'Colibrí Quinteto', p:30000, txt:'Cinco cabeçotes, um por cor. Quase não joga material fora ao trocar e vai um quarto mais rápido. Aqui uma única peça colorida já dá lucro.' },
    luz:{ n:'Instalação elétrica da loja', p:1800, solo:true, local:true, txt:'Um circuito só para as máquinas. Com quatro ou mais imprimindo ao mesmo tempo, a instalação velha desarma.' },
    marca:{ n:'Registrar sua marca', p:4500, solo:true, meta:'fijo', txt:'Logotipo, etiquetas e registro. Os negócios recebem você com mais confiança e pechincham menos.' },
    escaner:{ n:'Scanner 3D', p:9500, solo:true, meta:'cumple', txt:'Copia a forma de uma peça quebrada em minutos. Pelo que é feito sob medida pagam um quinto a mais.' },
    moto:{ n:'Moto de entrega usada', p:18000, solo:true, meta:'local', txt:'Visitar negócios, entregar e levar pacotes toma metade do tempo.' },
    impresora:{ n:'Outra Colibrí Mini usada', p:3500, txt:'O dobro de horas de máquina, e o dobro de coisas para revisar.' },
  },

  // ---- el año: qué se busca en cada fecha. de y a = [mes, día]; sube = cuántas veces más se busca justo antes
  empieza:[2026, 8, 7], // el día 1 es lunes 7 de septiembre
  temporadas:[
    { id:'patrias', n:'Festas da Independência', de:[9,8], a:[9,15], fin:'15 de setembro', gente:1.08, sube:{ trompo:2, cactus:1.5, iman:1.4 }, x:'Dá vontade de brinquedos de antigamente e de tudo que parece mexicano.' },
    { id:'muertos', n:'Dia dos Mortos', de:[10,14], a:[11,2], fin:'2 de novembro', gente:1.18, sube:{ calavera:2.4, calabaza:2.6, alebrije:1.7, lampara:1.3 }, x:'Altares, fantasias e enfeites. Caveiras e abóboras se vendem sozinhas até 2 de novembro.' },
    { id:'navidad', n:'Natal', de:[11,28], a:[12,24], fin:'24 de dezembro', gente:1.35, sube:{ esfera:2.8, pinata:2.5, lampara:1.5, marco:1.5, alebrije:1.4, florero:1.4, robot:1.3 }, x:'A melhor época do ano. Enfeites primeiro e presentes na última semana.' },
    { id:'reyes', n:'Dia de Reis', de:[12,27], a:[1,5], fin:'a noite de 5 de janeiro', gente:1.25, sube:{ dragon:1.6, robot:2, pulpo:1.8, girador:1.6, trompo:1.8, patito:1.5 }, x:'Brinquedos, brinquedos e brinquedos. Compram até a última noite.' },
    { id:'cuesta', n:'O aperto de janeiro', de:[1,8], a:[1,31], fin:'o fim de janeiro', gente:.78, paga:.9, sube:{}, x:'Todo mundo gastou em dezembro. Passa menos gente e pechincham mais. Guarde dinheiro para estas semanas.' },
    { id:'amor', n:'14 de fevereiro', de:[2,3], a:[2,14], fin:'14 de fevereiro', gente:1.15, sube:{ rosa:3, llavero:1.6, marco:1.5, lampara:1.4 }, x:'Lembranças para dar de presente. O que leva nome ou vem em par vale mais.' },
    { id:'nino', n:'Dia das Crianças', de:[4,20], a:[4,30], fin:'30 de abril', gente:1.2, sube:{ dragon:1.6, pulpo:1.9, girador:1.7, robot:1.8, trompo:1.8, patito:1.6 }, x:'Escolas e famílias procuram presentinhos em quantidade.' },
    { id:'madres', n:'Dia das Mães', de:[5,1], a:[5,10], fin:'10 de maio', gente:1.2, sube:{ marco:2.3, florero:2.2, rosa:2, cactus:1.8, lampara:1.6 }, x:'Dão algo bonito para a casa, e reparam no acabamento.' },
    { id:'clases', n:'Volta às aulas', de:[8,17], a:[8,31], fin:'o fim de agosto', gente:1.1, sube:{ lapicero:2.4, llavero:1.7, clip:1.6, girador:1.4 }, x:'Coisas para a mochila e a escrivaninha.' },
  ],
  // ---- tienda en línea, con nombre inventado
  linea:{ n:'Vitrine', max:6, por:.15, fijo:25, desde:299, paqs:[1, 3, 5, 10], plazo:2, sobre:[7, .1], caja:[19, .012], vuelve:45, tarda:5, cansa:22 },

  // ---- tu propio local: más espacio, un mostrador y alguien que te ayude
  local:{ compra:60000, renta:900, entra:4500, cuarto:3, cupo:6, L:{ id:'loc', n:'Sua loja', paga:1.08, gusta:{ hogar:1.1, juguete:1.1, chico:.9 } } },
  turno:[10, 18],
  ayudantes:{
    nayeli:{ n:'Nayeli', cara:'#8a5bd0', sueldo:1150, m:25, error:.03, txt:'Estuda design. Vai devagar, mas deixa tudo limpo e quase nunca quebra uma peça.' },
    tono:{ n:'Toño', cara:'#1fa35c', sueldo:750, m:12, error:.12, txt:'Vizinho, muito rápido e cobra menos. Esquece de não encostar os dedos na mesa.' },
  },

  // ---- el día de venta: tres ratos, cada uno con otra gente
  tramos:[
    { n:'Manhã', x:'Estão fazendo compras e procuram coisas úteis', gusta:{ hogar:1.45, juguete:.75, chico:.85 }, paga:1 },
    { n:'Meio-dia', x:'Chegam famílias com crianças', gusta:{ hogar:.8, juguete:1.4, chico:1.05 }, paga:1.04 },
    { n:'Tarde', x:'Ficam os que procuram pechinchas e lembrancinhas', gusta:{ hogar:.8, juguete:.85, chico:1.45 }, paga:.93 } ],
  // Situaciones del puesto. {p} es la pieza y {x} su precio. p = qué tan seguro sale bien ('q': depende del acabado).
  // vende:[cuántas, por cuánto del precio], gente: cambia cuánta gente falta por pasar, pierde: piezas, voz: llamadas que recuperas
  momentos:[
    { id:'rompe', h:'“E não quebra logo?”', x:'Uma senhora vira e revira {p}.', ops:[
      ['É inquebrável, pode levar',.6,{ t:'Ela levou, mas você prometeu demais. Se quebrar, vai se lembrar de você.', vende:[1,1], fama:-.06, mal:1 },{ t:'“Tudo quebra, meu bem.” Ela não acreditou.' }],
      ['Aguenta, mas não deixe no carro no sol',.75,{ t:'Gostou da sua franqueza. O PLA amolece com o calor de um carro fechado.', vende:[1,1], fama:.04 },{ t:'Era justamente para o carro. Ficou de voltar.', fama:.02 }],
      ['Aperte à vontade, sem medo','q',{ t:'Apertou, sorriu e pagou.', vende:[1,1] },{ t:'Abriu entre duas camadas na mão dela. Um acabamento feio quase sempre é uma peça fraca.', pierde:1, mal:1 }]] },
    { id:'mayoreo', n:5, h:'“Quero cinco iguais”', x:'São para uma sala de aula. Pergunta por quanto você faz cinco de {p}. Uma só está em {x}.', ops:[
      ['Cada uma pelo mesmo preço',.3,{ t:'Não achou caro. Cinco de uma vez!', vende:[5,1] },{ t:'Levou uma, para ver.', vende:[1,1] }],
      ['Pague quatro e leve cinco',.72,{ t:'Negócio fechado. Você ganha menos por peça, mas vendeu cinco de uma vez.', vende:[5,.8] },{ t:'Ia consultar. Não voltou.' }],
      ['Pela metade do preço, para acabar logo',.97,{ t:'Disse sim na hora. Quando aceitam tão rápido, quase sempre dava para pedir mais.', vende:[5,.5] },{ t:'Ligaram para essa pessoa e ela foi embora.' }]] },
    { id:'cambio', h:'Pagam com uma nota de 500', x:'Querem {p}, por {x}, e você não tem troco.', ops:[
      ['Correr até a barraca de sucos por troco',1,{ t:'Você vendeu, mas deixou a barraca sozinha um tempo. Vale a pena trazer troco de casa.', vende:[1,1], gente:.9 }],
      ['Pedir uma transferência',.62,{ t:'A transferência chegou. Venda fechada.', vende:[1,1] },{ t:'Não tinha sinal entre tantas lonas. Cansou de esperar.', gente:.96 }],
      ['Que pague depois, na volta',.35,{ t:'Voltou e pagou tudo.', vende:[1,1] },{ t:'Não passou mais.' }]] },
    { id:'viento', h:'Bateu um vento forte', x:'A lona estala e as peças começam a dançar na mesa.', ops:[
      ['Continuar vendendo, já passa',.45,{ t:'Passou sozinho. Você teve sorte.' },{ t:'Uma rajada derrubou {p} no chão.', pierde:2, mal:1 }],
      ['Amarrar bem a lona',1,{ t:'Você perdeu uns minutos, mas nada mais se mexe.', gente:.92 }],
      ['Segurar as peças com rolos de filamento',.78,{ t:'Funcionou, e duas pessoas perguntaram o que eram esses rolos.', gente:1.05 },{ t:'Um rolo rodou e levou uma peça junto.', pierde:1, mal:1 }]] },
    { id:'vecina', h:'“Cuida da minha barraca um pouquinho?”', x:'A senhora das plantas precisa ir ao banheiro.', ops:[
      ['Claro, pode ir',.75,{ t:'Voltou agradecida e mandou as clientes dela para você.', gente:1.12, fama:.02 },{ t:'Demorou meia hora. Paciência, é assim que se faz vizinho.', gente:.92, fama:.02 }],
      ['Agora não posso',1,{ t:'Ela entendeu, mas não vai recomendar você.', fama:-.02 }]] },
    { id:'video', h:'“Faço vídeos de feiras”', x:'Um rapaz quer gravar sua barraca e pede {p} de presente.', ops:[
      ['Dar de presente',.6,{ t:'Publicou ali mesmo e começou a chegar gente.', pierde:1, gente:1.3, fama:.03 },{ t:'O vídeo foi visto pela mãe dele e três amigos.', pierde:1, mal:1 }],
      ['Pode gravar, mas sem presente',.45,{ t:'Gostou de como a mesa está e gravou mesmo assim.', gente:1.14 },{ t:'Foi para a barraca da frente.' }],
      ['Não, obrigado',1,{ t:'Você seguiu com o seu trabalho.' }]] },
    { id:'internet', h:'“Na internet está pela metade”', x:'Mostra no celular algo parecido com {p}.', ops:[
      ['Aqui você vê, toca e leva hoje','q',{ t:'Comparou na mão e levou. Um bom acabamento se defende sozinho.', vende:[1,1] },{ t:'Olhou de perto, viu as camadas e deixou.' }],
      ['Faço por esse preço',.92,{ t:'Levou. Você vendeu, mas não sobrou quase nada.', vende:[1,.55] },{ t:'Nem assim. Só queria comparar.' }],
      ['Eu mesmo faço, e se falhar eu troco',.55,{ t:'Isso a internet não dá. Pagou tudo.', vende:[1,1], fama:.03 },{ t:'Vai pensar.' }]] },
    { id:'nino', tag:['juguete','chico'], h:'“É para minha filha de dois anos”', x:'Um pai já está com {p} na mão.', ops:[
      ['Sim, sem problema',1,{ t:'Levou, mas uma peça pequena não é para uma criança de dois anos. Isso pode custar caro para ela e para você.', vende:[1,1], fama:-.12, mal:1 }],
      ['Tem partes pequenas, melhor para maiores',.45,{ t:'Agradeceu e comprou para o sobrinho de oito.', vende:[1,1], fama:.06 },{ t:'Não comprou, mas contou à esposa que aqui avisam.', fama:.06 }]] },
    { id:'cobro', h:'“Vim buscar a contribuição”', x:'Um senhor pede 20 pesos para o lixo. Não usa crachá.', ops:[
      ['Dar os 20',1,{ t:'Guardou sem dizer nada. O lixo eles recolheram.', paga:20 }],
      ['Me dá um recibo?',.6,{ t:'Disse que trazia depois. Não voltou.' },{ t:'Ele tinha recibo, sim, e deu de má vontade. Você pagou.', paga:20 }],
      ['Não, já paguei meu lugar',.4,{ t:'Deu de ombros e foi para o vizinho.' },{ t:'Era da diretoria. Pôs duas caixas na sua frente por um bom tempo.', gente:.85, mal:1 }]] },
    { id:'copia', h:'Outra barraca vende a mesma coisa', x:'Três lonas adiante também têm {p}, mais barato que o seu.', ops:[
      ['Igualar o preço por hoje',.8,{ t:'Você vendeu uma, com menos lucro. Logo depois ele baixou de novo.', vende:[1,.7] },{ t:'Ele baixou mais. Assim ninguém ganha.' }],
      ['Colocar outra coisa na frente',1,{ t:'Agora param por algo que ele não tem.', frente:1, gente:1.05 }],
      ['Ficar como está',.5,{ t:'Vários compararam e voltaram para você.', vende:[1,1] },{ t:'Alguns ficaram por lá.', gente:.92 }]] },
    { id:'ronda', h:'Alguém ronda muito a sua mesa', x:'Um rapaz já passou três vezes, olha {p} e não pergunta nada.', ops:[
      ['Cumprimentar e oferecer ajuda',.6,{ t:'Tinha vergonha de perguntar. Levou.', vende:[1,1] },{ t:'Disse “só estou olhando” e foi embora.' }],
      ['Não dar atenção',.5,{ t:'Só estava esperando alguém.' },{ t:'Quando você olhou, não estavam mais nem ele nem a peça.', pierde:1, mal:1 }],
      ['Puxar tudo para perto de mim',1,{ t:'Não faltou nada, mas a mesa parece fechada e menos gente chega perto.', gente:.92 }]] },
    { id:'como', h:'“E como vocês fazem isso?”', x:'Juntou um grupinho na frente da mesa.', ops:[
      ['É segredo do negócio',1,{ t:'Riram e seguiram andando.' }],
      ['Mostrar as camadas com uma peça',.6,{ t:'Ficaram olhando as linhas de cada camada. Uma pessoa levou a amostra.', vende:[1,1], fama:.04 },{ t:'Aprenderam muito e não compraram nada. Agora sabem quem você é.', fama:.05, gente:.95 }],
      ['Dar meu número para encomendas',.7,{ t:'Dois guardaram. É assim que começam os clientes.', fama:.05 },{ t:'Um anotou num guardanapo e o vento levou.' }]] },
  ],
  // ---- comer en el puesto: nombre, precio y cuántas llamadas recuperas. Precios de calle en 2026: tamal 25, taco de guisado 16, torta 80
  antojos:[
    [['Um tamal',25,0],['Três tacos de cesta',50,1],['Um sanduíche com água',95,3]],
    [['Um milho cozido',30,0],['Três tacos de guisado',50,1],['Tacos de guisado com água',70,2]],
    [['Uma quesadilha',30,0],['Tamal com atole',45,1],['Um sanduíche com refrigerante',100,3]],
  ],
  antojosBazar:[['Um café com pão',60,0],['Um sanduíche natural',95,1],['Baguete com suco',130,3]],
  // ---- lugares: dia 0 = lunes. gente = personas que pasan cerca
  lugares:[
    { id:'mie', dia:2, n:'Feira de quarta', gusta:{ hogar:1.35, juguete:.75, chico:1 }, quien:'Passam principalmente vizinhos que procuram coisas úteis.', sitios:[['Ponta',100,34],['Corredor',180,54]] },
    { id:'baz', dia:4, cada:14, resto:12, paga:1.5, fino:true, n:'Bazar de design', gusta:{ hogar:1.25, juguete:.9, chico:.9 }, quien:'Pagam mais, mas reparam muito no acabamento. Só acontece uma sexta a cada duas semanas.', sitios:[['Mesa compartilhada',350,48],['Mesa própria',600,80]] },
    { id:'sab', dia:5, n:'Feira de sábado', gusta:{ hogar:.85, juguete:1.4, chico:1.1 }, quien:'Vêm famílias com crianças.', sitios:[['Ponta',150,48],['Corredor',300,78]] },
    { id:'dom', dia:6, n:'Feira grande de domingo', gusta:{ hogar:1, juguete:1.1, chico:1.2 }, quien:'Passa de tudo, e muita gente.', sitios:[['Ponta',200,60],['Corredor',400,100],['Entrada',700,150]] },
  ],
  regateo:[
    { t:'Já está com o dinheiro na mão.', firme:.75, medio:.9 }, { t:'O filho não larga a peça.', firme:.8, medio:.9 }, { t:'Olha para a barraca do lado.', firme:.12, medio:.45 },
    { t:'Conta as moedas duas vezes.', firme:.08, medio:.35 }, { t:'Diz que na internet é mais barato.', firme:.35, medio:.6 }, { t:'Já ia embora e voltou.', firme:.65, medio:.85 },
  ],

  // ---- fallas. tipo 'mala' termina fea; 'perdida' se pierde
  fallas:{
    floja:{ n:'A mesa está frouxa', tipo:'perdida', ver:'Um lado da primeira camada ficou esmagado e o outro nem grudou. A peça se soltou.', arreglo:'apretar',
      por:'Os parafusos da mesa vêm frouxos para o transporte. Se você não apertar, a mesa fica torta e a primeira camada não gruda por igual.', hacer:'Apertar os três parafusos e calibrar de novo.', url:'https://wiki.bambulab.com/en/a1-mini/manual/unboxing-a1-mini' },
    sucia:{ n:'Mesa com gordura', tipo:'perdida', ver:'A peça descolou no meio e o bico continuou soltando plástico no ar.', arreglo:'limpiar',
      por:'Toda vez que você toca na mesa deixa gordura dos dedos, e o plástico não agarra mais.', hacer:'Limpar a mesa com álcool e segurar pelas bordas. Se nem assim grudar, lavar com água morna e detergente.', url:'https://wiki.bambulab.com/en/a1-mini/maintenance/period-maintenance' },
    humedad:{ n:'Filamento úmido', tipo:'mala', ver:'Saiu cheia de fiozinhos, com a superfície áspera.', arreglo:'secar',
      por:'O filamento absorve água do ar. No bico essa água vira vapor e empurra plástico a mais.', hacer:'Secar 8 horas num secador, ou umas 12 em cima da mesa quente, e guardar em caixa fechada.', url:'https://wiki.bambulab.com/en/filament-acc/filament/dry-filament' },
    temperatura:{ n:'Bico quente demais', tipo:'mala', ver:'Saiu cheia de fiozinhos entre uma parte e outra.', arreglo:'bajar',
      por:'Com temperatura demais o plástico escorre quando o bico viaja de um lado para o outro.', hacer:'Baixar a temperatura para a recomendada do material.', url:'https://wiki.bambulab.com/en/knowledge-sharing/common-print-quality-problem' },
    fria:{ n:'Bico frio demais', tipo:'mala', ver:'Saiu opaca e com buracos. As camadas se separam ao dobrar.', arreglo:'subir',
      por:'Se o plástico sai com pouca temperatura, não flui bem e uma camada não se funde com a outra.', hacer:'Subir a temperatura para a recomendada do material.', url:'https://help.prusa3d.com/article/under-extrusion_2007' },
    tapada:{ n:'Bico meio entupido', tipo:'mala', ver:'As camadas saíram ralas, com buracos entre as linhas.', arreglo:'destapar',
      por:'Com o uso juntam resíduos no bico. O filamento barato com impurezas entope mais rápido.', hacer:'Desentupir com um puxão a frio, ou trocar.', url:'https://wiki.bambulab.com/en/knowledge-sharing/how_to_avoid_nozzle_clogs' },
    velocidad:{ n:'Rápido demais', tipo:'mala', ver:'As camadas saíram ralas, principalmente nos cantos.', arreglo:'frenar', tambien:'subir',
      por:'Nessa velocidade não dá tempo de derreter plástico suficiente. Ir rápido pede mais temperatura, e mesmo assim há um limite.', hacer:'Baixar a velocidade, ou subir um pouco a temperatura.', url:'https://wiki.bambulab.com/en/filament-acc/filament/slice-param' },
    soportes:{ n:'Faltaram suportes', tipo:'perdida', ver:'As partes que ficam no ar caíram.', arreglo:'soportar',
      por:'A impressora não consegue colocar plástico sobre nada. O que sai muito inclinado precisa de algo embaixo.', hacer:'Ativar suportes em peças com partes no ar.', url:'https://wiki.bambulab.com/en/software/bambu-studio/support' },
    esquinas:{ n:'Os cantos levantaram', tipo:'mala', ver:'A base ficou curva, como um barco. Os cantos descolaram da mesa durante a impressão.', arreglo:'bordear',
      por:'O plástico encolhe ao esfriar. Em peças largas, uma corrente de ar esfria as bordas antes e puxa para cima.', hacer:'Colocar uma aba na base (brim) e fechar a janela durante a impressão.', url:'https://wiki.bambulab.com/en/knowledge-sharing/common-print-quality-problem' },
    nudo:{ n:'Rolo embaraçado', tipo:'perdida', ver:'A peça parou no meio, bem feita até ali. A impressora continuou se mexendo sem soltar plástico.', arreglo:'desenredar',
      por:'Ao trocar de rolo, se você solta a ponta, uma volta passa por baixo de outra. Horas depois aperta e não avança mais.', hacer:'Nunca soltar a ponta: prender no furo do carretel ao guardar.' },
    corrida:{ n:'Camadas deslocadas', tipo:'mala', ver:'Na metade da altura tudo se moveu para um lado. Ficou um degrau.', arreglo:'tensar',
      por:'Com centenas de horas, as correias afrouxam e as guias ressecam. O cabeçote perde um passo e o resto sai deslocado.', hacer:'Esticar as correias e lubrificar a cada poucas semanas de trabalho.' },
  },
  // revisiones: cada una cuesta 10 minutos y dice algo
  // aparecen cuando ya pasaron los primeros días
  tarde:12, anchas:['marco', 'celular', 'logo', 'placa', 'qr', 'dragon', 'maqueta', 'puerta'],
  pistas:{
    salida:{ n:'Ver como sai o plástico', m:10 }, tocar:{ n:'Mexer a mesa com a mão', m:5 }, luz:{ n:'Ver a mesa contra a luz', m:5 }, perfil:{ n:'Comparar os ajustes', m:5 }, abajo:{ n:'Ver a peça por baixo', m:5 }, rollo:{ n:'Puxar o filamento do rolo', m:5, tarde:1 }, correa:{ n:'Tocar nas correias', m:5, tarde:1 },
  },
  arreglos:{
    limpiar:{ n:'Limpar a mesa com álcool', m:10, usa:'alcohol' }, apretar:{ n:'Apertar os parafusos e calibrar', m:30 }, secar:{ n:'Secar o filamento', m:5 }, destapar:{ n:'Desentupir o bico', m:30 }, bajar:{ n:'Baixar a temperatura', m:5 }, subir:{ n:'Subir a temperatura', m:5 }, frenar:{ n:'Baixar a velocidade', m:5 }, soportar:{ n:'Colocar suportes na próxima', m:5 }, bordear:{ n:'Colocar uma aba na base e fechar a janela', m:5, tarde:1 }, desenredar:{ n:'Desembaraçar o rolo', m:10, tarde:1 }, tensar:{ n:'Esticar as correias e lubrificar', m:25, tarde:1 },
  },
  // lecciones que no son fallas de máquina
  lecciones:{
    licencia:{ n:'A licença também conta', por:'Baixar de graça não é o mesmo que ter permissão para vender. Muitos arquivos são só para uso pessoal.', hacer:'Conferir a licença antes de imprimir para vender, ou pagar a assinatura do autor.', url:'https://wiki.bambulab.com/en/makerworld/faq' },
    calor:{ n:'PLA não vai no sol', por:'O PLA amolece a partir de uns 55 °C, e um carro fechado no sol passa disso.', hacer:'Usar PETG, ou ASA se você tem impressora fechada.', url:'https://help.prusa3d.com/article/asa_1809' },
    capas:{ n:'As camadas se abrem', por:'Uma peça é mais fraca justamente entre as camadas. Se a carga puxa nessa direção, quebra.', hacer:'Deitar a peça e colocar mais paredes e preenchimento.', url:'https://wiki.bambulab.com/en/filament-acc/filament/slice-param' },
    alimentos:{ n:'Cuidado com comida', por:'Entre as camadas ficam sulcos onde se juntam bactérias, e não dá para lavar bem.', hacer:'Não vender peças impressas para uso repetido com comida.', url:'https://help.prusa3d.com/article/food-safe-fdm-printing_112313' },
    medidas:{ n:'Medir antes de imprimir', por:'Um milímetro basta para uma peça de reposição não entrar.', hacer:'Pedir a peça original ou tirar medidas, e fazer um teste.' },
    cupo:{ n:'Contar as horas de máquina', por:'Um pedido grande pode ocupar sua impressora vários dias.', hacer:'Somar as horas antes de dizer sim, e deixar espaço para uma falha.' },
    seguridad:{ n:'Há peças que não se fazem', por:'Se da peça depende que alguém não se machuque, uma impressão caseira não é suficiente.', hacer:'Dizer não e explicar por quê.' },
    tamano:{ n:'Conhecer seu tamanho máximo', por:'Sua mesa mede 18 cm. O que é maior precisa ser dividido e colado, e isso são horas suas.', hacer:'Conferir medidas antes de aceitar.' },
    flexible:{ n:'O TPU vai devagar', por:'O material flexível dobra dentro da impressora se você empurra rápido.', hacer:'Usar velocidade silenciosa e o rolo bem seco. Também não passa pelo trocador de cores.', url:'https://help.prusa3d.com/article/flexible-materials_2057' },
    costo:{ n:'Vender nem sempre é ganhar', por:'Uma peça que gasta muito material e ocupa a máquina a noite toda pode render quase nada.', hacer:'Ver quanto rende por hora de máquina, não só o preço.' },
    empresas:{ n:'Empresas a gente visita', por:'Um negócio compra quando vê como aquilo ajuda. Chegar com uma amostra e perguntar antes de oferecer muda a conversa.', hacer:'Levar uma peça bem feita, falar com quem decide e propor algo para o problema dele.' },
    credito:{ n:'Vender não é o mesmo que receber', por:'Muitas empresas pagam dias depois de receber. Enquanto isso, você já gastou o material.', hacer:'Pedir sinal, e não contar com esse dinheiro para a semana.' },
    volumen:{ n:'O atacado baixa o preço', por:'Quem compra muitas espera pagar menos por cada uma. Mesmo assim pode valer a pena, porque você enche a mesa e não paga lugar.', hacer:'Calcular seu custo por peça antes de dar preço de atacado.' },
    purga:{ n:'Trocar de cor gasta', por:'Em cada troca o bico joga fora a cor anterior. Gasta quase o mesmo com uma peça ou com a mesa cheia, e mais se as camadas são finas, porque há mais trocas.', hacer:'Encher a mesa quando imprimir em várias cores.', url:'https://wiki.bambulab.com/en/software/bambu-studio/reduce-wasting-during-filament-change' },
    muestra:{ n:'Primeiro uma amostra', por:'Se todas saem com o mesmo erro, você refaz o trabalho inteiro. Uma única peça avisa a tempo.', hacer:'Imprimir uma, mostrar e esperar a aprovação antes de encher a mesa.' },
    holgura:{ n:'Deixar folga para encaixar', por:'O plástico sai um pouquinho mais gordo que no desenho. Se a tampa mede o mesmo que a caixa, não entra.', hacer:'Deixar uns dois décimos de milímetro entre peças que se encaixam, e testar.', url:'https://help.prusa3d.com/article/modeling-with-3d-printing-in-mind_164135' },
    partes:{ n:'O que é grande se faz em partes', por:'Algo não caber inteiro não quer dizer que não dá para fazer. Depende de o cliente aceitar as emendas.', hacer:'Perguntar se pode ir em partes e onde apareceriam as emendas.' },
    detalle:{ n:'Camada fina para o que se olha de perto', por:'As linhas de cada camada aparecem mais em superfícies suaves e a curta distância.', hacer:'Usar camada de 0.12, mesmo que demore mais, e cobrar esse tempo.' },
    marcas:{ n:'Os escudos têm dono', por:'O escudo de um time ou o logo de uma marca são registrados. Vender sem permissão pode custar sua barraca.', hacer:'Oferecer um desenho próprio com as mesmas cores.' },
    anticipo:{ n:'Primeiro o sinal', por:'O material e as horas são por sua conta antes de receber. Com a família e os amigos também.', hacer:'Pedir uma parte adiantada, e dizer isso desde o começo.' },
    luz:{ n:'Quanta luz o lugar aguenta', por:'Cada impressora aquece a mesa ao começar. Várias juntas no mesmo circuito desarmam o disjuntor e tudo para.', hacer:'Fazer um circuito próprio com um eletricista antes de crescer.', url:'https://blog.prusa3d.com/es/como-construir-una-granja-de-impresion-3d-para-empresas-entrevista-con-zac-hartley_118000/' },
    temporada:{ n:'O que é de temporada tem data', por:'Uma bola de Natal vale muito em 20 de dezembro e quase nada no dia 26.', hacer:'Imprimir antes, vender até o último dia e não ficar com estoque encalhado.' },
    comision:{ n:'A taxa fixa come o que é barato', por:'A loja online cobra uma porcentagem e mais uma quantia fixa por venda. Numa peça de $30, quase tudo vai nisso.', hacer:'Vender o que é pequeno em pacotes, e anunciar só o que aguenta a comissão.' },
    empaque:{ n:'Embalar também faz parte do trabalho', por:'No caminho jogam e amassam. As partes finas são as primeiras a quebrar.', hacer:'Usar caixa com enchimento para o que é delicado. Custa menos que uma devolução.' },
    delegar:{ n:'Ensinar antes de delegar', por:'Quem ajuda você só resolve o que já sabe. O que não sabe, espera por você parado.', hacer:'Ensinar uma falha de cada vez, começando pela que mais se repete.' },
    lluvia:{ n:'Ver o tempo antes de pagar', por:'Com chuva passa muito menos gente, e o lugar custa o mesmo.', hacer:'Conferir a previsão, e levar lona.' },
  },

  // ---- encargos. need: mat permitidos, res mínima, cal mínima. ok = motivo correcto para decir que no
  motivos:{ cabe:'Não cabe na minha impressora', seguro:'Não seria seguro', permiso:'Não tenho permissão para vender', tiempo:'Não vai dar tempo', pago:'Sem sinal não posso começar' },
  encargos:[
    { id:'perilla', medida:1, de:'Doña Meche', cara:'#c8543a', pieza:'perilla', n:1, dias:3, max:110, pide:'O botão do meu ventilador quebrou. Você faz um igual?', preg:[['Me empresta o quebrado para medir?','Claro, está aqui na bolsa.','medir'],['Pega muito sol?','Não, fica na sala.'],['De que cor?','Da que você tiver, meu filho.']], need:{ medir:1 }, lec:'medidas', bien:'Ficou certinho! Vou contar para minhas vizinhas.', mal:'Não entra. Falta mais ou menos um milímetro.' },
    { id:'coche', medida:1, de:'Memo, o do táxi', cara:'#e0a01c', pieza:'coche', n:1, dias:4, max:190, pide:'Quero um suporte de celular para o painel. Passo o dia todo na rua.', preg:[['O carro fica no sol?','Nossa, o dia todo. Vira um forno.','calor'],['Que celular você tem?','Um grande, normal.'],['Quer de alguma cor?','Preto, se der. Se não, não importa.']], need:{ mat:['petg'] }, lec:'calor', bien:'Está há dias no sol forte e nem se abala.', mal:'Entortou com o calor. Parece chiclete.' },
    { id:'tapa', medida:1, de:'Sr. Ramiro', cara:'#5a7fd0', pieza:'tapa', n:1, dias:3, max:90, pide:'Meu controle perdeu a tampa das pilhas. Dá para fazer?', preg:[['Me deixa o controle por um dia?','Sim, só não vai perder.','medir'],['Usa muito?','Todo dia, para o futebol.'],['A cor importa?','Não, desde que feche.']], need:{ medir:1, cal:60 }, lec:'medidas', bien:'Fecha perfeito! Já tirei a fita.', mal:'Fica frouxa e as pilhas caem.' },
    { id:'gancho', de:'Itzel', cara:'#8a5bd0', pieza:'gancho', n:2, dias:4, max:260, pide:'Preciso de dois ganchos para pendurar minhas bicicletas na parede.', preg:[['Quanto pesa cada bicicleta?','Uns 14 quilos.','carga'],['É dentro de casa?','Sim, no corredor.'],['Como você vai fixar?','Com bucha e dois parafusos.']], need:{ res:70 }, lec:'capas', bien:'Já pendurei as duas e não mexem nada.', mal:'Quebrou na linha de uma camada. Por sorte a bicicleta caiu no sofá.' },
    { id:'comida', de:'Paty, confeiteira', cara:'#ef6fa0', pieza:null, n:1, dias:4, max:250, no:'seguro', pide:'Quero um jogo de cortadores para usar todo dia na minha massa de biscoito.', preg:[['Vai lavar e reutilizar?','Sim, todos os dias, por anos.','comida'],['Que tamanho?','De uns 8 centímetros.'],['Quantos seriam?','Uns dez.']], lec:'alimentos', bien:'Não sabia disso das bactérias. Obrigada por me avisar, vou recomendar você.', mal:'Uma cliente perguntou como eu lavava e não soube o que dizer. Melhor devolver.' },
    { id:'escuela', medida:1, de:'Professora Sofía', cara:'#2f9e76', pieza:'escuela', n:40, dias:4, max:640, pide:'São 40 chaveiros para a quermesse da escola. Você entrega a tempo?', preg:[['A data pode mudar?','Não, a quermesse já foi anunciada.'],['Todos iguais?','Sim, iguais.'],['Pode deixar um sinal?','Posso deixar um terço.','anticipo']], need:{ cal:45 }, lec:'cupo', bien:'Voaram na quermesse! No ano que vem procuro você.', mal:'A quermesse foi sem chaveiros. As crianças perguntaram.' },
    { id:'heroe', de:'Beto', cara:'#3b8fd8', pieza:null, n:1, dias:4, max:400, no:'permiso', pide:'Faz 10 do herói do filme novo, para revender. Eu passo o arquivo.', preg:[['De onde você tirou o arquivo?','Da internet, diz “só uso pessoal”.','permiso'],['Para quando?','Quando puder.'],['Você vai revender?','Sim, na porta do cinema.']], lec:'licencia', bien:'Ah, nem tinha pensado nisso. Se tiver outros robôs, me mostra.', mal:'Tomaram da gente por falta de permissão. Estou devolvendo.' },
    { id:'manguera', medida:1, de:'Don Chuy', cara:'#6a9a35', pieza:'manguera', n:4, dias:3, max:200, pide:'Quatro abraçadeiras para a mangueira do jardim, que já caiu.', preg:[['Pegam sol e água?','Os dois, o ano todo.','calor'],['Qual é a grossura da mangueira?','Trouxe um pedaço aqui.'],['Puxam muito?','Bom, eu arrasto pelo quintal todo.','carga']], need:{ mat:['petg'], res:50 }, lec:'calor', bien:'Continuam lá, firmes. Bom trabalho.', mal:'Com o sol todas se abriram.' },
    { id:'engrane', medida:1, de:'Sra. Lidia', cara:'#c04a6a', pieza:'engrane', n:1, dias:3, max:170, pide:'A engrenagem da minha persiana perdeu os dentes. Não vendem mais a peça.', preg:[['Trouxe a engrenagem velha?','Sim, mas faltam dentes.','medir'],['A persiana é pesada?','Bastante, é daquelas de loja.','carga'],['Sobe todo dia?','Todas as manhãs.']], need:{ medir:1, res:65, cal:60 }, lec:'capas', bien:'Sobe como nova! Você salvou meu negócio.', mal:'Em dois dias os dentes se gastaram.' },
    { id:'casco', de:'Emi', cara:'#d8642e', pieza:null, n:1, dias:5, max:600, no:'cabe', pide:'Quero um capacete completo, de uma peça só, para minha fantasia. Você faz?', preg:[['Quanto mede de altura?','Uns 28 centímetros.','cabe'],['Pode ir em partes coladas?','Não, quero sem emendas.','cabe'],['Para quando é?','Em cinco dias.']], lec:'tamano', bien:'Obrigado por não me fazer perder tempo. Quando tiver uma maior, me avisa.', mal:'Chegou em pedaços. Eu pedi de uma peça só.' },
    { id:'funda', de:'Nayeli', cara:'#4aa0a8', pieza:'funda', n:2, dias:5, max:210, pide:'Uns batentes para porta, mas que não risquem o chão. Que pareçam de borracha.', preg:[['Precisam ser flexíveis?','Sim, se forem duros riscam a madeira.','flexible'],['Quantos você quer?','Dois.'],['Tem pressa?','Não muita.']], need:{ mat:['tpu'] }, lec:'flexible', bien:'Seguram perfeito e não riscam nada.', mal:'Estão duros. Já riscaram o chão.' },
    { id:'freno', de:'Toño', cara:'#7a5a48', pieza:null, n:1, dias:2, max:300, no:'seguro', pide:'A alavanca do freio da minha moto quebrou. Você imprime para hoje?', preg:[['É a que freia a roda da frente?','Essa mesma.','seguridad'],['Vendem a original?','Sim, mas custa o dobro.'],['Você usa em avenida?','Todo dia.']], lec:'seguridad', bien:'Você tem razão. Melhor eu comprar a original.', mal:'Quebrou ao frear. Saí ralado, mas podia ser pior.' },
    { id:'boda', medida:1, de:'Karen e Luis', cara:'#e58aa8', pieza:'corazon', n:30, dias:6, max:640, pide:'Vamos nos casar e queremos 30 lembrancinhas com nossos nomes. Você ajuda?', preg:[['Faço primeiro uma de amostra?','Sim, por favor! É “Karen” com K, sempre escrevem errado.','muestra'],['De que cor é o casamento?','Rosa antigo, mas qualquer cor clara serve.'],['Podem deixar um sinal?','Claro, um terço.','anticipo']], need:{ saber:'muestra', cal:55 }, lec:'muestra', bien:'A avó levou três! Obrigada por mostrar a primeira.', mal:'Diz “Caren”. As 30. Agora não dá para distribuir.' },
    { id:'casita', medida:1, de:'Arq. Julián', cara:'#5a7fd0', pieza:'maqueta', n:1, dias:5, max:560, pide:'Preciso da maquete de uma casa para mostrar a um cliente.', preg:[['Vão olhar de perto?','Muito de perto. Não quero que as linhas apareçam.','detalle'],['De que cor?','Branca, ou a mais clara que você tiver.'],['É para tocar?','Não, vai em cima de uma mesa.']], need:{ cal:86 }, lec:'detalle', bien:'Parece de gesso. O cliente assinou no mesmo dia.', mal:'Dá para ver todas as linhas. Assim não posso mostrar.' },
    { id:'circuito', medida:1, de:'Eng. Raúl', cara:'#1c9c94', pieza:'cajita', n:2, dias:4, max:300, pide:'Duas caixinhas com tampa para uns circuitos. Aqui estão as medidas.', preg:[['As medidas já têm folga para a tampa?','Não, são as exatas. Precisa deixar folga?','holgura'],['O circuito esquenta?','Fica só morno.'],['A tampa sai com frequência?','Uma vez por mês.']], need:{ saber:'holgura', cal:55 }, lec:'holgura', bien:'A tampa entra com um clique. Perfeito.', mal:'A tampa não entra nem batendo.' },
    { id:'equipo', de:'Chava', cara:'#1fa35c', pieza:null, n:1, dias:4, max:450, no:'permiso', pide:'Faz 20 chaveiros com o escudo do meu time para vender no estádio.', preg:[['O clube deu permissão?','Não, mas todo mundo faz.','permiso'],['Quando é o jogo?','No outro domingo.'],['De que tamanho?','Como uma moeda grande.']], lec:'marcas', bien:'Hum, você tem razão. Só com as cores também vende.', mal:'O pessoal do clube chegou e tomou todos.' },
    { id:'ferula', de:'Sr. Benito', cara:'#7a5a48', pieza:null, n:1, dias:3, max:350, no:'seguro', pide:'Machuquei o pulso. Você imprime uma tala como a de um vídeo?', preg:[['Um médico já viu?','Não, para quê, é só imobilizar.','seguridad'],['Desde quando dói?','Desde segunda, e está inchado.'],['É para qual mão?','A direita.']], lec:'seguridad', bien:'Fui à clínica e era uma fratura. Ainda bem que você não fez.', mal:'Piorou. O médico me deu bronca por usar aquilo.' },
    { id:'barberia', medida:1, de:'Barbearia Navaja', cara:'#2b2440', pieza:'letra', n:6, dias:6, max:880, pide:'Quero meu nome na fachada: NAVAJA, com um metro de largura.', preg:[['Pode ir letra por letra?','Sim, assim a gente parafusa. Cada uma com 16 centímetros.','partes'],['Pega sol?','Não, fica embaixo do telhado.'],['Com luz por dentro?','Ainda não, talvez depois.']], need:{ saber:'partes', cal:50 }, lec:'partes', bien:'Dá para ver da esquina. Ficou um luxo!', mal:'Saíram pequenininhas. Eu pedi um metro de largura.' },
    { id:'silla', de:'Dona Tere, a do restaurante', cara:'#c8543a', pieza:'pata', n:8, dias:4, max:260, pide:'Minhas cadeiras rangem demais. Você faz oito borrachinhas para os pés?', preg:[['Macias, como borracha?','Sim, se forem duras rangem igual.','flexible'],['São todas iguais?','Sim, medi com o polegar.'],['O piso é liso?','De azulejo.']], need:{ mat:['tpu'] }, lec:'flexible', bien:'Que silêncio! Dá até para ouvir o rádio.', mal:'Rangem pior. Estão muito duras.' },
    { id:'mochila', de:'Fer', cara:'#8a5bd0', pieza:'hebilla', n:3, dias:2, max:130, pide:'A fivela da minha mochila quebrou. Você faz três, por via das dúvidas?', preg:[['Você carrega muito peso?','Todos os livros, uns 8 quilos.','carga'],['Qual é a largura da alça?','Dois dedos e meio.'],['A cor importa?','Preto é melhor.']], need:{ res:60 }, lec:'capas', bien:'Aguentou até a prova final.', mal:'Quebrou no ônibus e caiu tudo.' },
    { id:'primo', de:'Seu primo Lalo', cara:'#e0a01c', pieza:null, n:1, dias:4, max:700, no:'pago', pide:'Primo do coração! Faz 50 chaveiros para o meu negócio. Depois eu pago.', preg:[['Você deixa algum sinal?','Que é isso? Somos família.','pago'],['Quando você me pagaria?','Quando eu vender, não se preocupe.'],['Que negócio é?','Ainda estou pensando.']], lec:'anticipo', bien:'Tá bom… junto um dinheirinho e procuro você. Fica de lição.', mal:'Ai, primo, não vendi. Pago no mês que vem, tá?' },
    { id:'balcon', de:'Dona Alma', cara:'#6a9a35', pieza:'jardin', n:2, dias:5, max:330, pide:'Dois vasos para minha varanda. Os do mercado se desfazem.', preg:[['Pegam sol direto?','A tarde toda, e rego todo dia.','calor'],['Têm furo embaixo?','Sim, para a planta não se afogar.'],['O que vai plantar?','Pimenta e hortelã.']], need:{ mat:['petg'] }, lec:'calor', bien:'Já deram pimentas e continuam retinhos.', mal:'Entortaram com o sol, como vela.' },
    { id:'ajedrez', medida:1, de:'Clube de xadrez', cara:'#3a3942', pieza:'alfil', n:16, dias:5, max:520, pide:'Perdemos meio jogo na mudança. São 16 peças. Dá para fazer?', preg:[['Me emprestam uma para copiar o tamanho?','Claro, mando um cavalo e um peão.','medir'],['Para quando é o torneio?','No outro fim de semana, não muda.'],['Todas de uma cor?','Sim, da mais escura que você tiver.']], need:{ medir:1, cal:55 }, lec:'medidas', bien:'Já podemos jogar! Guardamos um lugar para você no torneio.', mal:'Ficaram enormes. Não cabem nas casas.' },
    { id:'teatro', de:'Prof. Gaby', cara:'#d8642e', pieza:'antifaz', n:6, dias:3, max:330, pide:'Seis máscaras para a peça de sexta. Vão pular muito.', preg:[['Quem pinta é a escola?','Não, do jeito que saírem. Que fiquem bonitas.','detalle'],['São para crianças?','De dez anos.'],['Com o que amarram?','Com uma fita.']], need:{ cal:68 }, lec:'detalle', bien:'Levaram o maior aplauso!', mal:'Arranham e parecem tortas. Usaram cartolina.' },
  ],
  precios:{ medida:1.4, prisa:1.5, conocido:1.1, bolsa:[.6,1.3] }, // cuánto más pagan por algo hecho a su medida y por tenerlo rápido, y qué tan distinto es cada cliente
  agenda:[3,5,8,9,11,12,15,16,19,21,23,25],

  // ---- la maestra, solo la primera semana
  maestra:{
    hola:'Sou a Tere. Conserto aparelhos desde antes de isso existir. Fico com você uma semana e depois é a sua vez.',
    armar:'Primeiro, sua máquina. É usada, mas é boa. Monte com calma e leia cada passo.',
    primera:'Imprima algo pequeno que caiba muitas vezes na mesa. Chaveiros são bons para começar.',
    noche:'A máquina não dorme. Antes de deitar, deixe algo longo imprimindo.',
    falla:'Não brigue com a máquina. Olhe a peça, confira uma coisa por vez e depois decida.',
    puesto:'Amanhã é quarta de feira. Leve coisas diferentes: se você só tem uma, quem não quiser vai embora.',
    precio:'Repare no que rende por hora de máquina. É aí que o dinheiro se esconde.',
    encargo:'Escreveram para você com uma encomenda. Antes de dar preço, pergunte para que querem.',
    repisa:'O que você imprime fica na estante. Toque nela para ver suas peças e colocar preço.',
    salir:'Hoje não tem feira, mas os negócios abrem. Toque na bicicleta, escolha um e leve uma peça que sirva para ele.',
    adios:'Você já sabe o básico. Agora venho menos, mas deixo uma dica quando vir algo.',
  },
  // ---- empresas del barrio. abre: 3 formas de empezar [texto, interés, respuesta]. preg: [pregunta, respuesta, dato]
  empresas:[
    { id:'cafe', n:'Café La Esquina', de:'Rosa, a dona', cara:'#b5533c', hora:[9,13], pieza:'logo', cant:40, tope:26, paga:0, muestra:['llavero'], dolor:'que as pessoas voltem', abre:[['Vi que sempre tem fila. Você dá algo para quem vem sempre?',22,'Pois é, não, e eu gostaria que voltassem.'],['Imprimo em 3D. O que quer que eu faça?',-4,'Bom… não sei. O que você faz?'],['Deixo meu catálogo e você me liga.',-10,'Sim, deixe por aí.']], preg:[['Quantos clientes frequentes você tem?','Uns 40, conheço pelo nome.','cant'],['Quanto costuma gastar num presentinho?','Não mais de 25 pesos por pessoa.','tope'],['Quer que leve o seu logo?','Claro! Senão, para quê?','pieza']], bien:'Todos perguntam onde mandei fazer!' },
    { id:'vet', n:'Veterinária Huellitas', de:'Dr. Iván', cara:'#2f9e76', hora:[10,18], pieza:'placa', cant:30, tope:30, paga:0, muestra:['llavero','patito'], dolor:'que os bichinhos não se percam', abre:[['Os animais que você atende têm plaquinha com telefone?',22,'Metade não. Depois se perdem e não há para quem ligar.'],['Compra uns chaveiros?',-6,'Não vendo chaveiros, vendo ração.'],['Tenho os melhores preços da região.',-4,'Preços de quê?']], preg:[['Quantos animais novos chegam por mês?','Uns 30.','cant'],['Você daria de presente ou venderia?','Vendo por 60, se me custarem a metade.','tope'],['De que formato você quer?','De ossinho, com espaço para o nome.','pieza']], bien:'Já acabaram as da semana. O pessoal está feliz.' },
    { id:'gym', n:'Academia Titán', de:'Karla', cara:'#e2563a', hora:[8,20], pieza:'trofeo', cant:6, tope:190, paga:0, muestra:['robot','dado','calavera'], dolor:'premiar o seu pessoal', abre:[['Como você premia quem cumpre o desafio do mês?',22,'Com um aplauso. Seria bom algo para levarem.'],['Trouxe uns chaveirinhos.',2,'Hum, desses os fornecedores já me dão.'],['Me deixa colar meu anúncio?',-8,'Pergunte na recepção.']], preg:[['Quantas pessoas você premia?','Os seis primeiros lugares.','cant'],['Quanto pagava por troféus?','Os de metal saem por 200 cada um.','tope'],['Algo pequeno ou que chame atenção?','Que chame atenção, para a foto.','pieza']], bien:'Saíram em todas as fotos. Que demais!' },
    { id:'taq', n:'Taqueria El Güero', de:'Don Güero', cara:'#e0a01c', hora:[12,20], pieza:'qr', cant:12, tope:68, paga:0, muestra:['celular'], dolor:'que o cardápio não manche', abre:[['Seus cardápios de papel duram?',22,'Duram nada! Todo mês imprimo outros, cheios de molho.'],['Tem interesse em impressão 3D?',-4,'Aqui é só taco, meu jovem.'],['Faço um taco de plástico para a entrada?',4,'Rá, seria legal, mas não tenho pressa.']], preg:[['Quantas mesas você tem?','Doze.','cant'],['Já tem cardápio no celular?','Sim, com código, mas colei com fita.','pieza'],['Quanto gasta em cardápios?','Uns 800 por mês.','tope']], bien:'Ninguém mais me pede o cardápio de papel.' },
    { id:'inmo', n:'Imobiliária Techo', de:'Lic. Andrea', cara:'#2467e8', hora:[10,17], pieza:'logo', cant:60, tope:32, paga:12, muestra:['llavero'], dolor:'causar boa impressão ao entregar casas', abre:[['Quando você entrega uma casa, em que vão as chaves?',22,'Num envelope. Agora que você diz, fica pobre.'],['Faço chaveiros baratíssimos.',2,'Não procuro o mais barato, procuro algo bonito.'],['O dono está?',-6,'Eu cuido disso. Do que você precisa?']], preg:[['Quantas entregas por ano?','Umas 60.','cant'],['Há orçamento para isso?','Até 30 por peça, se forem elegantes.','tope'],['Como pagam?','Com nota fiscal, 12 dias depois de receber.','paga']], cal:80, bien:'Os clientes postam a foto com o chaveiro. Era isso que eu queria.' },
    { id:'hotel', n:'Hotel Jacarandas', de:'Sr. Olmos', cara:'#8a5bd0', hora:[11,18], pieza:'puerta', cant:24, tope:52, paga:12, muestra:['cactus','lampara','celular'], dolor:'repor o que se perde', abre:[['Os avisos de “Não perturbe” somem?',22,'Toda semana. E o fornecedor me pede no mínimo 500.'],['Imprimo o que você quiser.',0,'Isso todo mundo me diz.'],['Vim oferecer suvenires.',4,'Já temos loja de lembranças.']], preg:[['Quantos quartos são?','Vinte e quatro.','cant'],['Quanto o seu fornecedor cobra?','Uns 50 cada um.','tope'],['Demoram para pagar?','Doze dias, a administração é assim.','paga']], cal:70, bien:'São mais bonitos que os antigos. E não precisei pedir 500.' },
    { id:'dulce', n:'Doceria La Piñata', de:'Lupita', cara:'#ef2b83', hora:[10,19], pieza:'patito', cant:20, tope:34, paga:0, muestra:['patito','llavero','calavera'], dolor:'vender algo que a loja da frente não tenha', abre:[['O que as crianças pedem que você não tem?',22,'Brinquedinhos que não sejam os mesmos de sempre.'],['Me deixa vender aqui dentro?',-6,'Não, meu bem, aqui quem vende sou eu.'],['Tem interesse em comprar no atacado?',8,'Depende do quê e por quanto.']], preg:[['Quantos levaria para testar?','Uns 20, e se venderem peço mais.','cant'],['Por quanto venderia?','Por 55, então para mim no máximo 33.','tope'],['Qual bichinho agrada mais?','O patinho, sempre o patinho.','pieza']], bien:'Venderam num fim de semana. Tem mais?' },
    { id:'esc', n:'Colégio Benito Juárez', de:'Diretor Salas', cara:'#1fa35c', hora:[8,13], pieza:'logo', cant:90, tope:22, paga:15, muestra:['llavero','robot'], dolor:'uma lembrança de formatura', abre:[['Já tem a lembrança de formatura deste ano?',22,'Ainda não, e os pais já estão perguntando.'],['Quero dar uma aula de 3D.',4,'Parece bom, mas agora não há orçamento.'],['Vendo um pouco de tudo.',-8,'Aqui dentro não se pode vender.']], preg:[['Quantos alunos se formam?','Noventa.','cant'],['Quanto os pais contribuem?','Uns 22 pesos por criança.','tope'],['Quando pagariam?','Quinze dias depois da entrega.','paga']], bien:'Teve pai que chorou. Já conto com você para o ano que vem.' },
  ],
  // ---- lo que es de aquí, explicado para quien juega desde otro país. Todo lo local va junto, por si hay otra ciudad ----
  pais:{
    dinero:'O dinheiro do jogo são pesos mexicanos. $100 são uns 5 ou 6 dólares, e uma refeição simples na rua custa entre $50 e $100.',
    voces:{ // salen una sola vez, el primer día que aparecen, y se quedan en la lista de palabras
      tianguis:['Feira', 'No México se chama tianguis: um mercado montado na rua em certos dias da semana. Cada um paga pelo seu lugar, monta a barraca e desmonta à tarde.'],
      bazar:['Bazar', 'Um mercado menor e mais caprichado, onde designers e artesãos vendem o que fazem.'],
      iman:['Axolote', 'Um bichinho de água com brânquias que parecem penas. Vive nos canais de Xochimilco, na Cidade do México, e as pessoas têm muito carinho por ele.'],
      alebrije:['Alebrije', 'Um animal fantástico de cores bem vivas, mistura de vários. É um artesanato mexicano, de papel machê ou madeira.'],
      pinata:['Pinhata de sete pontas', 'Uma estrela colorida cheia de doces, que se pendura e se quebra com um pau nas festas de dezembro.'],
      calavera:['Caveira', 'No Dia dos Mortos ela não dá medo: é um enfeite alegre para lembrar quem já se foi.'],
      escuela:['Quermesse', 'Uma festa da escola com jogos, comida e barracas, para juntar dinheiro.'],
      silla:['Restaurante', 'No México se chama fonda: um restaurante pequeno e barato, de comida caseira.'],
    },
    comida:['Um tamal é massa de milho recheada e cozida no vapor. O sanduíche é a torta mexicana, grande e de pão branco.', 'O milho cozido vem na espiga, com creme, queijo e pimenta. O guisado é o recheio do taco, feito na hora.', 'O atole é uma bebida quente e grossa de milho. A quesadilha é uma tortilha dobrada, quase sempre com queijo.'],
    fechas:{
      patrias:'O México comemora sua independência na noite de 15 de setembro, com bandeiras, música e comida.',
      muertos:'Nos dias 1 e 2 de novembro, as famílias montam um altar com flores, comida e fotos para receber seus mortos. É uma festa, não um dia triste.',
      reyes:'Na noite de 5 de janeiro, os Reis Magos trazem brinquedos para as crianças.',
      cuesta:'No México, janeiro é chamado de “a ladeira de janeiro”, porque já se gastou tudo nas festas.',
      nino:'No México, as crianças são festejadas em 30 de abril, em casa e na escola.',
      madres:'No México é sempre em 10 de maio, seja qual for o dia da semana.',
    },
  },

  // ---- palabras del oficio, para quien nunca ha impreso ----
  palabras:[
    ['Filamento','O plástico em fio que a impressora usa. Vem em rolos e se vende por quilo.'],
    ['PLA','O filamento mais fácil. Serve para quase tudo, mas amolece dentro de um carro no sol.'],
    ['PETG','Aguenta mais calor e pancadas que o PLA. Solta mais fiozinhos e fica menos fino.'],
    ['TPU','Filamento flexível, como borracha. Imprime devagar.'],
    ['Mesa','A placa onde a peça gruda enquanto imprime. Precisa estar limpa.'],
    ['Bico','A ponta quente por onde sai o plástico derretido. Com o uso pode entupir.'],
    ['Camada','A peça é feita em andares. Camadas finas ficam mais bonitas e demoram mais.'],
    ['Preenchimento','A grade de dentro. Quase nenhuma peça é maciça, para não gastar demais.'],
    ['Paredes','As voltas que formam a borda. São o que mais dá força.'],
    ['Suportes','Apoios que seguram o que fica no ar. Depois são tirados e jogados fora.'],
    ['Purga','O plástico que se joga fora ao trocar de cor. É quase igual com uma peça ou com muitas.'],
    ['Acabamento','O quanto a peça sai bonita, de 0 a 100. As pessoas pagam mais por um bom acabamento.'],
    ['Licença','A permissão de quem criou o arquivo. Alguns deixam vender a peça e outros não.'],
    ['Parcela','O que você paga todo domingo pela impressora que deve. Com dois domingos seguidos sem pagar, levam ela embora.'],
  ],
  // ---- consejos: salen según lo que pasa en el taller. {x} se llena con el dato
  consejos:{
    temporada:['Falta pouco para {x}. Veja o que vende nessa época e comece a imprimir desde já.', 'fechas', 'Ver as datas'],
    linea:['O que todo mundo já tem no bairro, em outra cidade ninguém conhece. Você pode abrir uma loja online sem pagar aluguel.', 'linea', 'Ver a loja online'],
    paquetes:['Você tem {x} para enviar. Se passar do prazo, é cancelado e sua avaliação cai.', 'linea', 'Enviar pacotes'],
    local:['Seu quarto já ficou pequeno e você não deve nada. Numa loja cabem seis impressoras e as pessoas entram para comprar. Também se paga aluguel.', 'local', 'Ver a loja'],
    ayuda:['Ninguém atende no balcão enquanto você imprime. Alguém de meio período recolhe peças e vende por você.', 'local', 'Procurar ajudante'],
    ensena:['Você aprendeu a resolver “{x}”. Se ensinar a quem ajuda você, a pessoa conserta sem esperar.', 'local', 'Ensinar'],
    fila:['Quando uma impressora está ocupada, você pode deixar a próxima peça na fila. Começa sozinha assim que você recolher.', 'cuarto', 'Entendi'],
    faltaPago:['Faltam {x} para as contas de domingo. Veja o que dá para entregar ou vender antes.', 'vender', 'Ver onde vender'],
    vence:['O pedido de {x} é para amanhã e ainda não está completo.', 'mensajes', 'Ver o pedido'],
    resurte:['{x} quer pedir de novo. Responda antes que procure outra pessoa.', 'mensajes', 'Responder'],
    pocoRollo:['Resta pouco filamento: {x} g no total. Que não acabe no meio da peça.', 'tienda', 'Ir à loja'],
    cama:['Você já fez várias impressões sem limpar a mesa. A gordura dos dedos faz a primeira camada descolar.', 'cuidar', 'Cuidar da impressora'],
    boquilla:['O bico já trabalhou bastante. Limpe por dentro antes que entupa no meio da noite.', 'cuidar', 'Cuidar da impressora'],
    humedo:['Um dos seus rolos está aberto há dias. Seque antes de uma peça longa: em cima da mesa demora 12 horas.', 'tienda', 'Ver meus rolos'],
    calle:['Durante a semana não tem feira, mas os negócios abrem. Leve uma peça bem feita e vá bater de porta em porta.', 'barrio', 'Ver o bairro'],
    volver:['{x} pediu um tempo para pensar. Hoje você já pode voltar, e vai se lembrar de você.', 'barrio', 'Ir ao bairro'],
    vecinos:['Você tem peças guardadas na estante. Anuncie para os vizinhos e amanhã saberá se alguém quis.', 'piezas', 'Ver minhas peças'],
    moda:['Esta semana todos procuram “{x}”. A moda dura pouco: imprima algumas, não vinte.', 'catalogo', 'Procurar arquivos'],
    harto:['No bairro quase todos já têm “{x}”. Mude de peça uns dias e volta a vender.', 'catalogo', 'Procurar outra peça'],
    variedad:['Amanhã tem {x} e você leva poucos modelos. Com três ou quatro diferentes para mais gente.', 'catalogo', 'Procurar arquivos'],
    lluvia:['Amanhã tem {x} e dizem que chove. Peça um lugar barato, ou venda por outro lado.', 'vender', 'Ver onde vender'],
    barato:['Com o seu preço, cada “{x}” quase não rende nada. Aumente ou imprima outra coisa.', 'piezas', 'Mudar o preço'],
    bazar:['Na sexta tem bazar de design. Pagam mais, mas nem olham para peças feias. Imprima com camada fina.', 'catalogo', 'Procurar arquivos'],
    otra:['Você já pode comprar outra impressora. Vale a pena se a atual não dá conta, não antes.', 'tienda', 'Ver a loja'],
    color:['Você já pode comprar a Colibrí Color. Peças em várias cores valem mais, mas cada troca gasta material.', 'tienda', 'Ver a loja'],
    abono:['Você está com folga esta semana. Uma parcela extra reduz a dívida e deixa você dormir melhor.', 'cuentas', 'Ver minhas contas'],
    respaldo:['Seu jogo só existe neste navegador. Copie seu código e guarde numa conversa com você mesmo, caso troque de celular.', 'respaldo', 'Guardar meu jogo'],
    g1:['Encha a mesa quando for dormir. São horas de máquina que não custam seu tempo.'],
    g2:['Deixe a mesa esfriar antes de descolar a peça. Sai sozinha e você não a marca.'],
    g3:['Se algo falhar, mude uma coisa só e teste de novo. Se mudar três, não vai saber qual era.'],
    g4:['Mais paredes dão mais força que mais preenchimento, e quase sempre gastam menos.'],
    g5:['Olhe os primeiros minutos de cada impressão. Quase tudo que sai errado começa na primeira camada.'],
    g6:['Leve sempre uma peça na bolsa. O melhor cliente aparece na fila da padaria.'],
    g7:['Pergunte para que querem antes de dar preço. Às vezes precisam de algo mais barato, e às vezes de algo melhor.'],
    g8:['Guarde as peças feias para mostrar tamanhos. Como amostra do seu trabalho, leve só as boas.'],
    g9:['Quando disserem que está caro, pergunte com o que comparam. Aí você descobre o que importa para a pessoa.'],
    g10:['Um cliente que volta vale mais que dez que perguntam. Cumpra o prazo mesmo ganhando pouco.'],
  },
  // ---- imprevistos: dos caminos y cada uno cuesta algo
  eventos:{
    apagon:{ n:'Acabou a luz', x:'O bairro ficou sem luz e vai demorar. Seu vizinho empresta o gerador por $90.', a:'Pagar o gerador', b:'Esperar quatro horas' },
    oferta:{ n:'Filamento em liquidação', x:'Uma loja está fechando e vende rolos de PLA de boa marca por $250. Não aceitam trocas.', a:'Comprar um', b:'Deixar passar' },
    rival:{ n:'Copiaram sua barraca', x:'Alguém colocou chaveiros iguais aos seus, mais baratos, a duas barracas da sua.', a:'Baixar meus chaveiros 20%', b:'Manter o preço e melhorar o acabamento' },
    video:{ n:'Querem gravar você', x:'Uma moça faz vídeos de negócios do bairro. Quer uma peça de presente e uma hora do seu tempo.', a:'Dar uma peça de presente', b:'Dizer que não' },
    apren:{ n:'Um vizinho quer aprender', x:'Leo, de 16 anos, pede para ver como você trabalha. Ajudaria a limpar e revisar sua máquina.', a:'Ensinar por duas horas', b:'Agora não posso' },
    casa:{ n:'O aquecedor quebrou', x:'Na sua casa é preciso consertar. Custa $280, ou você mesmo pode reparar em quatro horas.', a:'Pagar $280', b:'Eu conserto' },
    ruido:{ n:'A vizinha não consegue dormir', x:'Dona Chela diz que sua impressora faz barulho a noite toda contra a parede dela.', a:'Mudar de lugar e pôr uma base, uma hora', b:'Dizer que quase não faz barulho' },
    cumple:{ n:'Uma festa de última hora', x:'Uma mãe precisa de oito presentinhos para hoje à tarde. Paga 80% do que valem, em dinheiro.', a:'Vender oito peças', b:'Guardar para a feira' },
    ventila:{ n:'O ventilador da impressora está estalando', x:'É uma peça pequena. A nova custa $140, ou você pode limpar e lubrificar com calma.', a:'Comprar a peça nova', b:'Consertar, três horas' },
    curso:{ n:'Convidam você para a biblioteca', x:'Querem que você ensine um grupo de jovens a imprimir. É uma tarde e dão $200 para o transporte.', a:'Ir dar a palestra', b:'Agradecer e ficar trabalhando' },
    kermes:{ n:'Quermesse da igreja', x:'Convidam você a doar cinco peças para a rifa. Vai muita gente.', a:'Doar cinco peças', b:'Desta vez não' },
  },
  // ---- metas: algunas dejan algo en tu cuarto
  // ---- reto de la semana: se elige uno el lunes. fin = se revisa al cerrar el domingo
  retos:{
    fino:{ n:'Mãos caprichosas', x:'Venda 10 peças com acabamento muito bom.', meta:10, u:'peças', da:'fama', tip:'Camada fina, mesa limpa e rolo seco. Demora mais: reserve horas de máquina.' },
    surtido:{ n:'Um pouco de tudo', x:'Venda 6 modelos diferentes.', meta:6, u:'modelos', da:'rollo', tip:'O que você já imprimiu muitas vezes não conta em dobro. É preciso variar.' },
    sinrollo:{ n:'Com o que tem', x:'Venda $700 sem comprar nenhum rolo.', meta:700, u:'pesos', da:'rollo', fin:true, tip:'Escolha peças leves, que rendam mais por grama.' },
    limpio:{ n:'Nada para o lixo', x:'Termine 8 impressões e jogue fora menos de 40 g.', meta:8, u:'impressões', da:'dinero', fin:true, tip:'Revise e cuide da impressora antes de cada noite.' },
    puertas:{ n:'Bata em três portas', x:'Visite 3 negócios do bairro.', meta:3, u:'visitas', da:'fama', tip:'Veja a que horas cada um abre e leve a amostra certa.' },
    caro:{ n:'Vale o que vale', x:'Venda 12 peças pelo menos 15% acima do preço normal.', meta:12, u:'peças', da:'dinero', tip:'Ajuda o que está na moda ou é da época, com bom acabamento.' },
    horas:{ n:'Sem descanso', x:'Junte 70 horas de impressão.', meta:70, u:'horas', da:'rollo', tip:'As noites contam. Deixe uma mesa cheia antes de dormir.' },
    palabra:{ n:'O prometido', x:'Entregue bem 2 encomendas.', meta:2, u:'encargos', da:'fama', tip:'Pergunte antes de dar preço, e não aceite mais do que cabe.' },
  },
  premios:{ fama:'Mais fama no bairro', rollo:'Um rolo de PLA de 1 kg', dinero:'$180' },
  metas:[
    { k:'retos', n:'Eu topo', x:'Cumpra cinco desafios da semana.' },
    { k:'primera', n:'Sua primeira impressão', x:'Termine uma impressão e guarde.' }, { k:'causa', n:'Bom olho', x:'Encontre a causa de uma falha.', deco:'cartel', da:'Um cartaz para sua parede' },
    { k:'variado', n:'Estante variada', x:'Tenha seis modelos diferentes à venda.' }, { k:'puesto', n:'Bom dia de feira', x:'Venda $600 num único dia de barraca.', deco:'luces', da:'Um cordão de luzes' },
    { k:'cumple', n:'Palavra de honra', x:'Entregue bem cinco encomendas.' }, { k:'fijo', n:'Cliente de confiança', x:'Consiga seu primeiro cliente fixo.', deco:'planta', da:'Uma planta' },
    { k:'mes', n:'Um mês completo', x:'Passe quatro semanas sem perder sua impressora.', deco:'diploma', da:'Um diploma na parede' }, { k:'libre', n:'Sem dívidas', x:'Termine de pagar sua impressora.', deco:'trofeo', da:'Um troféu' },
    { k:'dos', n:'Turno dobrado', x:'Tenha duas impressoras.' }, { k:'casos', n:'Detetive', x:'Descubra seis falhas diferentes.' }, { k:'fama', n:'Todos conhecem você', x:'Chegue a quatro estrelas e meia de fama.', deco:'alfombra', da:'Um tapete novo' },
    { k:'temp', n:'A tempo para a festa', x:'Venda 15 peças procuradas pela época do ano.' }, { k:'linea', n:'Daqui para outra cidade', x:'Receba sua primeira venda online.' }, { k:'estrellas', n:'Cinco estrelas', x:'Chegue a 4.5 de avaliação online.' },
    { k:'local', n:'De portas abertas', x:'Alugue sua própria loja.' }, { k:'equipo', n:'Você não está mais só', x:'Ensine três falhas a quem ajuda você.' }, { k:'seis', n:'Oficina cheia', x:'Tenha seis impressoras trabalhando ao mesmo tempo.' },
    { k:'propio', n:'É sua', x:'Compre a loja onde você trabalha.' }, { k:'fiel', n:'De longa data', x:'Entregue seis pedidos ao mesmo negócio.' },
    { k:'colores', n:'Todas as cores', x:'Venda uma peça de várias cores.' }, { k:'cinco', n:'Carteira de clientes', x:'Tenha quatro negócios como clientes fixos.' }, { k:'sabio', n:'Caderno cheio', x:'Junte 24 anotações.' }, { k:'ahorro', n:'Pé-de-meia', x:'Junte $15.000 sem dever nada.' },
  ],
  mini:{ tope:60, min:60, porPieza:1.5 },
};
D.pieza = id => D.piezas[id] || D.refs[id];
if (typeof module !== 'undefined') module.exports = D; else self.DATOS = D;
}
