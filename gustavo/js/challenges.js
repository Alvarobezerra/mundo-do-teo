// Banco de desafios visuais para o Gustavo (Vasco da Gama, Futebol, Roblox e Família)
// Alterna entre mecânicas lúdicas de jogos e problemas visuais inspirados em olimpíadas de conhecimento.

export const WORLDS = [
  {
    id: 'ilha',
    name: 'Ilha dos Padrões',
    icon: '🌴',
    color: '#10b981'
  },
  {
    id: 'oficina',
    name: 'Oficina do Robô Bit',
    icon: '🤖',
    color: '#4f46e5'
  },
  {
    id: 'estrelas',
    name: 'Estação das Estrelas',
    icon: '🚀',
    color: '#0ea5e9'
  },
  {
    id: 'planeta',
    name: 'Planeta & Missões',
    icon: '🌍',
    color: '#f59e0b'
  },
  {
    id: 'enigmas',
    name: 'Vale dos Enigmas',
    icon: '🧩',
    color: '#8b5cf6'
  },
  {
    id: 'lab',
    name: 'Laboratório Maluco',
    icon: '🧪',
    color: '#ec4899'
  },
  {
    id: 'galaxia',
    name: 'Galáxia & Tesouro',
    icon: '🪐',
    color: '#0284c7'
  },
  {
    id: 'copa',
    name: 'Copa da Família & Roblox',
    icon: '⚽',
    color: '#18181b'
  },
  {
    id: 'espaco',
    name: 'Espaço do Gustavo',
    icon: '🛸',
    color: '#0369a1'
  },
  {
    id: 'vasco_historia',
    name: 'Gigante da Colina',
    icon: '⚓',
    color: '#18181b'
  },
  {
    id: 'espelhos',
    name: 'Arena dos Espelhos',
    icon: '🪞',
    color: '#8b5cf6'
  },
  {
    id: 'circuito_bit',
    name: 'Circuito do Robô Bit',
    icon: '🤖',
    color: '#4f46e5'
  },
  {
    id: 'super_olimpiada',
    name: 'Super Olimpíada do Gustavo',
    icon: '🏆',
    color: '#f59e0b'
  },
  {
    id: 'sao_januario',
    name: 'São Januário & Roblox',
    icon: '💢',
    color: '#18181b'
  }
];

export const STICKERS = [
  {
    id: 'explorador',
    emoji: '🧭',
    title: 'Primeiro Passo',
    desc: 'Completou o 1º desafio!',
    condition: (state) => Object.keys(state.completed).length >= 1
  },
  {
    id: 'construtor',
    emoji: '🧱',
    title: 'Olho de Águia',
    desc: 'Contou os cubos escondidos!',
    condition: (state) => Boolean(state.completed['c2'])
  },
  {
    id: 'espelho',
    emoji: '🪞',
    title: 'Mestre do Espelho',
    desc: 'Dominou a simetria mágica!',
    condition: (state) => Boolean(state.completed['c3'])
  },
  {
    id: 'programador',
    emoji: '🤖',
    title: 'Piloto do Bit',
    desc: 'Guiou o Robô Bit até a estrela!',
    condition: (state) => Boolean(state.completed['c5'])
  },
  {
    id: 'astronomo',
    emoji: '🌙',
    title: 'Observador Lunar',
    desc: 'Acertou o segredo das fases da Lua!',
    condition: (state) => Boolean(state.completed['c9'])
  },
  {
    id: 'campeao',
    emoji: '🏆',
    title: 'Super Explorador',
    desc: 'Conquistou 15 estrelas ou mais!',
    condition: (state) => state.totalStars >= 15
  },
  {
    id: 'foguete',
    emoji: '🚀',
    title: 'Engenheiro Espacial',
    desc: 'Acertou o ângulo do foguete!',
    condition: (state) => Boolean(state.completed['c13'])
  },
  {
    id: 'cofre',
    emoji: '💰',
    title: 'Guardião do Cofrinho',
    desc: 'Calculou o troco na cantina!',
    condition: (state) => Boolean(state.completed['c14'])
  },
  {
    id: 'detetive',
    emoji: '🕵️',
    title: 'Decifrador de Códigos',
    desc: 'Desvendou o código secreto!',
    condition: (state) => Boolean(state.completed['c18'])
  },
  {
    id: 'cientista',
    emoji: '🧪',
    title: 'Cientista Curioso',
    desc: 'Completou o Laboratório Maluco!',
    condition: (state) => ['c21', 'c22', 'c23', 'c24'].every((id) => Boolean(state.completed[id]))
  },
  {
    id: 'mestre',
    emoji: '👑',
    title: 'Lenda da Galáxia',
    desc: 'Conquistou 50 estrelas ou mais!',
    condition: (state) => state.totalStars >= 50
  },
  {
    id: 'vasco',
    emoji: '⚓',
    title: 'Craque da Colina',
    desc: 'Acertou o desafio das camisas do Vasco!',
    condition: (state) => Boolean(state.completed['c33'])
  },
  {
    id: 'familia',
    emoji: '🎮',
    title: 'Craque em Família',
    desc: 'Ajudou a Gabriela e os primos nos desafios!',
    condition: (state) => Boolean(state.completed['c29']) && Boolean(state.completed['c35'])
  },
  {
    id: 'astronauta',
    emoji: '🛸',
    title: 'Explorador da OBA',
    desc: 'Completou os desafios espaciais da Lua e Foguetes!',
    condition: (state) => Boolean(state.completed['c37']) && Boolean(state.completed['c40'])
  },
  {
    id: 'maquinista',
    emoji: '🚂',
    title: 'Maquinista da Farinha',
    desc: 'Descobriu o tamanho da locomotiva!',
    condition: (state) => Boolean(state.completed['c43'])
  },
  {
    id: 'gigante',
    emoji: '💢',
    title: 'Gigante da Colina',
    desc: 'Zerou o quiz especial do Vasco da Gama!',
    condition: (state) => ['c45', 'c46', 'c47', 'c48', 'c49', 'c50'].every((id) => Boolean(state.completed[id]))
  }
];

function svgClock(hour, minute) {
  const hourAngle = ((hour % 12) + minute / 60) * 30;
  const minAngle = minute * 6;
  return `
    <svg viewBox="0 0 120 120" width="96" height="96" aria-hidden="true">
      <circle cx="60" cy="60" r="52" fill="#ffffff" stroke="#4f46e5" stroke-width="6"/>
      <circle cx="60" cy="16" r="3" fill="#94a3b8"/>
      <circle cx="104" cy="60" r="3" fill="#94a3b8"/>
      <circle cx="60" cy="104" r="3" fill="#94a3b8"/>
      <circle cx="16" cy="60" r="3" fill="#94a3b8"/>
      <line x1="60" y1="60" x2="60" y2="32" stroke="#1e293b" stroke-width="5" stroke-linecap="round"
        transform="rotate(${hourAngle} 60 60)"/>
      <line x1="60" y1="60" x2="60" y2="20" stroke="#ef4444" stroke-width="3.5" stroke-linecap="round"
        transform="rotate(${minAngle} 60 60)"/>
      <circle cx="60" cy="60" r="5" fill="#4f46e5"/>
    </svg>
  `;
}

function isoCube(x, y, topColor, leftColor, rightColor) {
  // Isometric cube centered around (x, y)
  return `
    <g transform="translate(${x}, ${y})">
      <polygon points="0,-24 24,-12 0,0 -24,-12" fill="${topColor}" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="-24,-12 0,0 0,26 -24,14" fill="${leftColor}" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="24,-12 0,0 0,26 24,14" fill="${rightColor}" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
    </g>
  `;
}

export const CHALLENGES = [
  // --- MUNDO 1: ILHA DOS PADRÕES ---
  {
    id: 'c1',
    worldId: 'ilha',
    title: 'A Ponte das Pedras',
    icon: '🪨',
    tag: 'Padrões',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 420 120" width="420" height="120">
        <rect x="10" y="75" width="400" height="30" rx="15" fill="#bae6fd"/>
        <circle cx="48" cy="60" r="24" fill="#3b82f6" stroke="#1d4ed8" stroke-width="4"/>
        <polygon points="116,36 142,84 90,84" fill="#facc15" stroke="#ca8a04" stroke-width="4" stroke-linejoin="round"/>
        <rect x="160" y="38" width="46" height="46" rx="8" fill="#10b981" stroke="#047857" stroke-width="4"/>
        <circle cx="252" cy="60" r="24" fill="#3b82f6" stroke="#1d4ed8" stroke-width="4"/>
        <polygon points="320,36 346,84 294,84" fill="#facc15" stroke="#ca8a04" stroke-width="4" stroke-linejoin="round"/>
        <rect x="364" y="36" width="46" height="48" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="3" stroke-dasharray="6 4"/>
        <text x="387" y="68" text-anchor="middle" font-size="26" font-weight="900" fill="#475569">?</text>
      </svg>
    `,
    prompt: 'Para atravessar o rio, o Gustavo pisa nas pedras seguindo uma ordem. Qual pedra vem no lugar do "?"?',
    choices: [
      { id: 'a', label: 'Círculo Azul', emoji: '🔵' },
      { id: 'b', label: 'Quadrado Verde', emoji: '🟩' },
      { id: 'c', label: 'Triângulo Amarelo', emoji: '🔺' },
      { id: 'd', label: 'Estrela Roxa', emoji: '🟣' }
    ],
    answer: 'b',
    hint: 'Olhe a sequência: Círculo Azul, Triângulo Amarelo, Quadrado Verde... e depois começa tudo de novo!',
    curiosity: 'Descobrir padrões ajuda nosso cérebro a prever o futuro — os cientistas usam isso até para prever o tempo!'
  },
  {
    id: 'c2',
    worldId: 'ilha',
    title: 'A Torre de Cubos',
    icon: '🧱',
    tag: 'Visão 3D',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 260 180" width="260" height="180">
        <!-- Back/bottom layer (2x2 base, 1 hidden behind!) -->
        ${isoCube(130, 86, '#93c5fd', '#60a5fa', '#3b82f6')}
        ${isoCube(106, 98, '#93c5fd', '#60a5fa', '#3b82f6')}
        ${isoCube(154, 98, '#93c5fd', '#60a5fa', '#3b82f6')}
        ${isoCube(130, 110, '#93c5fd', '#60a5fa', '#3b82f6')}
        <!-- Second layer (2 cubes on back-left and back) -->
        ${isoCube(130, 60, '#fde047', '#facc15', '#eab308')}
        ${isoCube(106, 72, '#fde047', '#facc15', '#eab308')}
        <!-- Top layer (1 cube) -->
        ${isoCube(130, 34, '#6ee7b7', '#34d399', '#10b981')}
      </svg>
    `,
    prompt: 'Quantos cubos de madeira foram usados no total para montar esta torre? (Cuidado: existem cubos escondidos embaixo!)',
    choices: [
      { id: '5', label: '5 cubos', emoji: '5️⃣' },
      { id: '6', label: '6 cubos', emoji: '6️⃣' },
      { id: '7', label: '7 cubos', emoji: '7️⃣' },
      { id: '8', label: '8 cubos', emoji: '8️⃣' }
    ],
    distractorPool: [
      { id: '4', label: '4 cubos', emoji: '4️⃣' },
      { id: '5', label: '5 cubos', emoji: '5️⃣' },
      { id: '6', label: '6 cubos', emoji: '6️⃣' },
      { id: '8', label: '8 cubos', emoji: '8️⃣' },
      { id: '9', label: '9 cubos', emoji: '9️⃣' },
      { id: '10', label: '10 cubos', emoji: '🔟' }
    ],
    answer: '7',
    hint: 'Conte por andares! No andar de baixo cabem 4 cubos (2 na frente e 2 atrás). No do meio tem 2 amarelos, e no topo tem 1 verde.',
    curiosity: 'Arquitetos e criadores de jogos como Roblox usam a visão 3D para imaginar o que está atrás dos blocos!'
  },
  {
    id: 'c3',
    worldId: 'ilha',
    title: 'Espelho Mágico',
    icon: '🪞',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 70" width="280" height="70">
        <rect x="10" y="10" width="260" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="41" text-anchor="middle" font-size="16" font-weight="800" fill="#3730a3">
          Toque nos quadrados da direita para espelhar!
        </text>
      </svg>
    `,
    prompt: 'Pinte os quadrados do lado direito para que eles fiquem igualzinhos a um reflexo no espelho!',
    // 4 rows x 4 cols. Left 2 cols are fixed, right 2 cols are interactive.
    leftPattern: [
      [1, 0],
      [1, 1],
      [0, 1],
      [1, 0]
    ],
    hint: 'O que está perto da linha pontilhada amarela na esquerda também deve ficar perto dela na direita!',
    curiosity: 'As asas das borboletas e as folhas de muitas árvores têm simetria — um lado é o espelho do outro!'
  },
  {
    id: 'c4',
    worldId: 'ilha',
    title: 'Balança das Frutas',
    icon: '⚖️',
    tag: 'Raciocínio',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 150" width="380" height="150">
        <!-- Scale 1 -->
        <rect x="15" y="12" width="165" height="126" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="35" y1="95" x2="160" y2="95" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
        <polygon points="97,95 85,120 110,120" fill="#64748b"/>
        <text x="58" y="82" text-anchor="middle" font-size="30">🍉</text>
        <text x="97" y="80" text-anchor="middle" font-size="18" font-weight="900" fill="#4f46e5">=</text>
        <text x="135" y="82" text-anchor="middle" font-size="24">🍎🍎</text>
        <!-- Scale 2 -->
        <rect x="200" y="12" width="165" height="126" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="220" y1="95" x2="345" y2="95" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
        <polygon points="282,95 270,120 295,120" fill="#64748b"/>
        <text x="242" y="82" text-anchor="middle" font-size="28">🍎</text>
        <text x="278" y="80" text-anchor="middle" font-size="18" font-weight="900" fill="#4f46e5">=</text>
        <text x="320" y="82" text-anchor="middle" font-size="20">🍓🍓🍓</text>
      </svg>
    `,
    prompt: 'Se 1 melancia pesa igual a 2 maçãs, e 1 maçã pesa igual a 3 morangos... quantos morangos equilibram 1 melancia?',
    choices: [
      { id: '3', label: '3 morangos', emoji: '🍓' },
      { id: '5', label: '5 morangos', emoji: '🍓' },
      { id: '6', label: '6 morangos', emoji: '🍓' },
      { id: '8', label: '8 morangos', emoji: '🍓' }
    ],
    distractorPool: [
      { id: '2', label: '2 morangos', emoji: '🍓' },
      { id: '3', label: '3 morangos', emoji: '🍓' },
      { id: '4', label: '4 morangos', emoji: '🍓' },
      { id: '5', label: '5 morangos', emoji: '🍓' },
      { id: '7', label: '7 morangos', emoji: '🍓' },
      { id: '8', label: '8 morangos', emoji: '🍓' },
      { id: '9', label: '9 morangos', emoji: '🍓' }
    ],
    answer: '6',
    hint: 'Cada maçã vale 3 morangos. Como a melancia vale 2 maçãs, temos 3 morangos + 3 morangos!',
    curiosity: 'Trocar uma coisa por outra que vale o mesmo é o segredo por trás de todas as equações matemáticas!'
  },

  // --- MUNDO 2: OFICINA DO ROBÔ BIT ---
  {
    id: 'c5',
    worldId: 'oficina',
    title: 'Guia do Robô Bit',
    icon: '🤖',
    tag: 'Programação',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          Monte os passos e aperte Testar!
        </text>
      </svg>
    `,
    prompt: 'Ajude o Robô Bit 🤖 a chegar na estrela ⭐ sem bater nas pedras 🪨!',
    gridSize: 4,
    start: [0, 0],
    goal: [2, 3],
    walls: [[1, 1], [1, 2], [2, 1]],
    hint: 'Você pode ir primeiro para baixo ou para a direita, desviando das pedras cinzas do meio!',
    curiosity: 'Dar instruções passo a passo para um robô se chama algoritmo — é assim que os videogames funcionam!'
  },
  {
    id: 'c6',
    worldId: 'oficina',
    title: 'Hora do Foguete',
    icon: '⏰',
    tag: 'Tempo',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 280 130" width="280" height="130">
        <rect x="10" y="10" width="260" height="110" rx="18" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <g transform="translate(26, 17)">
          ${svgClock(3, 0)}
        </g>
        <text x="195" y="55" text-anchor="middle" font-size="16" font-weight="900" fill="#1e293b">Agora são 3 horas.</text>
        <text x="195" y="82" text-anchor="middle" font-size="15" font-weight="800" fill="#4f46e5">+ 2 horas e meia</text>
      </svg>
    `,
    prompt: 'O relógio marca 3 horas. O foguete do Bit vai decolar daqui a 2 horas e meia. Qual relógio mostra a hora da decolagem?',
    choices: [
      { id: 'a', label: '5:00', svg: svgClock(5, 0) },
      { id: 'b', label: '5:30', svg: svgClock(5, 30) },
      { id: 'c', label: '6:00', svg: svgClock(6, 0) },
      { id: 'd', label: '4:30', svg: svgClock(4, 30) }
    ],
    answer: 'b',
    hint: '3 horas + 2 horas dá 5 horas. Com mais meia hora, o ponteiro grande aponta para baixo (no 6, que é 30 minutos)!',
    curiosity: 'Os ponteiros do relógio dão voltas em círculos de 12 horas — por isso 3 + 2 = 5!'
  },
  {
    id: 'c7',
    worldId: 'oficina',
    title: 'Festa da Pizza',
    icon: '🍕',
    tag: 'Divisão',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 260 150" width="260" height="150">
        <circle cx="130" cy="75" r="62" fill="#f59e0b" stroke="#b45309" stroke-width="4"/>
        <circle cx="130" cy="75" r="52" fill="#fde047"/>
        <!-- 8 slices -->
        <line x1="130" y1="23" x2="130" y2="127" stroke="#b45309" stroke-width="2.5"/>
        <line x1="78" y1="75" x2="182" y2="75" stroke="#b45309" stroke-width="2.5"/>
        <line x1="93" y1="38" x2="167" y2="112" stroke="#b45309" stroke-width="2.5"/>
        <line x1="167" y1="38" x2="93" y2="112" stroke="#b45309" stroke-width="2.5"/>
        <!-- Pepperoni dots -->
        <circle cx="115" cy="52" r="5" fill="#ef4444"/>
        <circle cx="148" cy="55" r="5" fill="#ef4444"/>
        <circle cx="152" cy="92" r="5" fill="#ef4444"/>
        <circle cx="110" cy="95" r="5" fill="#ef4444"/>
        <circle cx="132" cy="108" r="5" fill="#ef4444"/>
      </svg>
    `,
    prompt: 'Esta pizza tem 8 fatias. O Gustavo e mais 3 amigos (4 crianças ao todo!) vão dividir igualmente. Quantas fatias cada um ganha?',
    choices: [
      { id: '1', label: '1 fatia', emoji: '🍕' },
      { id: '2', label: '2 fatias', emoji: '🍕🍕' },
      { id: '3', label: '3 fatias', emoji: '🍕🍕🍕' },
      { id: '4', label: '4 fatias', emoji: '🍕🍕🍕🍕' }
    ],
    answer: '2',
    hint: 'Atenção: são 4 crianças (o Gustavo + 3 amigos). Se você der 2 fatias para cada uma das 4 crianças, dá 2 + 2 + 2 + 2 = 8!',
    curiosity: 'Ler com calma ("Gustavo e mais 3 amigos") é um superpoder que evita pegadinhas em qualquer desafio!'
  },
  {
    id: 'c8',
    worldId: 'oficina',
    title: 'Os Cabos Coloridos',
    icon: '🔌',
    tag: 'Lógica',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 340 150" width="340" height="150">
        <rect x="15" y="15" width="310" height="120" rx="18" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <!-- Left plugs -->
        <circle cx="55" cy="42" r="14" fill="#ef4444"/>
        <text x="55" y="47" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">1</text>
        <circle cx="55" cy="78" r="14" fill="#3b82f6"/>
        <text x="55" y="83" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">2</text>
        <circle cx="55" cy="114" r="14" fill="#10b981"/>
        <text x="55" y="119" text-anchor="middle" fill="#fff" font-weight="900" font-size="14">3</text>
        <!-- Tangled wires -->
        <path d="M 69 42 C 140 42, 180 114, 265 114" fill="none" stroke="#ef4444" stroke-width="5"/>
        <path d="M 69 78 C 140 78, 170 42, 265 42" fill="none" stroke="#3b82f6" stroke-width="5"/>
        <path d="M 69 114 C 140 114, 180 78, 265 78" fill="none" stroke="#10b981" stroke-width="5"/>
        <!-- Right machines -->
        <rect x="265" y="27" width="42" height="30" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="3"/>
        <text x="286" y="48" text-anchor="middle" font-size="18">⚡</text>
        <rect x="265" y="63" width="42" height="30" rx="8" fill="#e0e7ff" stroke="#6366f1" stroke-width="3"/>
        <text x="286" y="84" text-anchor="middle" font-size="18">🎵</text>
        <rect x="265" y="99" width="42" height="30" rx="8" fill="#dcfce7" stroke="#22c55e" stroke-width="3"/>
        <text x="286" y="120" text-anchor="middle" font-size="18">💡</text>
      </svg>
    `,
    prompt: 'Siga os fios com os olhos! Qual tomada liga a lâmpada 💡 lá embaixo?',
    choices: [
      { id: '1', label: 'Tomada 1 (Vermelha)', emoji: '🔴' },
      { id: '2', label: 'Tomada 2 (Azul)', emoji: '🔵' },
      { id: '3', label: 'Tomada 3 (Verde)', emoji: '🟢' },
      { id: 'nenhuma', label: 'Nenhuma delas', emoji: '❌' }
    ],
    answer: '1',
    hint: 'Coloque o dedo na Lâmpada 💡 e volte pelo fio dela até o lado esquerdo!',
    curiosity: 'Seguir caminhos de trás para frente é uma técnica famosa que os detetives e matemáticos usam!'
  },

  // --- MUNDO 3: ESTAÇÃO DAS ESTRELAS ---
  {
    id: 'c9',
    worldId: 'estrelas',
    title: 'Fases da Lua',
    icon: '🌙',
    tag: 'Astronomia',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 115" width="380" height="115">
        <rect x="8" y="8" width="364" height="99" rx="18" fill="#0f172a"/>
        <!-- Lua Nova -->
        <circle cx="55" cy="58" r="24" fill="#1e293b" stroke="#475569" stroke-width="2"/>
        <!-- Quarto Crescente -->
        <circle cx="140" cy="58" r="24" fill="#1e293b"/>
        <path d="M 140 34 A 24 24 0 0 1 140 82 Z" fill="#fef08a"/>
        <!-- Lua Cheia -->
        <circle cx="225" cy="58" r="24" fill="#fef08a"/>
        <!-- ? -->
        <circle cx="315" cy="58" r="24" fill="#1e293b" stroke="#94a3b8" stroke-width="3" stroke-dasharray="5 4"/>
        <text x="315" y="66" text-anchor="middle" font-size="24" font-weight="900" fill="#f8fafc">?</text>
      </svg>
    `,
    prompt: 'A Lua vai mudando de aparência no céu: Nova, Crescente, Cheia... Qual é a próxima fase no "?"?',
    choices: [
      { id: 'a', label: 'Quarto Minguante (metade esquerda)', emoji: '🌗' },
      { id: 'b', label: 'Duas Luas Cheias', emoji: '🌕' },
      { id: 'c', label: 'Sol Brilhante', emoji: '☀️' },
      { id: 'd', label: 'Estrela Cadente', emoji: '🌠' }
    ],
    answer: 'a',
    hint: 'Depois que a Lua fica toda iluminada (Cheia), ela começa a diminuir pelo outro lado!',
    curiosity: 'A Lua não muda de forma de verdade — nós só vemos partes diferentes iluminadas pelo Sol enquanto ela gira ao redor da Terra!'
  },
  {
    id: 'c10',
    worldId: 'estrelas',
    title: 'A Fila dos Aliens',
    icon: '👾',
    tag: 'Ordenação',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
        <text x="180" y="40" text-anchor="middle" font-size="15" font-weight="800" fill="#1e293b">
          🟣 Roxo é MAIS ALTO que o 🟢 Verde.
        </text>
        <text x="180" y="72" text-anchor="middle" font-size="15" font-weight="800" fill="#1e293b">
          🟠 Laranja é MENOR que o 🟢 Verde.
        </text>
        <text x="180" y="98" text-anchor="middle" font-size="13" font-weight="700" fill="#64748b">
          Organize do menor para o maior!
        </text>
      </svg>
    `,
    prompt: 'Se colocarmos os 3 alienígenas em fila do menor para o maior, quem fica bem no MEIO?',
    choices: [
      { id: 'roxo', label: 'Alien Roxo', emoji: '🟣' },
      { id: 'verde', label: 'Alien Verde', emoji: '🟢' },
      { id: 'laranja', label: 'Alien Laranja', emoji: '🟠' },
      { id: 'igual', label: 'Todos têm o mesmo tamanho', emoji: '📏' }
    ],
    answer: 'verde',
    hint: 'O Roxo é maior que o Verde, e o Laranja é menor que o Verde. Então quem está entre os dois?',
    curiosity: 'Comparar pistas uma por uma ajuda a resolver mistérios sem precisar adivinhar!'
  },
  {
    id: 'c11',
    worldId: 'estrelas',
    title: 'Missão Asteroide',
    icon: '☄️',
    tag: 'Programação',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          Desvie dos asteroides no espaço!
        </text>
      </svg>
    `,
    prompt: 'Programe o Robô Bit 🤖 para pegar o cristal espacial ⭐ desviando dos asteroides 🪨!',
    gridSize: 5,
    start: [4, 0],
    goal: [0, 4],
    walls: [[3, 0], [3, 1], [1, 2], [1, 3], [2, 3]],
    hint: 'Comece andando para a direita para sair de baixo dos primeiros asteroides!',
    curiosity: 'Os robôs que exploram Marte recebem comandos da Terra exatamente assim, em blocos de movimento!'
  },
  {
    id: 'c12',
    worldId: 'estrelas',
    title: 'O Guarda-Roupa Espacial',
    icon: '👕',
    tag: 'Combinações',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 130" width="360" height="130">
        <rect x="10" y="10" width="160" height="110" rx="16" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>
        <text x="90" y="34" text-anchor="middle" font-size="14" font-weight="900" fill="#1d4ed8">2 Capacete / Boné</text>
        <text x="90" y="84" text-anchor="middle" font-size="40">🧢  🎩</text>
        <rect x="190" y="10" width="160" height="110" rx="16" fill="#fefce8" stroke="#fde047" stroke-width="2"/>
        <text x="270" y="34" text-anchor="middle" font-size="14" font-weight="900" fill="#a16207">3 Camisetas</text>
        <text x="270" y="84" text-anchor="middle" font-size="34">🔴 🟢 🔵</text>
      </svg>
    `,
    prompt: 'O Gustavo tem 2 chapéus e 3 camisetas diferentes. De quantas maneiras diferentes ele pode se vestir usando 1 chapéu e 1 camiseta?',
    choices: [
      { id: '5', label: '5 combinações', emoji: '5️⃣' },
      { id: '6', label: '6 combinações', emoji: '6️⃣' },
      { id: '7', label: '7 combinações', emoji: '7️⃣' },
      { id: '9', label: '9 combinações', emoji: '9️⃣' }
    ],
    distractorPool: [
      { id: '4', label: '4 combinações', emoji: '4️⃣' },
      { id: '5', label: '5 combinações', emoji: '5️⃣' },
      { id: '7', label: '7 combinações', emoji: '7️⃣' },
      { id: '8', label: '8 combinações', emoji: '8️⃣' },
      { id: '9', label: '9 combinações', emoji: '9️⃣' },
      { id: '10', label: '10 combinações', emoji: '🔟' }
    ],
    answer: '6',
    hint: 'Com o boné 🧢 ele pode usar 3 camisetas. Com a cartola 🎩 ele também pode usar 3 camisetas. Quanto dá 3 + 3?',
    curiosity: 'Contar combinações é um dos truques favoritos dos criadores de jogos para fazer milhares de personagens diferentes!'
  },

  // --- MUNDO 4: PLANETA & MISSÕES (OBAFOG, OBEF, OBICT, OBA) ---
  {
    id: 'c13',
    worldId: 'planeta',
    title: 'Foguete de Canudo',
    icon: '🚀',
    tag: 'Física Prática',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 140" width="380" height="140">
        <rect x="10" y="10" width="360" height="120" rx="16" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>
        <line x1="25" y1="112" x2="355" y2="112" stroke="#10b981" stroke-width="6" stroke-linecap="round"/>
        <!-- Trajectory A: straight up -->
        <path d="M 60 110 L 60 28" stroke="#94a3b8" stroke-width="3" stroke-dasharray="5 4" fill="none"/>
        <text x="60" y="24" text-anchor="middle" font-size="13" font-weight="900" fill="#475569">A (Em pé)</text>
        <!-- Trajectory B: 45 deg -->
        <path d="M 60 110 Q 190 15 315 110" stroke="#4f46e5" stroke-width="4" stroke-dasharray="6 4" fill="none"/>
        <text x="195" y="42" text-anchor="middle" font-size="14" font-weight="900" fill="#4f46e5">B (Inclinado no meio)</text>
        <!-- Trajectory C: almost flat -->
        <path d="M 60 110 Q 100 95 140 110" stroke="#f97316" stroke-width="3" stroke-dasharray="5 4" fill="none"/>
        <text x="140" y="96" text-anchor="middle" font-size="13" font-weight="900" fill="#ea580c">C (Quase deitado)</text>
        <text x="58" y="110" font-size="24">🚀</text>
      </svg>
    `,
    prompt: 'O Gustavo construiu um foguete de papel e canudo! Em qual posição ele deve soprar para o foguete ir MAIS LONGE na horizontal?',
    choices: [
      { id: 'a', label: 'A: Apontado reto para cima', emoji: '⬆️' },
      { id: 'b', label: 'B: Inclinado no meio (45°)', emoji: '↗️' },
      { id: 'c', label: 'C: Quase deitado no chão', emoji: '➡️' },
      { id: 'd', label: 'Apontado para baixo', emoji: '⬇️' }
    ],
    answer: 'b',
    hint: 'Se apontar reto para cima, ele sobe e cai no mesmo lugar. Se apontar quase deitado, bate logo no chão. O meio-termo faz o arco mais longo!',
    curiosity: 'Na física dos lançamentos, o ângulo de 45 graus (bem no meio!) é o campeão de distância — até no futebol quando o goleiro dá um chutão!'
  },
  {
    id: 'c14',
    worldId: 'planeta',
    title: 'A Cantina do Explorador',
    icon: '🪙',
    tag: 'Dinheiro & Troco',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 135" width="380" height="135">
        <rect x="10" y="10" width="360" height="115" rx="16" fill="#fefce8" stroke="#fde047" stroke-width="2"/>
        <!-- Nota de 10 -->
        <rect x="28" y="34" width="94" height="52" rx="8" fill="#fca5a5" stroke="#dc2626" stroke-width="3"/>
        <text x="75" y="66" text-anchor="middle" font-size="20" font-weight="900" fill="#7f1d1d">R$ 10</text>
        <text x="75" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#64748b">O que Gustavo tem</text>
        <!-- Itens -->
        <rect x="150" y="24" width="95" height="86" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <text x="197" y="58" text-anchor="middle" font-size="24">🧃 R$ 4</text>
        <text x="197" y="92" text-anchor="middle" font-size="24">🥪 R$ 3</text>
        <!-- Troco -->
        <rect x="268" y="34" width="84" height="52" rx="12" fill="#ecfdf5" stroke="#10b981" stroke-width="3" stroke-dasharray="5 4"/>
        <text x="310" y="66" text-anchor="middle" font-size="18" font-weight="900" fill="#047857">Troco?</text>
      </svg>
    `,
    prompt: 'O Gustavo tem R$ 10. Ele comprou um suco de R$ 4 e um lanche de R$ 3. Quanto dinheiro sobrou de troco para guardar no cofrinho?',
    choices: [
      { id: '2', label: 'R$ 2', emoji: '🪙' },
      { id: '3', label: 'R$ 3', emoji: '🪙' },
      { id: '4', label: 'R$ 4', emoji: '🪙' },
      { id: '7', label: 'R$ 7', emoji: '💵' }
    ],
    distractorPool: [
      { id: '1', label: 'R$ 1', emoji: '🪙' },
      { id: '2', label: 'R$ 2', emoji: '🪙' },
      { id: '4', label: 'R$ 4', emoji: '🪙' },
      { id: '5', label: 'R$ 5', emoji: '💵' },
      { id: '6', label: 'R$ 6', emoji: '💵' },
      { id: '7', label: 'R$ 7', emoji: '💵' }
    ],
    answer: '3',
    hint: 'Primeiro some o que ele gastou: 4 + 3 = 7 reais. Agora tire 7 de 10!',
    curiosity: 'Guardar o troco no cofrinho aos poucos ajuda a conquistar brinquedos ou livros maiores no futuro!'
  },
  {
    id: 'c15',
    worldId: 'planeta',
    title: 'Energia do Sol',
    icon: '☀️',
    tag: 'Ciência & Tech',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 130" width="360" height="130">
        <rect x="10" y="10" width="340" height="110" rx="16" fill="#f0fdf4" stroke="#86efac" stroke-width="2"/>
        <circle cx="70" cy="48" r="24" fill="#facc15"/>
        <path d="M 98 58 L 155 72" stroke="#f59e0b" stroke-width="4" stroke-dasharray="6 4"/>
        <polygon points="150,82 220,62 240,94 170,112" fill="#1d4ed8" stroke="#1e293b" stroke-width="3"/>
        <line x1="185" y1="72" x2="205" y2="103" stroke="#93c5fd" stroke-width="2"/>
        <line x1="160" y1="97" x2="230" y2="78" stroke="#93c5fd" stroke-width="2"/>
        <text x="295" y="75" text-anchor="middle" font-size="30">🔋⚡</text>
      </svg>
    `,
    prompt: 'A base espacial do Gustavo usa placas azuis no telhado para gerar eletricidade sem poluir. O que essas placas usam para produzir energia?',
    choices: [
      { id: 'sol', label: 'Luz do Sol', emoji: '☀️' },
      { id: 'areia', label: 'Areia da praia', emoji: '🏖️' },
      { id: 'gelo', label: 'Cubos de gelo', emoji: '🧊' },
      { id: 'nuvem', label: 'Som do trovão', emoji: '🌩️' }
    ],
    answer: 'sol',
    hint: 'Olhe o desenho: os raios amarelos estão saindo lá de cima e batendo na placa azul!',
    curiosity: 'Essa é a energia solar! Até a Estação Espacial Internacional usa placas gigantes como essas no espaço!'
  },
  {
    id: 'c16',
    worldId: 'planeta',
    title: 'Dia e Noite na Terra',
    icon: '🌍',
    tag: 'Astronomia',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 135" width="360" height="135">
        <rect x="10" y="10" width="340" height="115" rx="16" fill="#0f172a"/>
        <circle cx="65" cy="68" r="30" fill="#facc15"/>
        <line x1="102" y1="48" x2="150" y2="54" stroke="#fde047" stroke-width="3"/>
        <line x1="102" y1="68" x2="150" y2="68" stroke="#fde047" stroke-width="3"/>
        <line x1="102" y1="88" x2="150" y2="82" stroke="#fde047" stroke-width="3"/>
        <!-- Earth half lit, half dark -->
        <circle cx="220" cy="68" r="42" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
        <path d="M 220 26 A 42 42 0 0 0 220 110 Z" fill="#38bdf8"/>
        <circle cx="200" cy="60" r="8" fill="#22c55e"/>
        <circle cx="242" cy="74" r="6" fill="#475569"/>
        <text x="195" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#fde047">Lado A</text>
        <text x="245" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#94a3b8">Lado B</text>
      </svg>
    `,
    prompt: 'Quando o Sol ilumina o Lado A da Terra, lá é dia. Por que depois de algumas horas o Lado A vira noite?',
    choices: [
      { id: 'gira', label: 'Porque a Terra gira como um pião', emoji: '🌀' },
      { id: 'apaga', label: 'Porque o Sol se apaga toda noite', emoji: '💡' },
      { id: 'lua', label: 'Porque a Lua empurra o Sol', emoji: '🌙' },
      { id: 'nuvens', label: 'Porque as nuvens cobrem tudo', emoji: '☁️' }
    ],
    answer: 'gira',
    hint: 'Imagine uma bola girando na frente de uma lanterna: a parte que está na luz vai girando até ir para a sombra!',
    curiosity: 'A Terra dá uma volta completa em torno de si mesma em 24 horas — é exatamente a duração de um dia inteiro!'
  },

  // --- MUNDO 5: VALE DOS ENIGMAS (OBMEP, Canguru, Bebras) ---
  {
    id: 'c17',
    worldId: 'enigmas',
    title: 'A Torre Gigante',
    icon: '🏰',
    tag: 'Visão 3D',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 280 190" width="280" height="190">
        <!-- Base 3x2 (6 cubes) -->
        ${isoCube(116, 102, '#93c5fd', '#60a5fa', '#3b82f6')}
        ${isoCube(140, 90, '#93c5fd', '#60a5fa', '#3b82f6')}
        ${isoCube(164, 78, '#93c5fd', '#60a5fa', '#3b82f6')}
        ${isoCube(140, 114, '#93c5fd', '#60a5fa', '#3b82f6')}
        ${isoCube(164, 102, '#93c5fd', '#60a5fa', '#3b82f6')}
        ${isoCube(188, 90, '#93c5fd', '#60a5fa', '#3b82f6')}
        <!-- Middle 2 cubes -->
        ${isoCube(140, 64, '#fde047', '#facc15', '#eab308')}
        ${isoCube(164, 52, '#fde047', '#facc15', '#eab308')}
        <!-- Top 1 cube -->
        ${isoCube(164, 26, '#f9a8d4', '#f472b6', '#ec4899')}
      </svg>
    `,
    prompt: 'Esta torre tem 3 andares! Quantos cubos existem no total, contando os que estão escondidos atrás?',
    choices: [
      { id: '7', label: '7 cubos', emoji: '7️⃣' },
      { id: '8', label: '8 cubos', emoji: '8️⃣' },
      { id: '9', label: '9 cubos', emoji: '9️⃣' },
      { id: '10', label: '10 cubos', emoji: '🔟' }
    ],
    distractorPool: [
      { id: '6', label: '6 cubos', emoji: '6️⃣' },
      { id: '7', label: '7 cubos', emoji: '7️⃣' },
      { id: '8', label: '8 cubos', emoji: '8️⃣' },
      { id: '10', label: '10 cubos', emoji: '🔟' },
      { id: '11', label: '11 cubos', emoji: '🧱' },
      { id: '12', label: '12 cubos', emoji: '🧱' }
    ],
    answer: '9',
    hint: 'No andar azul de baixo são 2 fileiras de 3 cubos (6 ao todo). No amarelo são 2 cubos, e no rosa de cima tem 1!',
    curiosity: 'Contar por camadas (de baixo para cima) é o truque dos campeões de desafios espaciais!'
  },
  {
    id: 'c18',
    worldId: 'enigmas',
    title: 'O Código Secreto',
    icon: '🔐',
    tag: 'Criptografia',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 140" width="360" height="140">
        <rect x="10" y="10" width="340" height="120" rx="16" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="2"/>
        <text x="180" y="38" text-anchor="middle" font-size="14" font-weight="900" fill="#5b21b6">CHAVE SECRETA</text>
        <text x="180" y="68" text-anchor="middle" font-size="20" font-weight="800" fill="#1e293b">🌟 = C   ⚡ = A   🌙 = S   🔥 = O</text>
        <rect x="85" y="84" width="190" height="36" rx="10" fill="#ffffff" stroke="#8b5cf6" stroke-width="2"/>
        <text x="180" y="109" text-anchor="middle" font-size="22" font-weight="900">🌟  ⚡  🌙  ⚡</text>
      </svg>
    `,
    prompt: 'Use a chave secreta para decifrar a mensagem: 🌟 ⚡ 🌙 ⚡. Qual palavra aparece?',
    choices: [
      { id: 'caso', label: 'CASO', emoji: '🔎' },
      { id: 'casa', label: 'CASA', emoji: '🏠' },
      { id: 'saco', label: 'SACO', emoji: '🎒' },
      { id: 'coisa', label: 'COSA', emoji: '✨' }
    ],
    answer: 'casa',
    hint: 'Troque cada desenho pela letra dele na ordem: 🌟 é C, ⚡ é A, 🌙 é S, e ⚡ no final é A!',
    curiosity: 'Trocar letras por símbolos se chama criptografia — é assim que mensagens no celular ficam protegidas!'
  },
  {
    id: 'c19',
    worldId: 'enigmas',
    title: 'A Corrida dos Bichos',
    icon: '🏁',
    tag: 'Lógica',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 130" width="360" height="130">
        <rect x="10" y="10" width="340" height="110" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
        <text x="180" y="36" text-anchor="middle" font-size="14" font-weight="800" fill="#1e293b">1. 🐰 Coelho chegou em 1º lugar.</text>
        <text x="180" y="64" text-anchor="middle" font-size="14" font-weight="800" fill="#1e293b">2. 🦊 Raposa chegou na frente do 🐸 Sapo.</text>
        <text x="180" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="#1e293b">3. 🐢 Tartaruga chegou depois do 🐸 Sapo.</text>
      </svg>
    `,
    prompt: 'Quem chegou em 2º lugar na corrida da floresta?',
    choices: [
      { id: 'coelho', label: 'Coelho', emoji: '🐰' },
      { id: 'raposa', label: 'Raposa', emoji: '🦊' },
      { id: 'sapo', label: 'Sapo', emoji: '🐸' },
      { id: 'tartaruga', label: 'Tartaruga', emoji: '🐢' }
    ],
    answer: 'raposa',
    hint: 'O 1º já é o Coelho. Sobram Raposa, Sapo e Tartaruga. Como a Raposa veio antes do Sapo e o Sapo antes da Tartaruga, quem vem logo depois do Coelho?',
    curiosity: 'Colocar pistas em ordem em uma linha imaginária resolve quase todos os enigmas de corrida!'
  },
  {
    id: 'c20',
    worldId: 'enigmas',
    title: 'Espelho do Castelo',
    icon: '👑',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#f5f3ff" stroke="#a78bfa" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#5b21b6">
          Complete a outra metade do brasão!
        </text>
      </svg>
    `,
    prompt: 'Toque nos quadrados da direita para espelhar exatamente o desenho da esquerda!',
    leftPattern: [
      [1, 1],
      [0, 1],
      [1, 1],
      [0, 0]
    ],
    hint: 'Na 1ª linha os dois quadrados estão pintados. Na 2ª linha só o quadrado encostado na linha amarela!',
    curiosity: 'Muitos castelos, bandeiras e brasões medievais eram desenhados com simetria perfeita!'
  },

  // --- MUNDO 6: LABORATÓRIO MALUCO (OBR, OBAFOG, OBICT) ---
  {
    id: 'c21',
    worldId: 'lab',
    title: 'Circuito do Robô',
    icon: '⚡',
    tag: 'Programação',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#fdf2f8" stroke="#f472b6" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#9d174d">
          Faça a curva e pegue a bateria ⭐!
        </text>
      </svg>
    `,
    prompt: 'Guie o Robô Bit 🤖 pelo corredor em S até a estrela ⭐ sem bater nas paredes 🪨!',
    gridSize: 5,
    start: [0, 0],
    goal: [4, 4],
    walls: [[0, 2], [1, 2], [2, 2], [2, 0], [3, 4], [4, 2]],
    hint: 'Desça primeiro até a linha 3 ou 4 para passar por baixo da parede do meio!',
    curiosity: 'Robôs de fábrica usam sensores para não bater nas paredes, seguindo rotas programadas!'
  },
  {
    id: 'c22',
    worldId: 'lab',
    title: 'O Foguete Veloz',
    icon: '🧨',
    tag: 'Física Prática',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 135" width="380" height="135">
        <rect x="10" y="10" width="360" height="115" rx="16" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>
        <!-- A: flat nose, huge front wings -->
        <rect x="48" y="45" width="24" height="62" rx="4" fill="#94a3b8"/>
        <rect x="26" y="48" width="68" height="14" fill="#f87171"/>
        <text x="60" y="34" text-anchor="middle" font-size="14" font-weight="900" fill="#1e293b">A</text>
        <!-- B: pointy nose, tail fins -->
        <polygon points="190,26 176,50 204,50" fill="#4f46e5"/>
        <rect x="176" y="50" width="28" height="55" fill="#6366f1"/>
        <polygon points="176,85 162,108 176,105" fill="#f59e0b"/>
        <polygon points="204,85 218,108 204,105" fill="#f59e0b"/>
        <text x="190" y="20" text-anchor="middle" font-size="14" font-weight="900" fill="#4f46e5">B</text>
        <!-- C: crooked / no fins -->
        <rect x="306" y="45" width="26" height="62" rx="10" fill="#cbd5e1" transform="rotate(14 319 76)"/>
        <text x="318" y="34" text-anchor="middle" font-size="14" font-weight="900" fill="#1e293b">C</text>
      </svg>
    `,
    prompt: 'O Gustavo fez 3 foguetes de papel. Qual deles corta o ar melhor e voa mais reto?',
    choices: [
      { id: 'a', label: 'A: Ponta reta e asas na frente', emoji: '🧱' },
      { id: 'b', label: 'B: Bico pontudo e aletas atrás', emoji: '🚀' },
      { id: 'c', label: 'C: Torto e sem aletas', emoji: '🌀' },
      { id: 'todos', label: 'Todos voam igual', emoji: '🤷' }
    ],
    answer: 'b',
    hint: 'Um bico pontudo fura o ar com facilidade, e as aletas atrás ajudam o foguete a não girar no ar!',
    curiosity: 'Esse formato se chama aerodinâmica — os aviões, carros de corrida e até os peixes têm formatos parecidos!'
  },
  {
    id: 'c23',
    worldId: 'lab',
    title: 'Afunda ou Flutua?',
    icon: '💧',
    tag: 'Ciências',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 340 140" width="340" height="140">
        <rect x="30" y="15" width="280" height="110" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="4"/>
        <path d="M 32 45 Q 100 38 170 45 T 308 45 L 308 122 L 32 122 Z" fill="#38bdf8" opacity="0.55"/>
        <text x="85" y="44" text-anchor="middle" font-size="24">🍾</text>
        <text x="165" y="112" text-anchor="middle" font-size="24">🪨</text>
        <text x="245" y="112" text-anchor="middle" font-size="24">🔑</text>
      </svg>
    `,
    prompt: 'No tanque de água, a rolha flutuou e a pedra e a chave afundaram. Se o Gustavo jogar uma bola de isopor bem leve, o que acontece?',
    choices: [
      { id: 'flutua', label: 'Ela flutua na superfície', emoji: '🎈' },
      { id: 'afunda', label: 'Ela afunda até o fundo', emoji: '⚓' },
      { id: 'voa', label: 'Ela sai voando', emoji: '🕊️' },
      { id: 'derrete', label: 'Ela desaparece na hora', emoji: '✨' }
    ],
    answer: 'flutua',
    hint: 'O isopor é cheio de arzinho preso dentro dele, sendo muito mais leve que a água!',
    curiosity: 'Navios gigantes de metal só flutuam porque são cheios de ar por dentro, ficando mais leves que a água que empurram!'
  },
  {
    id: 'c24',
    worldId: 'lab',
    title: 'Lixeira Inteligente',
    icon: '♻️',
    tag: 'Sustentabilidade',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 130" width="380" height="130">
        <rect x="10" y="10" width="360" height="110" rx="16" fill="#f0fdf4" stroke="#86efac" stroke-width="2"/>
        <rect x="28" y="34" width="68" height="68" rx="10" fill="#3b82f6"/>
        <text x="62" y="72" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">PAPEL</text>
        <rect x="112" y="34" width="68" height="68" rx="10" fill="#ef4444"/>
        <text x="146" y="72" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">PLÁSTICO</text>
        <rect x="196" y="34" width="68" height="68" rx="10" fill="#22c55e"/>
        <text x="230" y="72" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">VIDRO</text>
        <rect x="280" y="34" width="68" height="68" rx="10" fill="#eab308"/>
        <text x="314" y="72" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">METAL</text>
      </svg>
    `,
    prompt: 'O Gustavo terminou um suco de latinha de alumínio 🥫. Em qual lixeira ele deve jogar para reciclar?',
    choices: [
      { id: 'azul', label: 'Azul (Papel)', emoji: '🟦' },
      { id: 'vermelha', label: 'Vermelha (Plástico)', emoji: '🟥' },
      { id: 'verde', label: 'Verde (Vidro)', emoji: '🟩' },
      { id: 'amarela', label: 'Amarela (Metal)', emoji: '🟨' }
    ],
    answer: 'amarela',
    hint: 'O alumínio da latinha é um tipo de metal!',
    curiosity: 'Uma latinha reciclada economiza energia suficiente para deixar uma TV ligada por 3 horas!'
  },

  // --- MUNDO 7: GALÁXIA & TESOURO (OBA, OBEF, OBMEP) ---
  {
    id: 'c25',
    worldId: 'galaxia',
    title: 'O Senhor dos Anéis',
    icon: '🪐',
    tag: 'Astronomia',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 135" width="360" height="135">
        <rect x="10" y="10" width="340" height="115" rx="16" fill="#0f172a"/>
        <circle cx="48" cy="68" r="22" fill="#facc15"/>
        <circle cx="96" cy="68" r="7" fill="#94a3b8"/>
        <circle cx="124" cy="68" r="10" fill="#fbbf24"/>
        <circle cx="158" cy="68" r="11" fill="#38bdf8"/>
        <circle cx="192" cy="68" r="9" fill="#ef4444"/>
        <circle cx="238" cy="68" r="22" fill="#fdba74"/>
        <!-- Saturn with rings -->
        <ellipse cx="304" cy="68" rx="34" ry="9" fill="none" stroke="#fde047" stroke-width="4" transform="rotate(-18 304 68)"/>
        <circle cx="304" cy="68" r="16" fill="#fcd34d"/>
      </svg>
    `,
    prompt: 'Navegando pelo Sistema Solar, o Gustavo viu um planeta gigante famoso pelos seus lindos anéis brilhantes! Qual planeta é esse?',
    choices: [
      { id: 'marte', label: 'Marte', emoji: '🔴' },
      { id: 'terra', label: 'Terra', emoji: '🌍' },
      { id: 'saturno', label: 'Saturno', emoji: '🪐' },
      { id: 'mercurio', label: 'Mercúrio', emoji: '⚪' }
    ],
    distractorPool: [
      { id: 'marte', label: 'Marte', emoji: '🔴' },
      { id: 'terra', label: 'Terra', emoji: '🌍' },
      { id: 'mercurio', label: 'Mercúrio', emoji: '⚪' },
      { id: 'venus', label: 'Vênus', emoji: '🟡' },
      { id: 'jupiter', label: 'Júpiter', emoji: '🟠' },
      { id: 'netuno', label: 'Netuno', emoji: '🔵' }
    ],
    answer: 'saturno',
    hint: 'É o planeta desenhado bem na ponta direita, com um grande arco amarelo em volta!',
    curiosity: 'Os anéis de Saturno são feitos de bilhões de pedaços de gelo e poeira espacial girando bem rápido!'
  },
  {
    id: 'c26',
    worldId: 'galaxia',
    title: 'O Cofrinho do Skate',
    icon: '🛹',
    tag: 'Poupança',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 130" width="380" height="130">
        <rect x="10" y="10" width="360" height="110" rx="16" fill="#fefce8" stroke="#fde047" stroke-width="2"/>
        <text x="78" y="64" text-anchor="middle" font-size="34">🛹</text>
        <text x="78" y="96" text-anchor="middle" font-size="14" font-weight="900" fill="#1e293b">Custa R$ 20</text>
        <text x="190" y="64" text-anchor="middle" font-size="34">🐷</text>
        <text x="190" y="96" text-anchor="middle" font-size="14" font-weight="900" fill="#047857">Já tem R$ 12</text>
        <text x="302" y="64" text-anchor="middle" font-size="30">🪙</text>
        <text x="302" y="96" text-anchor="middle" font-size="13" font-weight="900" fill="#4f46e5">+ R$ 4 por semana</text>
      </svg>
    `,
    prompt: 'O Gustavo quer comprar um skate de R$ 20. Ele já juntou R$ 12 no cofrinho e ganha R$ 4 por semana. Quantas semanas faltam?',
    choices: [
      { id: '1', label: '1 semana', emoji: '1️⃣' },
      { id: '2', label: '2 semanas', emoji: '2️⃣' },
      { id: '3', label: '3 semanas', emoji: '3️⃣' },
      { id: '4', label: '4 semanas', emoji: '4️⃣' }
    ],
    distractorPool: [
      { id: '1', label: '1 semana', emoji: '1️⃣' },
      { id: '3', label: '3 semanas', emoji: '3️⃣' },
      { id: '4', label: '4 semanas', emoji: '4️⃣' },
      { id: '5', label: '5 semanas', emoji: '5️⃣' },
      { id: '6', label: '6 semanas', emoji: '6️⃣' }
    ],
    answer: '2',
    hint: 'De 12 para chegar em 20 faltam 8 reais. Se ele ganha 4 reais por semana, 4 + 4 = 8!',
    curiosity: 'Planejar quanto tempo falta para juntar dinheiro é um superpoder da educação financeira!'
  },
  {
    id: 'c27',
    worldId: 'galaxia',
    title: 'Passeio da Formiga',
    icon: '🐜',
    tag: 'Perímetro',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 300 140" width="300" height="140">
        <rect x="65" y="25" width="170" height="90" fill="#dcfce7" stroke="#16a34a" stroke-width="5" rx="6"/>
        <text x="150" y="19" text-anchor="middle" font-size="14" font-weight="900" fill="#15803d">3 passos</text>
        <text x="150" y="132" text-anchor="middle" font-size="14" font-weight="900" fill="#15803d">3 passos</text>
        <text x="32" y="75" text-anchor="middle" font-size="14" font-weight="900" fill="#15803d">2 passos</text>
        <text x="268" y="75" text-anchor="middle" font-size="14" font-weight="900" fill="#15803d">2 passos</text>
        <text x="150" y="78" text-anchor="middle" font-size="28">🐜</text>
      </svg>
    `,
    prompt: 'A formiguinha deu uma volta completa pela borda do jardim retangular. Quantos passos ela deu ao todo?',
    choices: [
      { id: '5', label: '5 passos', emoji: '5️⃣' },
      { id: '8', label: '8 passos', emoji: '8️⃣' },
      { id: '10', label: '10 passos', emoji: '🔟' },
      { id: '12', label: '12 passos', emoji: '🐾' }
    ],
    distractorPool: [
      { id: '5', label: '5 passos', emoji: '5️⃣' },
      { id: '6', label: '6 passos', emoji: '6️⃣' },
      { id: '8', label: '8 passos', emoji: '8️⃣' },
      { id: '12', label: '12 passos', emoji: '🐾' },
      { id: '14', label: '14 passos', emoji: '🐾' }
    ],
    answer: '10',
    hint: 'Some os 4 lados da borda: 3 + 2 + 3 + 2!',
    curiosity: 'A soma de todos os lados em volta de uma figura se chama perímetro!'
  },
  {
    id: 'c28',
    worldId: 'galaxia',
    title: 'Salto no Espaço',
    icon: '🌌',
    tag: 'Padrões',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 400 115" width="400" height="115">
        <rect x="8" y="10" width="384" height="95" rx="18" fill="#0f172a"/>
        <circle cx="52" cy="58" r="24" fill="#3b82f6"/>
        <text x="52" y="65" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">2</text>
        <circle cx="126" cy="58" r="24" fill="#6366f1"/>
        <text x="126" y="65" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">4</text>
        <circle cx="200" cy="58" r="24" fill="#8b5cf6"/>
        <text x="200" y="65" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">8</text>
        <circle cx="274" cy="58" r="24" fill="#ec4899"/>
        <text x="274" y="65" text-anchor="middle" font-size="20" font-weight="900" fill="#fff">16</text>
        <circle cx="348" cy="58" r="24" fill="#1e293b" stroke="#facc15" stroke-width="3" stroke-dasharray="5 4"/>
        <text x="348" y="65" text-anchor="middle" font-size="22" font-weight="900" fill="#facc15">?</text>
      </svg>
    `,
    prompt: 'A nave do Gustavo dobra o número de energia a cada planeta: 2, 4, 8, 16... Qual número vem no planeta "?"?',
    choices: [
      { id: '18', label: '18', emoji: '✨' },
      { id: '24', label: '24', emoji: '✨' },
      { id: '30', label: '30', emoji: '✨' },
      { id: '32', label: '32', emoji: '🚀' }
    ],
    distractorPool: [
      { id: '18', label: '18', emoji: '✨' },
      { id: '20', label: '20', emoji: '✨' },
      { id: '24', label: '24', emoji: '✨' },
      { id: '28', label: '28', emoji: '✨' },
      { id: '30', label: '30', emoji: '✨' },
      { id: '36', label: '36', emoji: '🚀' }
    ],
    answer: '32',
    hint: 'Cada número é o dobro do anterior (2+2=4, 4+4=8, 8+8=16). Quanto é 16 + 16?',
    curiosity: 'Dobrar números sem parar cresce super rápido — os computadores usam potências de 2 para guardar toda a memória!'
  },

  // --- MUNDO 8: COPA DA FAMÍLIA & ROBLOX (Adaptado de OBMEP Mirim 1 - 2025 e 2026) ---
  {
    id: 'c29',
    worldId: 'copa',
    title: 'O Ketchup Sumido',
    icon: '🍅',
    tag: 'Contagem',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 140" width="380" height="140">
        <rect x="10" y="10" width="360" height="120" rx="16" fill="#fff7ed" stroke="#fdba74" stroke-width="2"/>
        <!-- 7 visible ketchup packets -->
        <text x="48" y="54" font-size="26">🍅</text>
        <text x="88" y="54" font-size="26">🍅</text>
        <text x="128" y="54" font-size="26">🍅</text>
        <text x="168" y="54" font-size="26">🍅</text>
        <text x="68" y="96" font-size="26">🍅</text>
        <text x="108" y="96" font-size="26">🍅</text>
        <text x="148" y="96" font-size="26">🍅</text>
        <!-- Flour pile covering the rest -->
        <ellipse cx="285" cy="74" rx="68" ry="42" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
        <text x="285" y="70" text-anchor="middle" font-size="14" font-weight="900" fill="#475569">FARINHA</text>
        <text x="285" y="90" text-anchor="middle" font-size="18" font-weight="900" fill="#ea580c">? 🍅</text>
      </svg>
    `,
    prompt: 'O Gustavo tinha 12 sachês de ketchup na mesa, mas o primo Heitor derrubou farinha em cima de alguns de brincadeira! Quantos sachês ficaram escondidos embaixo da farinha?',
    choices: [
      { id: '4', label: '4 sachês', emoji: '🍅' },
      { id: '5', label: '5 sachês', emoji: '🍅' },
      { id: '6', label: '6 sachês', emoji: '🍅' },
      { id: '7', label: '7 sachês', emoji: '🍅' }
    ],
    distractorPool: [
      { id: '3', label: '3 sachês', emoji: '🍅' },
      { id: '4', label: '4 sachês', emoji: '🍅' },
      { id: '6', label: '6 sachês', emoji: '🍅' },
      { id: '7', label: '7 sachês', emoji: '🍅' },
      { id: '8', label: '8 sachês', emoji: '🍅' }
    ],
    answer: '5',
    hint: 'Conte quantos sachês de ketchup dá para ver fora da farinha (são 7). Quanto falta de 7 para chegar em 12?',
    curiosity: 'Esse tipo de desafio aparece direto nas olimpíadas — descobrir o que está escondido usando o total!'
  },
  {
    id: 'c30',
    worldId: 'copa',
    title: 'A Régua do Ovo',
    icon: '🥚',
    tag: 'Medidas',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 120" width="380" height="120">
        <rect x="14" y="62" width="352" height="36" rx="8" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
        <text x="34" y="86" font-size="12" font-weight="900" fill="#713f12">6</text>
        <text x="86" y="86" font-size="12" font-weight="900" fill="#713f12">8</text>
        <text x="138" y="86" font-size="12" font-weight="900" fill="#713f12">10</text>
        <text x="190" y="86" font-size="12" font-weight="900" fill="#713f12">12</text>
        <text x="242" y="86" font-size="12" font-weight="900" fill="#713f12">14</text>
        <text x="294" y="86" font-size="12" font-weight="900" fill="#713f12">16</text>
        <text x="346" y="86" font-size="12" font-weight="900" fill="#713f12">18</text>
        <text x="194" y="48" text-anchor="middle" font-size="28">🥚</text>
        <text x="194" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="#4f46e5">Começou no 12 cm</text>
      </svg>
    `,
    prompt: 'Um ovo rolou na régua! Ele começou no 12, andou 5 cm para a direita e depois 9 cm para a esquerda. Quantos cm ele precisa andar para a direita para voltar ao 12?',
    choices: [
      { id: '3', label: '3 cm', emoji: '📏' },
      { id: '4', label: '4 cm', emoji: '📏' },
      { id: '5', label: '5 cm', emoji: '📏' },
      { id: '6', label: '6 cm', emoji: '📏' }
    ],
    distractorPool: [
      { id: '2', label: '2 cm', emoji: '📏' },
      { id: '3', label: '3 cm', emoji: '📏' },
      { id: '5', label: '5 cm', emoji: '📏' },
      { id: '6', label: '6 cm', emoji: '📏' },
      { id: '7', label: '7 cm', emoji: '📏' }
    ],
    answer: '4',
    hint: 'Do 12, + 5 vai para o 17. Depois 17 - 9 vai para o 8. Do 8 para voltar ao 12 faltam quantos?',
    curiosity: 'Andar para a frente e para trás na régua é igualzinho a somar e subtrair na reta numérica!'
  },
  {
    id: 'c31',
    worldId: 'copa',
    title: 'Torneio do Gigante',
    icon: '⚽',
    tag: 'Combinações',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 340 140" width="340" height="140">
        <rect x="10" y="10" width="320" height="120" rx="16" fill="#ecfdf5" stroke="#34d399" stroke-width="2"/>
        <line x1="85" y1="42" x2="255" y2="42" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>
        <line x1="85" y1="98" x2="255" y2="98" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>
        <line x1="85" y1="42" x2="85" y2="98" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>
        <line x1="255" y1="42" x2="255" y2="98" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>
        <line x1="85" y1="42" x2="255" y2="98" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>
        <line x1="255" y1="42" x2="85" y2="98" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>
        <text x="85" y="49" text-anchor="middle" font-size="26">🦅</text>
        <text x="255" y="49" text-anchor="middle" font-size="26">🦁</text>
        <text x="85" y="106" text-anchor="middle" font-size="26">🦊</text>
        <text x="255" y="106" text-anchor="middle" font-size="26">🦈</text>
      </svg>
    `,
    prompt: 'O papai Sabino organizou uma mini-copa de futebol com 4 times! Cada time joga uma única vez contra cada um dos outros. Quantos jogos acontecem ao todo?',
    choices: [
      { id: '4', label: '4 jogos', emoji: '⚽' },
      { id: '6', label: '6 jogos', emoji: '⚽' },
      { id: '8', label: '8 jogos', emoji: '⚽' },
      { id: '12', label: '12 jogos', emoji: '⚽' }
    ],
    distractorPool: [
      { id: '3', label: '3 jogos', emoji: '⚽' },
      { id: '4', label: '4 jogos', emoji: '⚽' },
      { id: '5', label: '5 jogos', emoji: '⚽' },
      { id: '8', label: '8 jogos', emoji: '⚽' },
      { id: '10', label: '10 jogos', emoji: '⚽' },
      { id: '12', label: '12 jogos', emoji: '⚽' }
    ],
    answer: '6',
    hint: 'Conte os tracinhos ligando os times no desenho! O 🦅 joga 3 vezes, o 🦁 joga mais 2 novas, e o 🦊 mais 1 nova!',
    curiosity: 'Na Copa do Mundo, os grupos de 4 seleções também têm exatamente 6 jogos na primeira fase!'
  },
  {
    id: 'c32',
    worldId: 'copa',
    title: 'Bandeja de Ovos',
    icon: '🥚',
    tag: 'Equilíbrio',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 130" width="380" height="130">
        <rect x="14" y="16" width="160" height="98" rx="16" fill="#fefce8" stroke="#eab308" stroke-width="3"/>
        <text x="94" y="54" text-anchor="middle" font-size="20">🥚🥚🥚🥚🥚</text>
        <text x="94" y="84" text-anchor="middle" font-size="20">🥚🥚🥚🥚</text>
        <text x="94" y="106" text-anchor="middle" font-size="12" font-weight="900" fill="#854d0e">9 ovos</text>
        <text x="190" y="72" text-anchor="middle" font-size="24">➡️</text>
        <rect x="206" y="16" width="160" height="98" rx="16" fill="#fefce8" stroke="#eab308" stroke-width="3"/>
        <text x="286" y="68" text-anchor="middle" font-size="22">🥚🥚🥚</text>
        <text x="286" y="106" text-anchor="middle" font-size="12" font-weight="900" fill="#854d0e">3 ovos</text>
      </svg>
    `,
    prompt: 'A mamãe Laiane tem 9 ovos na bandeja da esquerda e 3 ovos na bandeja da direita. Quantos ovos ele deve passar da esquerda para a direita para as duas ficarem iguais?',
    choices: [
      { id: '2', label: '2 ovos', emoji: '🥚' },
      { id: '3', label: '3 ovos', emoji: '🥚' },
      { id: '4', label: '4 ovos', emoji: '🥚' },
      { id: '6', label: '6 ovos', emoji: '🥚' }
    ],
    distractorPool: [
      { id: '1', label: '1 ovo', emoji: '🥚' },
      { id: '2', label: '2 ovos', emoji: '🥚' },
      { id: '4', label: '4 ovos', emoji: '🥚' },
      { id: '5', label: '5 ovos', emoji: '🥚' },
      { id: '6', label: '6 ovos', emoji: '🥚' }
    ],
    answer: '3',
    hint: 'Ao todo são 9 + 3 = 12 ovos. Para ficarem iguais, cada bandeja precisa ter 6 ovos!',
    curiosity: 'Dividir igualmente juntando tudo primeiro (9 + 3 = 12, metade é 6) é muito mais fácil do que tentar no chute!'
  },
  {
    id: 'c33',
    worldId: 'copa',
    title: 'Camisas do Vasco',
    icon: '🦅',
    tag: 'Lógica',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 120" width="380" height="120">
        <rect x="10" y="10" width="360" height="100" rx="16" fill="#18181b"/>
        <rect x="28" y="30" width="52" height="58" rx="8" fill="#ffffff"/>
        <text x="54" y="66" text-anchor="middle" font-size="22" font-weight="900" fill="#18181b">8</text>
        <rect x="96" y="30" width="52" height="58" rx="8" fill="#3f3f46"/>
        <text x="122" y="66" text-anchor="middle" font-size="22" font-weight="900" fill="#ffffff">?</text>
        <rect x="164" y="30" width="52" height="58" rx="8" fill="#3f3f46"/>
        <text x="190" y="66" text-anchor="middle" font-size="22" font-weight="900" fill="#ffffff">?</text>
        <rect x="232" y="30" width="52" height="58" rx="8" fill="#3f3f46"/>
        <text x="258" y="66" text-anchor="middle" font-size="22" font-weight="900" fill="#ffffff">?</text>
        <rect x="300" y="30" width="52" height="58" rx="8" fill="#ffffff"/>
        <text x="326" y="66" text-anchor="middle" font-size="22" font-weight="900" fill="#18181b">12</text>
      </svg>
    `,
    prompt: 'Cinco amigos vascaínos têm camisas com números diferentes. A menor é 8 e a maior é 12. Qual frase é COM CERTEZA verdadeira?',
    choices: [
      { id: '10', label: 'Alguém usa a camisa 10', emoji: '🖤' },
      { id: '13', label: 'Alguém usa a camisa 13', emoji: '🤍' },
      { id: 'sem9', label: 'Ninguém usa a camisa 9', emoji: '❌' },
      { id: '7', label: 'Alguém usa a camisa 7', emoji: '⚽' }
    ],
    answer: '10',
    hint: 'Entre 8 e 12 só existem 5 números inteiros diferentes: 8, 9, 10, 11 e 12! Como são 5 amigos com números diferentes, todos esses números são usados!',
    curiosity: 'Essa é uma questão clássica de certeza lógica: quando há 5 vagas e 5 números possíveis, nenhum número fica de fora!'
  },
  {
    id: 'c34',
    worldId: 'copa',
    title: 'Corrida do Ketchup',
    icon: '🏃',
    tag: 'Raciocínio',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 130" width="380" height="130">
        <rect x="10" y="10" width="360" height="110" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="290" y1="20" x2="290" y2="110" stroke="#ef4444" stroke-width="4" stroke-dasharray="6 4"/>
        <text x="150" y="38" text-anchor="middle" font-size="14" font-weight="800" fill="#1e293b">🐢 Teo (mais lento)  —  na linha</text>
        <text x="150" y="68" text-anchor="middle" font-size="14" font-weight="800" fill="#1e293b">🏃 Gustavo (velocidade média) —  na linha</text>
        <text x="150" y="98" text-anchor="middle" font-size="14" font-weight="800" fill="#1e293b">⚡ Paulo Arthur (mais rápido) — na linha</text>
      </svg>
    `,
    prompt: 'Teo, Gustavo e Paulo Arthur estão empatados lado a lado agora! Todos saíram do mesmo lugar e nunca pararam. Em que ordem eles largaram?',
    choices: [
      { id: 'cleiton', label: 'Teo, depois Gustavo, depois Paulo Arthur', emoji: '🐢' },
      { id: 'clebisvaldo', label: 'Paulo Arthur, depois Gustavo, depois Teo', emoji: '⚡' },
      { id: 'teo', label: 'Gustavo, depois Teo, depois Paulo Arthur', emoji: '🏃' },
      { id: 'juntos', label: 'Todos largaram juntos', emoji: '🏁' }
    ],
    answer: 'cleiton',
    hint: 'Se o Teo é o mais lento e conseguiu empatar com o Paulo Arthur (mais rápido), quem precisou sair bem antes?',
    curiosity: 'Para alguém mais devagar alcançar alguém mais rápido, precisa de mais tempo — ou seja, largar na frente!'
  },
  {
    id: 'c35',
    worldId: 'copa',
    title: 'Bolo de Farinha',
    icon: '🍰',
    tag: 'Frações',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 280 140" width="280" height="140">
        <rect x="40" y="16" width="200" height="108" rx="12" fill="#fde68a" stroke="#b45309" stroke-width="4"/>
        <line x1="90" y1="16" x2="90" y2="124" stroke="#b45309" stroke-width="2"/>
        <line x1="140" y1="16" x2="140" y2="124" stroke="#b45309" stroke-width="2"/>
        <line x1="190" y1="16" x2="190" y2="124" stroke="#b45309" stroke-width="2"/>
        <line x1="40" y1="52" x2="240" y2="52" stroke="#b45309" stroke-width="2"/>
        <line x1="40" y1="88" x2="240" y2="88" stroke="#b45309" stroke-width="2"/>
      </svg>
    `,
    prompt: 'A Vó Leoide fez um bolo com 12 pedaços! Ela deu 1/3 (um terço) para a Gabriela. Depois, deu metade do que sobrou para o Gustavo. Com quantos pedaços ela ficou?',
    choices: [
      { id: '2', label: '2 pedaços', emoji: '🍰' },
      { id: '4', label: '4 pedaços', emoji: '🍰' },
      { id: '6', label: '6 pedaços', emoji: '🍰' },
      { id: '8', label: '8 pedaços', emoji: '🍰' }
    ],
    distractorPool: [
      { id: '2', label: '2 pedaços', emoji: '🍰' },
      { id: '3', label: '3 pedaços', emoji: '🍰' },
      { id: '5', label: '5 pedaços', emoji: '🍰' },
      { id: '6', label: '6 pedaços', emoji: '🍰' },
      { id: '8', label: '8 pedaços', emoji: '🍰' }
    ],
    answer: '4',
    hint: '1/3 de 12 é 12 ÷ 3 = 4 pedaços (sobram 8). Metade de 8 é 4!',
    curiosity: 'Olhar as fileiras do bolo ajuda: 3 fileiras de 4 pedaços! Dar 1 fileira (1/3) deixa 2 fileiras (8 pedaços)!'
  },
  {
    id: 'c36',
    worldId: 'copa',
    title: 'Bit em São Januário',
    icon: '🏟️',
    tag: 'Programação',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#18181b" stroke="#52525b" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#ffffff">
          Drible os cones e faça o gol ⭐!
        </text>
      </svg>
    `,
    prompt: 'Programe o Robô Bit 🤖 para driblar os cones 🪨 e marcar o golaço na estrela ⭐!',
    gridSize: 5,
    start: [4, 2],
    goal: [0, 2],
    walls: [[3, 2], [2, 1], [2, 3], [1, 2]],
    hint: 'Como tem um cone bem na frente do Bit, dê um passo para o lado, suba e volte para o meio!',
    curiosity: 'Nos campeonatos de futebol de robôs da OBR, os robôs precisam desviar dos adversários sozinhos usando algoritmos!'
  },

  // --- MUNDO 9: ESPAÇO DO GUSTAVO (OBA 2024 Nível 1 + OBMEP Mirim 2024) ---
  {
    id: 'c37',
    worldId: 'espaco',
    title: 'Segredo da Lua',
    icon: '🌙',
    tag: 'Astronomia (OBA)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 130" width="360" height="130">
        <rect x="10" y="10" width="340" height="110" rx="16" fill="#0f172a"/>
        <circle cx="290" cy="40" r="3" fill="#fff"/>
        <circle cx="60" cy="35" r="2" fill="#fff"/>
        <circle cx="140" cy="28" r="2" fill="#fde047"/>
        <circle cx="180" cy="72" r="38" fill="#cbd5e1"/>
        <circle cx="168" cy="62" r="8" fill="#94a3b8"/>
        <circle cx="195" cy="82" r="10" fill="#94a3b8"/>
        <circle cx="185" cy="52" r="5" fill="#94a3b8"/>
        <text x="85" y="84" font-size="30">🚀</text>
      </svg>
    `,
    prompt: 'O Sabino leu um livro sobre a nossa Lua! Qual frase abaixo é uma MENTIRA (está toda errada) sobre a Lua?',
    choices: [
      { id: 'ar', label: 'Na Lua não tem ar para respirar', emoji: '💨' },
      { id: 'mentira', label: 'A Lua tem mar, floresta e os astronautas moram lá', emoji: '🌲' },
      { id: 'ceu', label: 'O céu da Lua é escuro mesmo de dia', emoji: '🌌' },
      { id: 'crateras', label: 'A Lua tem muitas crateras e montanhas', emoji: '🪨' }
    ],
    answer: 'mentira',
    hint: 'Na Lua não existe água líquida nem árvores — e nenhum astronauta mora lá de verdade!',
    curiosity: 'As partes escuras da Lua pareciam mares para os antigos, por isso deram nomes de "mares", mas são só rochas antigas!'
  },
  {
    id: 'c38',
    worldId: 'espaco',
    title: 'Tamanhos no Espaço',
    icon: '🌍',
    tag: 'Astronomia (OBA)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 130" width="360" height="130">
        <rect x="10" y="10" width="340" height="110" rx="16" fill="#0f172a"/>
        <circle cx="95" cy="65" r="34" fill="#38bdf8"/>
        <circle cx="88" cy="58" r="10" fill="#22c55e"/>
        <text x="95" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">Terra</text>
        <circle cx="200" cy="65" r="18" fill="#94a3b8"/>
        <text x="200" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">Mercúrio</text>
        <circle cx="285" cy="65" r="11" fill="#e2e8f0"/>
        <text x="285" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">Lua</text>
      </svg>
    `,
    prompt: 'Olhando para o desenho da Terra, de Mercúrio e da Lua, qual frase está CERTA?',
    choices: [
      { id: 'certo', label: 'A Terra é maior que Mercúrio, e Mercúrio é maior que a Lua', emoji: '✅' },
      { id: 'lua', label: 'A Lua é maior que a Terra', emoji: '🌙' },
      { id: 'merc', label: 'Mercúrio é maior que a Terra', emoji: '⚪' },
      { id: 'igual', label: 'Todos têm o mesmo tamanho', emoji: '📏' }
    ],
    answer: 'certo',
    hint: 'Compare as bolinhas na imagem da esquerda para a direita: Terra (grande), Mercúrio (médio), Lua (menor)!',
    curiosity: 'Cabem quase 4 Luas lado a lado na largura da Terra — e Mercúrio é só um pouquinho maior que a Lua!'
  },
  {
    id: 'c39',
    worldId: 'espaco',
    title: 'Volta ao Redor do Sol',
    icon: '☀️',
    tag: 'Astronomia (OBA)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 320 140" width="320" height="140">
        <rect x="10" y="10" width="300" height="120" rx="16" fill="#0f172a"/>
        <ellipse cx="160" cy="70" rx="105" ry="42" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="160" cy="70" r="24" fill="#facc15"/>
        <circle cx="265" cy="70" r="12" fill="#38bdf8"/>
        <text x="265" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Terra</text>
      </svg>
    `,
    prompt: 'A Terra gira ao redor do Sol sem parar! Quanto tempo ela demora para dar uma volta completa (1 ano)?',
    choices: [
      { id: '365', label: '365 dias', emoji: '📅' },
      { id: '30', label: '30 dias', emoji: '🗓️' },
      { id: '7', label: '7 dias', emoji: '📆' },
      { id: '24', label: '24 horas', emoji: '⏰' }
    ],
    distractorPool: [
      { id: '7', label: '7 dias', emoji: '📆' },
      { id: '24', label: '24 horas', emoji: '⏰' },
      { id: '30', label: '30 dias', emoji: '🗓️' },
      { id: '100', label: '100 dias', emoji: '📅' },
      { id: '180', label: '180 dias', emoji: '📅' }
    ],
    answer: '365',
    hint: 'Cada volta completa da Terra ao redor do Sol forma 1 ano inteiro!',
    curiosity: 'Enquanto a Terra dá 1 volta no Sol (365 dias), ela também gira 365 vezes em torno de si mesma!'
  },
  {
    id: 'c40',
    worldId: 'espaco',
    title: 'Foguete de Garrafa',
    icon: '🚀',
    tag: 'Astronáutica (OBA)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 130" width="360" height="130">
        <rect x="10" y="10" width="340" height="110" rx="16" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>
        <line x1="25" y1="104" x2="335" y2="104" stroke="#16a34a" stroke-width="6" stroke-linecap="round"/>
        <text x="85" y="96" text-anchor="middle" font-size="26">🚲💨</text>
        <path d="M 120 96 L 185 96" stroke="#3b82f6" stroke-width="4" stroke-dasharray="5 3"/>
        <text x="205" y="92" text-anchor="middle" font-size="30">🚀</text>
        <path d="M 225 76 Q 275 26 320 62" stroke="#4f46e5" stroke-width="3" stroke-dasharray="5 4" fill="none"/>
      </svg>
    `,
    prompt: 'Na base de foguetes da OBAFOG, o Vô Paulo enche a base com uma bomba de pneu de bicicleta. O que acontece quando colocamos MAIS ar comprimido?',
    choices: [
      { id: 'longe', label: 'O foguete ganha mais força e voa mais longe', emoji: '🚀' },
      { id: 'pesado', label: 'O foguete fica pesado e cai na hora', emoji: '🪨' },
      { id: 'igual', label: 'Voa exatamente a mesma distância', emoji: '🤷' },
      { id: 'tras', label: 'O foguete voa para trás', emoji: '⬅️' }
    ],
    answer: 'longe',
    hint: 'Mais ar apertado lá dentro significa mais pressão empurrando o foguete na hora do lançamento!',
    curiosity: 'É por isso que na OBAFOG Nível 1 os estudantes prendem bem a base no chão e bombam bastante ar antes de soltar o gatilho!'
  },
  {
    id: 'c41',
    worldId: 'espaco',
    title: 'Pulos do Heitor',
    icon: '⚽',
    tag: 'Sequência (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 120" width="380" height="120">
        <rect x="10" y="10" width="360" height="100" rx="16" fill="#ecfdf5" stroke="#34d399" stroke-width="2"/>
        <text x="190" y="42" text-anchor="middle" font-size="14" font-weight="900" fill="#065f46">Treino do Vasco — Pulando Corda</text>
        <text x="190" y="78" text-anchor="middle" font-size="20" font-weight="900" fill="#1e293b">1º: 2  •  2º: 4  •  3º: 6  •  4º: 8  ...  9º: ?</text>
      </svg>
    `,
    prompt: 'O Sabino pula corda contando de 2 em 2: no 1º pulo falou 2, no 2º falou 4, no 3º falou 6... Que número ele falou no 9º pulo?',
    choices: [
      { id: '16', label: '16', emoji: '🔢' },
      { id: '18', label: '18', emoji: '⚓' },
      { id: '20', label: '20', emoji: '🔢' },
      { id: '22', label: '22', emoji: '🔢' }
    ],
    distractorPool: [
      { id: '14', label: '14', emoji: '🔢' },
      { id: '16', label: '16', emoji: '🔢' },
      { id: '20', label: '20', emoji: '🔢' },
      { id: '22', label: '22', emoji: '🔢' },
      { id: '24', label: '24', emoji: '🔢' }
    ],
    answer: '18',
    hint: 'Conte 9 vezes de 2 em 2 nos dedos: 2, 4, 6, 8, 10, 12, 14, 16... e o 9º é?',
    curiosity: 'Contar de 2 em 2 é igualzinho à tabuada do 2: 9 × 2 = 18!'
  },
  {
    id: 'c42',
    worldId: 'espaco',
    title: 'Chegada no Campo',
    icon: '⏰',
    tag: 'Tempo (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 340 130" width="340" height="130">
        <rect x="10" y="10" width="320" height="110" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <g transform="translate(26, 17)">
          ${svgClock(9, 0)}
        </g>
        <text x="218" y="54" text-anchor="middle" font-size="15" font-weight="900" fill="#1e293b">Chegou às 9:00 ⚽</text>
        <text x="218" y="82" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">Caminhou 15 minutos</text>
      </svg>
    `,
    prompt: 'O Gustavo caminhou 15 minutos de casa até o campo de futebol e chegou lá às 9 horas da manhã. A que horas ele saiu de casa?',
    choices: [
      { id: '8h45', label: '8 horas e 45 minutos', emoji: '🕗' },
      { id: '8h30', label: '8 horas e 30 minutos', emoji: '🕣' },
      { id: '9h15', label: '9 horas e 15 minutos', emoji: '🕘' },
      { id: '8h15', label: '8 horas e 15 minutos', emoji: '🕗' }
    ],
    answer: '8h45',
    hint: 'Como 1 hora tem 60 minutos, voltando 15 minutos antes das 9 horas fica 8 horas e 45 minutos (60 - 15 = 45)!',
    curiosity: 'Os relógios contam os minutos até 60, diferente do nosso dinheiro que vai até 100!'
  },
  {
    id: 'c43',
    worldId: 'espaco',
    title: 'O Trem da Farinha',
    icon: '🚂',
    tag: 'Lógica (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 140" width="380" height="140">
        <rect x="10" y="10" width="360" height="120" rx="16" fill="#fff7ed" stroke="#fdba74" stroke-width="2"/>
        <text x="190" y="48" text-anchor="middle" font-size="16" font-weight="900" fill="#1e293b">🚂 + 🚃 + 🚃 = 28 metros</text>
        <text x="190" y="96" text-anchor="middle" font-size="16" font-weight="900" fill="#ea580c">🚂 + 🚃 + 🚃 + 🚃 = 38 metros</text>
      </svg>
    `,
    prompt: 'O trem que leva farinha e ketchup tem uma locomotiva e vagões iguais. Com 2 vagões mede 28 metros. Com 3 vagões mede 38 metros. Quanto mede só a locomotiva 🚂?',
    choices: [
      { id: '6', label: '6 metros', emoji: '🚂' },
      { id: '8', label: '8 metros', emoji: '🚂' },
      { id: '10', label: '10 metros', emoji: '🚂' },
      { id: '12', label: '12 metros', emoji: '🚂' }
    ],
    distractorPool: [
      { id: '6', label: '6 metros', emoji: '🚂' },
      { id: '10', label: '10 metros', emoji: '🚂' },
      { id: '12', label: '12 metros', emoji: '🚂' },
      { id: '14', label: '14 metros', emoji: '🚂' },
      { id: '16', label: '16 metros', emoji: '🚂' }
    ],
    answer: '8',
    hint: 'Quando entrou 1 vagão a mais, o trem aumentou de 28 para 38 (aumentou 10 metros!). Então cada vagão mede 10 m. Tire os 2 vagões (20 m) de 28 m!',
    curiosity: 'Comparar duas coisas quase iguais para descobrir o valor da diferença é um dos segredos mais legais da matemática!'
  },
  {
    id: 'c44',
    worldId: 'espaco',
    title: 'Ovos de Ouro',
    icon: '🥚',
    tag: 'Preços (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 130" width="380" height="130">
        <rect x="10" y="10" width="360" height="110" rx="16" fill="#fefce8" stroke="#fde047" stroke-width="2"/>
        <text x="190" y="54" text-anchor="middle" font-size="22" font-weight="900" fill="#1e293b">🥚🥚🥚🥚  =  🥚 + R$ 15</text>
        <text x="190" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="#854d0e">4 caixas custam R$ 15 a mais que 1 caixa!</text>
      </svg>
    `,
    prompt: 'Na feira com a Vó Leoide, 4 caixas de ovos custam 15 reais A MAIS do que 1 caixa de ovos. Quanto custam as 4 caixas juntas?',
    choices: [
      { id: '15', label: 'R$ 15', emoji: '🪙' },
      { id: '20', label: 'R$ 20', emoji: '🥚' },
      { id: '25', label: 'R$ 25', emoji: '💵' },
      { id: '30', label: 'R$ 30', emoji: '💵' }
    ],
    distractorPool: [
      { id: '12', label: 'R$ 12', emoji: '🪙' },
      { id: '15', label: 'R$ 15', emoji: '🪙' },
      { id: '18', label: 'R$ 18', emoji: '💵' },
      { id: '24', label: 'R$ 24', emoji: '💵' },
      { id: '25', label: 'R$ 25', emoji: '💵' }
    ],
    answer: '20',
    hint: 'Tire 1 caixa dos dois lados: sobram 3 caixas custando 15 reais! Então cada caixa custa 5 reais (5 + 5 + 5 = 15). E 4 caixas custam?',
    curiosity: 'Cortar coisas iguais dos dois lados da balança deixa o problema bem pequenininho e fácil!'
  },

  // --- MUNDO 10: GIGANTE DA COLINA (História do Vasco da Gama) ---
  {
    id: 'c45',
    worldId: 'vasco_historia',
    title: 'O Centenário de 1998',
    icon: '🏆',
    tag: 'Vasco da Gama',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 130" width="360" height="130">
        <rect x="10" y="10" width="340" height="110" rx="16" fill="#18181b"/>
        <text x="180" y="42" text-anchor="middle" font-size="14" font-weight="900" fill="#facc15">1998 • ANO DO CENTENÁRIO ⚓</text>
        <text x="115" y="88" text-anchor="middle" font-size="36">🏆</text>
        <text x="180" y="84" text-anchor="middle" font-size="22" font-weight="900" fill="#ffffff">+</text>
        <text x="245" y="88" text-anchor="middle" font-size="36">🌎</text>
        <text x="180" y="110" text-anchor="middle" font-size="12" font-weight="800" fill="#cbd5e1">Vasco Campeão da América!</text>
      </svg>
    `,
    prompt: 'Em 1998, quando completou 100 anos de história, o Vasco da Gama venceu o Barcelona de Guayaquil na final e conquistou a América! Qual grande taça ele levantou?',
    choices: [
      { id: 'libertadores', label: 'Copa Libertadores', emoji: '🏆' },
      { id: 'copa_selecoes', label: 'Copa do Mundo de Seleções', emoji: '🏳️' },
      { id: 'basquete', label: 'Torneio de Basquete', emoji: '🏀' },
      { id: 'olimpiada', label: 'Olimpíadas de Inverno', emoji: '⛷️' }
    ],
    answer: 'libertadores',
    hint: 'É o campeonato mais importante de clubes da América do Sul!',
    curiosity: 'O Vasco conquistou a Libertadores exatamente no mês de agosto de 1998, celebrando seus 100 anos!'
  },
  {
    id: 'c46',
    worldId: 'vasco_historia',
    title: 'O Maior Artilheiro',
    icon: '⚽',
    tag: 'Vasco da Gama',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 340 130" width="340" height="130">
        <rect x="10" y="10" width="320" height="110" rx="16" fill="#f8fafc" stroke="#18181b" stroke-width="3"/>
        <text x="170" y="54" text-anchor="middle" font-size="24" font-weight="900" fill="#18181b">👕 CAMISA 10 • +700 GOLS</text>
        <text x="170" y="88" text-anchor="middle" font-size="14" font-weight="900" fill="#dc2626">Maior ídolo da história do Vasco!</text>
        <text x="170" y="112" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">Tem até estátua em São Januário!</text>
      </svg>
    `,
    prompt: 'Qual ídolo eterno do Vasco da Gama usou a camisa 10, marcou mais de 700 gols pelo clube e é o maior artilheiro de todos os tempos do Brasileirão?',
    choices: [
      { id: 'dinamite', label: 'Roberto Dinamite', emoji: '⚽' },
      { id: 'neymar', label: 'Neymar', emoji: '🌟' },
      { id: 'pele', label: 'Pelé', emoji: '👑' },
      { id: 'ronaldinho', label: 'Ronaldinho', emoji: '🎩' }
    ],
    answer: 'dinamite',
    hint: 'O apelido dele lembra uma explosão de tantos golaços que fazia!',
    curiosity: 'Roberto Dinamite ganhou esse apelido ainda jovem depois de marcar um golaço espetacular no Maracanã!'
  },
  {
    id: 'c47',
    worldId: 'vasco_historia',
    title: 'O Gol Monumental',
    icon: '🎯',
    tag: 'Vasco da Gama',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="42" text-anchor="middle" font-size="13" font-weight="900" fill="#facc15">SEMIFINAL LIBERTADORES 1998</text>
        <text x="180" y="78" text-anchor="middle" font-size="20" font-weight="900" fill="#ffffff">🎯 Falta perfeita no ângulo!</text>
      </svg>
    `,
    prompt: 'Na semifinal da Libertadores de 1998, contra o River Plate na Argentina, qual craque das faltas marcou o famoso "Gol Monumental" do Vasco?',
    choices: [
      { id: 'juninho', label: 'Juninho Pernambucano', emoji: '🎯' },
      { id: 'dinamite', label: 'Roberto Dinamite', emoji: '⚽' },
      { id: 'romario', label: 'Romário', emoji: '1️⃣' },
      { id: 'sabino', label: 'Papai Sabino', emoji: '😄' }
    ],
    answer: 'juninho',
    hint: 'Ele é conhecido no mundo inteiro como o "Reizinho da Colina" e um dos maiores cobradores de falta da história!',
    curiosity: 'Até hoje a torcida do Vasco canta uma música especial em homenagem ao gol de falta de Juninho no Monumental!'
  },
  {
    id: 'c48',
    worldId: 'vasco_historia',
    title: 'O Caldeirão da Colina',
    icon: '🏟️',
    tag: 'Vasco da Gama',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 130" width="360" height="130">
        <rect x="10" y="10" width="340" height="110" rx="16" fill="#f8fafc" stroke="#18181b" stroke-width="3"/>
        <ellipse cx="180" cy="64" rx="115" ry="38" fill="#18181b"/>
        <ellipse cx="180" cy="64" rx="82" ry="24" fill="#22c55e"/>
        <text x="180" y="70" text-anchor="middle" font-size="14" font-weight="900" fill="#ffffff">COLINA • 1927</text>
        <text x="180" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">Construído pela própria torcida!</text>
      </svg>
    `,
    prompt: 'Inaugurado em 1927 e construído com a ajuda da própria torcida vascaína, qual é o nome do famoso estádio do Vasco da Gama no Rio de Janeiro?',
    choices: [
      { id: 'sao_januario', label: 'São Januário', emoji: '🏟️' },
      { id: 'mineirao', label: 'Mineirão', emoji: '⛰️' },
      { id: 'beirario', label: 'Beira-Rio', emoji: '🌊' },
      { id: 'morumbi', label: 'Morumbi', emoji: '🏙️' }
    ],
    answer: 'sao_januario',
    hint: 'Também é chamado carinhosamente de "Caldeirão" e "Colina Histórica"!',
    curiosity: 'Quando São Januário foi inaugurado em 1927, ele era o maior estádio de toda a América do Sul!'
  },
  {
    id: 'c49',
    worldId: 'vasco_historia',
    title: 'Tetracampeão Brasileiro',
    icon: '⭐',
    tag: 'Vasco + Mat',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 120" width="380" height="120">
        <rect x="10" y="10" width="360" height="100" rx="16" fill="#18181b"/>
        <text x="65" y="64" text-anchor="middle" font-size="26">🏆</text>
        <text x="65" y="90" text-anchor="middle" font-size="13" font-weight="900" fill="#fde047">1974</text>
        <text x="142" y="64" text-anchor="middle" font-size="26">🏆</text>
        <text x="142" y="90" text-anchor="middle" font-size="13" font-weight="900" fill="#fde047">1989</text>
        <text x="220" y="64" text-anchor="middle" font-size="26">🏆</text>
        <text x="220" y="90" text-anchor="middle" font-size="13" font-weight="900" fill="#fde047">1997</text>
        <text x="298" y="64" text-anchor="middle" font-size="26">🏆</text>
        <text x="298" y="90" text-anchor="middle" font-size="13" font-weight="900" fill="#fde047">2000</text>
      </svg>
    `,
    prompt: 'O Vasco da Gama ganhou o Brasileirão em 1974, 1989, 1997 e 2000. Quantos títulos são no desenho e quantos anos se passaram entre 1997 e 2000?',
    choices: [
      { id: '4_3', label: '4 títulos e 3 anos', emoji: '🏆' },
      { id: '4_2', label: '4 títulos e 2 anos', emoji: '🏆' },
      { id: '3_3', label: '3 títulos e 3 anos', emoji: '🏆' },
      { id: '5_3', label: '5 títulos e 3 anos', emoji: '🏆' }
    ],
    distractorPool: [
      { id: '3_3', label: '3 títulos e 3 anos', emoji: '🏆' },
      { id: '4_2', label: '4 títulos e 2 anos', emoji: '🏆' },
      { id: '4_5', label: '4 títulos e 5 anos', emoji: '🏆' },
      { id: '5_3', label: '5 títulos e 3 anos', emoji: '🏆' }
    ],
    answer: '4_3',
    hint: 'Conte as 4 taças na imagem! E faça 2000 - 1997 para descobrir quantos anos se passaram entre os dois!',
    curiosity: 'Em 1997 o artilheiro foi Edmundo, e em 2000 o grande destaque foi Romário!'
  },
  {
    id: 'c50',
    worldId: 'vasco_historia',
    title: 'Copa do Brasil 2011',
    icon: '🥇',
    tag: 'Vasco + Mat',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#fefce8" stroke="#eab308" stroke-width="3"/>
        <text x="105" y="62" text-anchor="middle" font-size="26">🏆 1998</text>
        <text x="180" y="62" text-anchor="middle" font-size="20" font-weight="900" fill="#854d0e">➡️</text>
        <text x="255" y="62" text-anchor="middle" font-size="26">🏆 2011</text>
        <text x="180" y="94" text-anchor="middle" font-size="13" font-weight="800" fill="#713f12">Libertadores até Copa do Brasil</text>
      </svg>
    `,
    prompt: 'O Vasco ganhou a Libertadores em 1998 e levantou a Copa do Brasil em 2011 (com Dedé, Diego Souza e Alecsandro!). Quantos anos se passaram de 1998 até 2011?',
    choices: [
      { id: '11', label: '11 anos', emoji: '📅' },
      { id: '12', label: '12 anos', emoji: '📅' },
      { id: '13', label: '13 anos', emoji: '⚓' },
      { id: '15', label: '15 anos', emoji: '📅' }
    ],
    distractorPool: [
      { id: '10', label: '10 anos', emoji: '📅' },
      { id: '11', label: '11 anos', emoji: '📅' },
      { id: '12', label: '12 anos', emoji: '📅' },
      { id: '14', label: '14 anos', emoji: '📅' },
      { id: '15', label: '15 anos', emoji: '📅' }
    ],
    answer: '13',
    hint: 'De 1998 até 2000 são 2 anos, e de 2000 até 2011 são mais 11 anos! Some 2 + 11!',
    curiosity: 'A equipe de 2011 ficou conhecida com muito carinho pela torcida como o "Trem-Bala da Colina"!'
  },

  // --- REFORÇO PARA MÍNIMO DE 6 QUESTÕES POR ABA (c51 a c64) ---
  {
    id: 'c51',
    worldId: 'ilha',
    title: 'Colar da Gabriela',
    icon: '🍅',
    tag: 'Padrões',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 110" width="380" height="110">
        <rect x="10" y="10" width="360" height="90" rx="16" fill="#fff7ed" stroke="#fdba74" stroke-width="2"/>
        <text x="50" y="66" text-anchor="middle" font-size="30">🍅</text>
        <text x="106" y="66" text-anchor="middle" font-size="30">🥚</text>
        <text x="162" y="66" text-anchor="middle" font-size="30">🥚</text>
        <text x="218" y="66" text-anchor="middle" font-size="30">🍅</text>
        <text x="274" y="66" text-anchor="middle" font-size="30">🥚</text>
        <text x="330" y="66" text-anchor="middle" font-size="28" font-weight="900" fill="#ea580c">?</text>
      </svg>
    `,
    prompt: 'A Gabriela arrumou os ingredientes na fila: Ketchup, Ovo, Ovo, Ketchup, Ovo... Qual vem no lugar do "?"?',
    choices: [
      { id: 'ovo', label: 'Ovo', emoji: '🥚' },
      { id: 'ketchup', label: 'Ketchup', emoji: '🍅' },
      { id: 'farinha', label: 'Farinha', emoji: '🌾' },
      { id: 'bola', label: 'Bola', emoji: '⚽' }
    ],
    answer: 'ovo',
    hint: 'Cada grupo tem 1 ketchup e 2 ovos juntos! Depois do 2º ketchup já tem 1 ovo — falta outro ovo!',
    curiosity: 'Padrões repetidos como A-B-B aparecem em músicas, azulejos e jogos!'
  },
  {
    id: 'c52',
    worldId: 'ilha',
    title: 'Espelho da Farinha',
    icon: '🪞',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          Espelhe o desenho do outro lado!
        </text>
      </svg>
    `,
    prompt: 'Toque nos quadrados da direita para espelhar perfeitamente o lado esquerdo!',
    leftPattern: [
      [0, 1],
      [1, 0],
      [1, 0],
      [0, 1]
    ],
    hint: 'Nas pontas (1ª e 4ª linhas) o quadrado pintado fica encostado na linha amarela!',
    curiosity: 'Espelhar figuras treina o cérebro para geometria e desenhos em 3D!'
  },
  {
    id: 'c53',
    worldId: 'oficina',
    title: 'Bit na Oficina',
    icon: '🤖',
    tag: 'Programação',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          Desvie das caixas da oficina!
        </text>
      </svg>
    `,
    prompt: 'Ajude o Robô Bit 🤖 a pegar a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 4,
    start: [3, 0],
    goal: [0, 3],
    walls: [[2, 0], [2, 1], [1, 2], [0, 2]],
    hint: 'Vá primeiro para a direita até o canto, suba tudo e depois entre para a estrela!',
    curiosity: 'Planejar o caminho antes de apertar Testar é o que bons programadores fazem!'
  },
  {
    id: 'c54',
    worldId: 'oficina',
    title: 'Partida do Vasco',
    icon: '⏰',
    tag: 'Tempo',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 320 130" width="320" height="130">
        <rect x="10" y="10" width="300" height="110" rx="16" fill="#ffffff" stroke="#18181b" stroke-width="2"/>
        <g transform="translate(24, 17)">
          ${svgClock(4, 0)}
        </g>
        <text x="206" y="54" text-anchor="middle" font-size="15" font-weight="900" fill="#18181b">Começou às 4:00 🦅</text>
        <text x="206" y="82" text-anchor="middle" font-size="14" font-weight="800" fill="#4f46e5">Durou 2 horas</text>
      </svg>
    `,
    prompt: 'O jogo do Vasco começou às 4 horas da tarde e durou 2 horas inteiras. Qual relógio mostra a hora em que o jogo acabou?',
    choices: [
      { id: '5', label: '5:00', svg: svgClock(5, 0) },
      { id: '6', label: '6:00', svg: svgClock(6, 0) },
      { id: '7', label: '7:00', svg: svgClock(7, 0) },
      { id: '630', label: '6:30', svg: svgClock(6, 30) }
    ],
    answer: '6',
    hint: '4 horas + 2 horas = 6 horas em ponto (ponteiro pequeno no 6 e grande no 12)!',
    curiosity: 'Um jogo oficial de futebol tem 90 minutos de bola rolando mais o intervalo — quase 2 horas no total!'
  },
  {
    id: 'c55',
    worldId: 'estrelas',
    title: 'Lua vs Sol',
    icon: '🌞',
    tag: 'Astronomia (OBA)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 130" width="360" height="130">
        <rect x="10" y="10" width="340" height="110" rx="16" fill="#0f172a"/>
        <circle cx="95" cy="65" r="42" fill="#facc15"/>
        <text x="95" y="70" text-anchor="middle" font-size="13" font-weight="900" fill="#713f12">SOL</text>
        <circle cx="265" cy="65" r="10" fill="#e2e8f0"/>
        <text x="265" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">Lua</text>
      </svg>
    `,
    prompt: 'No céu a Lua e o Sol parecem do mesmo tamanho, mas isso é só porque a Lua está bem mais perto! Qual frase abaixo está ERRADA?',
    choices: [
      { id: 'errada', label: 'A Lua tem quase o mesmo tamanho real do Sol', emoji: '❌' },
      { id: 'crateras', label: 'A Lua tem muitas crateras e montanhas', emoji: '🪨' },
      { id: 'ceu', label: 'O céu da Lua é preto por não ter atmosfera', emoji: '🌌' },
      { id: 'mar', label: 'A Lua não tem água líquida nem mares de verdade', emoji: '🌙' }
    ],
    answer: 'errada',
    hint: 'O Sol é gigantesco! Ele é cerca de 400 vezes maior que a Lua, mas está 400 vezes mais longe!',
    curiosity: 'Essa coincidência incrível de 400 vezes faz acontecer os eclipses solares perfeitos!'
  },
  {
    id: 'c56',
    worldId: 'estrelas',
    title: 'Gigantes de Gás',
    icon: '🪐',
    tag: 'Astronomia (OBA)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 130" width="360" height="130">
        <rect x="10" y="10" width="340" height="110" rx="16" fill="#0f172a"/>
        <circle cx="85" cy="65" r="30" fill="#fdba74"/>
        <circle cx="170" cy="65" r="22" fill="#fde047"/>
        <ellipse cx="170" cy="65" rx="34" ry="8" fill="none" stroke="#fef08a" stroke-width="3" transform="rotate(-15 170 65)"/>
        <circle cx="245" cy="65" r="16" fill="#67e8f9"/>
        <circle cx="305" cy="65" r="15" fill="#3b82f6"/>
      </svg>
    `,
    prompt: 'Os 4 maiores planetas do Sistema Solar (Júpiter, Saturno, Urano e Netuno) são diferentes da Terra. Do que eles são feitos principalmente?',
    choices: [
      { id: 'gas', label: 'De gás (planetas gasosos)', emoji: '💨' },
      { id: 'ferro', label: 'Só de ferro derretido', emoji: '🔩' },
      { id: 'farinha', label: 'De farinha e ovo', emoji: '🌾' },
      { id: 'madeira', label: 'De madeira espacial', emoji: '🪵' }
    ],
    answer: 'gas',
    hint: 'Não daria para pisar no chão deles como na Terra, porque são bolas gigantes de gás!',
    curiosity: 'Júpiter é tão grande que caberiam mais de 1.300 planetas Terra dentro dele!'
  },
  {
    id: 'c57',
    worldId: 'planeta',
    title: 'Cobertor da Terra',
    icon: '🌍',
    tag: 'Astronomia (OBA)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 320 130" width="320" height="130">
        <rect x="10" y="10" width="300" height="110" rx="16" fill="#0f172a"/>
        <circle cx="160" cy="65" r="46" fill="none" stroke="#7dd3fc" stroke-width="8" opacity="0.45"/>
        <circle cx="160" cy="65" r="36" fill="#38bdf8"/>
        <circle cx="150" cy="58" r="12" fill="#22c55e"/>
        <circle cx="174" cy="74" r="9" fill="#22c55e"/>
      </svg>
    `,
    prompt: 'A Terra tem uma camada de ar em volta dela que nos deixa respirar e protege a vida do planeta. Como se chama essa camada?',
    choices: [
      { id: 'atm', label: 'Atmosfera', emoji: '🌬️' },
      { id: 'cratera', label: 'Cratera', emoji: '🕳️' },
      { id: 'cometa', label: 'Cometa', emoji: '☄️' },
      { id: 'orbita', label: 'Órbita', emoji: '🔄' }
    ],
    answer: 'atm',
    hint: 'É a camada azul clarinha de gases em volta da Terra, que também faz o céu ficar azul!',
    curiosity: 'Sem a atmosfera, não existiria vento, nuvens, chuva nem som na Terra!'
  },
  {
    id: 'c58',
    worldId: 'planeta',
    title: 'Bola do Paulo Arthur',
    icon: '⚽',
    tag: 'Finanças (OBEF)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 130" width="360" height="130">
        <rect x="10" y="10" width="340" height="110" rx="16" fill="#fefce8" stroke="#fde047" stroke-width="2"/>
        <text x="95" y="64" text-anchor="middle" font-size="34">⚽</text>
        <text x="95" y="96" text-anchor="middle" font-size="14" font-weight="900" fill="#18181b">Bola: R$ 25</text>
        <text x="255" y="64" text-anchor="middle" font-size="34">🐷</text>
        <text x="255" y="96" text-anchor="middle" font-size="14" font-weight="900" fill="#047857">Tem: R$ 15</text>
      </svg>
    `,
    prompt: 'O Sabino quer comprar uma bola do Vasco que custa R$ 25. Ele já tem R$ 15 no cofrinho. Quanto dinheiro ainda falta?',
    choices: [
      { id: '8', label: 'R$ 8', emoji: '🪙' },
      { id: '10', label: 'R$ 10', emoji: '💵' },
      { id: '12', label: 'R$ 12', emoji: '💵' },
      { id: '15', label: 'R$ 15', emoji: '💵' }
    ],
    distractorPool: [
      { id: '5', label: 'R$ 5', emoji: '🪙' },
      { id: '8', label: 'R$ 8', emoji: '🪙' },
      { id: '12', label: 'R$ 12', emoji: '💵' },
      { id: '15', label: 'R$ 15', emoji: '💵' },
      { id: '20', label: 'R$ 20', emoji: '💵' }
    ],
    answer: '10',
    hint: 'Quanto falta de 15 para chegar em 25? Faça 25 - 15!',
    curiosity: 'Saber exatamente quanto falta ajuda a decidir se vale a pena esperar ou economizar!'
  },
  {
    id: 'c59',
    worldId: 'enigmas',
    title: 'Os Cartões da Mesa',
    icon: '🃏',
    tag: 'Números (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 380 120" width="380" height="120">
        <rect x="10" y="10" width="360" height="100" rx="16" fill="#f5f3ff" stroke="#c4b5fd" stroke-width="2"/>
        <rect x="34" y="34" width="48" height="54" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="3"/>
        <text x="58" y="69" text-anchor="middle" font-size="24" font-weight="900" fill="#1e293b">3</text>
        <rect x="100" y="34" width="48" height="54" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="3"/>
        <text x="124" y="69" text-anchor="middle" font-size="24" font-weight="900" fill="#1e293b">5</text>
        <rect x="166" y="34" width="48" height="54" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="3"/>
        <text x="190" y="69" text-anchor="middle" font-size="24" font-weight="900" fill="#1e293b">1</text>
        <rect x="232" y="34" width="48" height="54" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="3"/>
        <text x="256" y="69" text-anchor="middle" font-size="24" font-weight="900" fill="#1e293b">4</text>
        <rect x="298" y="34" width="48" height="54" rx="8" fill="#ffffff" stroke="#7c3aed" stroke-width="3"/>
        <text x="322" y="69" text-anchor="middle" font-size="24" font-weight="900" fill="#1e293b">2</text>
      </svg>
    `,
    prompt: 'O Gustavo vai tirar 3 cartões da mesa e deixar só 2 na ordem em que estão! Qual é o MAIOR número de 2 algarismos que pode sobrar?',
    choices: [
      { id: '42', label: '42', emoji: '🃏' },
      { id: '52', label: '52', emoji: '🃏' },
      { id: '54', label: '54', emoji: '🏆' },
      { id: '53', label: '53', emoji: '🃏' }
    ],
    distractorPool: [
      { id: '35', label: '35', emoji: '🃏' },
      { id: '42', label: '42', emoji: '🃏' },
      { id: '51', label: '51', emoji: '🃏' },
      { id: '52', label: '52', emoji: '🃏' },
      { id: '53', label: '53', emoji: '🃏' }
    ],
    answer: '54',
    hint: 'Como não pode trocar a ordem, escolha o maior cartão da esquerda (5) e depois o maior que vem depois dele (4)!',
    curiosity: 'Questão real adaptada da OBMEP Mirim 2025: o primeiro algarismo (dezena) manda no tamanho do número!'
  },
  {
    id: 'c60',
    worldId: 'enigmas',
    title: 'Corte no Barbante',
    icon: '✂️',
    tag: 'Lógica (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 320 130" width="320" height="130">
        <rect x="10" y="10" width="300" height="110" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
        <path d="M 70 35 L 220 35 C 255 35, 255 95, 220 95 L 70 95" fill="none" stroke="#ea580c" stroke-width="7" stroke-linecap="round"/>
        <line x1="155" y1="20" x2="155" y2="112" stroke="#4f46e5" stroke-width="3" stroke-dasharray="6 4"/>
        <text x="155" y="122" text-anchor="middle" font-size="14" font-weight="900" fill="#4f46e5">✂️ 1 tesourada</text>
      </svg>
    `,
    prompt: 'Um barbante dobrado em formato de U vai ser cortado bem na linha azul com UMA tesourada! Com quantos pedaços de barbante vamos ficar?',
    choices: [
      { id: '2', label: '2 pedaços', emoji: '✂️' },
      { id: '3', label: '3 pedaços', emoji: '🧶' },
      { id: '4', label: '4 pedaços', emoji: '✂️' },
      { id: '5', label: '5 pedaços', emoji: '✂️' }
    ],
    distractorPool: [
      { id: '1', label: '1 pedaço', emoji: '✂️' },
      { id: '2', label: '2 pedaços', emoji: '✂️' },
      { id: '4', label: '4 pedaços', emoji: '✂️' },
      { id: '5', label: '5 pedaços', emoji: '✂️' }
    ],
    answer: '3',
    hint: 'A tesoura corta o fio 2 vezes (em cima e embaixo): sobra 1 pedaço em cima à esquerda, 1 embaixo à esquerda e a curva da direita!',
    curiosity: 'Cada corte em um fio gera +1 pedaço: 2 cortes no mesmo barbante dão 1 + 2 = 3 pedaços!'
  },
  {
    id: 'c61',
    worldId: 'lab',
    title: 'Água na Torneira',
    icon: '🚰',
    tag: 'Sustentabilidade (OBICT)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 340 130" width="340" height="130">
        <rect x="10" y="10" width="320" height="110" rx="16" fill="#ecfeff" stroke="#67e8f9" stroke-width="2"/>
        <text x="100" y="72" text-anchor="middle" font-size="36">🪥</text>
        <text x="170" y="72" text-anchor="middle" font-size="24">➕</text>
        <text x="240" y="72" text-anchor="middle" font-size="36">🚰</text>
        <text x="170" y="106" text-anchor="middle" font-size="13" font-weight="800" fill="#0e7490">Hora de escovar os dentes!</text>
      </svg>
    `,
    prompt: 'O Vô Paulo vai escovar os dentes depois de comer bolo de ketchup. Qual atitude ajuda a economizar água do planeta?',
    choices: [
      { id: 'fechar', label: 'Fechar a torneira enquanto escova', emoji: '💧' },
      { id: 'aberta', label: 'Deixar a torneira aberta o tempo todo', emoji: '🌊' },
      { id: 'mangueira', label: 'Usar a mangueira do quintal', emoji: '🚿' },
      { id: 'balde', label: 'Jogar água no chão', emoji: '🪣' }
    ],
    answer: 'fechar',
    hint: 'Enquanto você passa a escova nos dentes, a água da torneira aberta vai direto para o ralo sem uso!',
    curiosity: 'Fechar a torneira ao escovar os dentes economiza até 12 litros de água por vez!'
  },
  {
    id: 'c62',
    worldId: 'lab',
    title: 'Crateras no Espaço',
    icon: '☄️',
    tag: 'Ciências (OBA)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 130" width="360" height="130">
        <rect x="10" y="10" width="340" height="110" rx="16" fill="#0f172a"/>
        <circle cx="95" cy="65" r="24" fill="#cbd5e1"/>
        <circle cx="88" cy="58" r="5" fill="#94a3b8"/>
        <circle cx="104" cy="72" r="6" fill="#94a3b8"/>
        <circle cx="185" cy="65" r="24" fill="#ef4444"/>
        <circle cx="178" cy="60" r="5" fill="#b91c1c"/>
        <circle cx="275" cy="65" r="20" fill="#94a3b8"/>
        <circle cx="270" cy="62" r="4" fill="#64748b"/>
      </svg>
    `,
    prompt: 'O que a Lua, Marte e Mercúrio têm em comum na sua superfície?',
    choices: [
      { id: 'crateras', label: 'Todos têm crateras e montanhas', emoji: '🪨' },
      { id: 'florestas', label: 'Todos têm florestas tropicais', emoji: '🌴' },
      { id: 'oceanos', label: 'Todos têm oceanos de água', emoji: '🌊' },
      { id: 'futebol', label: 'Todos têm campos de futebol', emoji: '⚽' }
    ],
    answer: 'crateras',
    hint: 'Ao longo de bilhões de anos, muitos meteoros bateram nesses astros formando buracos redondos!',
    curiosity: 'Como Mercúrio e a Lua quase não têm vento ou chuva, as crateras antigas ficam preservadas lá!'
  },
  {
    id: 'c63',
    worldId: 'galaxia',
    title: 'Ano Mais Curto',
    icon: '🏎️',
    tag: 'Astronomia (OBA)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 130" width="360" height="130">
        <rect x="10" y="10" width="340" height="110" rx="16" fill="#0f172a"/>
        <circle cx="55" cy="65" r="26" fill="#facc15"/>
        <circle cx="120" cy="65" r="9" fill="#94a3b8"/>
        <text x="120" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Mercúrio</text>
        <circle cx="195" cy="65" r="13" fill="#38bdf8"/>
        <text x="195" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Terra</text>
        <circle cx="290" cy="65" r="18" fill="#3b82f6"/>
        <text x="290" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Netuno</text>
      </svg>
    `,
    prompt: 'Quanto mais perto do Sol um planeta fica, menor é o caminho que ele precisa dar! Qual planeta tem o "ano" mais curto de todos?',
    choices: [
      { id: 'mercurio', label: 'Mercúrio (o mais perto do Sol)', emoji: '⚪' },
      { id: 'terra', label: 'Terra', emoji: '🌍' },
      { id: 'netuno', label: 'Netuno (o mais distante)', emoji: '🔵' },
      { id: 'saturno', label: 'Saturno', emoji: '🪐' }
    ],
    answer: 'mercurio',
    hint: 'Olhe quem está bem coladinho no Sol amarelo!',
    curiosity: 'Um ano em Mercúrio dura apenas 88 dias da Terra — lá você faria aniversário quase 4 vezes por ano!'
  },
  {
    id: 'c64',
    worldId: 'galaxia',
    title: 'Gols do Campeonato',
    icon: '⚽',
    tag: 'Soma (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="42" text-anchor="middle" font-size="14" font-weight="900" fill="#facc15">GOLS DO VASCO</text>
        <text x="180" y="78" text-anchor="middle" font-size="18" font-weight="900" fill="#ffffff">1º jogo: ⚽⚽⚽  •  2º: ⚽⚽  •  3º: ⚽⚽⚽⚽</text>
      </svg>
    `,
    prompt: 'O Vasco marcou 3 gols no 1º jogo, 2 gols no 2º jogo e 4 gols no 3º jogo! Quantos gols o Vasco marcou ao todo nos 3 jogos?',
    choices: [
      { id: '7', label: '7 gols', emoji: '⚽' },
      { id: '8', label: '8 gols', emoji: '⚽' },
      { id: '9', label: '9 gols', emoji: '⚓' },
      { id: '10', label: '10 gols', emoji: '⚽' }
    ],
    distractorPool: [
      { id: '6', label: '6 gols', emoji: '⚽' },
      { id: '7', label: '7 gols', emoji: '⚽' },
      { id: '8', label: '8 gols', emoji: '⚽' },
      { id: '10', label: '10 gols', emoji: '⚽' },
      { id: '11', label: '11 gols', emoji: '⚽' }
    ],
    answer: '9',
    hint: 'Some os três jogos: 3 + 2 = 5, e 5 + 4 = ?',
    curiosity: 'Somar os pontos ou gols de vários jogos é assim que os campeonatos montam a tabela!'
  },

  // --- REFORÇO AUTOMÁTICO (12h): +3 em copa, espaco e vasco_historia (c65 a c73) ---
  {
    id: 'c65',
    worldId: 'copa',
    title: 'Lanches da Vó Leoide',
    icon: '🥪',
    tag: 'Combinações (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 130" width="360" height="130">
        <rect x="10" y="10" width="340" height="110" rx="16" fill="#fff7ed" stroke="#fdba74" stroke-width="2"/>
        <text x="90" y="42" text-anchor="middle" font-size="14" font-weight="900" fill="#9a3412">2 Pães</text>
        <text x="90" y="84" text-anchor="middle" font-size="34">🥖  🍞</text>
        <text x="260" y="42" text-anchor="middle" font-size="14" font-weight="900" fill="#9a3412">4 Recheios</text>
        <text x="260" y="84" text-anchor="middle" font-size="28">🍅 🥚 🧀 🌾</text>
      </svg>
    `,
    prompt: 'O Sabino tem 2 tipos de pão e 4 recheios (ketchup, ovo, queijo e farinha). Quantos lanches diferentes ele pode montar com 1 pão e 1 recheio?',
    choices: [
      { id: '6', label: '6 lanches', emoji: '🥪' },
      { id: '8', label: '8 lanches', emoji: '🍅' },
      { id: '9', label: '9 lanches', emoji: '🥪' },
      { id: '10', label: '10 lanches', emoji: '🥪' }
    ],
    distractorPool: [
      { id: '4', label: '4 lanches', emoji: '🥪' },
      { id: '6', label: '6 lanches', emoji: '🥪' },
      { id: '7', label: '7 lanches', emoji: '🥪' },
      { id: '9', label: '9 lanches', emoji: '🥪' },
      { id: '10', label: '10 lanches', emoji: '🥪' }
    ],
    answer: '8',
    hint: 'Com o primeiro pão dá para fazer 4 lanches. Com o segundo pão também dá para fazer 4! Quanto é 4 + 4?',
    curiosity: 'Multiplicar opções (2 × 4 = 8) é o jeito mais rápido de contar combinações!'
  },
  {
    id: 'c66',
    worldId: 'copa',
    title: 'Dúzia de Ovos',
    icon: '🥚',
    tag: 'Frações (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#fefce8" stroke="#fde047" stroke-width="2"/>
        <text x="180" y="48" text-anchor="middle" font-size="16" font-weight="900" fill="#854d0e">1 dúzia = 12 ovos 🥚</text>
        <text x="180" y="82" text-anchor="middle" font-size="15" font-weight="800" fill="#1e293b">Usou meia dúzia para o bolo de farinha!</text>
      </svg>
    `,
    prompt: 'Uma caixa tem 1 dúzia (12 ovos). O Vô Paulo usou meia dúzia para fazer um bolo de farinha. Quantos ovos sobraram na caixa?',
    choices: [
      { id: '4', label: '4 ovos', emoji: '🥚' },
      { id: '5', label: '5 ovos', emoji: '🥚' },
      { id: '6', label: '6 ovos', emoji: '🥚' },
      { id: '8', label: '8 ovos', emoji: '🥚' }
    ],
    distractorPool: [
      { id: '3', label: '3 ovos', emoji: '🥚' },
      { id: '4', label: '4 ovos', emoji: '🥚' },
      { id: '5', label: '5 ovos', emoji: '🥚' },
      { id: '7', label: '7 ovos', emoji: '🥚' },
      { id: '8', label: '8 ovos', emoji: '🥚' }
    ],
    answer: '6',
    hint: 'Meia dúzia é a metade de 12! Quanto é 12 dividido por 2?',
    curiosity: 'Até hoje compramos ovos em dúzias (12) e meias dúzias (6) — um costume bem antigo!'
  },
  {
    id: 'c67',
    worldId: 'copa',
    title: 'Pontos do Torneio',
    icon: '⚽',
    tag: 'Soma (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 130" width="360" height="130">
        <rect x="10" y="10" width="340" height="110" rx="16" fill="#ecfdf5" stroke="#34d399" stroke-width="2"/>
        <text x="180" y="42" text-anchor="middle" font-size="15" font-weight="900" fill="#065f46">Vitória = 3 pts  •  Empate = 1 pt</text>
        <text x="180" y="84" text-anchor="middle" font-size="18" font-weight="900" fill="#1e293b">🏆 2 Vitórias  +  🤝 2 Empates = ?</text>
      </svg>
    `,
    prompt: 'No campeonato do bairro, cada vitória vale 3 pontos e cada empate vale 1 ponto. O time do Sabino teve 2 vitórias e 2 empates. Quantos pontos ele fez?',
    choices: [
      { id: '6', label: '6 pontos', emoji: '⚽' },
      { id: '7', label: '7 pontos', emoji: '⚽' },
      { id: '8', label: '8 pontos', emoji: '⚓' },
      { id: '10', label: '10 pontos', emoji: '⚽' }
    ],
    distractorPool: [
      { id: '4', label: '4 pontos', emoji: '⚽' },
      { id: '5', label: '5 pontos', emoji: '⚽' },
      { id: '6', label: '6 pontos', emoji: '⚽' },
      { id: '7', label: '7 pontos', emoji: '⚽' },
      { id: '9', label: '9 pontos', emoji: '⚽' },
      { id: '10', label: '10 pontos', emoji: '⚽' }
    ],
    answer: '8',
    hint: '2 vitórias valem 3 + 3 = 6 pontos. 2 empates valem 1 + 1 = 2 pontos. Agora some 6 + 2!',
    curiosity: 'É exatamente assim que funciona a tabela do Brasileirão!'
  },
  {
    id: 'c68',
    worldId: 'espaco',
    title: 'O Lado Oculto da Lua',
    icon: '🌕',
    tag: 'Astronomia (OBA)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 130" width="360" height="130">
        <rect x="10" y="10" width="340" height="110" rx="16" fill="#0f172a"/>
        <circle cx="70" cy="65" r="24" fill="#facc15"/>
        <circle cx="200" cy="65" r="26" fill="#e2e8f0"/>
        <path d="M 200 39 A 26 26 0 0 1 200 91 Z" fill="#475569"/>
        <circle cx="290" cy="65" r="18" fill="#38bdf8"/>
        <text x="290" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Terra</text>
      </svg>
    `,
    prompt: 'Da Terra nós sempre vemos o mesmo lado da Lua. O outro lado (que fica escondido) nunca recebe luz do Sol?',
    choices: [
      { id: 'falso', label: 'Falso! Ele também recebe luz do Sol', emoji: '☀️' },
      { id: 'escuro', label: 'Verdadeiro, lá é sempre breu total', emoji: '🌑' },
      { id: 'lampada', label: 'Só é iluminado por lanternas', emoji: '🔦' },
      { id: 'gelo', label: 'Não existe o outro lado da Lua', emoji: '❓' }
    ],
    answer: 'falso',
    hint: 'Quando é Lua Nova aqui na Terra, o Sol está iluminando todinho o outro lado da Lua!',
    curiosity: 'Questão da OBA 2025: o "lado oculto" não é escuro — ele recebe tanto Sol quanto o lado que vemos!'
  },
  {
    id: 'c69',
    worldId: 'espaco',
    title: 'Base Firme do Foguete',
    icon: '🚀',
    tag: 'Astronáutica (OBA)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 340 130" width="340" height="130">
        <rect x="10" y="10" width="320" height="110" rx="16" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>
        <line x1="30" y1="102" x2="310" y2="102" stroke="#16a34a" stroke-width="6"/>
        <rect x="130" y="84" width="80" height="18" rx="4" fill="#475569"/>
        <text x="170" y="76" text-anchor="middle" font-size="32">🚀</text>
      </svg>
    `,
    prompt: 'Na base de foguetes da OBAFOG, como a base de lançamento deve ficar antes de encher de ar com a bomba?',
    choices: [
      { id: 'presa', label: 'Bem presa e firme no chão', emoji: '⚓' },
      { id: 'solta', label: 'Solta balançando no vento', emoji: '🍃' },
      { id: 'agua', label: 'Boiando numa piscina', emoji: '🏊' },
      { id: 'cabeca', label: 'De cabeça para baixo', emoji: '🙃' }
    ],
    answer: 'presa',
    hint: 'Se a base ficar solta, ela entorta na hora de bombear ar e o foguete vai para o lado errado!',
    curiosity: 'Até os foguetes reais da NASA têm torres gigantes segurando firme antes da contagem regressiva!'
  },
  {
    id: 'c70',
    worldId: 'espaco',
    title: 'Luz nos Planetas',
    icon: '☀️',
    tag: 'Astronomia (OBA)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#0f172a"/>
        <circle cx="52" cy="60" r="24" fill="#facc15"/>
        <line x1="82" y1="45" x2="320" y2="35" stroke="#fde047" stroke-width="2" stroke-dasharray="5 4"/>
        <line x1="82" y1="60" x2="320" y2="60" stroke="#fde047" stroke-width="2" stroke-dasharray="5 4"/>
        <line x1="82" y1="75" x2="320" y2="85" stroke="#fde047" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="150" cy="60" r="10" fill="#38bdf8"/>
        <circle cx="225" cy="60" r="16" fill="#fdba74"/>
        <circle cx="305" cy="60" r="12" fill="#3b82f6"/>
      </svg>
    `,
    prompt: 'A luz do Sol viaja pelo espaço! Ela chega apenas na Terra ou em todos os planetas do Sistema Solar?',
    choices: [
      { id: 'todos', label: 'Chega em todos os planetas do Sistema Solar', emoji: '☀️' },
      { id: 'terra', label: 'Só chega na Terra', emoji: '🌍' },
      { id: 'perto', label: 'Só chega nos 2 primeiros planetas', emoji: '⚪' },
      { id: 'nenhum', label: 'Não chega em nenhum planeta', emoji: '🌑' }
    ],
    answer: 'todos',
    hint: 'Nos planetas mais distantes a luz chega mais fraquinha, mas ainda chega em todos eles!',
    curiosity: 'É por causa da luz do Sol batendo neles que conseguimos ver Júpiter, Saturno e Vênus brilhando no céu à noite!'
  },
  {
    id: 'c71',
    worldId: 'vasco_historia',
    title: 'A Virada Histórica de 2000',
    icon: '🔥',
    tag: 'Vasco + Mat',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="44" text-anchor="middle" font-size="14" font-weight="900" fill="#facc15">2000 • FINAL DA COPA MERCOSUL</text>
        <text x="180" y="82" text-anchor="middle" font-size="20" font-weight="900" fill="#ffffff">⚓ 3 gols Romário + 1 Juninho = ?</text>
      </svg>
    `,
    prompt: 'Na final da Copa Mercosul de 2000, o Vasco começou perdendo por 3 a 0, mas no 2º tempo fez 3 gols com Romário e 1 gol com Juninho Paulista! Qual foi o placar da virada?',
    choices: [
      { id: '4x3', label: '4 a 3 para o Vasco', emoji: '🏆' },
      { id: '3x3', label: '3 a 3 (empate)', emoji: '⚽' },
      { id: '5x3', label: '5 a 3 para o Vasco', emoji: '⚽' },
      { id: '2x3', label: '2 a 3', emoji: '⚽' }
    ],
    answer: '4x3',
    hint: 'Some os gols do Vasco no 2º tempo: 3 + 1 = 4 gols, contra os 3 do adversário!',
    curiosity: 'Essa virada de 4 a 3 em 2000 é considerada por muitos a maior virada da história do futebol brasileiro!'
  },
  {
    id: 'c72',
    worldId: 'vasco_historia',
    title: 'O Símbolo no Peito',
    icon: '💢',
    tag: 'Vasco da Gama',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 340 120" width="340" height="120">
        <rect x="10" y="10" width="320" height="100" rx="16" fill="#f8fafc" stroke="#18181b" stroke-width="3"/>
        <line x1="60" y1="10" x2="280" y2="110" stroke="#18181b" stroke-width="20"/>
        <text x="170" y="68" text-anchor="middle" font-size="26" font-weight="900" fill="#ef4444">✚</text>
        <text x="170" y="102" text-anchor="middle" font-size="12" font-weight="900" fill="#475569">Brilha na camisa do Gigante!</text>
      </svg>
    `,
    prompt: 'Qual famoso símbolo vermelho aparece sobre a faixa diagonal na camisa do Vasco da Gama?',
    choices: [
      { id: 'cruz', label: 'Cruz de Malta', emoji: '⚓' },
      { id: 'estrela', label: 'Estrela Azul', emoji: '⭐' },
      { id: 'raio', label: 'Raio Amarelo', emoji: '⚡' },
      { id: 'coroa', label: 'Coroa Verde', emoji: '👑' }
    ],
    answer: 'cruz',
    hint: 'Por causa dela, o Vasco também é chamado de "Clube Cruzmaltino"!',
    curiosity: 'As cores preto e branco com a faixa diagonal tornam a camisa do Vasco uma das mais famosas do planeta!'
  },
  {
    id: 'c73',
    worldId: 'vasco_historia',
    title: 'Coleção de Taças da Colina',
    icon: '⚓',
    tag: 'Vasco + Mat',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="46" text-anchor="middle" font-size="14" font-weight="900" fill="#fde047">4 Brasileirões + 1 Libertadores + 1 Copa do Brasil</text>
        <text x="180" y="82" text-anchor="middle" font-size="24" font-weight="900" fill="#ffffff">🏆🏆🏆🏆 + 🏆 + 🏆 = ?</text>
      </svg>
    `,
    prompt: 'Somando os 4 Brasileirões (1974, 1989, 1997, 2000) com 1 Libertadores (1998) e 1 Copa do Brasil (2011), quantas grandes taças são ao todo?',
    choices: [
      { id: '5', label: '5 taças', emoji: '🏆' },
      { id: '6', label: '6 taças', emoji: '⚓' },
      { id: '7', label: '7 taças', emoji: '🏆' },
      { id: '8', label: '8 taças', emoji: '🏆' }
    ],
    distractorPool: [
      { id: '4', label: '4 taças', emoji: '🏆' },
      { id: '5', label: '5 taças', emoji: '🏆' },
      { id: '7', label: '7 taças', emoji: '🏆' },
      { id: '8', label: '8 taças', emoji: '🏆' },
      { id: '9', label: '9 taças', emoji: '🏆' }
    ],
    answer: '6',
    hint: 'Faça a soma: 4 + 1 + 1 = ?',
    curiosity: 'Além dessas 6, o Vasco também tem o Sul-Americano de 1948, a Mercosul de 2000 e muitos títulos cariocas!'
  },
  {
    id: 'c74',
    worldId: 'espelhos',
    title: 'Escudo do Vasco',
    icon: '🦅',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          ⚓ Escudo do Vasco (1/30)
        </text>
      </svg>
    `,
    prompt: 'Desenhe a outra metade do escudo alvinegro!',
    leftPattern: [[1, 1], [1, 0], [1, 1], [0, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'O escudo do Vasco com a Cruz de Malta tem detalhes incríveis dos dois lados!'
  },
  {
    id: 'c75',
    worldId: 'espelhos',
    title: 'Foguete Espacial',
    icon: '🚀',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🚀 Foguete Espacial (2/30)
        </text>
      </svg>
    `,
    prompt: 'Espelhe as asas do foguete antes do lançamento!',
    leftPattern: [[0, 1], [1, 1], [1, 1], [1, 0]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Foguetes precisam de asas simétricas para voar reto no espaço!'
  },
  {
    id: 'c76',
    worldId: 'espelhos',
    title: 'Coração Pixelado',
    icon: '❤️',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          ❤️ Coração Pixelado (3/30)
        </text>
      </svg>
    `,
    prompt: 'Complete o coração pixelado no espelho!',
    leftPattern: [[1, 0], [1, 1], [0, 1], [0, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Muitos desenhos em pixel art são feitos espelhando metade da imagem!'
  },
  {
    id: 'c77',
    worldId: 'espelhos',
    title: 'Coroa de Campeão',
    icon: '👑',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          👑 Coroa de Campeão (4/30)
        </text>
      </svg>
    `,
    prompt: 'Espelhe a coroa de campeão do Gustavo!',
    leftPattern: [[1, 0], [1, 1], [1, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Coroas reais costumam ser simétricas para distribuir o peso igualmente!'
  },
  {
    id: 'c78',
    worldId: 'espelhos',
    title: 'Borboleta Azul',
    icon: '🦋',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🦋 Borboleta Azul (5/30)
        </text>
      </svg>
    `,
    prompt: 'Pinte a asa direita igualzinha à asa esquerda!',
    leftPattern: [[1, 1], [0, 1], [1, 1], [1, 0]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Na natureza, as borboletas têm asas com desenhos espelhados!'
  },
  {
    id: 'c79',
    worldId: 'espelhos',
    title: 'Troféu Dourado',
    icon: '🏆',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🏆 Troféu Dourado (6/30)
        </text>
      </svg>
    `,
    prompt: 'Complete as alças do troféu no espelho!',
    leftPattern: [[1, 1], [0, 1], [0, 1], [1, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'A taça da Libertadores também tem duas alças iguaizinhas!'
  },
  {
    id: 'c80',
    worldId: 'espelhos',
    title: 'Árvore de Natal',
    icon: '🎄',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🎄 Árvore de Natal (7/30)
        </text>
      </svg>
    `,
    prompt: 'Espelhe os galhos da árvore festiva!',
    leftPattern: [[0, 1], [1, 1], [0, 1], [1, 1], [0, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Pinheiros crescem em formato de cone bem equilibrado!'
  },
  {
    id: 'c81',
    worldId: 'espelhos',
    title: 'Robô Bit Pixel',
    icon: '🤖',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Robô Bit Pixel (8/30)
        </text>
      </svg>
    `,
    prompt: 'Complete o rostinho do Robô Bit no espelho!',
    leftPattern: [[1, 1], [1, 0], [1, 1], [0, 1], [1, 0]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Os sensores do Robô Bit ficam alinhados dos dois lados!'
  },
  {
    id: 'c82',
    worldId: 'espelhos',
    title: 'Castelo Medieval',
    icon: '🏰',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🏰 Castelo Medieval (9/30)
        </text>
      </svg>
    `,
    prompt: 'Espelhe as torres do castelo mágico!',
    leftPattern: [[1, 0], [1, 1], [1, 1], [1, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Castelos antigos usavam torres simétricas para vigiar todos os lados!'
  },
  {
    id: 'c83',
    worldId: 'espelhos',
    title: 'Diamante Brilhante',
    icon: '💎',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          💎 Diamante Brilhante (10/30)
        </text>
      </svg>
    `,
    prompt: 'Reflita as pontas do diamante no espelho!',
    leftPattern: [[0, 1], [1, 1], [1, 1], [0, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Cristais e diamantes formam padrões geométricos simétricos!'
  },
  {
    id: 'c84',
    worldId: 'espelhos',
    title: 'Peixinho do Lago',
    icon: '🐟',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🐟 Peixinho do Lago (11/30)
        </text>
      </svg>
    `,
    prompt: 'Complete o formato do peixinho no espelho!',
    leftPattern: [[0, 1], [1, 1], [1, 0], [0, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'A simetria ajuda os peixes a nadar em linha reta com facilidade!'
  },
  {
    id: 'c85',
    worldId: 'espelhos',
    title: 'Estrela Cadente',
    icon: '🌟',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🌟 Estrela Cadente (12/30)
        </text>
      </svg>
    `,
    prompt: 'Espelhe os raios da estrela brilhante!',
    leftPattern: [[0, 1], [1, 1], [0, 1], [1, 0]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Estrelas desenhadas com 5 ou 4 pontas têm vários eixos de simetria!'
  },
  {
    id: 'c86',
    worldId: 'espelhos',
    title: 'Camisa 10 do Gustavo',
    icon: '👕',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          👕 Camisa 10 do Gustavo (13/30)
        </text>
      </svg>
    `,
    prompt: 'Complete as mangas da camisa do time!',
    leftPattern: [[1, 1], [1, 1], [0, 1], [0, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'As duas mangas de uma camisa de futebol são espelhadas!'
  },
  {
    id: 'c87',
    worldId: 'espelhos',
    title: 'Nave Alienígena',
    icon: '🛸',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🛸 Nave Alienígena (14/30)
        </text>
      </svg>
    `,
    prompt: 'O Vô Paulo desenhou metade do disco voador. Complete!',
    leftPattern: [[0, 1], [1, 1], [1, 1], [1, 0], [0, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Discos voadores nos desenhos são sempre redondos e simétricos!'
  },
  {
    id: 'c88',
    worldId: 'espelhos',
    title: 'Casa na Montanha',
    icon: '🏠',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🏠 Casa na Montanha (15/30)
        </text>
      </svg>
    `,
    prompt: 'Espelhe o telhado e a parede da casinha!',
    leftPattern: [[0, 1], [1, 1], [1, 0], [1, 0]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Telhados com duas águas iguais escorrem a chuva para os dois lados!'
  },
  {
    id: 'c89',
    worldId: 'espelhos',
    title: 'Óculos do Cientista',
    icon: '🥽',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🥽 Óculos do Cientista (16/30)
        </text>
      </svg>
    `,
    prompt: 'Complete a outra lente dos óculos do laboratório!',
    leftPattern: [[1, 1], [1, 0], [1, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Nossos olhos e óculos formam um par simétrico!'
  },
  {
    id: 'c90',
    worldId: 'espelhos',
    title: 'Pinguim Gelado',
    icon: '🐧',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🐧 Pinguim Gelado (17/30)
        </text>
      </svg>
    `,
    prompt: 'Espelhe as asinhas do pinguim!',
    leftPattern: [[0, 1], [1, 1], [1, 1], [0, 1], [1, 0]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Pinguins usam as duas nadadeiras iguais para deslizar na água!'
  },
  {
    id: 'c91',
    worldId: 'espelhos',
    title: 'Bandeira do Gol',
    icon: '⛳',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          ⛳ Bandeira do Gol (18/30)
        </text>
      </svg>
    `,
    prompt: 'Reflita o desenho da bandeira de escanteio!',
    leftPattern: [[1, 1], [1, 0], [0, 1], [0, 1], [1, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'O campo de futebol inteiro é simétrico de um lado ao outro!'
  },
  {
    id: 'c92',
    worldId: 'espelhos',
    title: 'Vaso de Flores',
    icon: '🏺',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🏺 Vaso de Flores (19/30)
        </text>
      </svg>
    `,
    prompt: 'Complete o vaso simétrico de cerâmica!',
    leftPattern: [[1, 1], [0, 1], [1, 1], [1, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Oleiros giram o barro no torno para que o vaso fique perfeitamente simétrico!'
  },
  {
    id: 'c93',
    worldId: 'espelhos',
    title: 'Mochila Escolar',
    icon: '🎒',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🎒 Mochila Escolar (20/30)
        </text>
      </svg>
    `,
    prompt: 'Espelhe os bolsos da mochila do Gustavo!',
    leftPattern: [[0, 1], [1, 1], [1, 1], [1, 1], [0, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Dividir o peso nos dois lados da mochila faz bem para a coluna!'
  },
  {
    id: 'c94',
    worldId: 'espelhos',
    title: 'Chave Secreta',
    icon: '🗝️',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🗝️ Chave Secreta (21/30)
        </text>
      </svg>
    `,
    prompt: 'Complete o formato mágico da chave dupla!',
    leftPattern: [[1, 0], [0, 1], [1, 1], [0, 1], [1, 0]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Algumas chaves especiais têm dentes iguais dos dois lados!'
  },
  {
    id: 'c95',
    worldId: 'espelhos',
    title: 'Sino da Vitória',
    icon: '🔔',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🔔 Sino da Vitória (22/30)
        </text>
      </svg>
    `,
    prompt: 'Espelhe a boca do sino dourado!',
    leftPattern: [[0, 1], [0, 1], [1, 1], [1, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'O formato simétrico do sino faz o som vibrar bem bonito!'
  },
  {
    id: 'c96',
    worldId: 'espelhos',
    title: 'Escada Dupla',
    icon: '🪜',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🪜 Escada Dupla (23/30)
        </text>
      </svg>
    `,
    prompt: 'Reflita os degraus da escada no espelho!',
    leftPattern: [[1, 0], [1, 1], [0, 1], [1, 1], [1, 0]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Os degraus precisam ter a mesma altura dos dois lados!'
  },
  {
    id: 'c97',
    worldId: 'espelhos',
    title: 'Máscara de Carnaval',
    icon: '🎭',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🎭 Máscara de Carnaval (24/30)
        </text>
      </svg>
    `,
    prompt: 'Complete o outro lado da máscara!',
    leftPattern: [[1, 1], [1, 0], [1, 1], [0, 1], [0, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Máscaras costumam copiar exatamente o lado esquerdo no direito!'
  },
  {
    id: 'c98',
    worldId: 'espelhos',
    title: 'Lua Cheia Pixel',
    icon: '🌕',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🌕 Lua Cheia Pixel (25/30)
        </text>
      </svg>
    `,
    prompt: 'Espelhe o contorno redondo da Lua!',
    leftPattern: [[0, 1], [1, 1], [1, 1], [1, 1], [0, 1], [0, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'A Lua parece um círculo perfeito quando está cheia!'
  },
  {
    id: 'c99',
    worldId: 'espelhos',
    title: 'Relógio Antigo',
    icon: '🕰️',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🕰️ Relógio Antigo (26/30)
        </text>
      </svg>
    `,
    prompt: 'Complete a moldura do relógio da torre!',
    leftPattern: [[1, 1], [1, 0], [1, 0], [1, 1], [0, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'O mostrador do relógio é simétrico para marcar as horas certinho!'
  },
  {
    id: 'c100',
    worldId: 'espelhos',
    title: 'Farois do Carro',
    icon: '🚗',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🚗 Farois do Carro (27/30)
        </text>
      </svg>
    `,
    prompt: 'Espelhe os dois faróis do carro de corrida!',
    leftPattern: [[0, 1], [1, 1], [1, 0], [1, 1], [1, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Carros têm faróis simétricos para iluminar a pista toda!'
  },
  {
    id: 'c101',
    worldId: 'espelhos',
    title: 'Bolo de Aniversário',
    icon: '🎂',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🎂 Bolo de Aniversário (28/30)
        </text>
      </svg>
    `,
    prompt: 'Complete as camadas do bolo do Sabino!',
    leftPattern: [[0, 1], [0, 1], [1, 1], [1, 1], [1, 1], [1, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'As velinhas e camadas ficam lindas quando estão equilibradas!'
  },
  {
    id: 'c102',
    worldId: 'espelhos',
    title: 'Portal Galáctico',
    icon: '🌀',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🌀 Portal Galáctico (29/30)
        </text>
      </svg>
    `,
    prompt: 'Espelhe o portal secreto das estrelas!',
    leftPattern: [[1, 1], [0, 1], [1, 0], [0, 1], [1, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Na matemática, figuras simétricas economizam espaço na memória!'
  },
  {
    id: 'c103',
    worldId: 'espelhos',
    title: 'Símbolo Secreto',
    icon: '🔮',
    tag: 'Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🔮 Símbolo Secreto (30/30)
        </text>
      </svg>
    `,
    prompt: 'Desvende e espelhe o último símbolo de São Januário!',
    leftPattern: [[1, 0], [0, 1], [1, 0], [0, 1], [1, 0], [1, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Parabéns! Você dominou a simetria como um verdadeiro mestre!'
  },
  {
    id: 'c104',
    worldId: 'circuito_bit',
    title: 'Aquecimento do Bit',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Aquecimento do Bit (1/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 4,
    start: [0, 0],
    goal: [3, 1],
    walls: [[3, 3], [2, 1], [3, 2], [0, 1], [1, 1], [1, 2], [0, 2]],
    hint: 'Dá para chegar na estrela em 4 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c105',
    worldId: 'circuito_bit',
    title: 'Desvio de Cones',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Desvio de Cones (2/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 4,
    start: [3, 3],
    goal: [0, 0],
    walls: [[2, 0], [1, 0], [2, 2]],
    hint: 'Dá para chegar na estrela em 6 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c106',
    worldId: 'circuito_bit',
    title: 'Passeio na Quadra',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Passeio na Quadra (3/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 4,
    start: [3, 0],
    goal: [2, 3],
    walls: [[3, 2], [1, 0], [3, 1], [2, 2], [3, 3], [0, 1]],
    hint: 'Dá para chegar na estrela em 6 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c107',
    worldId: 'circuito_bit',
    title: 'Rota do Ketchup',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Rota do Ketchup (4/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 4,
    start: [0, 3],
    goal: [2, 1],
    walls: [[2, 3], [3, 2], [2, 0], [3, 0], [0, 2]],
    hint: 'Dá para chegar na estrela em 4 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c108',
    worldId: 'circuito_bit',
    title: 'Atalho no Jardim',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Atalho no Jardim (5/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 4,
    start: [0, 3],
    goal: [3, 2],
    walls: [[3, 0], [0, 0], [3, 3]],
    hint: 'Dá para chegar na estrela em 4 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c109',
    worldId: 'circuito_bit',
    title: 'Ponte de Pedras',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Ponte de Pedras (6/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 4,
    start: [0, 3],
    goal: [3, 0],
    walls: [[1, 0], [0, 2], [2, 1], [2, 3]],
    hint: 'Dá para chegar na estrela em 6 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c110',
    worldId: 'circuito_bit',
    title: 'Zig-Zag Rápido',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Zig-Zag Rápido (7/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 4,
    start: [0, 3],
    goal: [3, 2],
    walls: [[0, 0], [3, 1], [3, 3]],
    hint: 'Dá para chegar na estrela em 4 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c111',
    worldId: 'circuito_bit',
    title: 'Missão Estrela',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Missão Estrela (8/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 4,
    start: [3, 3],
    goal: [0, 2],
    walls: [[3, 0], [0, 3], [3, 2]],
    hint: 'Dá para chegar na estrela em 4 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c112',
    worldId: 'circuito_bit',
    title: 'Curva Fechada',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Curva Fechada (9/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 4,
    start: [3, 0],
    goal: [0, 1],
    walls: [[0, 0], [1, 1], [3, 3], [2, 3], [1, 0]],
    hint: 'Dá para chegar na estrela em 6 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c113',
    worldId: 'circuito_bit',
    title: 'Treino no CT',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Treino no CT (10/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 4,
    start: [3, 0],
    goal: [0, 2],
    walls: [[3, 2], [2, 0], [1, 3]],
    hint: 'Dá para chegar na estrela em 5 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c114',
    worldId: 'circuito_bit',
    title: 'Campo Minado',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Campo Minado (11/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 5,
    start: [4, 0],
    goal: [0, 1],
    walls: [[2, 4], [4, 3], [4, 2], [0, 0], [2, 2], [2, 3], [0, 4], [2, 0], [3, 4]],
    hint: 'Dá para chegar na estrela em 5 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c115',
    worldId: 'circuito_bit',
    title: 'Labirinto da Lua',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Labirinto da Lua (12/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 5,
    start: [4, 4],
    goal: [0, 3],
    walls: [[2, 0], [1, 3], [0, 2], [3, 3]],
    hint: 'Dá para chegar na estrela em 5 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c116',
    worldId: 'circuito_bit',
    title: 'Desvio de Meteoros',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Desvio de Meteoros (13/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 5,
    start: [4, 0],
    goal: [0, 4],
    walls: [[3, 3], [2, 3], [2, 0], [3, 4], [1, 2]],
    hint: 'Dá para chegar na estrela em 8 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c117',
    worldId: 'circuito_bit',
    title: 'Caminho da Taça',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Caminho da Taça (14/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 5,
    start: [0, 0],
    goal: [3, 2],
    walls: [[3, 4], [1, 2], [1, 4], [2, 0], [0, 2], [0, 3]],
    hint: 'Dá para chegar na estrela em 5 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c118',
    worldId: 'circuito_bit',
    title: 'Sinal Verde',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Sinal Verde (15/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 5,
    start: [4, 4],
    goal: [0, 0],
    walls: [[4, 0], [2, 1], [1, 4], [0, 2]],
    hint: 'Dá para chegar na estrela em 8 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c119',
    worldId: 'circuito_bit',
    title: 'Expedição Marte',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Expedição Marte (16/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 5,
    start: [4, 4],
    goal: [0, 3],
    walls: [[4, 2], [0, 1], [1, 2], [2, 4], [0, 2], [2, 1], [1, 4]],
    hint: 'Dá para chegar na estrela em 5 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c120',
    worldId: 'circuito_bit',
    title: 'Corrida em São Januário',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Corrida em São Januário (17/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 5,
    start: [4, 0],
    goal: [0, 2],
    walls: [[0, 3], [4, 1], [1, 0], [1, 4], [4, 4], [2, 0], [0, 0], [1, 1]],
    hint: 'Dá para chegar na estrela em 6 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c121',
    worldId: 'circuito_bit',
    title: 'Obby com o Heitor',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Obby com o Heitor (18/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 5,
    start: [0, 0],
    goal: [1, 4],
    walls: [[2, 1], [1, 3], [1, 1], [3, 0], [0, 3], [4, 0], [2, 0], [3, 4]],
    hint: 'Dá para chegar na estrela em 7 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c122',
    worldId: 'circuito_bit',
    title: 'Túnel Secreto',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Túnel Secreto (19/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 5,
    start: [0, 4],
    goal: [4, 3],
    walls: [[1, 3], [2, 0], [0, 1], [1, 2], [3, 1]],
    hint: 'Dá para chegar na estrela em 5 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c123',
    worldId: 'circuito_bit',
    title: 'Bússola Maluca',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Bússola Maluca (20/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 5,
    start: [4, 0],
    goal: [0, 3],
    walls: [[1, 0], [1, 1], [2, 3], [2, 0], [0, 4], [2, 1]],
    hint: 'Dá para chegar na estrela em 7 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c124',
    worldId: 'circuito_bit',
    title: 'Super Labirinto',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Super Labirinto (21/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 6,
    start: [5, 5],
    goal: [1, 0],
    walls: [[2, 5], [3, 2], [0, 3], [1, 5], [3, 3], [3, 0]],
    hint: 'Dá para chegar na estrela em 9 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c125',
    worldId: 'circuito_bit',
    title: 'Órbita Segura',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Órbita Segura (22/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 6,
    start: [5, 5],
    goal: [3, 0],
    walls: [[0, 3], [0, 0], [5, 2], [5, 3], [0, 1], [4, 2], [2, 3], [1, 0], [2, 1]],
    hint: 'Dá para chegar na estrela em 7 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c126',
    worldId: 'circuito_bit',
    title: 'Galáxia Distante',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Galáxia Distante (23/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 6,
    start: [0, 0],
    goal: [5, 3],
    walls: [[2, 5], [0, 2], [4, 5], [0, 5], [4, 2], [2, 2], [4, 4], [1, 2]],
    hint: 'Dá para chegar na estrela em 8 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c127',
    worldId: 'circuito_bit',
    title: 'Desafio do Engenheiro',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Desafio do Engenheiro (24/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 6,
    start: [0, 0],
    goal: [5, 4],
    walls: [[4, 2], [2, 0], [3, 1], [0, 3], [1, 3], [1, 0], [4, 5]],
    hint: 'Dá para chegar na estrela em 9 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c128',
    worldId: 'circuito_bit',
    title: 'Cruzamento Espacial',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Cruzamento Espacial (25/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 6,
    start: [0, 0],
    goal: [4, 5],
    walls: [[5, 2], [0, 5], [0, 2], [2, 5], [1, 0], [5, 0], [0, 3], [1, 4], [3, 2], [3, 3]],
    hint: 'Dá para chegar na estrela em 9 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c129',
    worldId: 'circuito_bit',
    title: 'Rota dos Campeões',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Rota dos Campeões (26/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 6,
    start: [5, 0],
    goal: [2, 5],
    walls: [[4, 5], [2, 1], [1, 4], [5, 5], [3, 0], [0, 4], [1, 5]],
    hint: 'Dá para chegar na estrela em 8 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c130',
    worldId: 'circuito_bit',
    title: 'Cinturão de Asteroides',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Cinturão de Asteroides (27/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 6,
    start: [0, 0],
    goal: [3, 5],
    walls: [[4, 3], [0, 3], [0, 2], [4, 5], [3, 0], [2, 0]],
    hint: 'Dá para chegar na estrela em 8 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c131',
    worldId: 'circuito_bit',
    title: 'Caminho do Mestre',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Caminho do Mestre (28/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 6,
    start: [0, 5],
    goal: [5, 4],
    walls: [[1, 2], [2, 1], [0, 0], [5, 5], [4, 4], [4, 5]],
    hint: 'Dá para chegar na estrela em 8 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c132',
    worldId: 'circuito_bit',
    title: 'Missão Impossível',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Missão Impossível (29/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 6,
    start: [5, 0],
    goal: [2, 4],
    walls: [[1, 4], [4, 1], [3, 2], [3, 5], [5, 4], [0, 4], [2, 2], [0, 0], [5, 5], [1, 0], [0, 2]],
    hint: 'Dá para chegar na estrela em 7 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c133',
    worldId: 'circuito_bit',
    title: 'Grande Final do Bit',
    icon: '🤖',
    tag: 'Programação (OBR)',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#3730a3">
          🤖 Grande Final do Bit (30/30)
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a estrela ⭐ desviando das pedras 🪨!',
    gridSize: 6,
    start: [5, 5],
    goal: [3, 0],
    walls: [[0, 0], [4, 3], [1, 4], [4, 4], [2, 5], [2, 0], [2, 1], [2, 3], [0, 5], [1, 0], [4, 1], [2, 4]],
    hint: 'Dá para chegar na estrela em 7 passos desviando das pedras!',
    curiosity: 'Programar o caminho antes de andar evita que o robô bata em obstáculos!'
  },
  {
    id: 'c134',
    worldId: 'super_olimpiada',
    title: 'Figurinha Repetida',
    icon: '📒',
    tag: 'Matemática (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>
        <text x="180" y="48" text-anchor="middle" font-size="16" font-weight="900" fill="#1e3a8a">Álbum completo: 20 figurinhas</text>
        <text x="180" y="84" text-anchor="middle" font-size="18" font-weight="900" fill="#2563eb">Gustavo já colou: 13 figurinhas ⭐</text>
      </svg>
    `,
    prompt: 'O álbum da Copa do Gustavo tem 20 figurinhas no total. O Gustavo já colou 13. Quantas figurinhas ainda faltam para completar?',
    choices: [
      { id: '6', label: '6 figurinhas', emoji: '📒' },
      { id: '7', label: '7 figurinhas', emoji: '⭐' },
      { id: '8', label: '8 figurinhas', emoji: '📒' },
      { id: '9', label: '9 figurinhas', emoji: '📒' }
    ],
    distractorPool: [
      { id: '5', label: '5 figurinhas', emoji: '📒' },
      { id: '6', label: '6 figurinhas', emoji: '📒' },
      { id: '8', label: '8 figurinhas', emoji: '📒' },
      { id: '9', label: '9 figurinhas', emoji: '📒' },
      { id: '10', label: '10 figurinhas', emoji: '📒' }
    ],
    answer: '7',
    hint: 'Conte de 13 até chegar em 20: 14, 15, 16, 17, 18, 19, 20!',
    curiosity: 'Calcular quanto falta para completar um total é uma das contas mais úteis do dia a dia!'
  },
  {
    id: 'c135',
    worldId: 'super_olimpiada',
    title: 'Os Planetas Rochosos',
    icon: '🪨',
    tag: 'Astronomia (OBA)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#0f172a"/>
        <circle cx="45" cy="60" r="20" fill="#facc15"/>
        <circle cx="105" cy="60" r="8" fill="#94a3b8"/>
        <circle cx="150" cy="60" r="12" fill="#fbbf24"/>
        <circle cx="200" cy="60" r="13" fill="#3b82f6"/>
        <circle cx="250" cy="60" r="10" fill="#ef4444"/>
        <text x="200" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#cbd5e1">Mercúrio • Vênus • Terra • Marte</text>
      </svg>
    `,
    prompt: 'Os 4 planetas mais perto do Sol (Mercúrio, Vênus, Terra e Marte) são feitos principalmente de quê?',
    choices: [
      { id: 'rocha', label: 'Rocha e metal (são sólidos)', emoji: '🪨' },
      { id: 'algodao', label: 'Algodão doce espacial', emoji: '🍭' },
      { id: 'agua', label: 'Apenas água líquida', emoji: '💧' },
      { id: 'gas', label: 'Somente fumaça colorida', emoji: '💨' }
    ],
    answer: 'rocha',
    hint: 'Na Terra nós pisamos em chão firme! Os vizinhos mais próximos do Sol também têm chão duro!',
    curiosity: 'Já Júpiter, Saturno, Urano e Netuno são gigantes feitos principalmente de gases e gelo!'
  },
  {
    id: 'c136',
    worldId: 'super_olimpiada',
    title: 'Gols do Artilheiro',
    icon: '⚽',
    tag: 'Vasco + Mat',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="45" text-anchor="middle" font-size="15" font-weight="900" fill="#facc15">3 JOGOS DO VASCO</text>
        <text x="180" y="82" text-anchor="middle" font-size="22" font-weight="900" fill="#ffffff">⚽⚽  +  ⚽⚽⚽  +  ⚽⚽ = ?</text>
      </svg>
    `,
    prompt: 'Em três jogos em São Januário, o Vasco fez 2 gols no primeiro, 3 gols no segundo e 2 gols no terceiro. Quantos gols marcou ao todo?',
    choices: [
      { id: '6', label: '6 gols', emoji: '⚽' },
      { id: '7', label: '7 gols', emoji: '⚓' },
      { id: '8', label: '8 gols', emoji: '⚽' },
      { id: '9', label: '9 gols', emoji: '⚽' }
    ],
    distractorPool: [
      { id: '5', label: '5 gols', emoji: '⚽' },
      { id: '6', label: '6 gols', emoji: '⚽' },
      { id: '8', label: '8 gols', emoji: '⚽' },
      { id: '9', label: '9 gols', emoji: '⚽' }
    ],
    answer: '7',
    hint: 'Some os gols dos três jogos: 2 + 3 + 2.',
    curiosity: 'Somar os gols de vários jogos mostra o ataque total do time no campeonato!'
  },
  {
    id: 'c137',
    worldId: 'super_olimpiada',
    title: 'O Dobro de Estrelas',
    icon: '⭐',
    tag: 'Multiplicação (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#fefce8" stroke="#fde047" stroke-width="2"/>
        <text x="180" y="48" text-anchor="middle" font-size="16" font-weight="900" fill="#854d0e">Gustavo ganhou: ⭐⭐⭐⭐⭐⭐ (6)</text>
        <text x="180" y="84" text-anchor="middle" font-size="16" font-weight="900" fill="#ca8a04">Lumi ganhou o DOBRO!</text>
      </svg>
    `,
    prompt: 'O Gustavo ganhou 6 estrelas no desafio. A coruja Lumi ganhou o DOBRO disso. Quantas estrelas a Lumi ganhou?',
    choices: [
      { id: '8', label: '8 estrelas', emoji: '⭐' },
      { id: '10', label: '10 estrelas', emoji: '⭐' },
      { id: '12', label: '12 estrelas', emoji: '🦉' },
      { id: '14', label: '14 estrelas', emoji: '⭐' }
    ],
    distractorPool: [
      { id: '9', label: '9 estrelas', emoji: '⭐' },
      { id: '10', label: '10 estrelas', emoji: '⭐' },
      { id: '14', label: '14 estrelas', emoji: '⭐' },
      { id: '18', label: '18 estrelas', emoji: '⭐' }
    ],
    answer: '12',
    hint: 'O dobro de um número é ele somado com ele mesmo: 6 + 6!',
    curiosity: 'Dobro significa multiplicar por 2, e triplo significa multiplicar por 3!'
  },
  {
    id: 'c138',
    worldId: 'super_olimpiada',
    title: 'A Metade das Balas',
    icon: '🍬',
    tag: 'Divisão (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#fdf2f8" stroke="#f9a8d4" stroke-width="2"/>
        <text x="180" y="48" text-anchor="middle" font-size="20">🍬🍬🍬🍬🍬🍬🍬🍬🍬🍬</text>
        <text x="180" y="84" text-anchor="middle" font-size="15" font-weight="900" fill="#9d174d">10 balas divididas igualmente para 2 amigos</text>
      </svg>
    `,
    prompt: 'O Sabino tem 10 balas e vai dar exatamente a METADE para o Gustavo. Com quantas balas cada um vai ficar?',
    choices: [
      { id: '4', label: '4 balas', emoji: '🍬' },
      { id: '5', label: '5 balas', emoji: '🍬' },
      { id: '6', label: '6 balas', emoji: '🍬' },
      { id: '8', label: '8 balas', emoji: '🍬' }
    ],
    distractorPool: [
      { id: '2', label: '2 balas', emoji: '🍬' },
      { id: '4', label: '4 balas', emoji: '🍬' },
      { id: '6', label: '6 balas', emoji: '🍬' },
      { id: '8', label: '8 balas', emoji: '🍬' }
    ],
    answer: '5',
    hint: 'Que número somado com ele mesmo dá 10?',
    curiosity: 'Dividir por 2 é encontrar a metade — super justo na hora de repartir um lanche!'
  },
  {
    id: 'c139',
    worldId: 'super_olimpiada',
    title: 'Perímetro do Campo',
    icon: '📏',
    tag: 'Geometria (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 130" width="360" height="130">
        <rect x="70" y="25" width="220" height="80" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="4"/>
        <text x="180" y="20" text-anchor="middle" font-size="13" font-weight="900" fill="#15803d">6 m</text>
        <text x="180" y="122" text-anchor="middle" font-size="13" font-weight="900" fill="#15803d">6 m</text>
        <text x="48" y="70" text-anchor="middle" font-size="13" font-weight="900" fill="#15803d">4 m</text>
        <text x="312" y="70" text-anchor="middle" font-size="13" font-weight="900" fill="#15803d">4 m</text>
      </svg>
    `,
    prompt: 'O minicampo de futebol tem lados de 6 m, 4 m, 6 m e 4 m. Se o Gustavo der uma volta completa pela linha de fora, quantos metros ele corre?',
    choices: [
      { id: '16', label: '16 metros', emoji: '📏' },
      { id: '18', label: '18 metros', emoji: '📏' },
      { id: '20', label: '20 metros', emoji: '⚽' },
      { id: '24', label: '24 metros', emoji: '📏' }
    ],
    distractorPool: [
      { id: '10', label: '10 metros', emoji: '📏' },
      { id: '16', label: '16 metros', emoji: '📏' },
      { id: '18', label: '18 metros', emoji: '📏' },
      { id: '24', label: '24 metros', emoji: '📏' }
    ],
    answer: '20',
    hint: 'Some os quatro lados do retângulo: 6 + 4 + 6 + 4!',
    curiosity: 'A soma de todos os lados de uma figura geométrica se chama PERÍMETRO!'
  },
  {
    id: 'c140',
    worldId: 'super_olimpiada',
    title: 'Estações do Ano',
    icon: '🍂',
    tag: 'Astronomia (OBA)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#0f172a"/>
        <text x="180" y="48" text-anchor="middle" font-size="22">☀️  🍂  ❄️  🌸</text>
        <text x="180" y="84" text-anchor="middle" font-size="14" font-weight="800" fill="#fde047">Verão • Outono • Inverno • Primavera</text>
      </svg>
    `,
    prompt: 'Por que existem as 4 estações do ano (verão, outono, inverno e primavera) na Terra?',
    choices: [
      { id: 'inclinacao', label: 'Porque a Terra é inclinada enquanto gira ao redor do Sol', emoji: '🌍' },
      { id: 'nuvem', label: 'Porque as nuvens mudam de cor sozinhas', emoji: '☁️' },
      { id: 'lua', label: 'Porque a Lua apaga o Sol no inverno', emoji: '🌙' },
      { id: 'vento', label: 'Porque os foguetes empurram o vento', emoji: '🚀' }
    ],
    answer: 'inclinacao',
    hint: 'A Terra gira ao redor do Sol meio inclinadinha, fazendo um lado receber mais luz em cada época!',
    curiosity: 'Quando é verão no Brasil, é inverno lá nos Estados Unidos e na Europa!'
  },
  {
    id: 'c141',
    worldId: 'super_olimpiada',
    title: 'Código das Cores',
    icon: '🚦',
    tag: 'Computação (OBICT)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
        <text x="180" y="44" text-anchor="middle" font-size="16" font-weight="900" fill="#1e293b">🔴 = 1   •   🟡 = 2   •   🟢 = 3</text>
        <text x="180" y="82" text-anchor="middle" font-size="22" font-weight="900" fill="#4f46e5">Senha: 🟢 🔴 🟡 = ?</text>
      </svg>
    `,
    prompt: 'Se 🔴 vale 1, 🟡 vale 2 e 🟢 vale 3, qual número forma a senha secreta 🟢 🔴 🟡?',
    choices: [
      { id: '123', label: '123', emoji: '🔢' },
      { id: '312', label: '312', emoji: '🔐' },
      { id: '321', label: '321', emoji: '🔢' },
      { id: '213', label: '213', emoji: '🔢' }
    ],
    answer: '312',
    hint: 'Troque cada bolinha pelo seu número na mesma ordem: primeiro 🟢, depois 🔴, depois 🟡!',
    curiosity: 'Os computadores transformam letras, cores e músicas em códigos de números o tempo todo!'
  },
  {
    id: 'c142',
    worldId: 'super_olimpiada',
    title: 'Caixa de Lápis',
    icon: '✏️',
    tag: 'Multiplicação (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#fff7ed" stroke="#fdba74" stroke-width="2"/>
        <text x="180" y="48" text-anchor="middle" font-size="18" font-weight="900" fill="#9a3412">📦 4 caixas iguais</text>
        <text x="180" y="84" text-anchor="middle" font-size="16" font-weight="900" fill="#c2410c">Cada caixa tem 5 lápis ✏️</text>
      </svg>
    `,
    prompt: 'O Gustavo ganhou 4 caixas de lápis de cor. Cada caixa tem 5 lápis. Quantos lápis ele tem no total?',
    choices: [
      { id: '9', label: '9 lápis', emoji: '✏️' },
      { id: '15', label: '15 lápis', emoji: '✏️' },
      { id: '20', label: '20 lápis', emoji: '🎨' },
      { id: '25', label: '25 lápis', emoji: '✏️' }
    ],
    distractorPool: [
      { id: '9', label: '9 lápis', emoji: '✏️' },
      { id: '15', label: '15 lápis', emoji: '✏️' },
      { id: '18', label: '18 lápis', emoji: '✏️' },
      { id: '25', label: '25 lápis', emoji: '✏️' }
    ],
    answer: '20',
    hint: 'Conte de 5 em 5 quatro vezes: 5, 10, 15, ...!',
    curiosity: 'Multiplicar (4 × 5) é um jeito super rápido de somar grupos iguais (5 + 5 + 5 + 5)!'
  },
  {
    id: 'c143',
    worldId: 'super_olimpiada',
    title: 'O Maior Planeta',
    icon: '🪐',
    tag: 'Astronomia (OBA)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#0f172a"/>
        <circle cx="180" cy="60" r="34" fill="#fdba74"/>
        <ellipse cx="180" cy="54" rx="33" ry="6" fill="#ea580c" opacity="0.6"/>
        <ellipse cx="180" cy="68" rx="32" ry="5" fill="#9a3412" opacity="0.5"/>
        <circle cx="195" cy="70" r="6" fill="#dc2626"/>
      </svg>
    `,
    prompt: 'Qual é o MAIOR planeta de todo o nosso Sistema Solar (famoso por ter uma Grande Mancha Vermelha)?',
    choices: [
      { id: 'jupiter', label: 'Júpiter', emoji: '🟠' },
      { id: 'mercurio', label: 'Mercúrio', emoji: '⚪' },
      { id: 'marte', label: 'Marte', emoji: '🔴' },
      { id: 'terra', label: 'Terra', emoji: '🌍' }
    ],
    answer: 'jupiter',
    hint: 'Ele é tão gigante que caberiam mais de 1.000 Terras dentro dele!',
    curiosity: 'A Grande Mancha Vermelha de Júpiter é uma tempestade gigante que dura há centenas de anos!'
  },
  {
    id: 'c144',
    worldId: 'super_olimpiada',
    title: 'Horas do Treino',
    icon: '⏰',
    tag: 'Tempo (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 300 130" width="300" height="130">
        <rect x="10" y="10" width="280" height="110" rx="18" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <g transform="translate(24, 17)">
          ${svgClock(4, 0)}
        </g>
        <text x="200" y="56" text-anchor="middle" font-size="16" font-weight="900" fill="#1e293b">Começou: 4h</text>
        <text x="200" y="84" text-anchor="middle" font-size="15" font-weight="800" fill="#4f46e5">+ 1h e 30min</text>
      </svg>
    `,
    prompt: 'O treino de futebol do Gustavo começou às 4 horas da tarde e durou 1 hora e 30 minutos. Que horas terminou?',
    choices: [
      { id: '5h', label: '5 horas', emoji: '⏰' },
      { id: '5h30', label: '5 horas e 30 minutos', emoji: '⚽' },
      { id: '6h', label: '6 horas', emoji: '⏰' },
      { id: '6h30', label: '6 horas e 30 minutos', emoji: '⏰' }
    ],
    answer: '5h30',
    hint: 'De 4 horas mais 1 hora dá 5 horas. Agora junte os 30 minutos!',
    curiosity: '30 minutos é exatamente meia hora — metade de uma volta do ponteiro grande!'
  },
  {
    id: 'c145',
    worldId: 'super_olimpiada',
    title: 'Pódio da Corrida',
    icon: '🏅',
    tag: 'Lógica (Canguru)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#eff6ff" stroke="#93c5fd" stroke-width="2"/>
        <text x="180" y="45" text-anchor="middle" font-size="15" font-weight="900" fill="#1e3a8a">🏃 Gustavo chegou na frente do Sabino</text>
        <text x="180" y="80" text-anchor="middle" font-size="15" font-weight="900" fill="#1e40af">🏃 Vô Paulo chegou atrás do Sabino</text>
      </svg>
    `,
    prompt: 'Na corrida do parque, o Gustavo chegou na frente do Sabino, e o Vô Paulo chegou atrás do Sabino. Quem ficou em 1º lugar?',
    choices: [
      { id: 'teo', label: 'Gustavo', emoji: '🥇' },
      { id: 'cleiton', label: 'Sabino', emoji: '🍅' },
      { id: 'clebisvaldo', label: 'Vô Paulo', emoji: '🛸' },
      { id: 'empate', label: 'Empataram todos', emoji: '🤝' }
    ],
    answer: 'teo',
    hint: 'Se o Gustavo está na frente do Sabino e o Vô Paulo está atrás dele, o Gustavo está na ponta!',
    curiosity: 'Problemas de ordem e fila adoram aparecer nas provas do Canguru de Matemática!'
  },
  {
    id: 'c146',
    worldId: 'super_olimpiada',
    title: 'Estrelas da Camisa',
    icon: '🖤',
    tag: 'Vasco',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="48" text-anchor="middle" font-size="16" font-weight="900" fill="#facc15">CLUB DE REGATAS VASCO DA GAMA</text>
        <text x="180" y="84" text-anchor="middle" font-size="22" font-weight="900" fill="#ffffff">⚫⚪  1898  ⚫⚪</text>
      </svg>
    `,
    prompt: 'Quais são as duas cores principais do uniforme tradicional do Vasco?',
    choices: [
      { id: 'pb', label: 'Preto e Branco', emoji: '🖤' },
      { id: 'az', label: 'Azul e Amarelo', emoji: '💙' },
      { id: 'vd', label: 'Verde e Rosa', emoji: '💚' },
      { id: 'rx', label: 'Roxo e Laranja', emoji: '💜' }
    ],
    answer: 'pb',
    hint: 'Por isso o time também tem o apelido de "Alvinegro"!',
    curiosity: '"Alvi" vem de alvo (branco) e "negro" vem de preto — Alvinegro!'
  },
  {
    id: 'c147',
    worldId: 'super_olimpiada',
    title: 'Fases da Lua',
    icon: '🌗',
    tag: 'Astronomia (OBA)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#0f172a"/>
        <text x="180" y="52" text-anchor="middle" font-size="28">🌑  🌓  🌕  🌗</text>
        <text x="180" y="88" text-anchor="middle" font-size="13" font-weight="800" fill="#cbd5e1">Ciclo lunar completo</text>
      </svg>
    `,
    prompt: 'Quantas fases principais a Lua tem durante o seu ciclo no céu (Nova, Crescente, Cheia e Minguante)?',
    choices: [
      { id: '2', label: '2 fases', emoji: '🌙' },
      { id: '4', label: '4 fases', emoji: '🌕' },
      { id: '6', label: '6 fases', emoji: '🌙' },
      { id: '10', label: '10 fases', emoji: '🌙' }
    ],
    distractorPool: [
      { id: '2', label: '2 fases', emoji: '🌙' },
      { id: '3', label: '3 fases', emoji: '🌙' },
      { id: '6', label: '6 fases', emoji: '🌙' },
      { id: '8', label: '8 fases', emoji: '🌙' }
    ],
    answer: '4',
    hint: 'Conte os nomes que estão no enunciado: Nova, Crescente, Cheia e Minguante!',
    curiosity: 'Cada fase dura cerca de 7 dias, somando quase 1 mês para a Lua dar a volta completa na Terra!'
  },
  {
    id: 'c148',
    worldId: 'super_olimpiada',
    title: 'Loop do Robô',
    icon: '🔁',
    tag: 'Programação (OBICT)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="180" y="45" text-anchor="middle" font-size="16" font-weight="900" fill="#3730a3">🔁 REPITA 3 VEZES:</text>
        <text x="180" y="82" text-anchor="middle" font-size="20" font-weight="900" fill="#4f46e5">[ ➡️ Pular 2 casas ]</text>
      </svg>
    `,
    prompt: 'O Robô Bit recebeu a instrução: "REPITA 3 VEZES: pular 2 casas para frente". Quantas casas ele anda no total?',
    choices: [
      { id: '5', label: '5 casas', emoji: '🤖' },
      { id: '6', label: '6 casas', emoji: '⭐' },
      { id: '8', label: '8 casas', emoji: '🤖' },
      { id: '9', label: '9 casas', emoji: '🤖' }
    ],
    distractorPool: [
      { id: '3', label: '3 casas', emoji: '🤖' },
      { id: '5', label: '5 casas', emoji: '🤖' },
      { id: '8', label: '8 casas', emoji: '🤖' },
      { id: '9', label: '9 casas', emoji: '🤖' }
    ],
    answer: '6',
    hint: 'Ele pula 2 casas, depois +2 casas, depois +2 casas!',
    curiosity: 'Na programação, o comando "REPITA" se chama LAÇO (ou Loop) e economiza muito código!'
  },
  {
    id: 'c149',
    worldId: 'super_olimpiada',
    title: 'Cofrinho das Moedas',
    icon: '🪙',
    tag: 'Finanças (OBEF)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#fefce8" stroke="#fde047" stroke-width="2"/>
        <text x="180" y="48" text-anchor="middle" font-size="18" font-weight="900" fill="#854d0e">💵 1 nota de R$ 10</text>
        <text x="180" y="84" text-anchor="middle" font-size="18" font-weight="900" fill="#ca8a04">+ 3 moedas de R$ 1</text>
      </svg>
    `,
    prompt: 'No cofrinho do Gustavo tem uma nota de R$ 10 e três moedas de R$ 1. Quanto dinheiro ele juntou ao todo?',
    choices: [
      { id: '12', label: 'R$ 12', emoji: '🪙' },
      { id: '13', label: 'R$ 13', emoji: '💰' },
      { id: '14', label: 'R$ 14', emoji: '🪙' },
      { id: '30', label: 'R$ 30', emoji: '🪙' }
    ],
    distractorPool: [
      { id: '11', label: 'R$ 11', emoji: '🪙' },
      { id: '12', label: 'R$ 12', emoji: '🪙' },
      { id: '14', label: 'R$ 14', emoji: '🪙' },
      { id: '15', label: 'R$ 15', emoji: '🪙' }
    ],
    answer: '13',
    hint: 'Comece no 10 e conte mais 3: 11, 12, 13!',
    curiosity: 'Guardar um pouquinho no cofrinho toda semana ajuda a realizar grandes sonhos!'
  },
  {
    id: 'c150',
    worldId: 'super_olimpiada',
    title: 'Cubos Empilhados',
    icon: '🧱',
    tag: 'Visão 3D (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 260 150" width="260" height="150">
        <rect x="10" y="10" width="240" height="130" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
        ${isoCube(100, 100, '#60a5fa', '#3b82f6', '#2563eb')}
        ${isoCube(150, 100, '#60a5fa', '#3b82f6', '#2563eb')}
        ${isoCube(100, 74, '#facc15', '#eab308', '#ca8a04')}
        ${isoCube(150, 74, '#facc15', '#eab308', '#ca8a04')}
        ${isoCube(100, 48, '#f87171', '#ef4444', '#dc2626')}
      </svg>
    `,
    prompt: 'Quantos cubos foram usados para montar essa escadinha colorida?',
    choices: [
      { id: '4', label: '4 cubos', emoji: '🧱' },
      { id: '5', label: '5 cubos', emoji: '🧱' },
      { id: '6', label: '6 cubos', emoji: '🧱' },
      { id: '7', label: '7 cubos', emoji: '🧱' }
    ],
    distractorPool: [
      { id: '3', label: '3 cubos', emoji: '🧱' },
      { id: '4', label: '4 cubos', emoji: '🧱' },
      { id: '6', label: '6 cubos', emoji: '🧱' },
      { id: '7', label: '7 cubos', emoji: '🧱' }
    ],
    answer: '5',
    hint: 'Conte a pilha da esquerda (3 cubos) e some com a pilha da direita (2 cubos)!',
    curiosity: 'Contar por torres ou camadas é o melhor truque para nunca errar desenhos em 3D!'
  },
  {
    id: 'c151',
    worldId: 'super_olimpiada',
    title: 'Anéis de Saturno',
    icon: '🪐',
    tag: 'Astronomia (OBA)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#0f172a"/>
        <ellipse cx="180" cy="60" rx="70" ry="18" fill="none" stroke="#fde047" stroke-width="6"/>
        <circle cx="180" cy="60" r="24" fill="#fbbf24"/>
        <path d="M 110 60 A 70 18 0 0 0 250 60" fill="none" stroke="#fde047" stroke-width="6"/>
      </svg>
    `,
    prompt: 'Os famosos anéis brilhantes de Saturno são feitos de quê?',
    choices: [
      { id: 'gelo', label: 'Bilhões de pedaços de gelo e rocha', emoji: '🧊' },
      { id: 'ouro', label: 'Pulseiras de ouro gigante', emoji: '💍' },
      { id: 'fogo', label: 'Fogo aceso o tempo todo', emoji: '🔥' },
      { id: 'plastico', label: 'Bambolês de plástico', emoji: '⭕' }
    ],
    answer: 'gelo',
    hint: 'No espaço longe do Sol é muito frio, então a água congela e brilha como espelho!',
    curiosity: 'Os anéis de Saturno são super largos, mas fininhos como uma folha de papel perto do tamanho do planeta!'
  },
  {
    id: 'c152',
    worldId: 'super_olimpiada',
    title: 'Sequência dos Pares',
    icon: '🔢',
    tag: 'Padrões (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="180" y="68" text-anchor="middle" font-size="24" font-weight="900" fill="#312e81">12  •  14  •  16  •  18  •  ?</text>
      </svg>
    `,
    prompt: 'Qual é o próximo número na sequência: 12, 14, 16, 18, ...?',
    choices: [
      { id: '19', label: '19', emoji: '🔢' },
      { id: '20', label: '20', emoji: '🎯' },
      { id: '22', label: '22', emoji: '🔢' },
      { id: '24', label: '24', emoji: '🔢' }
    ],
    distractorPool: [
      { id: '19', label: '19', emoji: '🔢' },
      { id: '21', label: '21', emoji: '🔢' },
      { id: '22', label: '22', emoji: '🔢' },
      { id: '24', label: '24', emoji: '🔢' }
    ],
    answer: '20',
    hint: 'Os números estão subindo de 2 em 2!',
    curiosity: 'Números que terminam em 0, 2, 4, 6 ou 8 são sempre números PARES!'
  },
  {
    id: 'c153',
    worldId: 'super_olimpiada',
    title: 'A Balança do Vô Paulo',
    icon: '⚖️',
    tag: 'Raciocínio (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
        <text x="180" y="48" text-anchor="middle" font-size="22" font-weight="900" fill="#1e293b">🍅 + 🍅 = 10 kg</text>
        <text x="180" y="84" text-anchor="middle" font-size="22" font-weight="900" fill="#ea580c">🍅 + 🥚 = 8 kg</text>
      </svg>
    `,
    prompt: 'Dois tomates iguais juntos pesam 10 kg. Um tomate com um ovo pesa 8 kg. Quanto pesa 1 ovo sozinho?',
    choices: [
      { id: '2', label: '2 kg', emoji: '🥚' },
      { id: '3', label: '3 kg', emoji: '🥚' },
      { id: '4', label: '4 kg', emoji: '🥚' },
      { id: '5', label: '5 kg', emoji: '🥚' }
    ],
    distractorPool: [
      { id: '1', label: '1 kg', emoji: '🥚' },
      { id: '2', label: '2 kg', emoji: '🥚' },
      { id: '4', label: '4 kg', emoji: '🥚' },
      { id: '5', label: '5 kg', emoji: '🥚' }
    ],
    answer: '3',
    hint: 'Se 2 tomates valem 10, cada tomate vale 5! Agora quanto falta de 5 para chegar em 8?',
    curiosity: 'Descobrir um valor de cada vez é como ser um detetive da matemática!'
  },
  {
    id: 'c154',
    worldId: 'super_olimpiada',
    title: 'Combinação de Uniformes',
    icon: '👕',
    tag: 'Combinatória (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="46" text-anchor="middle" font-size="16" font-weight="900" fill="#facc15">Camisas: ⬜ Branca ou ⬛ Preta</text>
        <text x="180" y="82" text-anchor="middle" font-size="16" font-weight="900" fill="#ffffff">Shorts: ⬜ Branco ou ⬛ Preto</text>
      </svg>
    `,
    prompt: 'O Gustavo tem 2 camisas (branca e preta) e 2 shorts (branco e preto). De quantos jeitos diferentes ele pode se vestir?',
    choices: [
      { id: '2', label: '2 jeitos', emoji: '👕' },
      { id: '3', label: '3 jeitos', emoji: '👕' },
      { id: '4', label: '4 jeitos', emoji: '⚓' },
      { id: '6', label: '6 jeitos', emoji: '👕' }
    ],
    distractorPool: [
      { id: '2', label: '2 jeitos', emoji: '👕' },
      { id: '3', label: '3 jeitos', emoji: '👕' },
      { id: '5', label: '5 jeitos', emoji: '👕' },
      { id: '6', label: '6 jeitos', emoji: '👕' }
    ],
    answer: '4',
    hint: 'Com a camisa branca são 2 shorts; com a camisa preta são mais 2 shorts!',
    curiosity: 'Multiplicar as opções (2 × 2 = 4) calcula todas as combinações sem esquecer nenhuma!'
  },
  {
    id: 'c155',
    worldId: 'super_olimpiada',
    title: 'Satélite Natural',
    icon: '🌙',
    tag: 'Astronomia (OBA)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#0f172a"/>
        <circle cx="140" cy="60" r="24" fill="#3b82f6"/>
        <circle cx="230" cy="45" r="10" fill="#e2e8f0"/>
        <path d="M 140 60 Q 190 25 230 45" fill="none" stroke="#94a3b8" stroke-dasharray="4 4" stroke-width="2"/>
      </svg>
    `,
    prompt: 'Qual é o único satélite natural que gira ao redor do planeta Terra?',
    choices: [
      { id: 'lua', label: 'A Lua', emoji: '🌙' },
      { id: 'sol', label: 'O Sol', emoji: '☀️' },
      { id: 'marte', label: 'Marte', emoji: '🔴' },
      { id: 'cometa', label: 'Um cometa', emoji: '☄️' }
    ],
    answer: 'lua',
    hint: 'Nós vemos ela brilhando no céu quase todas as noites!',
    curiosity: 'O Sol é uma estrela, a Terra é um planeta e a Lua é o satélite natural da Terra!'
  },
  {
    id: 'c156',
    worldId: 'super_olimpiada',
    title: 'O Triângulo Mágico',
    icon: '🔺',
    tag: 'Geometria (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#fdf2f8" stroke="#f9a8d4" stroke-width="2"/>
        <polygon points="180,24 130,96 230,96" fill="#fbcfe8" stroke="#db2777" stroke-width="4"/>
      </svg>
    `,
    prompt: 'Quantos vértices (pontinhas) e quantos lados tem um triângulo?',
    choices: [
      { id: '3', label: '3 pontinhas e 3 lados', emoji: '🔺' },
      { id: '4', label: '4 pontinhas e 4 lados', emoji: '🟦' },
      { id: '5', label: '5 pontinhas e 5 lados', emoji: '⭐' },
      { id: '6', label: '6 pontinhas e 6 lados', emoji: '🛑' }
    ],
    answer: '3',
    hint: '"TRI" significa três — como triciclo ou tricampeão!',
    curiosity: 'O triângulo é a forma mais forte da engenharia — por isso pontes e torres usam muitos triângulos!'
  },
  {
    id: 'c157',
    worldId: 'super_olimpiada',
    title: 'Ordenando os Números',
    icon: '📊',
    tag: 'Computação (Bebras)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#f0fdf4" stroke="#86efac" stroke-width="2"/>
        <text x="180" y="48" text-anchor="middle" font-size="20" font-weight="900" fill="#166534">Cartas:  [ 25 ]  [ 9 ]  [ 41 ]  [ 17 ]</text>
        <text x="180" y="84" text-anchor="middle" font-size="14" font-weight="800" fill="#15803d">Do MENOR para o MAIOR!</text>
      </svg>
    `,
    prompt: 'Se colocarmos as cartas [25], [9], [41] e [17] em ordem do MENOR para o MAIOR, qual fica bem no comecinho?',
    choices: [
      { id: '9', label: '9', emoji: '🥇' },
      { id: '17', label: '17', emoji: '🔢' },
      { id: '25', label: '25', emoji: '🔢' },
      { id: '41', label: '41', emoji: '🔢' }
    ],
    answer: '9',
    hint: 'Qual é o único número que tem apenas 1 algarismo?',
    curiosity: 'Ordenar listas rapidamente é uma das tarefas mais importantes dos algoritmos de computador!'
  },
  {
    id: 'c158',
    worldId: 'super_olimpiada',
    title: 'Ingressos da Colina',
    icon: '🎟️',
    tag: 'Vasco + Mat',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="48" text-anchor="middle" font-size="17" font-weight="900" fill="#facc15">🎟️ 1 ingresso custa R$ 10</text>
        <text x="180" y="84" text-anchor="middle" font-size="17" font-weight="900" fill="#ffffff">Quanto custam 3 ingressos?</text>
      </svg>
    `,
    prompt: 'Um ingresso infantil para o tour de São Januário custa R$ 10. Quanto custam 3 ingressos juntos?',
    choices: [
      { id: '20', label: 'R$ 20', emoji: '🎟️' },
      { id: '30', label: 'R$ 30', emoji: '⚓' },
      { id: '40', label: 'R$ 40', emoji: '🎟️' },
      { id: '13', label: 'R$ 13', emoji: '🎟️' }
    ],
    distractorPool: [
      { id: '13', label: 'R$ 13', emoji: '🎟️' },
      { id: '20', label: 'R$ 20', emoji: '🎟️' },
      { id: '25', label: 'R$ 25', emoji: '🎟️' },
      { id: '40', label: 'R$ 40', emoji: '🎟️' }
    ],
    answer: '30',
    hint: 'Faça 10 + 10 + 10!',
    curiosity: 'Multiplicar por 10 é fácil: basta colocar um zero no final do número!'
  },
  {
    id: 'c159',
    worldId: 'super_olimpiada',
    title: 'Onde Nasce o Sol?',
    icon: '🌅',
    tag: 'Astronomia (OBA)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#0ea5e9"/>
        <circle cx="280" cy="75" r="24" fill="#fde047"/>
        <rect x="10" y="80" width="340" height="30" rx="6" fill="#15803d"/>
        <text x="120" y="56" text-anchor="middle" font-size="16" font-weight="900" fill="#ffffff">Nascer do Sol 🌅</text>
      </svg>
    `,
    prompt: 'Todos os dias pela manhã, de que lado do céu vemos o Sol nascer?',
    choices: [
      { id: 'leste', label: 'Leste (Nascente)', emoji: '🌅' },
      { id: 'oeste', label: 'Oeste (Poente)', emoji: '🌇' },
      { id: 'norte', label: 'Sempre no Norte', emoji: '🧭' },
      { id: 'baixo', label: 'Debaixo da cama', emoji: '🛏️' }
    ],
    answer: 'leste',
    hint: 'O Sol nasce no Leste e se põe no Oeste!',
    curiosity: 'Na verdade, quem gira é a Terra — por isso parece que o Sol está passeando pelo céu!'
  },
  {
    id: 'c160',
    worldId: 'super_olimpiada',
    title: 'Quebra-Cabeça de Somas',
    icon: '🧩',
    tag: 'Matemática (OBMEP)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#faf5ff" stroke="#d8b4fe" stroke-width="2"/>
        <text x="180" y="48" text-anchor="middle" font-size="22" font-weight="900" fill="#6b21a8">25  +  ?  =  40</text>
        <text x="180" y="84" text-anchor="middle" font-size="14" font-weight="800" fill="#7e22ce">Descubra o número misterioso!</text>
      </svg>
    `,
    prompt: 'Qual número devemos colocar no lugar da interrogação para que 25 + ? seja igual a 40?',
    choices: [
      { id: '10', label: '10', emoji: '🧩' },
      { id: '15', label: '15', emoji: '✨' },
      { id: '20', label: '20', emoji: '🧩' },
      { id: '25', label: '25', emoji: '🧩' }
    ],
    distractorPool: [
      { id: '5', label: '5', emoji: '🧩' },
      { id: '10', label: '10', emoji: '🧩' },
      { id: '20', label: '20', emoji: '🧩' },
      { id: '25', label: '25', emoji: '🧩' }
    ],
    answer: '15',
    hint: 'De 25 até 30 faltam 5. De 30 até 40 faltam 10. Junte 5 + 10!',
    curiosity: 'Quebrar uma conta grande em passos de 10 em 10 deixa o cálculo mental muito mais fácil!'
  },
  {
    id: 'c161',
    worldId: 'super_olimpiada',
    title: 'O Sexto Planeta',
    icon: '🚀',
    tag: 'Astronomia (OBA)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#0f172a"/>
        <text x="180" y="46" text-anchor="middle" font-size="14" font-weight="900" fill="#fde047">1. Mercúrio • 2. Vênus • 3. Terra</text>
        <text x="180" y="80" text-anchor="middle" font-size="14" font-weight="900" fill="#cbd5e1">4. Marte • 5. Júpiter • 6. ???</text>
      </svg>
    `,
    prompt: 'Seguindo a ordem a partir do Sol: Mercúrio (1), Vênus (2), Terra (3), Marte (4), Júpiter (5)... quem é o 6º planeta?',
    choices: [
      { id: 'saturno', label: 'Saturno', emoji: '🪐' },
      { id: 'urano', label: 'Urano', emoji: '🩵' },
      { id: 'netuno', label: 'Netuno', emoji: '🔵' },
      { id: 'plutao', label: 'Lua', emoji: '🌙' }
    ],
    answer: 'saturno',
    hint: 'É o planeta famoso pelos seus lindos anéis!',
    curiosity: 'Depois de Saturno vêm Urano (7º) e Netuno (8º)!'
  },
  {
    id: 'c162',
    worldId: 'super_olimpiada',
    title: 'Decifrando a Regra',
    icon: '🔍',
    tag: 'Lógica (OBICT)',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#eef2ff" stroke="#818cf8" stroke-width="2"/>
        <text x="180" y="46" text-anchor="middle" font-size="16" font-weight="900" fill="#312e81">Entra 3 → Sai 6   |   Entra 5 → Sai 10</text>
        <text x="180" y="82" text-anchor="middle" font-size="18" font-weight="900" fill="#4f46e5">Entra 9 → Sai ???</text>
      </svg>
    `,
    prompt: 'Uma máquina mágica transforma os números: entra 3 e sai 6; entra 5 e sai 10. Se entrar 9, que número sai?',
    choices: [
      { id: '12', label: '12', emoji: '⚙️' },
      { id: '15', label: '15', emoji: '⚙️' },
      { id: '18', label: '18', emoji: '✨' },
      { id: '20', label: '20', emoji: '⚙️' }
    ],
    distractorPool: [
      { id: '12', label: '12', emoji: '⚙️' },
      { id: '14', label: '14', emoji: '⚙️' },
      { id: '15', label: '15', emoji: '⚙️' },
      { id: '19', label: '19', emoji: '⚙️' }
    ],
    answer: '18',
    hint: 'Perceba que a máquina sempre DOBRA o número que entra (multiplica por 2)!',
    curiosity: 'Na computação, máquinas que recebem um número e devolvem outro seguindo uma regra se chamam FUNÇÕES!'
  },
  {
    id: 'c163',
    worldId: 'super_olimpiada',
    title: 'Grande Campeão!',
    icon: '🏆',
    tag: 'Vasco + Mat',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="45" text-anchor="middle" font-size="16" font-weight="900" fill="#facc15">MISSÃO CUMPRIDA, TEO! 🦅</text>
        <text x="180" y="82" text-anchor="middle" font-size="18" font-weight="900" fill="#ffffff">3 × 10 + 5 pontos = ???</text>
      </svg>
    `,
    prompt: 'Para fechar a Super Olimpíada com chave de ouro: quanto é 30 + 5?',
    choices: [
      { id: '25', label: '25 pontos', emoji: '🏆' },
      { id: '35', label: '35 pontos', emoji: '⚓' },
      { id: '40', label: '40 pontos', emoji: '🏆' },
      { id: '45', label: '45 pontos', emoji: '🏆' }
    ],
    distractorPool: [
      { id: '25', label: '25 pontos', emoji: '🏆' },
      { id: '32', label: '32 pontos', emoji: '🏆' },
      { id: '40', label: '40 pontos', emoji: '🏆' },
      { id: '45', label: '45 pontos', emoji: '🏆' }
    ],
    answer: '35',
    hint: 'Trinta mais cinco dá trinta e...',
    curiosity: 'Você completou todos os desafios da Super Olimpíada do Gustavo!'
  },
  {
    id: 'c164',
    worldId: 'sao_januario',
    title: 'Aniversário do Vasco',
    icon: '🎂',
    tag: 'Vasco da Gama',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="48" text-anchor="middle" font-size="18" font-weight="900" fill="#facc15">21 DE AGOSTO DE 1898</text>
        <text x="180" y="84" text-anchor="middle" font-size="15" font-weight="800" fill="#ffffff">Fundação do Club de Regatas Vasco da Gama</text>
      </svg>
    `,
    prompt: 'O Vasco da Gama foi fundado no dia 21 de agosto de 1898, no Rio de Janeiro. Em que mês o Gigante da Colina faz aniversário?',
    choices: [
      { id: 'agosto', label: 'Agosto', emoji: '🎂' },
      { id: 'janeiro', label: 'Janeiro', emoji: '📅' },
      { id: 'maio', label: 'Maio', emoji: '📅' },
      { id: 'dezembro', label: 'Dezembro', emoji: '🎄' }
    ],
    answer: 'agosto',
    hint: 'Olhe a data escrita na faixa dourada lá em cima!',
    curiosity: 'O Vasco começou como um clube de remo no Rio de Janeiro — por isso o nome "Club de Regatas"!'
  },
  {
    id: 'c165',
    worldId: 'sao_januario',
    title: 'O Mascote dos Mares',
    icon: '⚓',
    tag: 'Vasco da Gama',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="48" text-anchor="middle" font-size="22" font-weight="900" fill="#facc15">⚓ GIGANTE DA COLINA ⚓</text>
        <text x="180" y="84" text-anchor="middle" font-size="15" font-weight="800" fill="#cbd5e1">Quem é o mascote oficial do Vasco?</text>
      </svg>
    `,
    prompt: 'Qual personagem corajoso dos mares e das navegações é o mascote oficial do Vasco da Gama?',
    choices: [
      { id: 'almirante', label: 'Almirante', emoji: '⚓' },
      { id: 'dinossauro', label: 'Dinossauro', emoji: '🦖' },
      { id: 'astronauta', label: 'Astronauta', emoji: '👨‍🚀' },
      { id: 'bombeiro', label: 'Bombeiro', emoji: '🚒' }
    ],
    answer: 'almirante',
    hint: 'Ele comanda navios e homenageia o navegador português Vasco da Gama!',
    curiosity: 'O clube recebeu o nome do grande navegador Vasco da Gama, que descobriu o caminho marítimo para as Índias!'
  },
  {
    id: 'c166',
    worldId: 'sao_januario',
    title: 'A Torcida Apaixonada',
    icon: '📣',
    tag: 'Vasco da Gama',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="46" text-anchor="middle" font-size="18" font-weight="900" fill="#ffffff">⚫⚪ SÃO JANUÁRIO LOTADO ⚪⚫</text>
        <text x="180" y="82" text-anchor="middle" font-size="15" font-weight="900" fill="#facc15">Como é chamada a torcida do Vasco?</text>
      </svg>
    `,
    prompt: 'Como é carinhosamente chamada a torcida apaixonada do Vasco da Gama, em homenagem à cruz do escudo?',
    choices: [
      { id: 'cruzmaltina', label: 'Torcida Cruzmaltina', emoji: '⚓' },
      { id: 'silenciosa', label: 'Torcida Silenciosa', emoji: '🤫' },
      { id: 'gelada', label: 'Torcida Gelada', emoji: '🧊' },
      { id: 'sonolenta', label: 'Torcida Sonolenta', emoji: '😴' }
    ],
    answer: 'cruzmaltina',
    hint: 'O nome vem da famosa Cruz de Malta que fica na camisa do Vasco!',
    curiosity: 'A torcida do Vasco tem milhões de apaixonados pelo Brasil inteiro — incluindo o Gustavo!'
  },
  {
    id: 'c167',
    worldId: 'sao_januario',
    title: 'Dia de Jogo em Família',
    icon: '🏟️',
    tag: 'Vasco + Família',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="46" text-anchor="middle" font-size="16" font-weight="900" fill="#ffffff">⚽ Gustavo, Sabino, Laiane e Gabriela</text>
        <text x="180" y="84" text-anchor="middle" font-size="15" font-weight="900" fill="#facc15">+ Vô Paulo e Vó Leoide na torcida!</text>
      </svg>
    `,
    prompt: 'O Gustavo foi torcer pelo Vasco com o papai Sabino, a mamãe Laiane, a irmã Gabriela, o Vô Paulo e a Vó Leoide! Quantas pessoas da família estão torcendo juntas?',
    choices: [
      { id: '4', label: '4 pessoas', emoji: '👨‍👩‍👧‍👦' },
      { id: '5', label: '5 pessoas', emoji: '👨‍👩‍👧‍👦' },
      { id: '6', label: '6 pessoas', emoji: '⚓' },
      { id: '7', label: '7 pessoas', emoji: '👨‍👩‍👧‍👦' }
    ],
    distractorPool: [
      { id: '4', label: '4 pessoas', emoji: '👨‍👩‍👧‍👦' },
      { id: '5', label: '5 pessoas', emoji: '👨‍👩‍👧‍👦' },
      { id: '7', label: '7 pessoas', emoji: '👨‍👩‍👧‍👦' },
      { id: '8', label: '8 pessoas', emoji: '👨‍👩‍👧‍👦' }
    ],
    answer: '6',
    hint: 'Conte um por um: Gustavo (1), Sabino (2), Laiane (3), Gabriela (4), Vô Paulo (5) e Vó Leoide (6)!',
    curiosity: 'Assistir futebol com a família reunida deixa qualquer jogo muito mais divertido!'
  },
  {
    id: 'c168',
    worldId: 'sao_januario',
    title: 'Servidor de Roblox dos Primos',
    icon: '🎮',
    tag: 'Roblox + Mat',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#1e1b4b"/>
        <text x="180" y="44" text-anchor="middle" font-size="15" font-weight="900" fill="#38bdf8">🎮 SERVIDOR ROBLOX DA TURMA</text>
        <text x="180" y="80" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">Gustavo + Gabriela + Teo + Paulo Arthur + Heitor</text>
      </svg>
    `,
    prompt: 'O Gustavo abriu um mapa de Roblox para jogar com a irmã Gabriela e seus primos Teo, Paulo Arthur e Heitor! Quantas crianças estão jogando juntas no mapa?',
    choices: [
      { id: '3', label: '3 crianças', emoji: '🎮' },
      { id: '4', label: '4 crianças', emoji: '🎮' },
      { id: '5', label: '5 crianças', emoji: '🌟' },
      { id: '6', label: '6 crianças', emoji: '🎮' }
    ],
    distractorPool: [
      { id: '3', label: '3 crianças', emoji: '🎮' },
      { id: '4', label: '4 crianças', emoji: '🎮' },
      { id: '6', label: '6 crianças', emoji: '🎮' },
      { id: '7', label: '7 crianças', emoji: '🎮' }
    ],
    answer: '5',
    hint: 'Não esqueça de contar o Gustavo junto: Gustavo, Gabriela, Teo, Paulo Arthur e Heitor!',
    curiosity: 'Jogar Roblox em equipe com a irmã e os primos ajuda a treinar trabalho em time!'
  },
  {
    id: 'c169',
    worldId: 'sao_januario',
    title: 'Robux dos Avós',
    icon: '💎',
    tag: 'Roblox + Mat',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#1e1b4b"/>
        <text x="180" y="46" text-anchor="middle" font-size="15" font-weight="900" fill="#facc15">Vô Paulo: 40 Robux  +  Vó Leoide: 30 Robux</text>
        <text x="180" y="84" text-anchor="middle" font-size="20" font-weight="900" fill="#ffffff">💎 40 + 30 = ? Robux</text>
      </svg>
    `,
    prompt: 'Para personalizar o avatar no Roblox com uma camisa do Vasco, o Gustavo ganhou 40 Robux do Vô Paulo e mais 30 Robux da Vó Leoide. Quantos Robux ele juntou?',
    choices: [
      { id: '50', label: '50 Robux', emoji: '💎' },
      { id: '60', label: '60 Robux', emoji: '💎' },
      { id: '70', label: '70 Robux', emoji: '🎮' },
      { id: '80', label: '80 Robux', emoji: '💎' }
    ],
    distractorPool: [
      { id: '50', label: '50 Robux', emoji: '💎' },
      { id: '60', label: '60 Robux', emoji: '💎' },
      { id: '80', label: '80 Robux', emoji: '💎' },
      { id: '90', label: '90 Robux', emoji: '💎' }
    ],
    answer: '70',
    hint: 'Pense em 4 + 3 = 7, então 40 + 30 = ...!',
    curiosity: 'Somar dezenas (40 + 30) fica super rápido quando você soma só o 4 e o 3 e coloca o zero no final!'
  },
  {
    id: 'c170',
    worldId: 'sao_januario',
    title: 'O Craque da Virada',
    icon: '⚽',
    tag: 'Vasco da Gama',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="46" text-anchor="middle" font-size="16" font-weight="900" fill="#facc15">COPA MERCOSUL 2000 🏆</text>
        <text x="180" y="82" text-anchor="middle" font-size="20" font-weight="900" fill="#ffffff">Camisa 11 • 3 Gols na Final!</text>
      </svg>
    `,
    prompt: 'Qual famoso atacante camisa 11 marcou 3 gols na virada histórica de 4 a 3 do Vasco na final da Copa Mercosul de 2000?',
    choices: [
      { id: 'romario', label: 'Romário', emoji: '⚽' },
      { id: 'heitor', label: 'Primo Heitor', emoji: '😄' },
      { id: 'teo', label: 'Primo Teo', emoji: '😄' },
      { id: 'paulo_arthur', label: 'Primo Paulo Arthur', emoji: '😄' }
    ],
    answer: 'romario',
    hint: 'Ele era chamado de "Baixinho" e também ganhou a Copa do Mundo de 1994 pelo Brasil!',
    curiosity: 'Romário marcou seu gol número 1000 da carreira vestindo a camisa do Vasco em São Januário!'
  },
  {
    id: 'c171',
    worldId: 'sao_januario',
    title: 'Soma das Camisas Históricas',
    icon: '👕',
    tag: 'Vasco + Mat',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="48" text-anchor="middle" font-size="22" font-weight="900" fill="#ffffff">👕 10   +   👕 11   =   ?</text>
        <text x="180" y="84" text-anchor="middle" font-size="14" font-weight="800" fill="#facc15">Camisa 10 (Dinamite) + Camisa 11 (Romário)</text>
      </svg>
    `,
    prompt: 'Se somarmos o número da camisa 10 de Roberto Dinamite com a camisa 11 de Romário, qual resultado encontramos?',
    choices: [
      { id: '19', label: '19', emoji: '👕' },
      { id: '21', label: '21', emoji: '⚓' },
      { id: '22', label: '22', emoji: '👕' },
      { id: '25', label: '25', emoji: '👕' }
    ],
    distractorPool: [
      { id: '19', label: '19', emoji: '👕' },
      { id: '20', label: '20', emoji: '👕' },
      { id: '22', label: '22', emoji: '👕' },
      { id: '24', label: '24', emoji: '👕' }
    ],
    answer: '21',
    hint: 'Faça 10 + 10 = 20, e depois junte mais 1!',
    curiosity: 'A camisa 10 e a camisa 11 do Vasco são duas das mais lendárias do futebol mundial!'
  },
  {
    id: 'c172',
    worldId: 'sao_januario',
    title: 'Gols de Cabeça',
    icon: '⚽',
    tag: 'Vasco + Mat',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="45" text-anchor="middle" font-size="15" font-weight="900" fill="#facc15">TOTAL NO CAMPEONATO: 15 GOLS</text>
        <text x="180" y="82" text-anchor="middle" font-size="16" font-weight="900" fill="#ffffff">9 de chute + ? de cabeça</text>
      </svg>
    `,
    prompt: 'O Vasco marcou 15 gols no torneio: 9 foram de chute com os pés e o restante foi de cabeça. Quantos gols foram de cabeça?',
    choices: [
      { id: '4', label: '4 gols', emoji: '⚽' },
      { id: '5', label: '5 gols', emoji: '⚽' },
      { id: '6', label: '6 gols', emoji: '⚓' },
      { id: '7', label: '7 gols', emoji: '⚽' }
    ],
    distractorPool: [
      { id: '4', label: '4 gols', emoji: '⚽' },
      { id: '5', label: '5 gols', emoji: '⚽' },
      { id: '7', label: '7 gols', emoji: '⚽' },
      { id: '8', label: '8 gols', emoji: '⚽' }
    ],
    answer: '6',
    hint: 'Quanto falta de 9 para chegar em 15?',
    curiosity: 'Escanteios e faltas laterais são ótimas chances para marcar gols de cabeça!'
  },
  {
    id: 'c173',
    worldId: 'sao_januario',
    title: 'Duração da Partida',
    icon: '⏱️',
    tag: 'Futebol + Mat',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="48" text-anchor="middle" font-size="18" font-weight="900" fill="#facc15">1º Tempo: 45 min  +  2º Tempo: 45 min</text>
        <text x="180" y="84" text-anchor="middle" font-size="18" font-weight="900" fill="#ffffff">Total de jogo = ? minutos</text>
      </svg>
    `,
    prompt: 'Uma partida de futebol tem dois tempos de 45 minutos cada. Quantos minutos tem um jogo normal ao todo (sem acréscimos)?',
    choices: [
      { id: '60', label: '60 minutos', emoji: '⏱️' },
      { id: '80', label: '80 minutos', emoji: '⏱️' },
      { id: '90', label: '90 minutos', emoji: '⚽' },
      { id: '100', label: '100 minutos', emoji: '⏱️' }
    ],
    distractorPool: [
      { id: '60', label: '60 minutos', emoji: '⏱️' },
      { id: '75', label: '75 minutos', emoji: '⏱️' },
      { id: '80', label: '80 minutos', emoji: '⏱️' },
      { id: '100', label: '100 minutos', emoji: '⏱️' }
    ],
    answer: '90',
    hint: 'Some 45 + 45: 40 + 40 = 80, e 5 + 5 = 10!',
    curiosity: '90 minutos é o mesmo que 1 hora e 30 minutos!'
  },
  {
    id: 'c174',
    worldId: 'sao_januario',
    title: 'Saldo de Gols na Colina',
    icon: '📊',
    tag: 'Vasco + Mat',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="46" text-anchor="middle" font-size="16" font-weight="900" fill="#facc15">PLACAR EM SÃO JANUÁRIO</text>
        <text x="180" y="84" text-anchor="middle" font-size="24" font-weight="900" fill="#ffffff">⚓ Vasco 4  x  1 Visitante</text>
      </svg>
    `,
    prompt: 'O Vasco venceu por 4 a 1 em São Januário! Quantos gols o Vasco fez A MAIS que o adversário?',
    choices: [
      { id: '2', label: '2 gols a mais', emoji: '⚽' },
      { id: '3', label: '3 gols a mais', emoji: '⚓' },
      { id: '4', label: '4 gols a mais', emoji: '⚽' },
      { id: '5', label: '5 gols a mais', emoji: '⚽' }
    ],
    distractorPool: [
      { id: '1', label: '1 gol a mais', emoji: '⚽' },
      { id: '2', label: '2 gols a mais', emoji: '⚽' },
      { id: '4', label: '4 gols a mais', emoji: '⚽' },
      { id: '5', label: '5 gols a mais', emoji: '⚽' }
    ],
    answer: '3',
    hint: 'Faça a subtração: 4 - 1 = ?',
    curiosity: 'A diferença entre gols feitos e gols sofridos se chama SALDO DE GOLS!'
  },
  {
    id: 'c175',
    worldId: 'sao_januario',
    title: 'Time Completo em Campo',
    icon: '👥',
    tag: 'Futebol',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="48" text-anchor="middle" font-size="18" font-weight="900" fill="#ffffff">🧤 1 goleiro + ⚽ 10 jogadores na linha</text>
        <text x="180" y="84" text-anchor="middle" font-size="16" font-weight="900" fill="#facc15">Quantos jogadores titulares jogam?</text>
      </svg>
    `,
    prompt: 'No futebol profissional, cada time entra em campo com 1 goleiro e 10 jogadores na linha. Quantos jogadores são no total por time?',
    choices: [
      { id: '9', label: '9 jogadores', emoji: '⚽' },
      { id: '10', label: '10 jogadores', emoji: '⚽' },
      { id: '11', label: '11 jogadores', emoji: '⚓' },
      { id: '12', label: '12 jogadores', emoji: '⚽' }
    ],
    distractorPool: [
      { id: '9', label: '9 jogadores', emoji: '⚽' },
      { id: '10', label: '10 jogadores', emoji: '⚽' },
      { id: '12', label: '12 jogadores', emoji: '⚽' },
      { id: '14', label: '14 jogadores', emoji: '⚽' }
    ],
    answer: '11',
    hint: 'Some 10 + 1! Por isso também dizem "o 12º jogador é a torcida"!',
    curiosity: 'Com os dois times juntos em campo, ficam 22 jogadores (11 + 11)!'
  },
  {
    id: 'c176',
    worldId: 'sao_januario',
    title: 'Pontos no Brasileirão',
    icon: '📈',
    tag: 'Vasco + Mat',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="46" text-anchor="middle" font-size="16" font-weight="900" fill="#facc15">Cada vitória vale 3 pontos!</text>
        <text x="180" y="84" text-anchor="middle" font-size="20" font-weight="900" fill="#ffffff">⚓ 4 vitórias seguidas = ? pontos</text>
      </svg>
    `,
    prompt: 'No Campeonato Brasileiro, cada vitória dá 3 pontos. Se o Vasco vencer 4 jogos seguidos, quantos pontos ganha?',
    choices: [
      { id: '7', label: '7 pontos', emoji: '📈' },
      { id: '9', label: '9 pontos', emoji: '📈' },
      { id: '12', label: '12 pontos', emoji: '⚓' },
      { id: '15', label: '15 pontos', emoji: '📈' }
    ],
    distractorPool: [
      { id: '7', label: '7 pontos', emoji: '📈' },
      { id: '9', label: '9 pontos', emoji: '📈' },
      { id: '10', label: '10 pontos', emoji: '📈' },
      { id: '15', label: '15 pontos', emoji: '📈' }
    ],
    answer: '12',
    hint: 'Conte de 3 em 3 quatro vezes: 3, 6, 9, ...!',
    curiosity: 'Um empate vale 1 ponto, e uma derrota vale 0 ponto!'
  },
  {
    id: 'c177',
    worldId: 'sao_januario',
    title: 'Loja Gigante da Colina',
    icon: '🧢',
    tag: 'Vasco + OBEF',
    type: 'choice',
    visualSvg: () => `
      <svg viewBox="0 0 360 120" width="360" height="120">
        <rect x="10" y="10" width="340" height="100" rx="16" fill="#18181b"/>
        <text x="180" y="46" text-anchor="middle" font-size="16" font-weight="900" fill="#facc15">💵 Gustavo pagou com R$ 20</text>
        <text x="180" y="84" text-anchor="middle" font-size="17" font-weight="900" fill="#ffffff">🧢 Boné do Vasco custou R$ 12</text>
      </svg>
    `,
    prompt: 'O Gustavo foi com o papai Sabino na loja do Vasco, comprou um boné de R$ 12 e pagou com uma nota de R$ 20. Quanto recebeu de troco?',
    choices: [
      { id: '6', label: 'R$ 6', emoji: '🪙' },
      { id: '8', label: 'R$ 8', emoji: '⚓' },
      { id: '10', label: 'R$ 10', emoji: '🪙' },
      { id: '12', label: 'R$ 12', emoji: '🪙' }
    ],
    distractorPool: [
      { id: '6', label: 'R$ 6', emoji: '🪙' },
      { id: '7', label: 'R$ 7', emoji: '🪙' },
      { id: '9', label: 'R$ 9', emoji: '🪙' },
      { id: '10', label: 'R$ 10', emoji: '🪙' }
    ],
    answer: '8',
    hint: 'Quanto falta de 12 para chegar em 20?',
    curiosity: 'Sempre confira seu troco na loja para treinar a matemática!'
  },
  {
    id: 'c178',
    worldId: 'sao_januario',
    title: 'Bandeirão Cruzmaltino',
    icon: '🏴',
    tag: 'Vasco + Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#18181b" stroke="#facc15" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#ffffff">
          🏴 Bandeirão do Vasco
        </text>
      </svg>
    `,
    prompt: 'Complete a outra metade do bandeirão da torcida do Vasco!',
    leftPattern: [[1, 1], [1, 0], [1, 1], [1, 0], [1, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Nos jogos grandes em São Januário, a torcida faz festas incríveis nas arquibancadas!'
  },
  {
    id: 'c179',
    worldId: 'sao_januario',
    title: 'Avatar do Roblox',
    icon: '🎮',
    tag: 'Roblox + Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#1e1b4b" stroke="#38bdf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#ffffff">
          🎮 Avatar do Gustavo
        </text>
      </svg>
    `,
    prompt: 'Espelhe o capacete estiloso do avatar do Gustavo no Roblox!',
    leftPattern: [[1, 0], [1, 1], [1, 1], [0, 1], [0, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'Os avatares no Roblox são montados com blocos simétricos nos dois lados!'
  },
  {
    id: 'c180',
    worldId: 'sao_januario',
    title: 'Taça da Libertadores',
    icon: '🏆',
    tag: 'Vasco + Simetria',
    type: 'symmetry-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#18181b" stroke="#facc15" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#ffffff">
          🏆 Taça de 1998
        </text>
      </svg>
    `,
    prompt: 'Complete o reflexo da taça da Libertadores conquistada pelo Vasco!',
    leftPattern: [[1, 1], [0, 1], [1, 1], [0, 1], [1, 1], [0, 1]],
    hint: 'Cada quadrado pintado na esquerda deve aparecer na mesma linha, na mesma distância da linha amarela!',
    curiosity: 'A taça da Libertadores tem plaquinhas com todos os campeões — e o Vasco está gravado lá!'
  },
  {
    id: 'c181',
    worldId: 'sao_januario',
    title: 'Bit em São Januário',
    icon: '🤖',
    tag: 'Vasco + Robô',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#18181b" stroke="#facc15" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#ffffff">
          ⚓ Bit em São Januário
        </text>
      </svg>
    `,
    prompt: 'Leve o Robô Bit 🤖 até a bola ⭐ no gramado de São Januário desviando dos cones 🪨!',
    gridSize: 5,
    start: [4, 0],
    goal: [0, 4],
    walls: [[3, 2], [1, 2], [4, 4], [0, 3], [1, 0], [4, 3], [0, 0]],
    hint: 'Dá para chegar na estrela em 8 passos desviando das pedras!',
    curiosity: 'Vasco! Até o Robô Bit entrou em campo na Colina Histórica!'
  },
  {
    id: 'c182',
    worldId: 'sao_januario',
    title: 'Obby no Roblox com a Gabriela',
    icon: '🎮',
    tag: 'Roblox + Robô',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#1e1b4b" stroke="#38bdf8" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#ffffff">
          🎮 Obby do Roblox
        </text>
      </svg>
    `,
    prompt: 'No mapa de Obby que o Gustavo e a Gabriela criaram no Roblox, ajude o Robô Bit 🤖 a desviar dos obstáculos 🪨 até a estrela ⭐!',
    gridSize: 5,
    start: [4, 0],
    goal: [0, 4],
    walls: [[4, 2], [3, 4], [2, 0], [0, 2], [0, 3], [4, 3], [3, 0]],
    hint: 'Dá para chegar na estrela em 8 passos desviando das pedras!',
    curiosity: 'Nos mapas de Obby do Roblox, planejar cada pulo antes de andar evita cair!'
  },
  {
    id: 'c183',
    worldId: 'sao_januario',
    title: 'Bit Rumo ao Título do Vasco',
    icon: '🤖',
    tag: 'Vasco + Robô',
    type: 'robot-grid',
    visualSvg: () => `
      <svg viewBox="0 0 280 62" width="280" height="62">
        <rect x="8" y="6" width="264" height="50" rx="14" fill="#18181b" stroke="#facc15" stroke-width="2"/>
        <text x="140" y="37" text-anchor="middle" font-size="15" font-weight="800" fill="#ffffff">
          ⚓ Bit Rumo ao Título
        </text>
      </svg>
    `,
    prompt: 'Última jogada! Guie o Robô Bit 🤖 até a taça ⭐ desviando das barreiras 🪨!',
    gridSize: 6,
    start: [5, 0],
    goal: [0, 5],
    walls: [[3, 5], [2, 0], [3, 2], [0, 4], [1, 3], [3, 0], [1, 0], [4, 5]],
    hint: 'Dá para chegar na estrela em 10 passos desviando das pedras!',
    curiosity: 'Parabéns, Gustavo! Você mandou super bem na Colina e no Roblox!'
  }
];
