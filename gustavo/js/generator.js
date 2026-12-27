// Gerador procedural de desafios visuais para o Gustavo (100% offline no navegador)
// Cria desafios infinitos inspirados em OBMEP Mirim, OBEF, OBR e Bebras com Vasco, Roblox, Futebol e a família do Gustavo!

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function makeNumericOptions(correct, unit, minVal = 1) {
  const wrongSet = new Set();
  const offsets = [-3, -2, -1, 1, 2, 3, 4, -4, 5];
  while (wrongSet.size < 5) {
    const val = correct + pick(offsets);
    if (val >= minVal && val !== correct) {
      wrongSet.add(val);
    }
  }
  const wrongs = Array.from(wrongSet);
  const emoji = pick(['🔢', '✨', '🎯', '⚓', '🎮']);
  const choices = [
    { id: String(correct), label: unit ? `${correct} ${unit}` : String(correct), emoji },
    ...wrongs.slice(0, 3).map((v) => ({
      id: String(v),
      label: unit ? `${v} ${unit}` : String(v),
      emoji: '🔢'
    }))
  ];
  const distractorPool = wrongs.map((v) => ({
    id: String(v),
    label: unit ? `${v} ${unit}` : String(v),
    emoji: '🔢'
  }));
  return { choices, distractorPool, answer: String(correct) };
}

function genItensEscondidos() {
  const total = randInt(10, 18);
  const hidden = randInt(3, Math.min(9, total - 3));
  const visible = total - hidden;
  const person = pick(['A Gabriela', 'O primo Teo', 'O primo Paulo Arthur', 'O primo Heitor']);
  const item = pick([
    { name: 'blocos de Roblox', icon: '🧱', cover: 'CAIXA ROBLOX' },
    { name: 'figurinhas do Vasco', icon: '⚓', cover: 'ÁLBUM' },
    { name: 'bolas de futebol', icon: '⚽', cover: 'SACOLA' }
  ]);

  let iconsSvg = '';
  for (let i = 0; i < visible; i++) {
    const col = i % 5;
    const row = Math.floor(i / 5);
    iconsSvg += `<text x="${38 + col * 36}" y="${48 + row * 36}" font-size="24">${item.icon}</text>`;
  }

  const opts = makeNumericOptions(hidden, '', 1);
  return {
    id: `gen_escondido_${total}_${hidden}`,
    worldId: 'infinito',
    title: 'O Que Ficou Escondido?',
    icon: item.icon,
    tag: 'Contagem (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 140" width="380" height="140">
        <rect x="10" y="10" width="360" height="120" rx="16" fill="#fff7ed" stroke="#fdba74" stroke-width="2"/>
        ${iconsSvg}
        <ellipse cx="290" cy="74" rx="64" ry="42" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
        <text x="290" y="68" text-anchor="middle" font-size="12" font-weight="900" fill="#475569">${item.cover}</text>
        <text x="290" y="90" text-anchor="middle" font-size="18" font-weight="900" fill="#ea580c">? ${item.icon}</text>
      </svg>
    `,
    prompt: `O Gustavo tinha ${total} ${item.name} na mesa, mas ${person} cobriu alguns de brincadeira! Quantos ficaram escondidos?`,
    ...opts,
    hint: `Conte os ${visible} que estão fora. Quanto falta de ${visible} para chegar em ${total}?`,
    curiosity: 'Descobrir o que falta para completar o total é uma estratégia clássica da OBMEP Mirim!'
  };
}

function genCorridaObby() {
  const start = randInt(8, 13);
  const right = randInt(2, 5);
  const left = randInt(right + 2, start + right - 2);
  const pos = start + right - left;
  const back = start - pos;

  const opts = makeNumericOptions(back, 'blocos', 1);
  return {
    id: `gen_obby_${start}_${right}_${left}`,
    worldId: 'infinito',
    title: 'Pista do Obby no Roblox',
    icon: '🎮',
    tag: 'Medidas (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 120" width="380" height="120">
        <rect x="14" y="60" width="352" height="38" rx="8" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
        <text x="190" y="85" text-anchor="middle" font-size="15" font-weight="900" fill="#713f12">
          Bloco ${start}  →  +${right} blocos  →  -${left} blocos
        </text>
        <text x="190" y="42" text-anchor="middle" font-size="28">🎮</text>
      </svg>
    `,
    prompt: `No Obby do Roblox, o avatar do Gustavo começou no bloco ${start}, pulou ${right} blocos para a direita e depois voltou ${left} blocos para a esquerda. Quantos blocos ele precisa avançar para voltar ao bloco ${start}?`,
    ...opts,
    hint: `Do ${start}, somando ${right} vai para ${start + right}. Tirando ${left}, para no ${pos}. Quanto falta de ${pos} até ${start}?`,
    curiosity: 'Andar para a direita soma e andar para a esquerda subtrai — exatamente como na reta numérica!'
  };
}

function genCantinaVovo() {
  const bill = pick([10, 20]);
  const p1 = randInt(2, Math.floor(bill / 2) - 1);
  const p2 = randInt(2, Math.floor(bill / 2) - 1);
  const change = bill - (p1 + p2);
  const place = pick([
    'na cantina de São Januário com o papai Sabino',
    'na lanchonete com a mamãe Laiane',
    'na padaria com o Vô Paulo e a Vó Leoide'
  ]);
  const items = pick([
    { a: '🧃 Suco', b: '🥪 Lanche' },
    { a: '🍿 Pipoca', b: '🥤 Refri' },
    { a: '🍦 Sorvete', b: '🍰 Bolo' }
  ]);

  const opts = makeNumericOptions(change, 'reais', 1);
  return {
    id: `gen_cantina_${bill}_${p1}_${p2}`,
    worldId: 'infinito',
    title: 'Troco da Lanchonete',
    icon: '🪙',
    tag: 'Finanças (OBEF)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 130" width="380" height="130">
        <rect x="10" y="10" width="360" height="110" rx="16" fill="#fefce8" stroke="#fde047" stroke-width="2"/>
        <rect x="28" y="34" width="90" height="54" rx="8" fill="#bbf7d0" stroke="#16a34a" stroke-width="3"/>
        <text x="73" y="68" text-anchor="middle" font-size="20" font-weight="900" fill="#14532d">R$ ${bill}</text>
        <text x="200" y="54" text-anchor="middle" font-size="18" font-weight="800" fill="#1e293b">${items.a}: R$ ${p1}</text>
        <text x="200" y="88" text-anchor="middle" font-size="18" font-weight="800" fill="#1e293b">${items.b}: R$ ${p2}</text>
        <text x="318" y="70" text-anchor="middle" font-size="18" font-weight="900" fill="#4f46e5">Troco?</text>
      </svg>
    `,
    prompt: `O Gustavo levou R$ ${bill} para comprar um lanche ${place}. Comprou ${items.a} (R$ ${p1}) e ${items.b} (R$ ${p2}). Quanto sobrou de troco?`,
    ...opts,
    hint: `Primeiro some o que ele gastou: ${p1} + ${p2} = ${p1 + p2}. Agora faça ${bill} - ${p1 + p2}!`,
    curiosity: 'Conferir o troco rapidinho de cabeça evita erros no dia a dia!'
  };
}

function genSequenciaVasco() {
  const step = pick([2, 3, 4, 5]);
  const start = randInt(1, 5);
  const nth = randInt(6, 8);
  const seq = [start, start + step, start + step * 2, start + step * 3];
  const ans = start + step * (nth - 1);

  const opts = makeNumericOptions(ans, '', 2);
  return {
    id: `gen_seq_${start}_${step}_${nth}`,
    worldId: 'infinito',
    title: 'Treino em São Januário',
    icon: '⚓',
    tag: 'Padrões (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 120" width="380" height="120">
        <rect x="10" y="10" width="360" height="100" rx="16" fill="#18181b"/>
        <text x="190" y="42" text-anchor="middle" font-size="13" font-weight="900" fill="#facc15">CONTANDO NO TREINO DO VASCO ⚓</text>
        <text x="190" y="78" text-anchor="middle" font-size="22" font-weight="900" fill="#ffffff">${seq.join('  •  ')}  ...  (${nth}º = ?)</text>
      </svg>
    `,
    prompt: `No treino de futebol do Vasco com o Gustavo, os jogadores contam de ${step} em ${step}: no 1º toque falaram ${seq[0]}, no 2º falaram ${seq[1]}, no 3º falaram ${seq[2]}... Que número falaram no ${nth}º toque?`,
    ...opts,
    hint: `Cada passo soma +${step}! Continue somando ${step} até chegar na ${nth}ª posição!`,
    curiosity: 'Descobrir de quanto em quanto uma sequência aumenta é o segredo para prever qualquer posição!'
  };
}

function genSimetriaInfinita() {
  const pattern = [];
  let filled = 0;
  for (let r = 0; r < 4; r++) {
    const a = randInt(0, 1);
    const b = randInt(0, 1);
    pattern.push([a, b]);
    filled += a + b;
  }
  if (filled < 3) {
    pattern[0] = [1, 1];
    pattern[1][0] = 1;
  }
  return {
    id: `gen_sym_${Date.now()}`,
    worldId: 'infinito',
    title: 'Espelho Infinito do Roblox',
    icon: '🪞',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          Espelhe este mapa inédito!
        </text>
      </svg>
    `,
    prompt: 'Pinte o lado direito para ficar exatamente espelhado com o lado esquerdo!',
    leftPattern: pattern,
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Você acabou de resolver um desafio único gerado na hora!'
  };
}

function genRoboInfinito() {
  const size = 5;
  const start = [4, 0];
  const goal = [0, 4];
  const safePath = new Set(['4,0', '0,4']);
  let r = 4;
  let c = 0;
  while (r > 0 || c < 4) {
    if (r > 0 && c < 4) {
      if (Math.random() < 0.5) r--;
      else c++;
    } else if (r > 0) {
      r--;
    } else {
      c++;
    }
    safePath.add(`${r},${c}`);
  }

  const candidates = [];
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      if (!safePath.has(`${i},${j}`)) candidates.push([i, j]);
    }
  }
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }
  const walls = candidates.slice(0, 5);

  return {
    id: `gen_robo_${Date.now()}`,
    worldId: 'infinito',
    title: 'Obby Infinito do Robô Bit',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="14" font-weight="800" fill="#3730a3">
          Guie o Bit 🤖 até a estrela ⭐!
        </text>
      </svg>
    `,
    prompt: 'Programe os passos do Robô Bit 🤖 desviando dos blocos 🪨 até chegar na estrela ⭐!',
    gridSize: size,
    start,
    goal,
    walls,
    hint: 'Sempre existe um caminho livre subindo ⬆️ e indo para a direita ➡️! Olhe bem onde não tem pedra!',
    curiosity: 'Criar mapas no Roblox e programar robôs usa a mesma lógica de passos e desvios!'
  };
}

const GENERATORS = [
  genItensEscondidos,
  genCorridaObby,
  genCantinaVovo,
  genSequenciaVasco,
  genSimetriaInfinita,
  genRoboInfinito
];

let lastGenIdx = -1;

export function generateRandomChallenge() {
  let idx = randInt(0, GENERATORS.length - 1);
  if (idx === lastGenIdx) {
    idx = (idx + 1) % GENERATORS.length;
  }
  lastGenIdx = idx;
  return GENERATORS[idx]();
}
