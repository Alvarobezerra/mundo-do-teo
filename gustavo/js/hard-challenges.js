// 1.000 desafios extras em nível mais difícil para o Gustavo (h1 a h1000)
// Gerados de forma determinística (seed fixa) para manter os mesmos IDs e histórico em todos os aparelhos.

export const HARD_WORLDS = [
  { id: 'd_vasco_mat', name: 'Desafio Difícil do Vasco', icon: '⚓', color: '#18181b' },
  { id: 'd_roblox_logica', name: 'Roblox: Modo Hardcore', icon: '🎮', color: '#4338ca' },
  { id: 'd_multiplicacao', name: 'Arena da Multiplicação', icon: '✖️', color: '#0f766e' },
  { id: 'd_fracoes', name: 'Mestre das Frações', icon: '🍕', color: '#b45309' },
  { id: 'd_sequencias', name: 'Sequências Avançadas', icon: '🔢', color: '#7c3aed' },
  { id: 'd_tempo_dinheiro', name: 'Tempo & Finanças Pro', icon: '⏱️', color: '#0369a1' },
  { id: 'd_geometria', name: 'Geometria & Medidas Pro', icon: '📐', color: '#be185d' },
  { id: 'd_logica_enigmas', name: 'Enigmas & Balanças Pro', icon: '🧠', color: '#15803d' },
  { id: 'd_espelhos_pro', name: 'Espelhos Profissionais', icon: '🪞', color: '#6d28d9' },
  { id: 'd_robo_pro', name: 'Robô Bit: Labirinto Pro', icon: '🤖', color: '#1d4ed8' }
];

// PRNG determinístico (Mulberry32)
function createRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function rInt(rng, min, max) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function rPick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

function makeBannerSvg(bg, accent, topText, mainText, subText = '') {
  return () => `
    <svg viewBox="0 0 380 124" width="380" height="124">
      <rect x="8" y="8" width="364" height="108" rx="16" fill="${bg}" stroke="${accent}" stroke-width="2.5"/>
      <text x="190" y="38" text-anchor="middle" font-size="13" font-weight="900" fill="${accent}">${topText}</text>
      <text x="190" y="${subText ? 72 : 78}" text-anchor="middle" font-size="19" font-weight="900" fill="#ffffff">${mainText}</text>
      ${subText ? `<text x="190" y="100" text-anchor="middle" font-size="12" font-weight="800" fill="#cbd5e1">${subText}</text>` : ''}
    </svg>
  `;
}

function makeLightBannerSvg(bg, border, titleColor, topText, mainText, subText = '') {
  return () => `
    <svg viewBox="0 0 380 124" width="380" height="124">
      <rect x="8" y="8" width="364" height="108" rx="16" fill="${bg}" stroke="${border}" stroke-width="2.5"/>
      <text x="190" y="38" text-anchor="middle" font-size="13" font-weight="900" fill="${titleColor}">${topText}</text>
      <text x="190" y="${subText ? 72 : 78}" text-anchor="middle" font-size="19" font-weight="900" fill="#0f172a">${mainText}</text>
      ${subText ? `<text x="190" y="100" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">${subText}</text>` : ''}
    </svg>
  `;
}

function makeNumericOptions(rng, correct, unit = '', emoji = '🎯', minVal = 0, step = 1) {
  const wrongSet = new Set();
  const baseOffsets = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, -6, 8, -8, 10, -10];
  let guard = 0;
  while (wrongSet.size < 5 && guard < 120) {
    guard++;
    const off = rPick(rng, baseOffsets) * step;
    const val = correct + off;
    if (val >= minVal && val !== correct) {
      wrongSet.add(val);
    }
  }
  let fallback = correct + step;
  while (wrongSet.size < 5) {
    if (fallback !== correct && fallback >= minVal) wrongSet.add(fallback);
    fallback += step;
  }
  const wrongs = Array.from(wrongSet);
  const fmt = (v) => (unit ? `${v} ${unit}` : String(v));
  const choices = [
    { id: String(correct), label: fmt(correct), emoji },
    ...wrongs.slice(0, 3).map((v) => ({ id: String(v), label: fmt(v), emoji: '🔢' }))
  ];
  const distractorPool = wrongs.map((v) => ({ id: String(v), label: fmt(v), emoji: '🔢' }));
  return { choices, distractorPool, answer: String(correct) };
}

function makeMoneyOptions(rng, correct, emoji = '💰') {
  const wrongSet = new Set();
  const offsets = [-12, -8, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 8, 10, 12];
  let guard = 0;
  while (wrongSet.size < 5 && guard < 120) {
    guard++;
    const val = correct + rPick(rng, offsets);
    if (val >= 1 && val !== correct) wrongSet.add(val);
  }
  let fb = correct + 1;
  while (wrongSet.size < 5) {
    if (fb !== correct) wrongSet.add(fb);
    fb++;
  }
  const wrongs = Array.from(wrongSet);
  const choices = [
    { id: String(correct), label: `R$ ${correct}`, emoji },
    ...wrongs.slice(0, 3).map((v) => ({ id: String(v), label: `R$ ${v}`, emoji: '🪙' }))
  ];
  const distractorPool = wrongs.map((v) => ({ id: String(v), label: `R$ ${v}`, emoji: '🪙' }));
  return { choices, distractorPool, answer: String(correct) };
}

const FAMILY_ADULTS = ['papai Sabino', 'mamãe Laiane', 'Vô Paulo', 'Vó Leoide'];
const FAMILY_KIDS = ['a Gabriela', 'o primo Teo', 'o primo Paulo Arthur', 'o primo Heitor'];

// 1. DESAFIO DIFÍCIL DO VASCO (100)
function genVascoHard(rng, idx, globalId) {
  const variant = idx % 4;
  if (variant === 0) {
    // Pontos no Brasileirão (vitórias * 3 + empates * 1)
    const wins = rInt(rng, 4, 14);
    const draws = rInt(rng, 2, 9);
    const losses = rInt(rng, 1, 6);
    const pts = wins * 3 + draws;
    const opts = makeNumericOptions(rng, pts, 'pontos', '⚓', 5);
    return {
      id: globalId,
      worldId: 'd_vasco_mat',
      title: `Tabela do Vasco #${idx + 1}`,
      icon: '⚓',
      tag: 'Difícil • Vasco',
      type: 'choice',
      visualSvg: makeBannerSvg('#18181b', '#facc15', 'BRASILEIRÃO • SÃO JANUÁRIO ⚓', `${wins}V • ${draws}E • ${losses}D`, 'Vitória = 3 pts | Empate = 1 pt | Derrota = 0 pt'),
      prompt: `No campeonato, o Vasco conseguiu ${wins} vitórias, ${draws} empates e ${losses} derrotas. Sabendo que cada vitória vale 3 pontos e cada empate vale 1 ponto, quantos pontos o Vasco somou?`,
      ...opts,
      hint: `Multiplique as vitórias por 3 (${wins} × 3 = ${wins * 3}) e depois some os ${draws} pontos dos empates!`,
      curiosity: 'Multiplicar por 3 e somar os empates é exatamente como o computador calcula a tabela do Brasileirão!'
    };
  }
  if (variant === 1) {
    // Saldo de gols em 3 jogos
    const g1 = rInt(rng, 2, 5);
    const g2 = rInt(rng, 1, 5);
    const g3 = rInt(rng, 2, 6);
    const s1 = rInt(rng, 0, 2);
    const s2 = rInt(rng, 0, 2);
    const s3 = rInt(rng, 0, 2);
    const pro = g1 + g2 + g3;
    const contra = s1 + s2 + s3;
    const saldo = pro - contra;
    const opts = makeNumericOptions(rng, saldo, 'gols', '⚽', 0);
    return {
      id: globalId,
      worldId: 'd_vasco_mat',
      title: `Saldo na Colina #${idx + 1}`,
      icon: '⚽',
      tag: 'Difícil • Vasco',
      type: 'choice',
      visualSvg: makeBannerSvg('#18181b', '#facc15', 'SEQUÊNCIA DE 3 JOGOS DO VASCO', `${g1}×${s1}   •   ${g2}×${s2}   •   ${g3}×${s3}`, 'Saldo = Gols Feitos − Gols Sofridos'),
      prompt: `O Vasco jogou 3 partidas em São Januário com placares: ${g1}×${s1}, ${g2}×${s2} e ${g3}×${s3} (sempre o Vasco primeiro). Qual foi o saldo total de gols do Vasco nesses 3 jogos?`,
      ...opts,
      hint: `Some todos os gols do Vasco (${g1}+${g2}+${g3}=${pro}), some os sofridos (${s1}+${s2}+${s3}=${contra}) e faça ${pro} − ${contra}!`,
      curiosity: 'O saldo de gols decide quem fica na frente quando dois times empatam em pontos!'
    };
  }
  if (variant === 2) {
    // Ingressos + lanche em São Januário
    const adult = rPick(rng, FAMILY_ADULTS);
    const ticket = rInt(rng, 18, 35);
    const qtd = rInt(rng, 2, 4);
    const snack = rInt(rng, 8, 19);
    const total = ticket * qtd + snack;
    const paid = Math.ceil((total + rInt(rng, 5, 25)) / 10) * 10;
    const change = paid - total;
    const opts = makeMoneyOptions(rng, change, '🏟️');
    return {
      id: globalId,
      worldId: 'd_vasco_mat',
      title: `Bilheteria da Colina #${idx + 1}`,
      icon: '🎟️',
      tag: 'Difícil • OBEF',
      type: 'choice',
      visualSvg: makeBannerSvg('#18181b', '#facc15', 'DIA DE JOGO COM A FAMÍLIA', `${qtd} ingressos (R$ ${ticket}) + Lanche (R$ ${snack})`, `Pagou com R$ ${paid} — Quanto sobrou de troco?`),
      prompt: `O Gustavo foi ver o Vasco com ${adult}. Compraram ${qtd} ingressos de R$ ${ticket} cada e mais R$ ${snack} de pipoca e suco. Pagaram com R$ ${paid}. Quanto receberam de troco?`,
      ...opts,
      hint: `Primeiro calcule os ingressos: ${qtd} × ${ticket} = ${qtd * ticket}. Depois some o lanche (+ ${snack} = ${total}) e tire de ${paid}!`,
      curiosity: 'Resolver problemas de duas etapas (multiplicar, somar e subtrair) é o segredo das medalhas da OBEF!'
    };
  }
  // Meta de gols de artilheiros
  const g1 = rInt(rng, 12, 28);
  const diff = rInt(rng, 4, 15);
  const total = g1 + (g1 - diff);
  const opts = makeNumericOptions(rng, total, 'gols', '🏆', 10);
  return {
    id: globalId,
    worldId: 'd_vasco_mat',
    title: `Dupla de Ataque #${idx + 1}`,
    icon: '🏆',
    tag: 'Difícil • OBMEP',
    type: 'choice',
    visualSvg: makeBannerSvg('#18181b', '#facc15', 'ARTILHARIA CRUZMALTINA ⚓', `Camisa 10: ${g1} gols | Camisa 9: ${diff} a menos`, 'Quantos gols os dois fizeram juntos?'),
    prompt: `Na temporada do Vasco, o camisa 10 marcou ${g1} gols e o camisa 9 marcou ${diff} gols A MENOS que ele. Quantos gols os dois marcaram JUNTOS?`,
    ...opts,
    hint: `Primeiro descubra os gols do camisa 9: ${g1} − ${diff} = ${g1 - diff}. Agora some ${g1} + ${g1 - diff}!`,
    curiosity: 'Cuidado com a pegadinha: a pergunta pede a soma dos DOIS jogadores, não só do camisa 9!'
  };
}

// 2. ROBLOX: MODO HARDCORE (100)
function genRobloxHard(rng, idx, globalId) {
  const variant = idx % 4;
  if (variant === 0) {
    // Economia de Robux com 2 itens + troco
    const startRobux = rInt(rng, 13, 25) * 10;
    const item1 = rInt(rng, 25, 65);
    const item2 = rInt(rng, 20, 55);
    const left = startRobux - (item1 + item2);
    const opts = makeNumericOptions(rng, left, 'Robux', '💎', 0);
    const kid = rPick(rng, FAMILY_KIDS);
    return {
      id: globalId,
      worldId: 'd_roblox_logica',
      title: `Loja de Avatar #${idx + 1}`,
      icon: '💎',
      tag: 'Difícil • Roblox',
      type: 'choice',
      visualSvg: makeBannerSvg('#1e1b4b', '#38bdf8', 'LOJA DO ROBLOX 💎', `${startRobux} Robux − (${item1} + ${item2})`, 'Quanto sobrou na conta do Gustavo?'),
      prompt: `O Gustavo tinha ${startRobux} Robux. Ele comprou uma camisa do Vasco pro avatar por ${item1} Robux e um acessório para jogar com ${kid} por ${item2} Robux. Quantos Robux sobraram?`,
      ...opts,
      hint: `Some os dois gastos: ${item1} + ${item2} = ${item1 + item2}. Depois subtraia de ${startRobux}!`,
      curiosity: 'Somar os gastos antes de subtrair do saldo deixa a conta muito mais limpa!'
    };
  }
  if (variant === 1) {
    // Obby com saltos múltiplos e voltas
    const fase = rInt(rng, 15, 40);
    const saltos = rInt(rng, 3, 6);
    const tamSalto = rInt(rng, 4, 8);
    const caiu = rInt(rng, 5, 14);
    const finalFase = fase + saltos * tamSalto - caiu;
    const opts = makeNumericOptions(rng, finalFase, '', '🎮', 1);
    return {
      id: globalId,
      worldId: 'd_roblox_logica',
      title: `Mega Obby #${idx + 1}`,
      icon: '🎮',
      tag: 'Difícil • Roblox',
      type: 'choice',
      visualSvg: makeBannerSvg('#1e1b4b', '#38bdf8', 'PISTA DE OBBY • ROBLOX', `Bloco ${fase} + (${saltos} × ${tamSalto}) − ${caiu}`, 'Em qual bloco o avatar parou?'),
      prompt: `No Mega Obby do Roblox, o Gustavo estava no bloco ${fase}. Ele deu ${saltos} super pulos avançando ${tamSalto} blocos em cada pulo, mas escorregou e voltou ${caiu} blocos. Em qual bloco ele parou?`,
      ...opts,
      hint: `Primeiro multiplique: ${saltos} × ${tamSalto} = ${saltos * tamSalto}. Some ao ${fase} (${fase + saltos * tamSalto}) e tire ${caiu}!`,
      curiosity: 'Na matemática, a multiplicação sempre é feita antes da soma e da subtração!'
    };
  }
  if (variant === 2) {
    // Divisão de moedas em equipe com os primos
    const players = rPick(rng, [3, 4, 5]);
    const each = rInt(rng, 12, 29);
    const bonus = rInt(rng, 5, 18);
    const total = players * each;
    const gustavoFinal = each + bonus;
    const opts = makeNumericOptions(rng, gustavoFinal, 'moedas', '🪙', 10);
    return {
      id: globalId,
      worldId: 'd_roblox_logica',
      title: `Baú da Equipe #${idx + 1}`,
      icon: '🧰',
      tag: 'Difícil • Roblox',
      type: 'choice',
      visualSvg: makeBannerSvg('#1e1b4b', '#38bdf8', 'DIVISÃO DE TESOURO NO ROBLOX', `${total} moedas ÷ ${players} amigos + ${bonus} bônus`, 'Com quantas moedas o Gustavo ficou?'),
      prompt: `O Gustavo e sua turma (${players} jogadores ao todo!) dividiram igualmente ${total} moedas de um baú no Roblox. Depois, o Gustavo ganhou mais ${bonus} moedas de bônus de chefe. Com quantas moedas ele ficou?`,
      ...opts,
      hint: `Divida ${total} por ${players} (= ${each} para cada um) e depois some o bônus de ${bonus}!`,
      curiosity: 'Dividir igualmente e depois somar um bônus aparece direto em problemas de jogos e olimpíadas!'
    };
  }
  // Poder dobrando / triplicando
  const base = rInt(rng, 3, 9);
  const mult = rPick(rng, [2, 3]);
  const times = mult === 2 ? rInt(rng, 3, 4) : 3;
  const ans = base * Math.pow(mult, times);
  const opts = makeNumericOptions(rng, ans, 'pontos', '⚡', 10, mult);
  const labelMult = mult === 2 ? 'DOBRA (×2)' : 'TRIPLICA (×3)';
  return {
    id: globalId,
    worldId: 'd_roblox_logica',
    title: `Power-Up Infinito #${idx + 1}`,
    icon: '⚡',
    tag: 'Difícil • Potências',
    type: 'choice',
    visualSvg: makeBannerSvg('#1e1b4b', '#38bdf8', 'POWER-UP NO ROBLOX ⚡', `Começa com ${base} • ${labelMult} ${times} vezes`, 'Qual é o poder final do Gustavo?'),
    prompt: `No jogo de Roblox, o avatar do Gustavo começa com ${base} pontos de poder e pega ${times} poções seguidas. Cada poção ${labelMult} o poder atual! Qual será o poder final?`,
    ...opts,
    hint: `Vá multiplicando passo a passo por ${mult}, ${times} vezes seguidas: comece em ${base} → ${base * mult} → ...`,
    curiosity: 'Multiplicar o mesmo número várias vezes seguidas é o começo das POTÊNCIAS na matemática!'
  };
}

// 3. ARENA DA MULTIPLICAÇÃO & DIVISÃO (100)
function genMultDivHard(rng, idx, globalId) {
  const variant = idx % 4;
  if (variant === 0) {
    // 2 dígitos × 1 dígito
    const a = rInt(rng, 13, 39);
    const b = rInt(rng, 3, 9);
    const ans = a * b;
    const opts = makeNumericOptions(rng, ans, '', '✖️', 20);
    return {
      id: globalId,
      worldId: 'd_multiplicacao',
      title: `Super Multiplicação #${idx + 1}`,
      icon: '✖️',
      tag: 'Difícil • Mult',
      type: 'choice',
      visualSvg: makeLightBannerSvg('#f0fdfa', '#14b8a6', '#0f766e', 'CÁLCULO MENTAL TURBO', `${a}  ×  ${b}  =  ?`, `Dica: quebre em (${Math.floor(a / 10) * 10} × ${b}) + (${a % 10} × ${b})`),
      prompt: `O Gustavo juntou ${b} pacotes com ${a} figurinhas cada um. Quantas figurinhas ele tem ao todo?`,
      ...opts,
      hint: `Separe dezenas e unidades: ${Math.floor(a / 10) * 10} × ${b} = ${Math.floor(a / 10) * 10 * b}, e ${a % 10} × ${b} = ${(a % 10) * b}. Agora some os dois!`,
      curiosity: 'Quebrar um número grande em dezenas + unidades (propriedade distributiva) faz você multiplicar de cabeça rapidinho!'
    };
  }
  if (variant === 1) {
    // Divisão com resto (quantos sobram?)
    const divisor = rInt(rng, 4, 9);
    const quot = rInt(rng, 5, 14);
    const rem = rInt(rng, 1, divisor - 1);
    const total = divisor * quot + rem;
    const opts = makeNumericOptions(rng, rem, 'sobrando', '📦', 0);
    return {
      id: globalId,
      worldId: 'd_multiplicacao',
      title: `O Resto da Divisão #${idx + 1}`,
      icon: '📦',
      tag: 'Difícil • Divisão',
      type: 'choice',
      visualSvg: makeLightBannerSvg('#f0fdfa', '#14b8a6', '#0f766e', 'DIVISÃO COM RESTO', `${total} bolas ÷ ${divisor} sacolas iguais`, 'Quantas bolas SOBRAM fora das sacolas?'),
      prompt: `O Gustavo quer guardar ${total} bolas em ${divisor} sacolas, colocando a maior quantidade IGUAL possível em cada uma. Quantas bolas vão SOBRAR fora das sacolas?`,
      ...opts,
      hint: `Veja na tabuada do ${divisor} qual número chega mais perto de ${total} sem passar: ${divisor} × ${quot} = ${divisor * quot}! Quanto falta para ${total}?`,
      curiosity: 'O resto da divisão é sempre menor do que o número pelo qual estamos dividindo!'
    };
  }
  if (variant === 2) {
    // Fator oculto (? × b = total)
    const a = rInt(rng, 6, 18);
    const b = rInt(rng, 4, 9);
    const prod = a * b;
    const opts = makeNumericOptions(rng, a, '', '🔎', 2);
    return {
      id: globalId,
      worldId: 'd_multiplicacao',
      title: `Fator Misterioso #${idx + 1}`,
      icon: '🔎',
      tag: 'Difícil • Equação',
      type: 'choice',
      visualSvg: makeLightBannerSvg('#f0fdfa', '#14b8a6', '#0f766e', 'DESCUBRA O NÚMERO SECRETO', `?  ×  ${b}  =  ${prod}`, 'Qual número multiplicado por ' + b + ' dá ' + prod + '?'),
      prompt: `Qual número secreto deve entrar no lugar do "?" para que  ? × ${b} = ${prod}  seja verdadeiro?`,
      ...opts,
      hint: `Divida ${prod} por ${b} para descobrir o número secreto!`,
      curiosity: 'A divisão é a operação inversa da multiplicação — uma desfaz a outra!'
    };
  }
  // Caixas e pacotes (multiplicação em 2 etapas)
  const boxes = rInt(rng, 3, 6);
  const packs = rInt(rng, 3, 6);
  const items = rInt(rng, 4, 8);
  const total = boxes * packs * items;
  const opts = makeNumericOptions(rng, total, 'cartas', '🃏', 10, 2);
  return {
    id: globalId,
    worldId: 'd_multiplicacao',
    title: `Caixas de Coleção #${idx + 1}`,
    icon: '🃏',
    tag: 'Difícil • Mult',
    type: 'choice',
    visualSvg: makeLightBannerSvg('#f0fdfa', '#14b8a6', '#0f766e', 'MULTIPLICAÇÃO EM CADEIA', `${boxes} caixas × ${packs} pacotes × ${items} cartas`, 'Quantas cartas há ao todo?'),
    prompt: `O Gustavo, o Teo e o Paulo Arthur têm ${boxes} caixas. Cada caixa tem ${packs} pacotes, e cada pacote tem ${items} cartas de futebol. Quantas cartas existem ao todo?`,
    ...opts,
    hint: `Faça por partes: primeiro ${boxes} × ${packs} = ${boxes * packs} pacotes. Depois ${boxes * packs} × ${items}!`,
    curiosity: 'Na multiplicação você pode multiplicar em qualquer ordem que o resultado é sempre o mesmo!'
  };
}

// 4. MESTRE DAS FRAÇÕES (100)
function genFractionsHard(rng, idx, globalId) {
  const variant = idx % 3;
  if (variant === 0) {
    // Fração de uma quantidade (a/b de N)
    const pairs = [
      [2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 8], [5, 8], [1, 4], [1, 3]
    ];
    const [num, den] = rPick(rng, pairs);
    const k = rInt(rng, 3, 12);
    const total = den * k;
    const ans = num * k;
    const opts = makeNumericOptions(rng, ans, '', '🍕', 1);
    return {
      id: globalId,
      worldId: 'd_fracoes',
      title: `Fração de Campeão #${idx + 1}`,
      icon: '🍕',
      tag: 'Difícil • Frações',
      type: 'choice',
      visualSvg: makeLightBannerSvg('#fffbeb', '#f59e0b', '#b45309', 'QUANTO VALE A FRAÇÃO?', `${num}/${den}  de  ${total}  =  ?`, `Divida por ${den} e multiplique por ${num}!`),
      prompt: `O Gustavo tinha ${total} figurinhas do Vasco e deu ${num}/${den} delas para a Gabriela e os primos. Quantas figurinhas ele deu?`,
      ...opts,
      hint: `Primeiro descubra quanto é 1/${den} de ${total}: ${total} ÷ ${den} = ${k}. Agora pegue ${num} partes: ${k} × ${num}!`,
      curiosity: 'Para achar uma fração de um número, divida pelo número de baixo (denominador) e multiplique pelo de cima (numerador)!'
    };
  }
  if (variant === 1) {
    // Quanto SOBROU depois da fração?
    const pairs = [[1, 3], [1, 4], [2, 5], [1, 5], [2, 3], [3, 4]];
    const [num, den] = rPick(rng, pairs);
    const k = rInt(rng, 4, 14);
    const total = den * k;
    const spent = num * k;
    const left = total - spent;
    const opts = makeNumericOptions(rng, left, '', '🍰', 1);
    return {
      id: globalId,
      worldId: 'd_fracoes',
      title: `O Que Sobrou? #${idx + 1}`,
      icon: '🍰',
      tag: 'Difícil • Frações',
      type: 'choice',
      visualSvg: makeLightBannerSvg('#fffbeb', '#f59e0b', '#b45309', 'FRAÇÃO E RESTO', `Total: ${total} • Usou ${num}/${den}`, 'Quanto SOBROU no final?'),
      prompt: `A Vó Leoide fez ${total} brigadeiros. O Gustavo e os primos comeram ${num}/${den} de todos os brigadeiros! Quantos brigadeiros SOBRARAM na bandeja?`,
      ...opts,
      hint: `Eles comeram ${num}/${den} de ${total}, que é ${spent}. Agora faça ${total} − ${spent}!`,
      curiosity: 'Se você usou uma parte da fração, o que sobra é sempre o total menos essa parte!'
    };
  }
  // Problema em 2 etapas com frações (deu 1/3, depois metade do que sobrou)
  const k = rInt(rng, 2, 10);
  const total = 6 * k; // divisível por 3 e sobra 4k (par!)
  const firstGive = total / 3;
  const rem1 = total - firstGive;
  const secondGive = rem1 / 2;
  const left = rem1 - secondGive;
  const opts = makeNumericOptions(rng, left, '', '🧁', 1);
  return {
    id: globalId,
    worldId: 'd_fracoes',
    title: `Divisão em 2 Etapas #${idx + 1}`,
    icon: '🧁',
    tag: 'Difícil • OBMEP',
    type: 'choice',
    visualSvg: makeLightBannerSvg('#fffbeb', '#f59e0b', '#b45309', 'DESAFIO DAS DUAS ETAPAS', `Começou com ${total} → deu 1/3 → deu metade do resto`, 'Com quanto ficou no final?'),
    prompt: `A mamãe Laiane comprou ${total} docinhos. Deu 1/3 para a Gabriela e depois deu METADE do que sobrou para o Heitor. Quantos docinhos ficaram para o Gustavo?`,
    ...opts,
    hint: `1/3 de ${total} é ${firstGive}, então sobram ${rem1}. Metade de ${rem1} é ${secondGive}!`,
    curiosity: 'Ler etapa por etapa sem pular o "do que sobrou" é uma habilidade nível ouro na OBMEP!'
  };
}

// 5. SEQUÊNCIAS AVANÇADAS (100)
function genSequencesHard(rng, idx, globalId) {
  const variant = idx % 4;
  if (variant === 0) {
    // Passo crescente (+2, +3, +4, +5...)
    const start = rInt(rng, 1, 15);
    const d0 = rInt(rng, 2, 5);
    const seq = [start];
    for (let i = 0; i < 4; i++) seq.push(seq[seq.length - 1] + d0 + i);
    const ans = seq[seq.length - 1] + d0 + 4;
    const opts = makeNumericOptions(rng, ans, '', '🔢', 5);
    return {
      id: globalId,
      worldId: 'd_sequencias',
      title: `Salto Crescente #${idx + 1}`,
      icon: '📈',
      tag: 'Difícil • Padrões',
      type: 'choice',
      visualSvg: makeBannerSvg('#2e1065', '#c084fc', 'DESCUBRA O PRÓXIMO NÚMERO', `${seq.join('  •  ')}  •  ?`, 'Observe de quanto em quanto os saltos aumentam!'),
      prompt: `Qual é o próximo número da sequência: ${seq.join(', ')}, ... ?`,
      ...opts,
      hint: `Veja os saltos: +${d0}, +${d0 + 1}, +${d0 + 2}, +${d0 + 3}... O próximo salto é +${d0 + 4}!`,
      curiosity: 'Quando a diferença entre números também forma uma sequência, chamamos de progressão de 2ª ordem!'
    };
  }
  if (variant === 1) {
    // Tipo Fibonacci (soma dos 2 anteriores)
    const a = rInt(rng, 2, 8);
    const b = rInt(rng, 3, 10);
    const seq = [a, b, a + b, a + 2 * b, 2 * a + 3 * b];
    const ans = seq[3] + seq[4];
    const opts = makeNumericOptions(rng, ans, '', '🌀', 5);
    return {
      id: globalId,
      worldId: 'd_sequencias',
      title: `Código Fibonacci #${idx + 1}`,
      icon: '🌀',
      tag: 'Difícil • Padrões',
      type: 'choice',
      visualSvg: makeBannerSvg('#2e1065', '#c084fc', 'SOMA DOS DOIS ANTERIORES', `${seq.join('  •  ')}  •  ?`, 'Cada número é a soma dos 2 anteriores!'),
      prompt: `Nesta sequência secreta do Roblox, cada número é a soma dos dois anteriores: ${seq.join(', ')}, ... Qual vem depois?`,
      ...opts,
      hint: `Some os dois últimos números da fila: ${seq[3]} + ${seq[4]}!`,
      curiosity: 'A sequência de Fibonacci aparece na natureza em girassóis, pinhas e até em espirais de galáxias!'
    };
  }
  if (variant === 2) {
    // Dobro + offset (×2 + c)
    const start = rInt(rng, 2, 6);
    const c = rPick(rng, [1, 2, -1]);
    const seq = [start];
    for (let i = 0; i < 3; i++) seq.push(seq[seq.length - 1] * 2 + c);
    const ans = seq[seq.length - 1] * 2 + c;
    const opts = makeNumericOptions(rng, ans, '', '🚀', 5);
    const ruleText = c > 0 ? `dobra e soma ${c}` : `dobra e tira ${Math.abs(c)}`;
    return {
      id: globalId,
      worldId: 'd_sequencias',
      title: `Máquina Secreta #${idx + 1}`,
      icon: '⚙️',
      tag: 'Difícil • Padrões',
      type: 'choice',
      visualSvg: makeBannerSvg('#2e1065', '#c084fc', 'SEQUÊNCIA DA MÁQUINA', `${seq.join('  •  ')}  •  ?`, 'Descubra a regra secreta!'),
      prompt: `A máquina numérica gera esta sequência: ${seq.join(', ')}, ... Qual número sai em seguida?`,
      ...opts,
      hint: `A regra da máquina é: ${ruleText}! Faça (${seq[3]} × 2) ${c > 0 ? `+ ${c}` : `− ${Math.abs(c)}`}!`,
      curiosity: 'Encontrar regras ocultas em sequências é uma das habilidades favoritas dos cientistas da computação!'
    };
  }
  // Sequência alternada (+a, -b)
  const start = rInt(rng, 10, 30);
  const up = rInt(rng, 5, 11);
  const down = rInt(rng, 2, up - 2);
  const seq = [start, start + up, start + up - down, start + 2 * up - down, start + 2 * up - 2 * down];
  const ans = seq[4] + up;
  const opts = makeNumericOptions(rng, ans, '', '🔀', 1);
  return {
    id: globalId,
    worldId: 'd_sequencias',
    title: `Sobe e Desce #${idx + 1}`,
    icon: '🔀',
    tag: 'Difícil • Padrões',
    type: 'choice',
    visualSvg: makeBannerSvg('#2e1065', '#c084fc', 'PADRÃO ALTERNADO', `${seq.join('  •  ')}  •  ?`, 'Um passo sobe, o outro desce!'),
    prompt: `Observe a sequência que sobe e desce: ${seq.join(', ')}, ... Qual é o próximo número?`,
    ...opts,
    hint: `O padrão alterna: +${up}, depois −${down}, depois +${up}, depois −${down}... Agora é a vez de somar +${up}!`,
    curiosity: 'Sequências alternadas têm duas regras se revezando em cada passo!'
  };
}

// 6. TEMPO, CALENDÁRIO & FINANÇAS PRO (100)
function genTimeMoneyHard(rng, idx, globalId) {
  const variant = idx % 3;
  if (variant === 0) {
    // Hora de término com horas e minutos
    const h = rInt(rng, 8, 19);
    const m = rPick(rng, [15, 20, 25, 30, 35, 40, 45, 50]);
    const durH = rInt(rng, 1, 2);
    const durM = rPick(rng, [25, 30, 35, 40, 45, 50]);
    const totalMin = h * 60 + m + durH * 60 + durM;
    const endH = Math.floor(totalMin / 60);
    const endM = totalMin % 60;
    const fmt = (hh, mm) => `${hh}h${String(mm).padStart(2, '0')}`;
    const ansStr = fmt(endH, endM);
    const wrongSet = new Set();
    const offsets = [-30, -20, -15, -10, 10, 15, 20, 30, 60];
    while (wrongSet.size < 4) {
      const wm = totalMin + rPick(rng, offsets);
      const s = fmt(Math.floor(wm / 60), ((wm % 60) + 60) % 60);
      if (s !== ansStr) wrongSet.add(s);
    }
    const wrongs = Array.from(wrongSet);
    return {
      id: globalId,
      worldId: 'd_tempo_dinheiro',
      title: `Cronômetro do Jogo #${idx + 1}`,
      icon: '⏱️',
      tag: 'Difícil • Tempo',
      type: 'choice',
      visualSvg: makeLightBannerSvg('#f0f9ff', '#0284c7', '#0369a1', 'HORÁRIO DO JOGO DO VASCO', `Início: ${fmt(h, m)}  +  Duração: ${durH}h${durM}min`, 'A que horas termina?'),
      prompt: `Um jogo do Vasco começou às ${fmt(h, m)} e durou ${durH} hora(s) e ${durM} minutos (com intervalo e acréscimos). A que horas o jogo terminou?`,
      choices: [
        { id: ansStr, label: ansStr, emoji: '⏱️' },
        ...wrongs.slice(0, 3).map((w) => ({ id: w, label: w, emoji: '🕒' }))
      ],
      distractorPool: wrongs.map((w) => ({ id: w, label: w, emoji: '🕒' })),
      answer: ansStr,
      hint: `Some primeiro as horas (${h} + ${durH} = ${h + durH}h), depois some os minutos (${m} + ${durM} = ${m + durM} min). Lembre que 60 min vira +1 hora!`,
      curiosity: 'Como cada hora tem 60 minutos, sempre que a soma dos minutos passa de 60, trocamos 60 minutos por 1 hora extra!'
    };
  }
  if (variant === 1) {
    // Dia da semana daqui a N dias (aritmética modular mod 7)
    const days = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
    const startIdx = rInt(rng, 0, 6);
    const addDays = rInt(rng, 10, 32);
    const endIdx = (startIdx + addDays) % 7;
    const ans = days[endIdx];
    const wrongDays = days.filter((d) => d !== ans);
    const pickedWrongs = [];
    while (pickedWrongs.length < 4) {
      const cand = rPick(rng, wrongDays);
      if (!pickedWrongs.includes(cand)) pickedWrongs.push(cand);
    }
    return {
      id: globalId,
      worldId: 'd_tempo_dinheiro',
      title: `Calendário da Final #${idx + 1}`,
      icon: '📅',
      tag: 'Difícil • Lógica',
      type: 'choice',
      visualSvg: makeLightBannerSvg('#f0f9ff', '#0284c7', '#0369a1', 'CONTAGEM NO CALENDÁRIO', `Hoje: ${days[startIdx]}  →  Daqui a ${addDays} dias`, 'Qual dia da semana será?'),
      prompt: `Hoje é ${days[startIdx]}. Daqui a exatamente ${addDays} dias será o torneio de futebol do Gustavo! Em qual dia da semana vai cair o torneio?`,
      choices: [
        { id: ans, label: ans, emoji: '📅' },
        ...pickedWrongs.slice(0, 3).map((d) => ({ id: d, label: d, emoji: '📆' }))
      ],
      distractorPool: pickedWrongs.map((d) => ({ id: d, label: d, emoji: '📆' })),
      answer: ans,
      hint: `A cada 7 dias volta para ${days[startIdx]}! Divida ${addDays} por 7: dá ${Math.floor(addDays / 7)} semanas inteiras e sobram ${addDays % 7} dias. Conte ${addDays % 7} dias depois de ${days[startIdx]}!`,
      curiosity: 'Usar o resto da divisão por 7 é um truque genial chamado aritmética modular!'
    };
  }
  // Poupança semanal para meta
  const adult = rPick(rng, FAMILY_ADULTS);
  const perWeek = rInt(rng, 8, 18);
  const weeks = rInt(rng, 4, 9);
  const already = rInt(rng, 10, 40);
  const goal = already + perWeek * weeks;
  const opts = makeNumericOptions(rng, weeks, 'semanas', '💰', 2);
  return {
    id: globalId,
    worldId: 'd_tempo_dinheiro',
    title: `Meta do Cofrinho #${idx + 1}`,
    icon: '🐷',
    tag: 'Difícil • OBEF',
    type: 'choice',
    visualSvg: makeLightBannerSvg('#f0f9ff', '#0284c7', '#0369a1', 'PLANEJAMENTO FINANCEIRO', `Meta: R$ ${goal} | Já tem: R$ ${already}`, `Guarda R$ ${perWeek} por semana — Quantas semanas faltam?`),
    prompt: `O Gustavo quer comprar uma chuteira nova de R$ ${goal} com a ajuda de ${adult}. Ele já tem R$ ${already} no cofrinho e consegue guardar R$ ${perWeek} por semana. Em quantas semanas ele completa o valor?`,
    ...opts,
    hint: `Primeiro veja quanto falta: ${goal} − ${already} = ${goal - already} reais. Depois divida por ${perWeek}!`,
    curiosity: 'Saber planejar quanto tempo falta para atingir uma meta é educação financeira de verdade!'
  };
}

// 7. GEOMETRIA & MEDIDAS PRO (100)
function genGeometryHard(rng, idx, globalId) {
  const variant = idx % 4;
  if (variant === 0) {
    // Perímetro do campo de futebol / base Roblox
    const w = rInt(rng, 12, 35);
    const h = rInt(rng, 8, 25);
    const perim = 2 * (w + h);
    const opts = makeNumericOptions(rng, perim, 'metros', '📐', 20, 2);
    return {
      id: globalId,
      worldId: 'd_geometria',
      title: `Perímetro do Campo #${idx + 1}`,
      icon: '📐',
      tag: 'Difícil • Geometria',
      type: 'choice',
      visualSvg: makeLightBannerSvg('#fdf2f8', '#ec4899', '#be185d', 'VOLTA COMPLETA NO CAMPO', `Comprimento: ${w} m  ×  Largura: ${h} m`, 'Qual é o perímetro (contorno total)?'),
      prompt: `O campo retangular onde o Gustavo e os primos jogam futebol mede ${w} metros de comprimento por ${h} metros de largura. Quantos metros tem uma volta completa (perímetro) em torno do campo?`,
      ...opts,
      hint: `Um retângulo tem 2 lados de ${w} m e 2 lados de ${h} m: faça ${w} + ${w} + ${h} + ${h}!`,
      curiosity: 'Perímetro é a soma de todos os lados — como se você cercasse o campo inteiro com uma fita!'
    };
  }
  if (variant === 1) {
    // Área da base no Roblox
    const w = rInt(rng, 6, 16);
    const h = rInt(rng, 5, 14);
    const area = w * h;
    const opts = makeNumericOptions(rng, area, 'blocos²', '🧱', 15);
    return {
      id: globalId,
      worldId: 'd_geometria',
      title: `Área da Base Roblox #${idx + 1}`,
      icon: '🧱',
      tag: 'Difícil • Área',
      type: 'choice',
      visualSvg: makeLightBannerSvg('#fdf2f8', '#ec4899', '#be185d', 'PISO DA BASE NO ROBLOX', `${w} blocos de largura × ${h} blocos de comprimento`, 'Quantos blocos quadrados cobrem o piso todo?'),
      prompt: `O Gustavo e a Gabriela construíram uma base retangular no Roblox com ${w} blocos de largura e ${h} blocos de comprimento. Quantos blocos quadrados (área) são necessários para cobrir o piso inteiro?`,
      ...opts,
      hint: `A área de um retângulo é largura × comprimento: faça ${w} × ${h}!`,
      curiosity: 'Enquanto o perímetro mede a borda, a ÁREA mede todo o espaço de dentro!'
    };
  }
  if (variant === 2) {
    // Descobrir o lado do quadrado dado o perímetro
    const side = rInt(rng, 7, 24);
    const perim = side * 4;
    const opts = makeNumericOptions(rng, side, 'cm', '⬜', 2);
    return {
      id: globalId,
      worldId: 'd_geometria',
      title: `Lado do Quadrado #${idx + 1}`,
      icon: '⬜',
      tag: 'Difícil • OBMEP',
      type: 'choice',
      visualSvg: makeLightBannerSvg('#fdf2f8', '#ec4899', '#be185d', 'QUADRADO PERFEITO', `Perímetro total = ${perim} cm`, 'Quanto mede CADA lado?'),
      prompt: `Um pôster quadrado do Vasco tem ${perim} cm de perímetro (a soma dos 4 lados iguais). Quanto mede CADA lado desse pôster?`,
      ...opts,
      hint: `Como o quadrado tem 4 lados exatamente iguais, divida ${perim} por 4!`,
      curiosity: 'No quadrado, sabendo o perímetro você descobre o lado dividindo por 4 — e daí já pode até calcular a área!'
    };
  }
  // Conversão de medidas (m/cm ou L/mL)
  const useMeters = idx % 8 < 4;
  if (useMeters) {
    const m = rInt(rng, 2, 8);
    const extraCm = rInt(rng, 15, 85);
    const totalCm = m * 100 + extraCm;
    const opts = makeNumericOptions(rng, totalCm, 'cm', '📏', 100, 5);
    return {
      id: globalId,
      worldId: 'd_geometria',
      title: `Conversão de Medidas #${idx + 1}`,
      icon: '📏',
      tag: 'Difícil • Medidas',
      type: 'choice',
      visualSvg: makeLightBannerSvg('#fdf2f8', '#ec4899', '#be185d', 'METROS PARA CENTÍMETROS', `${m} metros e ${extraCm} cm  =  ? cm`, 'Lembre: 1 metro = 100 centímetros'),
      prompt: `A trave do gol de treino do Gustavo mede ${m} metros e ${extraCm} centímetros de largura. Quantos CENTÍMETROS ela mede ao todo?`,
      ...opts,
      hint: `Multiplique ${m} × 100 = ${m * 100} cm e some os ${extraCm} cm!`,
      curiosity: '"Centi" significa centésima parte — por isso 1 metro tem exatamente 100 centímetros!'
    };
  }
  const liters = rInt(rng, 2, 6);
  const mlPerCup = rPick(rng, [200, 250, 500]);
  const cups = (liters * 1000) / mlPerCup;
  const opts = makeNumericOptions(rng, cups, 'copos', '🥤', 2);
  return {
    id: globalId,
    worldId: 'd_geometria',
    title: `Garrafão de Suco #${idx + 1}`,
    icon: '🥤',
    tag: 'Difícil • Medidas',
    type: 'choice',
    visualSvg: makeLightBannerSvg('#fdf2f8', '#ec4899', '#be185d', 'LITROS E MILILITROS', `${liters} litros ÷ copos de ${mlPerCup} mL`, 'Lembre: 1 litro = 1.000 mL'),
    prompt: `A mamãe Laiane preparou ${liters} litros de suco para depois do futebol com os primos. Quantos copos de ${mlPerCup} mL dá para encher completamente?`,
    ...opts,
    hint: `${liters} litros = ${liters * 1000} mL. Veja quantos copos de ${mlPerCup} mL cabem em 1.000 mL (${1000 / mlPerCup}) e multiplique por ${liters}!`,
    curiosity: '1 litro sempre equivale a 1.000 mililitros (mL)!'
  };
}

// 8. ENIGMAS & BALANÇAS PRO (100)
function genLogicHard(rng, idx, globalId) {
  const variant = idx % 4;
  if (variant === 0) {
    // Sistema de 2 equações (balança): A + B = S1, 2A + B = S2
    const a = rInt(rng, 5, 19);
    const b = rInt(rng, 4, 18);
    const s1 = a + b;
    const s2 = 2 * a + b;
    const opts = makeNumericOptions(rng, a, '', '⚖️', 1);
    return {
      id: globalId,
      worldId: 'd_logica_enigmas',
      title: `Balança Secreta #${idx + 1}`,
      icon: '⚖️',
      tag: 'Difícil • Álgebra',
      type: 'choice',
      visualSvg: makeLightBannerSvg('#f0fdf4', '#22c55e', '#15803d', 'ENIGMA DA BALANÇA ⚖️', `⚽ + 🏆 = ${s1}    |    ⚽ + ⚽ + 🏆 = ${s2}`, 'Quanto vale 1 bola ⚽?'),
      prompt: `Na balança mágica: 1 bola ⚽ + 1 troféu 🏆 pesam ${s1}. Já 2 bolas ⚽⚽ + 1 troféu 🏆 pesam ${s2}. Quanto vale 1 bola ⚽?`,
      ...opts,
      hint: `Compare as duas balanças! A segunda tem apenas 1 bola ⚽ a mais que a primeira. Faça ${s2} − ${s1}!`,
      curiosity: 'Você acabou de resolver um sistema de equações de álgebra usando só o raciocínio visual!'
    };
  }
  if (variant === 1) {
    // Sistema: A + B = S, A - B = D -> quanto vale A?
    const b = rInt(rng, 6, 22);
    const diff = rInt(rng, 2, 12) * 2;
    const a = b + diff;
    const sum = a + b;
    const opts = makeNumericOptions(rng, a, '', '🧠', 5);
    return {
      id: globalId,
      worldId: 'd_logica_enigmas',
      title: `Soma e Diferença #${idx + 1}`,
      icon: '🧠',
      tag: 'Difícil • OBMEP',
      type: 'choice',
      visualSvg: makeLightBannerSvg('#f0fdf4', '#22c55e', '#15803d', 'ENIGMA DOS PRIMOS', `Juntos têm ${sum} figurinhas`, `Gustavo tem ${diff} a mais que o Teo`),
      prompt: `O Gustavo e o primo Teo têm juntos ${sum} figurinhas do campeonato. O Gustavo tem ${diff} figurinhas A MAIS que o Teo. Quantas figurinhas tem o Gustavo?`,
      ...opts,
      hint: `Tire a diferença (${sum} − ${diff} = ${sum - diff}) e divida por 2 para achar o do Teo (${b}). Depois some ${diff} para achar o do Gustavo!`,
      curiosity: 'Esse é um dos problemas clássicos mais famosos da OBMEP e do Canguru de Matemática!'
    };
  }
  if (variant === 2) {
    // Problema de idades (diferença de idade nunca muda!)
    const ageKid = rInt(rng, 7, 12);
    const ageAdult = rInt(rng, 32, 46);
    const years = rInt(rng, 5, 15);
    const futureSum = (ageKid + years) + (ageAdult + years);
    const opts = makeNumericOptions(rng, futureSum, 'anos', '🎂', 30);
    return {
      id: globalId,
      worldId: 'd_logica_enigmas',
      title: `Enigma das Idades #${idx + 1}`,
      icon: '🎂',
      tag: 'Difícil • Lógica',
      type: 'choice',
      visualSvg: makeLightBannerSvg('#f0fdf4', '#22c55e', '#15803d', 'VIAGEM NO TEMPO 🎂', `Hoje: Gustavo (${ageKid}) e Sabino (${ageAdult})`, `Daqui a ${years} anos, qual será a SOMA das idades?`),
      prompt: `Hoje o Gustavo tem ${ageKid} anos e o papai Sabino tem ${ageAdult} anos. Daqui a ${years} anos, qual será a SOMA das idades dos dois juntos?`,
      ...opts,
      hint: `Atenção: os DOIS envelhecem ${years} anos! Gustavo terá ${ageKid + years} e Sabino terá ${ageAdult + years}. Agora some!`,
      curiosity: 'Muita gente esquece de somar os anos para as DUAS pessoas — você não caiu nessa pegadinha!'
    };
  }
  // Problema do "pensar de trás para frente"
  const start = rInt(rng, 5, 22);
  const mult = rPick(rng, [2, 3]);
  const add = rInt(rng, 4, 15);
  const result = start * mult + add;
  const opts = makeNumericOptions(rng, start, '', '🔮', 1);
  return {
    id: globalId,
    worldId: 'd_logica_enigmas',
    title: `De Trás para Frente #${idx + 1}`,
    icon: '🔮',
    tag: 'Difícil • Lógica',
    type: 'choice',
    visualSvg: makeLightBannerSvg('#f0fdf4', '#22c55e', '#15803d', 'ADIVINHE O NÚMERO INICIAL', `?  →  ×${mult}  →  +${add}  →  ${result}`, 'Desfaça os passos de trás para frente!'),
    prompt: `A Gabriela pensou em um número secreto, multiplicou por ${mult}, somou ${add} e o resultado deu ${result}. Em qual número ela pensou no começo?`,
    ...opts,
    hint: `Faça o caminho ao contrário: primeiro tire ${add} (${result} − ${add} = ${result - add}) e depois divida por ${mult}!`,
    curiosity: 'Resolver de trás para frente invertendo as operações é uma super técnica de resolução de problemas!'
  };
}

// 9. ESPELHOS PROFISSIONAIS (100 - 6x4)
function genSymmetryPro(rng, idx, globalId) {
  const themes = [
    'Cruz de Malta Pro', 'Escudo da Colina', 'Avatar Hardcore Roblox', 'Castelo do Obby',
    'Troféu da Libertadores', 'Nave da Galáxia', 'Armadura Lendária', 'Estádio São Januário',
    'Coroa do Campeão', 'Portal Secreto Roblox'
  ];
  const pattern = [];
  let filled = 0;
  for (let r = 0; r < 6; r++) {
    const a = rInt(rng, 0, 1);
    const b = rInt(rng, 0, 1);
    pattern.push([a, b]);
    filled += a + b;
  }
  // Garantir padrão denso e não trivial (pelo menos 5 quadrados preenchidos)
  if (filled < 5) {
    pattern[0] = [1, 1];
    pattern[2] = [1, 0];
    pattern[4] = [0, 1];
    pattern[5] = [1, 1];
  }
  const theme = themes[idx % themes.length];
  return {
    id: globalId,
    worldId: 'd_espelhos_pro',
    title: `${theme} #${idx + 1}`,
    icon: '🪞',
    tag: 'Difícil • Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#2e1065" stroke="#c084fc" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">
          🪞 ${theme} (${idx + 1}/100)
        </text>
      </svg>
    `,
    prompt: 'Modo Profissional (6 linhas)! Pinte o lado direito exatamente espelhado com o lado esquerdo!',
    leftPattern: pattern,
    hint: 'Olhe linha por linha! O que está perto da linha amarela na esquerda fica perto dela na direita; o que está na ponta fica na ponta!',
    curiosity: 'Espelhar grades maiores treina sua memória visual e percepção espacial!'
  };
}

// 10. ROBÔ BIT: LABIRINTO PRO (100 - 6x6 com BFS garantido)
function shortestPathLen(size, start, goal, wallSet) {
  const q = [[start[0], start[1], 0]];
  const seen = new Set([`${start[0]},${start[1]}`]);
  const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  while (q.length) {
    const [r, c, d] = q.shift();
    if (r === goal[0] && c === goal[1]) return d;
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      const k = `${nr},${nc}`;
      if (nr >= 0 && nr < size && nc >= 0 && nc < size && !wallSet.has(k) && !seen.has(k)) {
        seen.add(k);
        q.push([nr, nc, d + 1]);
      }
    }
  }
  return -1;
}

function genRobotPro(rng, idx, globalId) {
  const size = 6;
  const corners = [
    [[5, 0], [0, 5]],
    [[0, 0], [5, 5]],
    [[5, 5], [0, 0]],
    [[0, 5], [5, 0]]
  ];
  const [start, goal] = corners[idx % corners.length];
  const startKey = `${start[0]},${start[1]}`;
  const goalKey = `${goal[0]},${goal[1]}`;

  // Gerar obstáculos densos (11 a 13 pedras) garantindo caminho válido por BFS
  let bestWalls = [];
  let bestDist = 10;
  for (let attempt = 0; attempt < 25; attempt++) {
    const wallSet = new Set();
    const targetWalls = rInt(rng, 11, 14);
    let tries = 0;
    while (wallSet.size < targetWalls && tries < 100) {
      tries++;
      const r = rInt(rng, 0, size - 1);
      const c = rInt(rng, 0, size - 1);
      const k = `${r},${c}`;
      if (k !== startKey && k !== goalKey && !wallSet.has(k)) {
        wallSet.add(k);
      }
    }
    const dist = shortestPathLen(size, start, goal, wallSet);
    if (dist >= 10 && dist <= 18) {
      bestWalls = Array.from(wallSet).map((k) => k.split(',').map(Number));
      bestDist = dist;
      if (dist >= 12) break; // Preferir labirintos com curvas!
    }
  }
  if (!bestWalls.length) {
    bestWalls = [[1, 1], [1, 2], [2, 3], [3, 1], [3, 4], [4, 2], [4, 4], [0, 3], [2, 0], [5, 3]];
    bestDist = shortestPathLen(size, start, goal, new Set(bestWalls.map((w) => `${w[0]},${w[1]}`)));
  }

  const themes = [
    'Labirinto São Januário', 'Obby Hardcore Roblox', 'Campo Minado do Bit',
    'Circuito dos Primos', 'Trilha do Almirante', 'Arena Pro do Gustavo'
  ];
  const theme = themes[idx % themes.length];
  return {
    id: globalId,
    worldId: 'd_robo_pro',
    title: `${theme} #${idx + 1}`,
    icon: '🤖',
    tag: 'Difícil • Robô 6×6',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#172554" stroke="#60a5fa" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">
          🤖 ${theme} (${idx + 1}/100)
        </text>
      </svg>
    `,
    prompt: 'Labirinto 6×6 Nível Difícil! Planeje a rota completa do Robô Bit 🤖 desviando das pedras 🪨 até a estrela ⭐!',
    gridSize: size,
    start,
    goal,
    walls: bestWalls,
    hint: `Existe um caminho secreto que chega na estrela em ${bestDist} passos! Trace com o dedo antes de apertar as setas!`,
    curiosity: 'Planejar rotas em grades 6×6 com desvios é exatamente como funciona o GPS e a programação de robôs da OBR!'
  };
}

function buildHardChallenges() {
  const rng = createRng(20261227);
  const generators = [
    genVascoHard,
    genRobloxHard,
    genMultDivHard,
    genFractionsHard,
    genSequencesHard,
    genTimeMoneyHard,
    genGeometryHard,
    genLogicHard,
    genSymmetryPro,
    genRobotPro
  ];
  const list = [];
  let seqNum = 1;
  for (const gen of generators) {
    for (let i = 0; i < 100; i++) {
      list.push(gen(rng, i, `h${seqNum}`));
      seqNum++;
    }
  }
  return list;
}

export const HARD_CHALLENGES = buildHardChallenges();
