// Questões OFICIAIS das provas de Olimpíadas (OBMEP Mirim 2 2024–2026, OBA 2023/2025/2026 e OBICT 2026)
// Enunciados adaptados para o universo do Gustavo (Vasco, Roblox, Futebol e Família), preservando a matemática e o gabarito oficial.

export const OLYMPIAD_WORLDS = [
  { id: 'of_obmep_m2', name: 'OBMEP Mirim 2 Oficial (2024–2026)', icon: '🏅', color: '#ca8a04' },
  { id: 'of_oba_2026', name: '29ª OBA Oficial (2026)', icon: '🚀', color: '#0284c7' },
  { id: 'of_oba_2025_2023', name: 'OBA Oficial (2025 & 2023)', icon: '🔭', color: '#0369a1' },
  { id: 'of_obict_2026', name: 'OBICT Oficial 2026 (Desafio Pro)', icon: '🔬', color: '#7c3aed' }
];

function svgCard(bg, border, badgeColor, badge, line1, line2 = '') {
  return () => `
    <svg viewBox="0 0 380 124" width="380" height="124">
      <rect x="8" y="8" width="364" height="108" rx="16" fill="${bg}" stroke="${border}" stroke-width="2.5"/>
      <text x="190" y="34" text-anchor="middle" font-size="12" font-weight="900" fill="${badgeColor}">${badge}</text>
      <text x="190" y="${line2 ? 68 : 76}" text-anchor="middle" font-size="17" font-weight="900" fill="${bg === '#18181b' || bg === '#0f172a' || bg === '#1e1b4b' ? '#ffffff' : '#0f172a'}">${line1}</text>
      ${line2 ? `<text x="190" y="96" text-anchor="middle" font-size="12.5" font-weight="800" fill="${bg === '#18181b' || bg === '#0f172a' || bg === '#1e1b4b' ? '#cbd5e1' : '#475569'}">${line2}</text>` : ''}
    </svg>
  `;
}

export const OLYMPIAD_CHALLENGES = [
  // =========================================================================
  // 1. OBMEP MIRIM 2 OFICIAL (2024, 2025, 2026 — 1ª e 2ª Fases) — 22 questões
  // =========================================================================
  {
    id: 'o1',
    worldId: 'of_obmep_m2',
    title: 'Soma dos Algarismos Diferentes',
    icon: '🔢',
    tag: 'OBMEP Mirim 2 • 2026',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2026 • Q2)', 'Menor (2 algarismos ≠) + Maior (2 algarismos ≠)', 'Dica: os dois algarismos de cada número precisam ser diferentes!'),
    prompt: 'O Gustavo somou o menor número de dois algarismos diferentes com o maior número de dois algarismos diferentes. Qual foi o resultado que ele obteve?',
    choices: [
      { id: '98', label: '98', emoji: '🔢' },
      { id: '108', label: '108', emoji: '🏅' },
      { id: '109', label: '109', emoji: '🔢' },
      { id: '120', label: '120', emoji: '🔢' }
    ],
    answer: '108',
    hint: 'O menor número de dois algarismos diferentes é 10, e o maior é 98 (pois 99 tem algarismos iguais!). Some 10 + 98!',
    curiosity: 'Questão oficial da 5ª OBMEP Mirim (2026) — atenção ao detalhe "algarismos diferentes"!'
  },
  {
    id: 'o2',
    worldId: 'of_obmep_m2',
    title: 'Qual Conta Está Errada?',
    icon: '🔍',
    tag: 'OBMEP Mirim 2 • 2026',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2026 • Q5)', 'Apenas UMA soma está errada!', 'Confira com calma a dezena que "sobe"!'),
    prompt: 'O Gustavo revisou quatro contas de soma no caderno. Qual é a ÚNICA conta que está ERRADA?',
    choices: [
      { id: '32_17', label: '32 + 17 = 49', emoji: '✏️' },
      { id: '34_16', label: '34 + 16 = 50', emoji: '✏️' },
      { id: '33_18', label: '33 + 18 = 41', emoji: '❌' },
      { id: '25_36', label: '25 + 36 = 61', emoji: '✏️' }
    ],
    answer: '33_18',
    hint: 'Em 33 + 18, 3 + 8 = 11 (sobe 1 para a dezena!). Então 30 + 10 + 11 dá 51, e não 41!',
    curiosity: 'Questão oficial da OBMEP Mirim 2 (2026): esquecer de somar a dezena que subiu é o erro mais clássico!'
  },
  {
    id: 'o3',
    worldId: 'of_obmep_m2',
    title: 'Algarismos Iguais = 199',
    icon: '🧩',
    tag: 'OBMEP Mirim 2 • 2026',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2026 • Q8)', 'AAA + BB = 199', 'Qual é a DIFERENÇA entre esses dois números?'),
    prompt: 'A soma de um número de três algarismos iguais com um número de dois algarismos iguais é 199. Qual é a diferença entre esses dois números?',
    choices: [
      { id: '11', label: '11', emoji: '🔢' },
      { id: '23', label: '23', emoji: '🏅' },
      { id: '28', label: '28', emoji: '🔢' },
      { id: '33', label: '33', emoji: '🔢' }
    ],
    answer: '23',
    hint: 'Como a soma é 199, o número de 3 algarismos iguais só pode ser 111! Então o outro é 199 − 111 = 88. Agora faça 111 − 88!',
    curiosity: 'Questão oficial da OBMEP Mirim 2 (2026): descobrir 111 + 88 = 199 destrava o enigma na hora!'
  },
  {
    id: 'o4',
    worldId: 'of_obmep_m2',
    title: 'Treino no Mesmo Dia',
    icon: '📅',
    tag: 'OBMEP Mirim 2 • 2026',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2026 • Q10)', 'Gustavo: a cada 2 dias | Gabriela: a cada 3 dias', 'Se encontraram no Domingo — próximo encontro?'),
    prompt: 'O Gustavo e a Gabriela treinam no mesmo clube. O Gustavo vai a cada 2 dias (um dia sim, um dia não). A Gabriela vai a cada 3 dias (um dia sim e nos dois seguintes, não). Os dois se encontraram no domingo. Qual é o próximo dia da semana em que vão se encontrar?',
    choices: [
      { id: 'quarta', label: 'Quarta-feira', emoji: '📅' },
      { id: 'quinta', label: 'Quinta-feira', emoji: '📅' },
      { id: 'sexta', label: 'Sexta-feira', emoji: '📅' },
      { id: 'sabado', label: 'Sábado', emoji: '🏅' }
    ],
    answer: 'sabado',
    hint: 'Gustavo vai: Dom, Ter, Qui, Sáb. Gabriela vai: Dom, Qua, Sáb. Em qual dia os dois coincidem de novo?',
    curiosity: 'Questão oficial da OBMEP Mirim 2 (2026): esse encontro de 2 em 2 e 3 em 3 acontece a cada 6 dias (MMC de 2 e 3)!'
  },
  {
    id: 'o5',
    worldId: 'of_obmep_m2',
    title: 'Produto no Dado = 18',
    icon: '🎲',
    tag: 'OBMEP Mirim 2 • 2026',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2026 • Q11)', '🎲 × 🎲 = 18', 'Cada face do dado vai só de 1 a 6!'),
    prompt: 'A Gabriela lançou um dado comum duas vezes seguidas e multiplicou os pontos das duas faces viradas para cima. O resultado foi 18. Qual destas faces COM CERTEZA ficou virada para cima em um dos lançamentos?',
    choices: [
      { id: '2', label: 'Face 2', emoji: '🎲' },
      { id: '4', label: 'Face 4', emoji: '🎲' },
      { id: '5', label: 'Face 5', emoji: '🎲' },
      { id: '6', label: 'Face 6', emoji: '🏅' }
    ],
    answer: '6',
    hint: 'Quais dois números de 1 a 6 multiplicados dão 18? Só existe um par: 3 × 6 = 18!',
    curiosity: 'Questão oficial da OBMEP Mirim 2 (2026): 2 × 9 também dá 18, mas um dado comum não tem o número 9!'
  },
  {
    id: 'o6',
    worldId: 'of_obmep_m2',
    title: 'O Relógio Cuco da Vó Leoide',
    icon: '🕰️',
    tag: 'OBMEP Mirim 2 • 2026',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2026 • Q12)', 'Das 2h05 até as 5h50 da tarde', 'Canta "cuco" o número de vezes da hora cheia!'),
    prompt: 'Na casa da Vó Leoide, a cada hora cheia o passarinho do relógio canta "cuco" tantas vezes quanto a hora marcada (às 3h canta 3 vezes). Quantas vezes ele canta das 2h05 até as 5h50 da mesma tarde?',
    choices: [
      { id: '10', label: '10 vezes', emoji: '🕰️' },
      { id: '12', label: '12 vezes', emoji: '🏅' },
      { id: '13', label: '13 vezes', emoji: '🕰️' },
      { id: '14', label: '14 vezes', emoji: '🕰️' }
    ],
    answer: '12',
    hint: 'Entre 2h05 e 5h50 acontecem três horas cheias: 3h (3 vezes), 4h (4 vezes) e 5h (5 vezes). Some 3 + 4 + 5!',
    curiosity: 'Questão oficial da OBMEP Mirim 2 (2026): às 2h já tinha passado (começou 2h05) e às 6h ainda não chegou!'
  },
  {
    id: 'o7',
    worldId: 'of_obmep_m2',
    title: 'A Calculadora Mágica',
    icon: '🧮',
    tag: 'OBMEP Mirim 2 • 2026',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2026 • Q14)', '( ? + 8 − 4 ) ÷ 2 = ?', 'Deu o MESMO número do começo!'),
    prompt: 'O papai Sabino digitou um número na calculadora. Ele somou 8, depois subtraiu 4 e em seguida dividiu o resultado por 2. Curiosamente, apareceu na tela o MESMO número inicial! Que número ele digitou?',
    choices: [
      { id: '2', label: '2', emoji: '🧮' },
      { id: '4', label: '4', emoji: '🏅' },
      { id: '6', label: '6', emoji: '🧮' },
      { id: '8', label: '8', emoji: '🧮' }
    ],
    answer: '4',
    hint: 'Somar 8 e tirar 4 é o mesmo que somar 4. Teste o número 4: (4 + 4) ÷ 2 = 8 ÷ 2 = 4!',
    curiosity: 'Questão oficial da OBMEP Mirim 2 (2026): testar as alternativas também é uma ótima estratégia de olimpíada!'
  },
  {
    id: 'o8',
    worldId: 'of_obmep_m2',
    title: 'Balas de Chocolate Sem Açúcar',
    icon: '🍬',
    tag: 'OBMEP Mirim 2 • 2026',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2026 • Q15)', '4 grupos de 3 balas (12 ao todo)', 'Em cada grupo: ≥2 de chocolate e ≥2 sem açúcar'),
    prompt: 'Doze balas estão divididas em 4 grupos de 3 balas cada. Em cada grupo, pelo menos 2 são de chocolate e pelo menos 2 são sem açúcar. Das 12 balas, PELO MENOS quantas são de chocolate sem açúcar?',
    choices: [
      { id: '2', label: '2 balas', emoji: '🍬' },
      { id: '3', label: '3 balas', emoji: '🍬' },
      { id: '4', label: '4 balas', emoji: '🏅' },
      { id: '6', label: '6 balas', emoji: '🍬' }
    ],
    answer: '4',
    hint: 'Em UM grupo de 3 balas, se 2 são de chocolate e 2 são sem açúcar, pelo menos 1 bala precisa ter as duas coisas (2 + 2 − 3 = 1). Em 4 grupos...',
    curiosity: 'Questão oficial da OBMEP Mirim 2 (2026): raciocínio de conjuntos (interseção) nível olímpico!'
  },
  {
    id: 'o9',
    worldId: 'of_obmep_m2',
    title: 'Etiquetas dos Presentes',
    icon: '🎁',
    tag: 'OBMEP Mirim 2 • 2025',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2025 • Q2)', 'R$ 177 • R$ 170 • R$ 127 • R$ 107 • R$ 172', 'Diferença entre o mais caro e o mais barato?'),
    prompt: 'Na loja do Vasco, cinco presentes têm as etiquetas: R$ 177, R$ 170, R$ 127, R$ 107 e R$ 172. Qual é a diferença entre o preço do presente mais caro e o preço do mais barato?',
    choices: [
      { id: '60', label: 'R$ 60,00', emoji: '🎁' },
      { id: '65', label: 'R$ 65,00', emoji: '🎁' },
      { id: '70', label: 'R$ 70,00', emoji: '🏅' },
      { id: '78', label: 'R$ 78,00', emoji: '🎁' }
    ],
    answer: '70',
    hint: 'O mais caro custa R$ 177 e o mais barato custa R$ 107. Faça 177 − 107!',
    curiosity: 'Questão oficial da 4ª OBMEP Mirim (2025)!'
  },
  {
    id: 'o10',
    worldId: 'of_obmep_m2',
    title: 'O Tijolo na Balança',
    icon: '⚖️',
    tag: 'OBMEP Mirim 2 • 2024',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2024 • Q1)', '🧱 1 tijolo  =  ½ tijolo + 1 quilo', 'Quanto pesa 1 tijolo inteiro?'),
    prompt: 'A mamãe Laiane colocou 1 tijolo em um prato da balança e, no outro prato, colocou MEIO tijolo junto com um peso de 1 quilo. A balança ficou equilibrada. Quanto pesa 1 tijolo inteiro?',
    choices: [
      { id: '1', label: '1 quilo', emoji: '⚖️' },
      { id: '1.5', label: '1 quilo e meio', emoji: '⚖️' },
      { id: '2', label: '2 quilos', emoji: '🏅' },
      { id: '4', label: '4 quilos', emoji: '⚖️' }
    ],
    answer: '2',
    hint: 'Tire meio tijolo dos dois pratos: sobra meio tijolo pesando 1 quilo! Então um tijolo inteiro (duas metades) pesa...',
    curiosity: 'Questão oficial da 3ª OBMEP Mirim (2024) — um dos enigmas mais clássicos da matemática!'
  },
  {
    id: 'o11',
    worldId: 'of_obmep_m2',
    title: 'Soma 17 em Três Dados',
    icon: '🎲',
    tag: 'OBMEP Mirim 2 • 2024',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2024 • Q4)', '🎲 + 🎲 + 🎲 = 17', 'Qual face apareceu entre as três?'),
    prompt: 'O primo Paulo Arthur jogou um dado três vezes seguidas e contou 17 pontos no total nas faces viradas para cima. Qual das faces abaixo COM CERTEZA apareceu em um dos lançamentos?',
    choices: [
      { id: '2', label: 'Face 2', emoji: '🎲' },
      { id: '3', label: 'Face 3', emoji: '🎲' },
      { id: '4', label: 'Face 4', emoji: '🎲' },
      { id: '5', label: 'Face 5', emoji: '🏅' }
    ],
    answer: '5',
    hint: 'O máximo em 3 dados é 6 + 6 + 6 = 18. Para dar 17 (1 ponto a menos!), as faces só podem ser 6, 6 e 5!',
    curiosity: 'Questão oficial da OBMEP Mirim 2 (2024)!'
  },
  {
    id: 'o12',
    worldId: 'of_obmep_m2',
    title: 'O Comprimento da Locomotiva',
    icon: '🚂',
    tag: 'OBMEP Mirim 2 • 2024',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2024 • Q5)', '🚂 + 2 vagões = 34 m  |  🚂 + 3 vagões = 45 m', 'Quanto mede só a locomotiva 🚂?'),
    prompt: 'Uma mesma locomotiva puxa vagões iguais. Com 2 vagões, o trem mede 34 metros no total. Com 3 vagões, o trem mede 45 metros no total. Qual é o comprimento da locomotiva?',
    choices: [
      { id: '10', label: '10 metros', emoji: '🚂' },
      { id: '11', label: '11 metros', emoji: '🚂' },
      { id: '12', label: '12 metros', emoji: '🏅' },
      { id: '14', label: '14 metros', emoji: '🚂' }
    ],
    answer: '12',
    hint: 'De 34 m para 45 m aumentou 11 metros (esse é o tamanho de 1 vagão!). Dois vagões medem 22 m. Faça 34 − 22!',
    curiosity: 'Questão oficial da OBMEP Mirim 2 (2024)!'
  },
  {
    id: 'o13',
    worldId: 'of_obmep_m2',
    title: 'O Nariz do Pinóquio',
    icon: '🤥',
    tag: 'OBMEP Mirim 2 • 2024',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2024 • Q7)', 'Normal: 3 cm | Mentira: +5 cm | Verdade: volta a 3 cm', '5 frases → terminou com 18 cm!'),
    prompt: 'O tamanho normal do nariz do Pinóquio é 3 cm. Ele aumenta 5 cm a cada mentira e volta para 3 cm sempre que diz uma verdade. Ele disse 5 afirmações e, ao final, seu nariz ficou com 18 cm. Qual afirmação foi, COM CERTEZA, verdadeira?',
    choices: [
      { id: '1', label: 'A primeira', emoji: '1️⃣' },
      { id: '2', label: 'A segunda', emoji: '🏅' },
      { id: '3', label: 'A terceira', emoji: '3️⃣' },
      { id: '4', label: 'A quarta', emoji: '4️⃣' }
    ],
    answer: '2',
    hint: 'Para terminar com 18 cm (3 + 5 + 5 + 5), as últimas 3 frases (3ª, 4ª e 5ª) tiveram que ser mentiras seguidas! Logo, a 2ª frase precisou zerar o nariz de volta para 3 cm!',
    curiosity: 'Questão oficial da OBMEP Mirim 2 (2024): pensar de trás para frente resolve esse enigma brilhantemente!'
  },
  {
    id: 'o14',
    worldId: 'of_obmep_m2',
    title: 'Fábrica de Bolas de Futebol',
    icon: '⚽',
    tag: 'OBMEP Mirim 2 • 2024',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2024 • Q8)', 'P, M, G × Verde, Azul, Amarela', 'Tirou: Verde P e todas as Amarelas'),
    prompt: 'Uma fábrica produzia bolas pequenas, médias e grandes, nas cores verde, azul e amarela. Ela deixou de fabricar bolas verdes pequenas e bolas amarelas de todos os tamanhos. Quantos tipos diferentes de bolas ela produz agora?',
    choices: [
      { id: '4', label: '4 tipos', emoji: '⚽' },
      { id: '5', label: '5 tipos', emoji: '🏅' },
      { id: '6', label: '6 tipos', emoji: '⚽' },
      { id: '7', label: '7 tipos', emoji: '⚽' }
    ],
    answer: '5',
    hint: 'Antes eram 3 × 3 = 9 tipos. Tirou todas as 3 amarelas (sobram 6) e tirou a verde pequena (sobram 5)!',
    curiosity: 'Questão oficial da OBMEP Mirim 2 (2024)!'
  },
  {
    id: 'o15',
    worldId: 'of_obmep_m2',
    title: 'A Corrida da Turma',
    icon: '🏃',
    tag: 'OBMEP Mirim 2 • 2024',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2024 • Q10)', 'Gabriela = 2º | Teo e Paulo Arthur ≠ 3º', 'Heitor chegou logo atrás do Gustavo!'),
    prompt: 'Gustavo, Gabriela, Teo, Paulo Arthur e Heitor disputaram uma corrida sem empates. A Gabriela chegou em 2º lugar, nem Teo nem Paulo Arthur chegaram em 3º, e o Heitor chegou logo atrás do Gustavo. Em que lugar o Gustavo chegou?',
    choices: [
      { id: '1', label: '1º lugar', emoji: '🥇' },
      { id: '3', label: '3º lugar', emoji: '🏅' },
      { id: '4', label: '4º lugar', emoji: '4️⃣' },
      { id: '5', label: '5º lugar', emoji: '5️⃣' }
    ],
    answer: '3',
    hint: 'Como Gabriela é 2º e nem Teo nem Paulo Arthur são 3º, só Gustavo ou Heitor pode ser 3º! Se Heitor fosse 3º, Gustavo teria que ser 2º (ocupado!). Logo, Gustavo é 3º e Heitor é 4º!',
    curiosity: 'Questão oficial da OBMEP Mirim 2 (2024) — lógica pura de eliminação!'
  },
  {
    id: 'o16',
    worldId: 'of_obmep_m2',
    title: 'Campeonato dos 5 Jogadores',
    icon: '🏆',
    tag: 'OBMEP Mirim 2 • 2024',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2024 • Q12)', '1º: 1 jogo | 3º: 2 jogos | 4º: 3 jogos | 5º: 4 jogos', 'Quantas vezes jogou o 2º jogador?'),
    prompt: 'Cinco jogadores disputaram um campeonato de futebol de botão (cada dupla joga no máximo uma vez). O 1º jogou 1 vez, o 3º jogou 2 vezes, o 4º jogou 3 vezes e o 5º jogou 4 vezes. Quantas vezes jogou o 2º jogador?',
    choices: [
      { id: '1', label: '1 vez', emoji: '⚽' },
      { id: '2', label: '2 vezes', emoji: '🏅' },
      { id: '3', label: '3 vezes', emoji: '⚽' },
      { id: '4', label: '4 vezes', emoji: '⚽' }
    ],
    answer: '2',
    hint: 'O 5º jogou contra TODOS (1º, 2º, 3º e 4º). Então o 1º já completou seu único jogo! O 4º jogou 3 vezes (contra 5º, 3º e 2º). O 3º já completou 2 jogos (5º e 4º). Sobram exatamente 2 jogos para o 2º!',
    curiosity: 'Questão oficial da OBMEP Mirim 2 (2024): isso é Teoria dos Grafos na prática!'
  },
  {
    id: 'o17',
    worldId: 'of_obmep_m2',
    title: 'Que Dia da Semana É Hoje?',
    icon: '📆',
    tag: 'OBMEP Mirim 2 • 2024',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2024 • Q13)', '5 crianças tentam lembrar o dia da semana', 'Apenas UMA errou! Quem foi?'),
    prompt: 'Nas férias, cada criança disse uma frase: Gustavo ("Ontem foi quarta"), Gabriela ("Amanhã será sexta"), Teo ("Anteontem foi terça"), Paulo Arthur ("Depois de amanhã será sábado") e Heitor ("Hoje é segunda"). Apenas UM deles errou. Quem errou?',
    choices: [
      { id: 'gustavo', label: 'Gustavo', emoji: '👦' },
      { id: 'gabriela', label: 'Gabriela', emoji: '👧' },
      { id: 'teo', label: 'Teo', emoji: '👦' },
      { id: 'heitor', label: 'Heitor', emoji: '🏅' }
    ],
    answer: 'heitor',
    hint: 'As frases de Gustavo, Gabriela, Teo e Paulo Arthur apontam todas para o mesmo dia: QUINTA-FEIRA! Só o Heitor disse segunda!',
    curiosity: 'Questão oficial da OBMEP Mirim 2 (2024)!'
  },
  {
    id: 'o18',
    worldId: 'of_obmep_m2',
    title: 'Os Vasos de Flores da Vó Leoide',
    icon: '🌹',
    tag: 'OBMEP Mirim 2 • 2024',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2024 • Q14)', '2 vasos diferentes • 4 rosas • 3 margaridas', 'Pelo menos 1 rosa e 1 margarida em CADA vaso!'),
    prompt: 'A Vó Leoide tem 2 vasos diferentes, 4 rosas iguais e 3 margaridas iguais. De quantas maneiras diferentes ela pode distribuir todas as flores nos 2 vasos, de modo que haja pelo menos 1 rosa e 1 margarida em cada vaso?',
    choices: [
      { id: '4', label: '4 maneiras', emoji: '🌹' },
      { id: '6', label: '6 maneiras', emoji: '🏅' },
      { id: '8', label: '8 maneiras', emoji: '🌹' },
      { id: '12', label: '12 maneiras', emoji: '🌹' }
    ],
    answer: '6',
    hint: 'No Vaso 1 você pode pôr 1, 2 ou 3 rosas (3 opções) e 1 ou 2 margaridas (2 opções). Multiplique: 3 × 2!',
    curiosity: 'Questão oficial da OBMEP Mirim 2 (2024): esse é o Princípio Multiplicativo da combinatória!'
  },
  {
    id: 'o19',
    worldId: 'of_obmep_m2',
    title: 'As Moedas na Caixa',
    icon: '🪙',
    tag: 'OBMEP Mirim 2 • 2024',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2024 • Q15)', '3× R$1,00  •  3× R$0,50  •  3× R$0,25', 'Retira 4 moedas sem olhar! O que é CERTEZA?'),
    prompt: 'O Gustavo colocou numa caixa 3 moedas de R$ 1,00, 3 moedas de 50 centavos e 3 moedas de 25 centavos. Sem olhar, ele retira 4 moedas. Podemos afirmar COM CERTEZA que ele terá em mãos:',
    choices: [
      { id: 'um_real', label: 'Uma moeda de R$ 1,00', emoji: '🪙' },
      { id: 'cada_tipo', label: 'Uma moeda de cada tipo', emoji: '🪙' },
      { id: 'duas_iguais', label: 'Pelo menos duas moedas de um mesmo tipo', emoji: '🏅' },
      { id: 'mais_150', label: 'Mais do que R$ 1,50', emoji: '🪙' }
    ],
    answer: 'duas_iguais',
    hint: 'Existem apenas 3 tipos de moedas, mas ele pegou 4 moedas! É impossível pegar 4 moedas todas diferentes!',
    curiosity: 'Questão oficial da OBMEP Mirim 2 (2024): esse truque famoso se chama Princípio da Casa dos Pombos!'
  },
  {
    id: 'o20',
    worldId: 'of_obmep_m2',
    title: 'Camisetas e Bermudas Diferentes',
    icon: '👕',
    tag: 'OBMEP Mirim 2 • 2ª Fase',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2024 • 2ª FASE Q8)', '4 camisetas (B, P, Az, V) × 3 bermudas (B, Az, C)', 'Cores da camiseta e da bermuda NÃO podem ser iguais!'),
    prompt: 'O Gustavo tem 4 camisetas (branca, preta, azul e vermelha) e 3 bermudas (branca, azul e cinza). De quantas maneiras diferentes ele pode se vestir usando camiseta e bermuda de CORES DIFERENTES?',
    choices: [
      { id: '8', label: '8 maneiras', emoji: '👕' },
      { id: '10', label: '10 maneiras', emoji: '🏅' },
      { id: '11', label: '11 maneiras', emoji: '👕' },
      { id: '12', label: '12 maneiras', emoji: '👕' }
    ],
    answer: '10',
    hint: 'Ao todo seriam 4 × 3 = 12 combinações. Tire as 2 proibidas de cores iguais (branca+branca e azul+azul): 12 − 2!',
    curiosity: 'Questão oficial da 2ª Fase da OBMEP Mirim 2 (2024)!'
  },
  {
    id: 'o21',
    worldId: 'of_obmep_m2',
    title: 'A Pesquisa da Turma',
    icon: '📊',
    tag: 'OBMEP Mirim 2 • 2ª Fase',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2024 • 2ª FASE Q9)', '36 alunos • 28 Português • 32 Matemática', 'Só 1 aluno não levantou a mão em nenhuma!'),
    prompt: 'Na turma do Gustavo há 36 alunos. 28 levantam a mão dizendo que gostam de Português e 32 dizem que gostam de Matemática. Apenas 1 aluno não levantou a mão em nenhuma das vezes. Quantos gostam de Matemática, mas NÃO gostam de Português?',
    choices: [
      { id: '6', label: '6 alunos', emoji: '📊' },
      { id: '7', label: '7 alunos', emoji: '🏅' },
      { id: '9', label: '9 alunos', emoji: '📊' },
      { id: '15', label: '15 alunos', emoji: '📊' }
    ],
    answer: '7',
    hint: 'Dos 36 alunos, 1 não gosta de nenhuma, então 35 gostam de pelo menos uma. Se 28 gostam de Português, os outros 35 − 28 gostam SÓ de Matemática!',
    curiosity: 'Questão oficial da 2ª Fase da OBMEP Mirim 2 (2024) — Diagrama de Venn na prática!'
  },
  {
    id: 'o22',
    worldId: 'of_obmep_m2',
    title: 'Encontro na Rua dos Primos',
    icon: '🏠',
    tag: 'OBMEP Mirim 2 • 2ª Fase',
    type: 'choice',
    visualSvg: svgCard('#fffbeb', '#eab308', '#a16207', 'OBMEP MIRIM 2 (2024 • 2ª FASE Q11)', 'Casas: Gustavo(10) • Gabi(30) • Teo(50) • P.Arthur(60) • Heitor(80)', 'Soma das distâncias caminhadas = 110 metros!'),
    prompt: 'Gustavo (casa 10), Gabriela (30), Teo (50), Paulo Arthur (60) e Heitor (80) moram na mesma rua (o número é a distância em metros do início da rua). Todos foram jogar Roblox na casa de um deles e a soma das distâncias percorridas foi 110 metros. Na casa de quem eles foram?',
    choices: [
      { id: 'gabriela', label: 'Gabriela (casa 30)', emoji: '🏠' },
      { id: 'teo', label: 'Teo (casa 50)', emoji: '🏠' },
      { id: 'paulo_arthur', label: 'Paulo Arthur (casa 60)', emoji: '🏅' },
      { id: 'heitor', label: 'Heitor (casa 80)', emoji: '🏠' }
    ],
    answer: 'paulo_arthur',
    hint: 'Teste a casa 60 (Paulo Arthur): Gustavo anda 50 m, Gabriela anda 30 m, Teo anda 10 m e Heitor anda 20 m. Some 50 + 30 + 10 + 20!',
    curiosity: 'Questão oficial da 2ª Fase da OBMEP Mirim 2 (2024)!'
  },

  // =========================================================================
  // 2. 29ª OBA OFICIAL (2026 — Nível 1) — 10 questões oficiais
  // =========================================================================
  {
    id: 'o23',
    worldId: 'of_oba_2026',
    title: 'Qual É o Astro Misterioso?',
    icon: '🌙',
    tag: '29ª OBA • 2026 (Q1)',
    type: 'choice',
    visualSvg: svgCard('#0f172a', '#38bdf8', '#38bdf8', '29ª OBA OFICIAL (2026 • Q1)', 'Mais próximo da Terra • 12 astronautas (1969–1972)', 'Muda de aparência e tem 1 dia em que não vemos!'),
    prompt: 'Qual astro é o mais próximo da Terra, já teve 12 homens caminhando sobre ele entre 1969 e 1972, muda de aparência a cada noite e tem um dia em que não conseguimos vê-lo?',
    choices: [
      { id: 'marte', label: 'Marte', emoji: '🔴' },
      { id: 'tita', label: 'Titã', emoji: '🪐' },
      { id: 'sol', label: 'Sol', emoji: '☀️' },
      { id: 'lua', label: 'Lua', emoji: '🌙' }
    ],
    answer: 'lua',
    hint: 'Na fase Nova, não conseguimos vê-la nem de dia nem de noite!',
    curiosity: 'Questão oficial #1 da 29ª OBA (2026)!'
  },
  {
    id: 'o24',
    worldId: 'of_oba_2026',
    title: 'A Pegadinha Sobre a Lua',
    icon: '🌕',
    tag: '29ª OBA • 2026 (Q2)',
    type: 'choice',
    visualSvg: svgCard('#0f172a', '#38bdf8', '#38bdf8', '29ª OBA OFICIAL (2026 • Q2)', 'Encontre a ÚNICA afirmação ERRADA sobre a Lua!', 'Leia todas com bastante calma!'),
    prompt: 'Sobre a Lua, assinale a ÚNICA alternativa que está ERRADA:',
    choices: [
      { id: 'crateras', label: 'Na Lua existem muitas crateras de vários tamanhos.', emoji: '🌑' },
      { id: 'bola', label: 'A Lua tem forma de bola e só vemos um lado dela.', emoji: '🌕' },
      { id: 'astronautas', label: 'Doze astronautas caminharam sobre a Lua (1969–1972).', emoji: '👨‍🚀' },
      { id: 'pizza', label: 'A Lua é plana, tal como uma pizza.', emoji: '🍕' }
    ],
    answer: 'pizza',
    hint: 'Qual dessas frases diz uma forma absurda para a Lua?',
    curiosity: 'Questão oficial #2 da 29ª OBA (2026): a Lua é esférica (como uma bola de futebol)!'
  },
  {
    id: 'o25',
    worldId: 'of_oba_2026',
    title: 'Planeta Entre Júpiter e Netuno',
    icon: '🪐',
    tag: '29ª OBA • 2026 (Q3)',
    type: 'choice',
    visualSvg: svgCard('#0f172a', '#38bdf8', '#38bdf8', '29ª OBA OFICIAL (2026 • Q3)', 'Entre Júpiter e Netuno • Gasoso • Começa com vogal!', 'Quase do mesmo tamanho de Netuno!'),
    prompt: 'Qual é o nome do planeta gasoso que fica entre Júpiter e Netuno, tem quase o mesmo tamanho de Netuno e começa com uma vogal?',
    choices: [
      { id: 'jupiter', label: 'Júpiter', emoji: '🪐' },
      { id: 'saturno', label: 'Saturno', emoji: '🪐' },
      { id: 'urano', label: 'Urano', emoji: '🔵' },
      { id: 'netuno', label: 'Netuno', emoji: '🌊' }
    ],
    answer: 'urano',
    hint: 'Olhe a primeira letra de cada planeta: qual começa com vogal (A, E, I, O, U)?',
    curiosity: 'Questão oficial #3 da 29ª OBA (2026): Urano gira praticamente "deitado" em torno do Sol!'
  },
  {
    id: 'o26',
    worldId: 'of_oba_2026',
    title: 'Escada de Vogais dos Astros',
    icon: '🔤',
    tag: '29ª OBA • 2026 (Q4)',
    type: 'choice',
    visualSvg: svgCard('#0f172a', '#38bdf8', '#38bdf8', '29ª OBA OFICIAL (2026 • Q4)', '1 vogal → 2 vogais → 3 vogais → 4 vogais', 'Conte as vogais (A, E, I, O, U) de cada astro!'),
    prompt: 'Assinale a alternativa em que o 1º astro tem 1 vogal, o 2º tem 2 vogais, o 3º tem 3 vogais e o 4º tem 4 vogais:',
    choices: [
      { id: 'a', label: 'Sol, Lua, Vênus, Júpiter', emoji: '⭐' },
      { id: 'b', label: 'Lua, Sol, Urano, Mercúrio', emoji: '⭐' },
      { id: 'c', label: 'Sol, Lua, Terra, Mercúrio', emoji: '⭐' },
      { id: 'e', label: 'Sol, Lua, Urano, Mercúrio', emoji: '🚀' }
    ],
    answer: 'e',
    hint: 'Conte: Sol (o = 1), Lua (u,a = 2), Urano (u,a,o = 3), Mercúrio (e,u,i,o = 4)!',
    curiosity: 'Questão oficial #4 da 29ª OBA (2026)!'
  },
  {
    id: 'o27',
    worldId: 'of_oba_2026',
    title: 'A Missão Artemis II (2026)',
    icon: '👩‍🚀',
    tag: '29ª OBA • 2026 (Q5)',
    type: 'choice',
    visualSvg: svgCard('#0f172a', '#38bdf8', '#38bdf8', '29ª OBA OFICIAL (2026 • Q5)', 'Cápsula Órion • 4 astronautas ao redor da Lua', 'Tripulação da missão Artemis II!'),
    prompt: 'A missão Artemis II (abril de 2026) levou 4 astronautas na cápsula Órion para dar uma volta ao redor da Lua. Como era formada essa tripulação?',
    choices: [
      { id: '3h1m', label: '3 homens e 1 mulher', emoji: '🚀' },
      { id: '2h2m', label: '2 homens e 2 mulheres', emoji: '👨‍🚀' },
      { id: '1h3m', label: '1 homem e 3 mulheres', emoji: '👩‍🚀' },
      { id: '4h', label: '4 homens', emoji: '👨‍🚀' }
    ],
    answer: '3h1m',
    hint: 'Christina Koch foi a primeira mulher a viajar até a órbita lunar, junto com 3 colegas homens!',
    curiosity: 'Questão oficial #5 da 29ª OBA (2026): a tripulação foi Reid Wiseman, Victor Glover, Christina Koch e Jeremy Hansen!'
  },
  {
    id: 'o28',
    worldId: 'of_oba_2026',
    title: 'Certo ou Errado: Sistema Solar',
    icon: '☀️',
    tag: '29ª OBA • 2026 (Q6)',
    type: 'choice',
    visualSvg: svgCard('#0f172a', '#38bdf8', '#38bdf8', '29ª OBA OFICIAL (2026 • Q6)', '1) Sol única estrela • 2) Sol ilumina tudo • 3) 4 menores rochosos', '4) Lado oculto fotografado • 5) Lado oculto nunca recebe luz'),
    prompt: 'Julgue como C (Certo) ou E (Errado): (1) O Sol é a única estrela do Sistema Solar; (2) A luz do Sol ilumina planetas, luas e cometas; (3) Os 4 menores planetas são rochosos; (4) O lado oculto da Lua foi fotografado pela Órion; (5) O lado oculto da Lua nunca recebe luz do Sol.',
    choices: [
      { id: 'ccece', label: 'C – C – E – C – E', emoji: '🔭' },
      { id: 'cccee', label: 'C – C – C – E – E', emoji: '🔭' },
      { id: 'cccce', label: 'C – C – C – C – E', emoji: '🚀' },
      { id: 'cecec', label: 'C – E – C – E – C', emoji: '🔭' }
    ],
    answer: 'cccce',
    hint: 'As 4 primeiras são CERTAS! Só a 5ª é ERRADA, porque na Lua Nova o Sol ilumina todinho o lado oculto!',
    curiosity: 'Questão oficial #6 da 29ª OBA (2026)!'
  },
  {
    id: 'o29',
    worldId: 'of_oba_2026',
    title: 'Qual Afirmação Está Certa?',
    icon: '🌌',
    tag: '29ª OBA • 2026 (Q7)',
    type: 'choice',
    visualSvg: svgCard('#0f172a', '#38bdf8', '#38bdf8', '29ª OBA OFICIAL (2026 • Q7)', 'Apenas UMA frase é verdadeira!', 'Teste seus conhecimentos de Astronomia!'),
    prompt: 'Leia com atenção e marque a ÚNICA afirmação CORRETA:',
    choices: [
      { id: 'estacoes', label: 'A Terra tem 5 estações do ano.', emoji: '🌍' },
      { id: 'marte', label: 'O planeta Marte tem 3 luas.', emoji: '🔴' },
      { id: 'lua', label: 'A Lua tem 4 fases principais.', emoji: '🌙' },
      { id: 'planetas', label: 'O Sistema Solar tem 9 planetas.', emoji: '🪐' }
    ],
    answer: 'lua',
    hint: 'A Terra tem 4 estações, Marte tem 2 luas e o Sistema Solar tem 8 planetas! Qual sobrou?',
    curiosity: 'Questão oficial #7 da 29ª OBA (2026): as 4 fases principais são Nova, Crescente, Cheia e Minguante!'
  },
  {
    id: 'o30',
    worldId: 'of_oba_2026',
    title: 'Verdades Sobre Foguetes',
    icon: '🚀',
    tag: '29ª OBA • 2026 (Q8)',
    type: 'choice',
    visualSvg: svgCard('#0f172a', '#38bdf8', '#38bdf8', '29ª OBA OFICIAL (2026 • Q8)', '1) Levam astronautas • 2) Não têm freio • 3) Lançados p/ cima', '4) Podem explodir • 5) Artemis II pousou na Lua'),
    prompt: 'Sobre foguetes, marque C (Certo) ou E (Errado): (1) Levam astronautas e equipamentos ao espaço; (2) Não possuem freio; (3) São lançados para cima; (4) Podem explodir; (5) A missão Artemis II levou 4 astronautas para caminhar na Lua.',
    choices: [
      { id: 'ecece', label: 'E – C – E – C – E', emoji: '🚀' },
      { id: 'cccee', label: 'C – C – C – E – E', emoji: '🚀' },
      { id: 'cccce', label: 'C – C – C – C – E', emoji: '🏅' },
      { id: 'cecec', label: 'C – E – C – E – C', emoji: '🚀' }
    ],
    answer: 'cccce',
    hint: 'Atenção à 5ª: a Artemis II fez um SOBREVOO ao redor da Lua, sem pousar! As 4 primeiras são certas!',
    curiosity: 'Questão oficial #8 da 29ª OBA (2026)!'
  },
  {
    id: 'o31',
    worldId: 'of_oba_2026',
    title: 'Como Voam os Foguetes?',
    icon: '🔥',
    tag: '29ª OBA • 2026 (Q9)',
    type: 'choice',
    visualSvg: svgCard('#0f172a', '#38bdf8', '#38bdf8', '29ª OBA OFICIAL (2026 • Q9)', '1) Voam sem ar • 2) Artemis II sobrevoou • 3) Gases para trás', '4) Usam querosene como aviões • 5) Levam satélites'),
    prompt: 'Julgue C (Certo) ou E (Errado): (1) Foguetes não precisam de ar para voar; (2) Artemis II sobrevoou a Lua; (3) Foguetes lançam gases para trás para ir para frente; (4) Como os aviões, todos usam querosene de avião com ar; (5) Levam satélites ao espaço.',
    choices: [
      { id: 'cccec', label: 'C – C – C – E – C', emoji: '🏅' },
      { id: 'eccec', label: 'E – C – C – E – C', emoji: '🚀' },
      { id: 'ceeec', label: 'C – E – E – E – C', emoji: '🚀' },
      { id: 'eccce', label: 'E – C – C – C – E', emoji: '🚀' }
    ],
    answer: 'cccec',
    hint: 'Apenas a 4ª frase está errada no gabarito da OBA — as outras quatro são todas verdadeiras!',
    curiosity: 'Questão oficial #9 da 29ª OBA (2026): foguetes funcionam pela 3ª Lei de Newton (ação e reação)!'
  },
  {
    id: 'o32',
    worldId: 'of_oba_2026',
    title: 'Características dos Foguetes',
    icon: '🛰️',
    tag: '29ª OBA • 2026 (Q10)',
    type: 'choice',
    visualSvg: svgCard('#0f172a', '#38bdf8', '#38bdf8', '29ª OBA OFICIAL (2026 • Q10)', '1) Ponta arredondada • 2) Nunca explodiu NASA • 3) Foguete russo', '4) Garrafa PET pode estourar • 5) Mais caros e rápidos'),
    prompt: 'Julgue C ou E: (1) A ponta arredondada diminui a resistência do ar; (2) Nunca explodiu um foguete da NASA; (3) Um foguete russo levou o astronauta brasileiro à ISS; (4) Até foguetes de garrafa PET podem estourar; (5) Foguetes são mais caros e rápidos que aviões.',
    choices: [
      { id: 'eecee', label: 'E – E – C – E – E', emoji: '🛰️' },
      { id: 'ccecc', label: 'C – C – E – C – C', emoji: '🛰️' },
      { id: 'eeccc', label: 'E – E – C – C – C', emoji: '🛰️' },
      { id: 'ceccc', label: 'C – E – C – C – C', emoji: '🏅' }
    ],
    answer: 'ceccc',
    hint: 'Só a 2ª está errada (infelizmente já houve explosões de foguetes da NASA no passado). Todas as outras são C!',
    curiosity: 'Questão oficial #10 da 29ª OBA (2026): Marcos Pontes viajou à Estação Espacial em uma nave russa Soyuz!'
  },

  // =========================================================================
  // 3. OBA OFICIAL (2025 & 2023) — 15 questões oficiais
  // =========================================================================
  {
    id: 'o33',
    worldId: 'of_oba_2025_2023',
    title: 'A Lua Tem Luz Própria?',
    icon: '🌒',
    tag: '28ª OBA • 2025 (Q1)',
    type: 'choice',
    visualSvg: svgCard('#0c4a6e', '#7dd3fc', '#7dd3fc', '28ª OBA OFICIAL (2025 • Q1)', 'Encontre a afirmação que está TODA ERRADA!', 'Sol, Terra e Lua em movimento'),
    prompt: 'A Lua gira em torno da Terra, que gira em torno do Sol. Assinale a afirmação que está TODA ERRADA:',
    choices: [
      { id: 'luz', label: 'A Lua brilha porque tem luz própria, como o Sol.', emoji: '🏅' },
      { id: 'sol', label: 'O Sol é a estrela mais próxima da Terra.', emoji: '☀️' },
      { id: 'lado', label: 'Da Terra só vemos um lado da Lua.', emoji: '🌕' },
      { id: 'astro', label: 'A Lua é o astro mais próximo da Terra.', emoji: '🌙' }
    ],
    answer: 'luz',
    hint: 'A Lua NÃO é uma estrela — ela apenas reflete a luz do Sol como um espelho!',
    curiosity: 'Questão oficial #1 da 28ª OBA (2025)!'
  },
  {
    id: 'o34',
    worldId: 'of_oba_2025_2023',
    title: 'Tamanho Real da Lua e do Sol',
    icon: '☀️',
    tag: '28ª OBA • 2025 (Q2)',
    type: 'choice',
    visualSvg: svgCard('#0c4a6e', '#7dd3fc', '#7dd3fc', '28ª OBA OFICIAL (2025 • Q2)', 'Marque a afirmação que está TODA ERRADA!', 'Dica: no céu parecem do mesmo tamanho, mas e de verdade?'),
    prompt: 'Sobre a Lua, marque a ÚNICA afirmação que está TODA ERRADA:',
    choices: [
      { id: 'crateras', label: 'Na Lua existem muitas crateras e montanhas.', emoji: '🌑' },
      { id: 'ceu', label: 'Como a Lua não tem atmosfera, o céu lá é preto.', emoji: '🌌' },
      { id: 'mar', label: 'A Apolo 11 pousou no "Mar da Tranquilidade", mas lá não tem água.', emoji: '🚀' },
      { id: 'tamanho', label: 'A Lua tem quase o mesmo tamanho real do Sol.', emoji: '🏅' }
    ],
    answer: 'tamanho',
    hint: 'O Sol é cerca de 400 vezes maior que a Lua! Ele só parece do mesmo tamanho porque está 400 vezes mais longe!',
    curiosity: 'Questão oficial #2 da 28ª OBA (2025): essa coincidência de 400× permite os eclipses solares totais!'
  },
  {
    id: 'o35',
    worldId: 'of_oba_2025_2023',
    title: 'O Movimento dos Planetas',
    icon: '🪐',
    tag: '28ª OBA • 2025 (Q3)',
    type: 'choice',
    visualSvg: svgCard('#0c4a6e', '#7dd3fc', '#7dd3fc', '28ª OBA OFICIAL (2025 • Q3)', 'Assinale a alternativa onde está TUDO CERTO!', 'Características do Sistema Solar'),
    prompt: 'Sobre os planetas do Sistema Solar, assinale a ÚNICA alternativa onde está TUDO CERTO:',
    choices: [
      { id: 'lua', label: 'Todos os planetas têm pelo menos uma lua.', emoji: '🌙' },
      { id: '365', label: 'Todos giram ao redor do Sol em 365 dias.', emoji: '📅' },
      { id: 'sentido', label: 'Todos giram ao redor do Sol no mesmo sentido.', emoji: '🏅' },
      { id: 'astronautas', label: 'Todos já foram visitados por astronautas.', emoji: '👨‍🚀' }
    ],
    answer: 'sentido',
    hint: 'Mercúrio e Vênus não têm luas, cada planeta tem um ano diferente e astronautas só foram à Lua!',
    curiosity: 'Questão oficial #3 da 28ª OBA (2025)!'
  },
  {
    id: 'o36',
    worldId: 'of_oba_2025_2023',
    title: 'Astros com Mesmo Nº de Vogais',
    icon: '🔤',
    tag: '28ª OBA • 2025 (Q4)',
    type: 'choice',
    visualSvg: svgCard('#0c4a6e', '#7dd3fc', '#7dd3fc', '28ª OBA OFICIAL (2025 • Q4)', 'Todos os nomes da lista precisam ter', 'exatamente a MESMA quantidade de vogais!'),
    prompt: 'Assinale a alternativa em que TODOS os nomes dos astros têm o MESMO número de vogais:',
    choices: [
      { id: 'a', label: 'Júpiter, Vênus, Saturno, Urano', emoji: '🪐' },
      { id: 'b', label: 'Mercúrio, Vênus, Saturno, Urano', emoji: '🪐' },
      { id: 'c', label: 'Júpiter, Saturno, Urano, Netuno, Plutão', emoji: '🏅' },
      { id: 'd', label: 'Marte, Saturno, Júpiter, Netuno', emoji: '🪐' }
    ],
    answer: 'c',
    hint: 'Conte as vogais de cada palavra: Júpiter (3), Saturno (3), Urano (3), Netuno (3), Plutão (3)!',
    curiosity: 'Questão oficial #4 da 28ª OBA (2025)!'
  },
  {
    id: 'o37',
    worldId: 'of_oba_2025_2023',
    title: 'Onde Foi Marcos Pontes?',
    icon: '🇧🇷',
    tag: '28ª OBA • 2025 (Q5)',
    type: 'choice',
    visualSvg: svgCard('#0c4a6e', '#7dd3fc', '#7dd3fc', '28ª OBA OFICIAL (2025 • Q5)', 'Encontre a ÚNICA frase onde está TUDO ERRADO!', 'Astronomia e Astronáutica'),
    prompt: 'Assinale a ÚNICA alternativa onde está TUDO ERRADO:',
    choices: [
      { id: 'nova', label: 'Quando não vemos a Lua, ela está na fase Nova.', emoji: '🌑' },
      { id: 'marcos', label: 'O astronauta brasileiro Marcos Pontes também esteve na Lua.', emoji: '🏅' },
      { id: 'estacoes', label: 'A Terra tem quatro estações: Verão, Inverno, Outono e Primavera.', emoji: '🌍' },
      { id: 'peso', label: 'Na Lua os astronautas pesam menos do que na Terra.', emoji: '👨‍🚀' }
    ],
    answer: 'marcos',
    hint: 'Marcos Pontes esteve na Estação Espacial Internacional (ISS) em 2006, mas nunca pousou na Lua!',
    curiosity: 'Questão oficial #5 da 28ª OBA (2025)!'
  },
  {
    id: 'o38',
    worldId: 'of_oba_2025_2023',
    title: 'V ou F: Planetas e Lua',
    icon: '🌍',
    tag: '28ª OBA • 2025 (Q6)',
    type: 'choice',
    visualSvg: svgCard('#0c4a6e', '#7dd3fc', '#7dd3fc', '28ª OBA OFICIAL (2025 • Q6)', '1) Sol ilumina todos • 2) Mesmo sentido • 3) 4 maiores gasosos', '4) Perto do Sol = ano menor • 5) Lado oculto nunca iluminado'),
    prompt: 'Julgue V ou F: (1) A luz do Sol chega em todos os planetas; (2) Todos giram no mesmo sentido; (3) Os 4 maiores planetas são gasosos; (4) Quanto mais perto do Sol, menor o ano do planeta; (5) O lado oculto da Lua nunca recebe luz do Sol.',
    choices: [
      { id: 'vvvvf', label: 'V – V – V – V – F', emoji: '🏅' },
      { id: 'ffvvf', label: 'F – F – V – V – F', emoji: '🌍' },
      { id: 'vvffv', label: 'V – V – F – F – V', emoji: '🌍' },
      { id: 'vvfvf', label: 'V – V – F – V – F', emoji: '🌍' }
    ],
    answer: 'vvvvf',
    hint: 'As 4 primeiras são verdadeiras e só a 5ª é falsa!',
    curiosity: 'Questão oficial #6 da 28ª OBA (2025)!'
  },
  {
    id: 'o39',
    worldId: 'of_oba_2025_2023',
    title: 'V ou F: Unidade Astronômica',
    icon: '📏',
    tag: '28ª OBA • 2025 (Q7)',
    type: 'choice',
    visualSvg: svgCard('#0c4a6e', '#7dd3fc', '#7dd3fc', '28ª OBA OFICIAL (2025 • Q7)', '1) Sol gira na Terra • 2) Distância Sol-Terra = UA', '3) Santos Dumont ≠ astronauta • 4) Marcos na ISS • 5) Lua Nova'),
    prompt: 'Julgue V ou F: (1) É o Sol que gira em torno da Terra; (2) A distância Sol–Terra chama-se Unidade Astronômica; (3) Santos Dumont inventou o avião, mas não foi astronauta; (4) Marcos Pontes foi à ISS; (5) Na Lua Nova o lado oculto está todo iluminado.',
    choices: [
      { id: 'fvfvv', label: 'F – V – F – V – V', emoji: '🔭' },
      { id: 'fvvvv', label: 'F – V – V – V – V', emoji: '🏅' },
      { id: 'fvfff', label: 'F – V – F – F – F', emoji: '🔭' },
      { id: 'vfvvv', label: 'V – F – V – V – V', emoji: '🔭' }
    ],
    answer: 'fvvvv',
    hint: 'A 1ª é FALSA (a Terra é que gira em torno do Sol!) e as outras 4 são todas VERDADEIRAS!',
    curiosity: 'Questão oficial #7 da 28ª OBA (2025)!'
  },
  {
    id: 'o40',
    worldId: 'of_oba_2025_2023',
    title: 'Astronáutica: Foguetes a Marte?',
    icon: '🚀',
    tag: '28ª OBA • 2025 (Q8)',
    type: 'choice',
    visualSvg: svgCard('#0c4a6e', '#7dd3fc', '#7dd3fc', '28ª OBA OFICIAL (2025 • Q8)', '1) Veículo de transporte • 2) Sem asas • 3) Mais rápidos', '4) Maior peso é combustível • 5) Levaram 12 pessoas a Marte'),
    prompt: 'Julgue V ou F: (1) Foguete é veículo de transporte; (2) Não precisa de asas como aviões; (3) São os veículos mais rápidos já feitos; (4) A maior parte do peso inicial é combustível; (5) Já levaram 12 pessoas ao planeta Marte.',
    choices: [
      { id: 'vfvvv', label: 'V – F – V – V – V', emoji: '🚀' },
      { id: 'fffvf', label: 'F – F – F – V – F', emoji: '🚀' },
      { id: 'vvvvf', label: 'V – V – V – V – F', emoji: '🏅' },
      { id: 'vvfvf', label: 'V – V – F – V – F', emoji: '🚀' }
    ],
    answer: 'vvvvf',
    hint: 'Nenhum ser humano pisou em Marte ainda (os 12 astronautas foram à Lua!). Logo só a 5ª é Falsa!',
    curiosity: 'Questão oficial #8 da 28ª OBA (2025)!'
  },
  {
    id: 'o41',
    worldId: 'of_oba_2025_2023',
    title: 'Combustível dos Foguetes',
    icon: '🛰️',
    tag: '28ª OBA • 2025 (Q9)',
    type: 'choice',
    visualSvg: svgCard('#0c4a6e', '#7dd3fc', '#7dd3fc', '28ª OBA OFICIAL (2025 • Q9)', '1) Só foguetes levam satélites • 2) Só foguetes levam telescópios', '3) Gases p/ trás • 4) Usam gasolina • 5) Sem asas'),
    prompt: 'Julgue V ou F: (1) Somente foguetes levam satélites ao espaço; (2) Somente foguetes levam telescópios ao espaço; (3) Lançam gases para trás para ir para frente; (4) Usam gasolina como carros; (5) Não precisam de asas.',
    choices: [
      { id: 'vvvfv', label: 'V – V – V – F – V', emoji: '🏅' },
      { id: 'ffvfv', label: 'F – F – V – F – V', emoji: '🛰️' },
      { id: 'vvfvf', label: 'V – V – F – V – F', emoji: '🛰️' },
      { id: 'vvffv', label: 'V – V – F – F – V', emoji: '🛰️' }
    ],
    answer: 'vvvfv',
    hint: 'Foguetes NÃO usam gasolina comum de carro! Só a 4ª é Falsa!',
    curiosity: 'Questão oficial #9 da 28ª OBA (2025)!'
  },
  {
    id: 'o42',
    worldId: 'of_oba_2025_2023',
    title: 'Curiosidades de Foguetes',
    icon: '🔥',
    tag: '28ª OBA • 2025 (Q10)',
    type: 'choice',
    visualSvg: svgCard('#0c4a6e', '#7dd3fc', '#7dd3fc', '28ª OBA OFICIAL (2025 • Q10)', '1) Poucos países fazem • 2) Nunca explodiram • 3) 12 na Lua', '4) Só foguetes vão a Marte • 5) Mais caros que aviões'),
    prompt: 'Julgue V ou F: (1) Poucos países constroem foguetes; (2) Foguetes nunca explodiram; (3) Levaram 12 homens à Lua; (4) Só foguetes podem levar humanos a Marte; (5) São mais caros que aviões, carros e trens.',
    choices: [
      { id: 'vffff', label: 'V – F – F – F – F', emoji: '🚀' },
      { id: 'vffvv', label: 'V – F – F – V – V', emoji: '🚀' },
      { id: 'fvvvv', label: 'F – V – V – V – V', emoji: '🚀' },
      { id: 'vfvvv', label: 'V – F – V – V – V', emoji: '🏅' }
    ],
    answer: 'vfvvv',
    hint: 'Foguetes já explodiram em testes e missões, então a 2ª é Falsa e todas as outras são Verdadeiras!',
    curiosity: 'Questão oficial #10 da 28ª OBA (2025)!'
  },
  {
    id: 'o43',
    worldId: 'of_oba_2025_2023',
    title: 'Satélite Natural da Terra',
    icon: '🌙',
    tag: '26ª OBA • 2023 (Q1)',
    type: 'choice',
    visualSvg: svgCard('#0c4a6e', '#7dd3fc', '#7dd3fc', '26ª OBA OFICIAL (2023 • Q1)', 'Assinale a alternativa onde está TUDO CERTO!', 'Astronomia básica'),
    prompt: 'Mostre que você manda bem em Astronomia! Assinale a alternativa onde está TUDO CERTO:',
    choices: [
      { id: 'a', label: 'A Lua brilha mais do que o Sol e é maior que o Sol.', emoji: '☀️' },
      { id: 'b', label: 'A Lua é satélite artificial da Terra e foi visitada por astronautas.', emoji: '🛰️' },
      { id: 'c', label: 'A Lua é satélite natural da Terra e já foi visitada por astronautas.', emoji: '🏅' },
      { id: 'd', label: 'Marte é vermelho e já foi visitado por astronautas.', emoji: '🔴' }
    ],
    answer: 'c',
    hint: 'Satélites artificiais são feitos por humanos; a Lua existe na natureza (satélite natural)!',
    curiosity: 'Questão oficial #1 da 26ª OBA (2023)!'
  },
  {
    id: 'o44',
    worldId: 'of_oba_2025_2023',
    title: 'Crateras e Montanhas',
    icon: '⛰️',
    tag: '26ª OBA • 2023 (Q2)',
    type: 'choice',
    visualSvg: svgCard('#0c4a6e', '#7dd3fc', '#7dd3fc', '26ª OBA OFICIAL (2023 • Q2)', 'Assinale a alternativa onde está TUDO CERTO!', 'Lua, Marte e Mercúrio'),
    prompt: 'Assinale a alternativa em que TUDO está correto sobre os astros rochosos:',
    choices: [
      { id: 'a', label: 'Mercúrio tem 1 lua, Vênus tem 2 luas e Marte tem 3 luas.', emoji: '🌙' },
      { id: 'b', label: 'A Lua, Marte e Mercúrio têm montanhas e oceanos.', emoji: '🌊' },
      { id: 'd', label: 'A Lua, Marte e Mercúrio têm crateras e montanhas.', emoji: '🏅' },
      { id: 'e', label: 'A Terra é maior que Mercúrio e Mercúrio é maior que Marte.', emoji: '🪐' }
    ],
    answer: 'd',
    hint: 'Mercúrio e Vênus não têm luas, não há oceanos na Lua nem em Mercúrio, e Marte é maior que Mercúrio!',
    curiosity: 'Questão oficial #2 da 26ª OBA (2023): Marte tem o Monte Olimpo, o maior vulcão do Sistema Solar!'
  },
  {
    id: 'o45',
    worldId: 'of_oba_2025_2023',
    title: 'Ordem de Tamanho dos Astros',
    icon: '🌍',
    tag: '26ª OBA • 2023 (Q3)',
    type: 'choice',
    visualSvg: svgCard('#0c4a6e', '#7dd3fc', '#7dd3fc', '26ª OBA OFICIAL (2023 • Q3)', 'Compare Terra, Mercúrio e Lua!', 'Assinale a única frase correta'),
    prompt: 'Assinale a ÚNICA alternativa onde está TUDO CERTO:',
    choices: [
      { id: 'a', label: 'A Terra é maior do que Mercúrio e Mercúrio é maior do que a Lua.', emoji: '🏅' },
      { id: 'b', label: 'A Terra, Marte, a Lua e Mercúrio todos têm atmosfera densa.', emoji: '💨' },
      { id: 'd', label: 'Mercúrio é mais quente do que Vênus.', emoji: '🔥' },
      { id: 'e', label: 'Vênus, Marte e a Terra não têm atmosfera.', emoji: '🌍' }
    ],
    answer: 'a',
    hint: 'A Terra é bem maior que Mercúrio, e Mercúrio ainda é maior do que a nossa Lua!',
    curiosity: 'Questão oficial #3 da 26ª OBA (2023): Vênus é mais quente que Mercúrio por causa do seu forte efeito estufa!'
  },
  {
    id: 'o46',
    worldId: 'of_oba_2025_2023',
    title: 'O Planeta Mais Quente e Brilhante',
    icon: '✨',
    tag: '26ª OBA • 2023 (Q5)',
    type: 'choice',
    visualSvg: svgCard('#0c4a6e', '#7dd3fc', '#7dd3fc', '26ª OBA OFICIAL (2023 • Q5)', 'Entre a Terra e o Sol • Sem nenhuma lua', 'O mais quente e o mais brilhante do céu!'),
    prompt: 'Imagine o Gustavo viajando de foguete entre a Terra e o Sol! Ele passou pertinho de um planeta que não tinha nenhuma lua, era o mais quente e o mais brilhante de todos. Qual é esse planeta?',
    choices: [
      { id: 'mercurio', label: 'Mercúrio', emoji: '⚪' },
      { id: 'venus', label: 'Vênus', emoji: '🏅' },
      { id: 'marte', label: 'Marte', emoji: '🔴' },
      { id: 'jupiter', label: 'Júpiter', emoji: '🪐' }
    ],
    answer: 'venus',
    hint: 'Ele também é chamado popularmente de "Estrela d\'Alva" porque brilha muito no céu!',
    curiosity: 'Questão oficial #5 da 26ª OBA (2023): apesar de Mercúrio ficar mais perto do Sol, Vênus é mais quente!'
  },
  {
    id: 'o47',
    worldId: 'of_oba_2025_2023',
    title: 'Verdadeiro ou Falso Sobre Marte',
    icon: '🔴',
    tag: '26ª OBA • 2023 (Q7)',
    type: 'choice',
    visualSvg: svgCard('#0c4a6e', '#7dd3fc', '#7dd3fc', '26ª OBA OFICIAL (2023 • Q7)', '1) Ano maior que a Terra • 2) 2 luas pequenas • 3) Dia e ano mais longos', '4) Ano = 687 dias • 5) Já caminharam 3 astronautas lá'),
    prompt: 'Sobre Marte, julgue V ou F: (1) Leva mais tempo que a Terra para dar a volta no Sol; (2) Tem duas luas pequenas; (3) O dia e o ano são mais longos que os da Terra; (4) O ano dura 687 dias; (5) Já caminharam astronautas em Marte.',
    choices: [
      { id: 'vvvvf', label: 'V – V – V – V – F', emoji: '🏅' },
      { id: 'vvfvf', label: 'V – V – F – V – F', emoji: '🔴' },
      { id: 'ffvvf', label: 'F – F – V – V – F', emoji: '🔴' },
      { id: 'vvffv', label: 'V – V – F – F – V', emoji: '🔴' }
    ],
    answer: 'vvvvf',
    hint: 'Só robôs (rovers) exploraram Marte até hoje — nenhum humano pisou lá! As 4 primeiras são Verdadeiras!',
    curiosity: 'Questão oficial #7 da 26ª OBA (2023): as duas pequenas luas de Marte se chamam Fobos e Deimos!'
  },

  // =========================================================================
  // 4. OBICT OFICIAL 2026 (4ª Fase — Nível Desafio Pro!) — 9 questões
  // =========================================================================
  {
    id: 'o48',
    worldId: 'of_obict_2026',
    title: 'Bateria do Rover Espacial',
    icon: '🔋',
    tag: 'OBICT • 2026 (Q1)',
    type: 'choice',
    visualSvg: svgCard('#1e1b4b', '#a78bfa', '#c4b5fd', 'OBICT OFICIAL (2026 • Q1)', 'Bateria: 900 Wh | Instrumentos: 120 Wh | Reserva: 180 Wh', 'Consumo de movimento: 60 Wh por km'),
    prompt: 'O rover espacial do Gustavo tem bateria de 900 Wh. Os instrumentos gastam 120 Wh e a segurança exige terminar com pelo menos 180 Wh de reserva. Andar gasta 60 Wh por km. Qual a maior distância que ele pode percorrer?',
    choices: [
      { id: '9', label: '9 km', emoji: '🔋' },
      { id: '10', label: '10 km', emoji: '🏅' },
      { id: '11', label: '11 km', emoji: '🔋' },
      { id: '12', label: '12 km', emoji: '🔋' }
    ],
    answer: '10',
    hint: 'Tire instrumentos e reserva: 900 − 120 − 180 = 600 Wh livres para andar. Agora divida 600 por 60!',
    curiosity: 'Questão oficial #1 da OBICT 2026 (4ª Fase)!'
  },
  {
    id: 'o49',
    worldId: 'of_obict_2026',
    title: 'O Elemento dos Computadores',
    icon: '💻',
    tag: 'OBICT • 2026 (Q4)',
    type: 'choice',
    visualSvg: svgCard('#1e1b4b', '#a78bfa', '#c4b5fd', 'OBICT OFICIAL (2026 • Q4)', '2º mais abundante da crosta terrestre • Vidro e chips!', 'Semicondutor essencial nos celulares e PCs do Roblox!'),
    prompt: 'Qual elemento químico é o segundo mais abundante da crosta terrestre (atrás do oxigênio), está presente no vidro e na areia, e é a base dos chips eletrônicos de celulares e computadores?',
    choices: [
      { id: 'carbono', label: 'Carbono', emoji: '🪨' },
      { id: 'silicio', label: 'Silício', emoji: '🏅' },
      { id: 'potassio', label: 'Potássio', emoji: '🍌' },
      { id: 'sodio', label: 'Sódio', emoji: '🧂' }
    ],
    answer: 'silicio',
    hint: 'É por causa dele que o famoso polo de tecnologia dos EUA se chama "Vale do..."!',
    curiosity: 'Questão oficial #4 da OBICT 2026: quase todos os microchips do mundo são feitos de silício!'
  },
  {
    id: 'o50',
    worldId: 'of_obict_2026',
    title: 'Bateria com Teto de 600 Wh',
    icon: '⚡',
    tag: 'OBICT • 2026 (Q5)',
    type: 'choice',
    visualSvg: svgCard('#1e1b4b', '#a78bfa', '#c4b5fd', 'OBICT OFICIAL (2026 • Q5)', 'Início: 350 Wh (Máx: 600 Wh)', 'Mudanças: +200 → −150 → +350 → −300'),
    prompt: 'Uma bateria começa com 350 Wh e capacidade MÁXIMA de 600 Wh (o que passa de 600 é desperdiçado na hora). Em 4 horários ela varia: +200, −150, +350 e −300. Qual a energia final armazenada?',
    choices: [
      { id: '200', label: '200 Wh', emoji: '⚡' },
      { id: '300', label: '300 Wh', emoji: '🏅' },
      { id: '350', label: '350 Wh', emoji: '⚡' },
      { id: '450', label: '450 Wh', emoji: '⚡' }
    ],
    answer: '300',
    hint: 'Passo a passo: 350 + 200 = 550; 550 − 150 = 400; 400 + 350 = 750, mas TRAVA no máximo 600! Depois 600 − 300 = ?',
    curiosity: 'Questão oficial #5 da OBICT 2026: ignorar o limite máximo de 600 Wh levaria à pegadinha de 450 Wh!'
  },
  {
    id: 'o51',
    worldId: 'of_obict_2026',
    title: 'Ritmo de Corrida na Esteira',
    icon: '🏃',
    tag: 'OBICT • 2026 (Q6)',
    type: 'choice',
    visualSvg: svgCard('#1e1b4b', '#a78bfa', '#c4b5fd', 'OBICT OFICIAL (2026 • Q6)', 'Pace = 4 minutos por quilômetro', 'Quantos km ele corre em 1 hora (60 min)?'),
    prompt: 'O papai Sabino corre com um ritmo ("pace") de 4 minutos para cada 1 km. Se ele treinar na esteira nesse mesmo ritmo, qual velocidade em km/h ele deve marcar?',
    choices: [
      { id: '10', label: '10 km/h', emoji: '🏃' },
      { id: '12', label: '12 km/h', emoji: '🏃' },
      { id: '15', label: '15 km/h', emoji: '🏅' },
      { id: '20', label: '20 km/h', emoji: '🏃' }
    ],
    answer: '15',
    hint: 'Uma hora tem 60 minutos! Quantas vezes 4 minutos cabem em 60 minutos? Faça 60 ÷ 4!',
    curiosity: 'Questão oficial #6 da OBICT 2026!'
  },
  {
    id: 'o52',
    worldId: 'of_obict_2026',
    title: 'Pilha de Copos Encaixados',
    icon: '🥤',
    tag: 'OBICT • 2026 (Q7)',
    type: 'choice',
    visualSvg: svgCard('#1e1b4b', '#a78bfa', '#c4b5fd', 'OBICT OFICIAL (2026 • Q7)', '2 copos encaixados = 19 cm  |  5 copos encaixados = 34 cm', 'Qual é a altura de 1 único copo?'),
    prompt: 'O Gustavo empilhou copos iguais um dentro do outro: 2 copos empilhados medem 19 cm, e 5 copos empilhados medem 34 cm. Qual é a altura de 1 único copo?',
    choices: [
      { id: '13', label: '13 cm', emoji: '🥤' },
      { id: '14', label: '14 cm', emoji: '🏅' },
      { id: '15', label: '15 cm', emoji: '🥤' },
      { id: '16', label: '16 cm', emoji: '🥤' }
    ],
    answer: '14',
    hint: 'De 2 para 5 copos entraram 3 bordas extras e cresceu 34 − 19 = 15 cm! Então cada borda extra mede 5 cm. Tire 1 borda de 19 cm: 19 − 5!',
    curiosity: 'Questão oficial #7 da OBICT 2026 — mesma ideia genial do trem de vagões!'
  },
  {
    id: 'o53',
    worldId: 'of_obict_2026',
    title: 'Os Três Quadrados Colados',
    icon: '📐',
    tag: 'OBICT • 2026 (Q10)',
    type: 'choice',
    visualSvg: svgCard('#1e1b4b', '#a78bfa', '#c4b5fd', 'OBICT OFICIAL (2026 • Q10)', 'Base total = 25 • Lado esq = x−3 • Meio = x • Dir = x−8', 'Qual é a SOMA DAS ÁREAS dos 3 quadrados?'),
    prompt: 'Três quadrados estão lado a lado formando uma base total de 25 cm. O da esquerda tem lado 3 cm menor que o do meio, e o da direita tem lado 8 cm menor que o do meio. Qual é a soma das ÁREAS dos 3 quadrados?',
    choices: [
      { id: '225', label: '225', emoji: '📐' },
      { id: '229', label: '229', emoji: '📐' },
      { id: '241', label: '241', emoji: '🏅' },
      { id: '250', label: '250', emoji: '📐' }
    ],
    answer: '241',
    hint: '(x−3) + x + (x−8) = 25 → 3x = 36 → x = 12! Então os lados são 9, 12 e 4. Some as áreas: 9×9 (81) + 12×12 (144) + 4×4 (16)!',
    curiosity: 'Questão oficial #10 da OBICT 2026 — desafio nível avançado!'
  },
  {
    id: 'o54',
    worldId: 'of_obict_2026',
    title: 'A Missão das Hemácias',
    icon: '🩸',
    tag: 'OBICT • 2026 (Q12)',
    type: 'choice',
    visualSvg: svgCard('#1e1b4b', '#a78bfa', '#c4b5fd', 'OBICT OFICIAL (2026 • Q12)', 'Ciências do Corpo Humano', 'Qual é a principal função dos glóbulos vermelhos?'),
    prompt: 'O sangue humano tem plasma, hemácias (glóbulos vermelhos), leucócitos e plaquetas. Qual é a principal função das HEMÁCIAS no nosso corpo?',
    choices: [
      { id: 'virus', label: 'Defender o corpo contra vírus e bactérias', emoji: '🛡️' },
      { id: 'insulina', label: 'Produzir insulina', emoji: '🧪' },
      { id: 'temperatura', label: 'Apenas regular a temperatura', emoji: '🌡️' },
      { id: 'oxigenio', label: 'Transportar oxigênio dos pulmões para o corpo', emoji: '🏅' }
    ],
    answer: 'oxigenio',
    hint: 'Quando o Gustavo corre no futebol, o coração bate mais rápido para levar mais oxigênio aos músculos através delas!',
    curiosity: 'Questão oficial #12 da OBICT 2026: os leucócitos defendem o corpo, e as hemácias transportam oxigênio!'
  },
  {
    id: 'o55',
    worldId: 'of_obict_2026',
    title: 'As Duas Balanças da OBICT',
    icon: '⚖️',
    tag: 'OBICT • 2026 (Q13)',
    type: 'choice',
    visualSvg: svgCard('#1e1b4b', '#a78bfa', '#c4b5fd', 'OBICT OFICIAL (2026 • Q13)', 'Balança 1: 🔺 = ⚪ + 🟦   |   Balança 2: ⚪⚪ = 🔺 + 🟦', 'Quantos triângulos 🔺 equilibram 3 círculos ⚪⚪⚪?'),
    prompt: 'Na 1ª balança, 1 triângulo equilibra 1 círculo e 1 quadrado. Na 2ª balança, 2 círculos equilibram 1 triângulo e 1 quadrado. Quantos triângulos equilibram 3 círculos?',
    choices: [
      { id: '1.5', label: '1,5 triângulo', emoji: '⚖️' },
      { id: '2', label: '2 triângulos', emoji: '🏅' },
      { id: '3', label: '3 triângulos', emoji: '⚖️' },
      { id: '4', label: '4 triângulos', emoji: '⚖️' }
    ],
    answer: '2',
    hint: 'Troque 🔺 por ⚪+🟦 na 2ª balança: ⚪⚪ = ⚪+🟦+🟦 → 1 círculo = 2 quadrados! Então 🔺 = 1,5 círculo, e 2 triângulos = 3 círculos!',
    curiosity: 'Questão oficial #13 da OBICT 2026!'
  },
  {
    id: 'o56',
    worldId: 'of_obict_2026',
    title: 'Rotas do Robô na Malha 4×3',
    icon: '🤖',
    tag: 'OBICT • 2026 (Q14)',
    type: 'choice',
    visualSvg: svgCard('#1e1b4b', '#a78bfa', '#c4b5fd', 'OBICT OFICIAL (2026 • Q14)', 'Malha 4 colunas × 3 linhas (só direita ou cima)', 'Ponto (2 dir, 1 cima) proibido por um ninho!'),
    prompt: 'O Robô Bit vai do canto inferior esquerdo ao canto superior direito de uma malha de 4 colunas por 3 linhas, andando só para a direita ou para cima (7 passos). A posição (2 à direita, 1 acima) tem um ninho protegido e é proibida. Quantas rotas mínimas diferentes restam?',
    choices: [
      { id: '10', label: '10 rotas', emoji: '🤖' },
      { id: '15', label: '15 rotas', emoji: '🤖' },
      { id: '17', label: '17 rotas', emoji: '🏅' },
      { id: '21', label: '21 rotas', emoji: '🤖' }
    ],
    answer: '17',
    hint: 'Sem obstáculo existem 35 rotas (C(7,3) = 35). Passando pelo ponto proibido há 3 × 6 = 18 rotas! Faça 35 − 18!',
    curiosity: 'Questão oficial #14 da OBICT 2026 — combinatória de caminhos em grade!'
  }
];
