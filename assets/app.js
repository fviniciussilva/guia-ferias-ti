/* =========================================================================
   FÉRIAS TI — BASE REAL (v2.0 Cyber & Gamificada)
   Engine 100% JS Puro (sem frameworks externos)
   ========================================================================= */

const STORAGE_KEY = 'ferias_ti_progress_v1';

const LESSON_GROUPS = {
  redes: ['redes-1', 'redes-2', 'redes-3', 'redes-4'],
  sql: ['sql-1', 'sql-2', 'sql-3', 'sql-4', 'sql-5'],
  python: ['py-1', 'py-2', 'py-3', 'py-4', 'py-5', 'py-6', 'py-7', 'py-8', 'py-9']
};
const ALL_LESSONS = [...LESSON_GROUPS.redes, ...LESSON_GROUPS.sql, ...LESSON_GROUPS.python];

const LESSON_XP = {
  'redes-1': 30, 'redes-2': 30, 'redes-3': 30, 'redes-4': 40,
  'sql-1': 30, 'sql-2': 30, 'sql-3': 30, 'sql-4': 30, 'sql-5': 50,
  'py-1': 30, 'py-2': 30, 'py-3': 30, 'py-4': 30, 'py-5': 30,
  'py-6': 40, 'py-7': 60, 'py-8': 60, 'py-9': 60
};

const RANKS = [
  { level: 1, minXp: 0,    name: 'Recruta de TI' },
  { level: 2, minXp: 150,  name: 'Técnico Suporte N1' },
  { level: 3, minXp: 400,  name: 'Caçador de Logs' },
  { level: 4, minXp: 750,  name: 'Analista de Redes & Dados' },
  { level: 5, minXp: 1150, name: 'Operador SOC Jr / Dev Python' }
];

const ROADMAP_DAYS = [
  { day: 1,  tag: 'Redes',   tab: 'redes',    title: 'Mapa Vivo de Rede + Os 3 Personagens', desc: 'Brinque com o Diagrama Vivo (quebre DHCP, Gateway e DNS) e leia a Aula 1.1.' },
  { day: 2,  tag: 'Redes',   tab: 'redes',    title: 'DNS, DHCP + Mini-Jogo Plantão N1', desc: 'Leia Aula 1.2 e zere o Mini-Jogo "Plantão N1" até acertar 8/8 sem hesitar.' },
  { day: 3,  tag: 'Redes',   tab: 'redes',    title: 'Cabo vs Wi-Fi + Simulador CMD + Quiz N1', desc: 'Leia Aula 1.3, investigue os 3 cenários no terminal da Prática 1.4 e faça o Quiz.' },
  { day: 4,  tag: 'SQL',     tab: 'sql',      title: 'Tabelas (PK/FK), SELECT e WHERE básico', desc: 'Leia Aulas 2.1 e 2.2 e resolva os Desafios 1, 2 e 3 no Laboratório SQL.' },
  { day: 5,  tag: 'SQL',     tab: 'sql',      title: 'Filtros compostos: AND, OR, >= e LIKE', desc: 'Resolva os Desafios 4 e 5 no Laboratório SQL.' },
  { day: 6,  tag: 'SQL',     tab: 'sql',      title: 'ORDER BY, LIMIT e DISTINCT', desc: 'Leia Aula 2.3 e resolva o Desafio 6 no Laboratório SQL.' },
  { day: 7,  tag: 'SQL',     tab: 'sql',      title: 'INNER JOIN na mão (sem medo!)', desc: 'Leia Aula 2.4 e resolva os Desafios 7 e 8 no Laboratório SQL.' },
  { day: 8,  tag: 'SQL',     tab: 'sql',      title: 'INNER JOIN triplo + COUNT e GROUP BY', desc: 'Resolva os Desafios 9 e 10 no Laboratório SQL.' },
  { day: 9,  tag: 'SOC SQL', tab: 'sql',      title: '🕵️ Missões SOC no SQL (Desafios 11 e 12)', desc: 'Investigue a tabela logs_acesso e encontre qual IP fez ataque Brute Force!' },
  { day: 10, tag: 'Python',  tab: 'python',   title: 'Variáveis, Tipos, input() e f-strings', desc: 'Leia Aula 3.1, faça o teste de mesa e resolva 01_variaveis_e_input.py no VS Code.' },
  { day: 11, tag: 'Python',  tab: 'python',   title: 'Condicionais + Triagem de Rede N1', desc: 'Leia Aula 3.2 e resolva 02_condicionais.py no VS Code.' },
  { day: 12, tag: 'Python',  tab: 'python',   title: 'Laços Parte 1: for, range() e acumuladores', desc: 'Leia Aula 3.3 e resolva os exercícios 1 e 2 de 03_loops.py.' },
  { day: 13, tag: 'Python',  tab: 'python',   title: 'Laços Parte 2: while, break e bloqueio de login', desc: 'Complete o exercício 3 de 03_loops.py e faça o quiz da aula.' },
  { day: 14, tag: 'Python',  tab: 'python',   title: 'Listas Parte 1: índices, len() e append()', desc: 'Leia Aula 3.4 e resolva o exercício 1 de 04_listas.py.' },
  { day: 15, tag: 'Python',  tab: 'python',   title: 'Listas Parte 2: maior/média na mão e filtro de IPs', desc: 'Resolva os exercícios 2 e 3 de 04_listas.py sem usar max().' },
  { day: 16, tag: 'Python',  tab: 'python',   title: 'Dicionários e Contador de Frequência', desc: 'Leia Aula 3.5 e resolva 05_dicionarios.py no VS Code.' },
  { day: 17, tag: 'Python',  tab: 'python',   title: 'Funções Parte 1: def, parâmetros e return', desc: 'Leia Aula 3.6 e resolva o exercício 1 de 06_funcoes.py.' },
  { day: 18, tag: 'Python',  tab: 'python',   title: 'Funções Parte 2: funções com listas e dicts', desc: 'Resolva os exercícios 2 e 3 de 06_funcoes.py e faça o quiz.' },
  { day: 19, tag: 'Projeto', tab: 'python',   title: 'Mini HelpDesk N1 — Parte 1 (Menu, Abrir, Listar)', desc: 'Comece 07_projeto_helpdesk.py no VS Code.' },
  { day: 20, tag: 'Projeto', tab: 'python',   title: 'Mini HelpDesk N1 — Parte 2 (Buscar e Fechar)', desc: 'Implemente buscar_por_cliente e fechar_chamado.' },
  { day: 21, tag: 'Projeto', tab: 'python',   title: 'Mini HelpDesk N1 — Parte 3 (Estatísticas)', desc: 'Termine mostrar_estatisticas e faça commit no GitHub.' },
  { day: 22, tag: 'Cyber',   tab: 'python',   title: '🕵️ Script SOC: Analisador de Logs Brute Force', desc: 'Leia Aula 3.8 e resolva 08_analise_logs_soc.py lendo acessos.log!' },
  { day: 23, tag: 'Cyber',   tab: 'python',   title: '🔌 Script Redes: DNS + Checador Ético de Portas', desc: 'Leia Aula 3.9 e resolva 09_scanner_etico_socket.py testando 127.0.0.1!' },
  { day: 24, tag: 'Final',   tab: 'simulado', title: '🎯 Simulado Geral + Push Final + TryHackMe', desc: 'Faça o Simulado de 12 questões, suba tudo pro GitHub e comece o TryHackMe!' }
];

/* =========================================================================
   DIAGRAMA VIVO DE REDE (SVG ANIMADO)
   ========================================================================= */
const NET_VISUAL_MODES = {
  ok: {
    fault: false,
    pcIp: '192.168.1.25', pcSub: 'IP válido na LAN', pcColor: '#34d399',
    dhcpColor: '#34d399', dhcpSub: 'Entregou IP + Gateway',
    gwColor: '#34d399', gwSub: 'Portão da rua OK',
    wanColor: '#34d399', wanSub: 'Link operadora OK',
    dnsColor: '#34d399', dnsSub: 'google.com → 142.250...',
    siteColor: '#34d399', siteSub: 'ABRE!',
    lines: { dhcp: '#34d399', gw: '#34d399', wan: '#34d399', dns: '#34d399', site: '#34d399' },
    pathX: [185, 735],
    faultPos: null,
    explain: '<strong>🟢 Tudo funcionando!</strong> O Recepcionista (DHCP) entregou um IP válido (<code>192.168.1.25</code>), o pacote passou pelo Portão (Gateway), saiu para a internet (<code>8.8.8.8</code>), consultou a Agenda (DNS) e abriu o site!',
    tests: 'ipconfig        -> 192.168.1.25 ✅\nping 192.168.1.1 -> Resposta 1ms ✅\nping 8.8.8.8     -> Resposta 14ms ✅\nping google.com  -> Resposta 16ms ✅'
  },
  dhcp: {
    fault: true,
    pcIp: '169.254.88.19', pcSub: '⚠️ APIPA (sem DHCP!)', pcColor: '#fb7185',
    dhcpColor: '#fb7185', dhcpSub: '❌ NÃO RESPONDEU!',
    gwColor: '#475569', gwSub: 'Sem rota definida',
    wanColor: '#475569', wanSub: 'Inalcançável',
    dnsColor: '#475569', dnsSub: 'Inalcançável',
    siteColor: '#475569', siteSub: 'OFFLINE',
    lines: { dhcp: '#fb7185', gw: '#475569', wan: '#475569', dns: '#475569', site: '#475569' },
    pathX: [185, 225],
    faultPos: { x: 115, y: 138, text: '❌ DHCP FALHOU (169.254)' },
    explain: '<strong>🔴 Falha no DHCP (Recepcionista sumiu!):</strong> O PC pediu um IP automático e ninguém respondeu. O Windows inventou o IP provisório <code>169.254.88.19</code> (APIPA) e ficou <strong>sem Gateway</strong>. O pacote nem sai da máquina!',
    tests: 'ipconfig        -> 169.254.88.19 ❌\nGateway Padrão  -> (em branco) ❌\nping 192.168.1.1 -> Falha geral ❌\nping 8.8.8.8     -> Falha geral ❌'
  },
  gw: {
    fault: true,
    pcIp: '192.168.1.25', pcSub: 'IP válido na LAN', pcColor: '#34d399',
    dhcpColor: '#34d399', dhcpSub: 'IP OK (estático/antigo)',
    gwColor: '#fb7185', gwSub: '❌ ROTEADOR FORA!',
    wanColor: '#475569', wanSub: 'Bloqueado no portão',
    dnsColor: '#475569', dnsSub: 'Inalcançável',
    siteColor: '#475569', siteSub: 'OFFLINE',
    lines: { dhcp: '#34d399', gw: '#fb7185', wan: '#475569', dns: '#475569', site: '#475569' },
    pathX: [185, 285],
    faultPos: { x: 362, y: 114, text: '❌ TRAVOU NO GATEWAY' },
    explain: '<strong>🔴 Falha no Gateway (Portão da Rua trancado!):</strong> Seu PC até tem IP <code>192.168.1.25</code>, mas o roteador <code>192.168.1.1</code> não responde (cabo solto, switch desligado ou roteador travado). Nada sai para fora.',
    tests: 'ipconfig        -> 192.168.1.25 ✅\nping 192.168.1.1 -> Esgotado tempo ❌\nping 8.8.8.8     -> Esgotado tempo ❌\nping google.com  -> Falhou ❌'
  },
  wan: {
    fault: true,
    pcIp: '192.168.1.25', pcSub: 'IP válido na LAN', pcColor: '#34d399',
    dhcpColor: '#34d399', dhcpSub: 'Entregou IP + Gateway',
    gwColor: '#34d399', gwSub: 'Portão da rua OK',
    wanColor: '#fb7185', wanSub: '❌ FIBRA / OPERADORA CAIU!',
    dnsColor: '#475569', dnsSub: 'Inalcançável',
    siteColor: '#475569', siteSub: 'OFFLINE',
    lines: { dhcp: '#34d399', gw: '#34d399', wan: '#fb7185', dns: '#475569', site: '#475569' },
    pathX: [185, 535],
    faultPos: { x: 612, y: 114, text: '❌ LINK OPERADORA CAIU' },
    explain: '<strong>🔴 Falha na Operadora (WAN caiu!):</strong> Sua rede interna está perfeita (o Gateway <code>192.168.1.1</code> responde ✅), mas depois do roteador o sinal da operadora caiu — nem o IP <code>8.8.8.8</code> responde ❌.',
    tests: 'ipconfig        -> 192.168.1.25 ✅\nping 192.168.1.1 -> Resposta 1ms ✅\nping 8.8.8.8     -> Esgotado tempo ❌\nping google.com  -> Falhou ❌'
  },
  dns: {
    fault: true,
    pcIp: '192.168.1.25', pcSub: 'IP válido na LAN', pcColor: '#34d399',
    dhcpColor: '#34d399', dhcpSub: 'Entregou IP + Gateway',
    gwColor: '#34d399', gwSub: 'Portão da rua OK',
    wanColor: '#34d399', wanSub: 'Internet por IP OK!',
    dnsColor: '#fb7185', dnsSub: '❌ AGENDA QUEBROU!',
    siteColor: '#fb7185', siteSub: 'NÃO ABRE',
    lines: { dhcp: '#34d399', gw: '#34d399', wan: '#34d399', dns: '#fb7185', site: '#fb7185' },
    pathX: [185, 612],
    faultPos: { x: 612, y: 138, text: '❌ DNS FALHOU (SEM NOME)' },
    explain: '<strong>🔴 Falha de DNS (Agenda de Contatos quebrou!):</strong> Olha o detalhe mais cobrado em entrevista: o Gateway responde ✅ e <code>ping 8.8.8.8</code> funciona ✅ (internet por número está viva!), mas procurar pelo <strong>nome</strong> <code>google.com</code> falha ❌!',
    tests: 'ipconfig        -> 192.168.1.25 ✅\nping 192.168.1.1 -> Resposta 1ms ✅\nping 8.8.8.8     -> Resposta 14ms ✅\nping google.com  -> Host não encontrado ❌'
  }
};

let currentNetVisual = 'ok';
let packetAnimFrame = null;
let packetT = 0;

function setNetVisual(mode) {
  currentNetVisual = mode;
  const cfg = NET_VISUAL_MODES[mode];
  document.querySelectorAll('.net-mode-btn').forEach(b => b.classList.remove('active', 'fault'));
  const btn = document.getElementById('netmode-' + mode);
  if (btn) {
    btn.classList.add('active');
    if (cfg.fault) btn.classList.add('fault');
  }

  const setStroke = (id, col) => { const el = document.getElementById(id); if (el) el.setAttribute('stroke', col); };
  const setText = (id, txt, col) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = txt;
    if (col) el.setAttribute('fill', col);
  };

  setStroke('node-pc', cfg.pcColor);
  setStroke('node-dhcp', cfg.dhcpColor);
  setStroke('node-gw', cfg.gwColor);
  setStroke('node-wan', cfg.wanColor);
  setStroke('node-dns', cfg.dnsColor);
  setStroke('node-site', cfg.siteColor);

  setStroke('line-pc-dhcp', cfg.lines.dhcp);
  setStroke('line-pc-gw', cfg.lines.gw);
  setStroke('line-gw-wan', cfg.lines.wan);
  setStroke('line-wan-dns', cfg.lines.dns);
  setStroke('line-wan-site', cfg.lines.site);

  setText('svg-pc-ip', cfg.pcIp, cfg.pcColor);
  setText('svg-pc-sub', cfg.pcSub, cfg.fault && mode === 'dhcp' ? '#fb7185' : '#9aa9cf');
  setText('svg-dhcp-sub', cfg.dhcpSub, cfg.dhcpColor);
  setText('svg-gw-sub', cfg.gwSub, cfg.gwColor === '#fb7185' ? '#fb7185' : '#9aa9cf');
  setText('svg-wan-sub', cfg.wanSub, cfg.wanColor === '#fb7185' ? '#fb7185' : '#9aa9cf');
  setText('svg-dns-sub', cfg.dnsSub, cfg.dnsColor);
  setText('svg-site-sub', cfg.siteSub, cfg.siteColor);

  const marker = document.getElementById('faultMarker');
  if (cfg.faultPos) {
    marker.setAttribute('x', cfg.faultPos.x);
    marker.setAttribute('y', cfg.faultPos.y);
    marker.textContent = cfg.faultPos.text;
    marker.setAttribute('opacity', '1');
  } else {
    marker.setAttribute('opacity', '0');
  }

  const dot = document.getElementById('packetDot');
  dot.setAttribute('fill', cfg.fault ? '#fb7185' : '#22d3ee');

  document.getElementById('netExplainBox').innerHTML = cfg.explain;
  document.getElementById('netTestsBox').textContent = cfg.tests;
  packetT = 0;
}

function animatePacketLoop() {
  const cfg = NET_VISUAL_MODES[currentNetVisual];
  const dot = document.getElementById('packetDot');
  if (dot && cfg) {
    packetT += 0.014;
    if (packetT > 1) packetT = 0;
    const x = cfg.pathX[0] + (cfg.pathX[1] - cfg.pathX[0]) * packetT;
    dot.setAttribute('cx', x.toFixed(1));
  }
  packetAnimFrame = requestAnimationFrame(animatePacketLoop);
}

/* =========================================================================
   MINI-JOGO ARCADE: PLANTÃO N1 — QUAL SERVIÇO QUEBROU?
   ========================================================================= */
const ARCADE_ROUNDS = [
  { id: '#201', msg: 'Usuária do RH: "O Chrome não abre nenhum site, mas o sistema interno funciona!"', clue: 'Testes: ping 192.168.1.1 ✅ | ping 8.8.8.8 ✅ (15ms) | ping google.com ❌ (host não encontrado)', ans: 'DNS', exp: 'Se 8.8.8.8 respondeu, a internet e o Gateway estão vivos! Só falhou traduzir o nome -> DNS.' },
  { id: '#202', msg: 'Computador da Recepção ficou com ícone de globo "Sem acesso à internet" após reiniciar.', clue: 'ipconfig: IPv4 = 169.254.41.18 | Máscara = 255.255.0.0 | Gateway Padrão = (vazio)', ans: 'DHCP', exp: 'Viu 169.254.x.x (APIPA) sem Gateway? O Recepcionista (DHCP) não entregou IP!' },
  { id: '#203', msg: 'Escritório inteiro sem internet, mas o Wi-Fi conecta normalmente e todos pegam IP 192.168.1.x.', clue: 'Testes: ping 192.168.1.1 ✅ (1ms) | ping 8.8.8.8 ❌ (Esgotado tempo limite)', ans: 'WAN', exp: 'O Gateway (192.168.1.1) respondeu, então a rede interna está boa. Quem caiu foi o link da operadora (WAN)!' },
  { id: '#204', msg: 'Estação do Financeiro tem IP manual 192.168.1.50, mas não acessa nem o roteador nem a internet.', clue: 'Testes: ping 192.168.1.1 ❌ (Esgotado tempo limite) | LED do cabo RJ-45 apagado.', ans: 'GATEWAY', exp: 'Não chega nem no Gateway (192.168.1.1) -> problema no portão/rede local (cabo, porta do switch ou roteador).' },
  { id: '#205', msg: 'Cliente reclama: "Se eu digitar 142.250.219.14 abre, mas digitando google.com não vai!"', clue: 'nslookup google.com -> DNS request timed out', ans: 'DNS', exp: 'Clássico de DNS! Por número (IP) funciona, mas a Agenda de Nomes (DNS) não responde.' },
  { id: '#206', msg: 'Notebook novo espetado no cabo de rede pegou IP 169.254.200.5 e não navega.', clue: 'ipconfig /all -> DHCP Habilitado: Sim | Servidor DHCP: (não localizado)', ans: 'DHCP', exp: '169.254.x.x = APIPA. O computador não recebeu resposta do servidor DHCP.' },
  { id: '#207', msg: 'Gerente liga: "Meu PC responde ping 127.0.0.1, tem IP 192.168.1.33, mas falha até ao pingar 192.168.1.1."', clue: 'Testes: ping 127.0.0.1 ✅ | ping 192.168.1.1 ❌', ans: 'GATEWAY', exp: 'A placa do PC está OK (127.0.0.1 ✅), mas não consegue chegar no Gateway (192.168.1.1) -> rede local/cabo/roteador.' },
  { id: '#208', msg: 'Modem da fibra está com luz vermelha LOS piscando. Rede interna ok, mas nada externo pinga.', clue: 'Testes: ping 192.168.1.1 ✅ | ping 8.8.8.8 ❌ | ping 1.1.1.1 ❌', ans: 'WAN', exp: 'Chega no Gateway, mas não alcança nenhum IP externo (8.8.8.8 / 1.1.1.1) -> link externo da operadora (WAN) caiu!' }
];

const ARCADE_CHOICES = [
  { key: 'DHCP',    label: '🎟️ DHCP', sub: 'Recepcionista (IP 169.254.x.x)' },
  { key: 'GATEWAY', label: '🚪 GATEWAY / REDE LOCAL', sub: 'Portão da rua / Cabo / Wi-Fi' },
  { key: 'WAN',     label: '🌍 OPERADORA (WAN)', sub: 'Chega no Gateway, não chega no 8.8.8.8' },
  { key: 'DNS',     label: '📖 DNS', sub: 'Agenda (8.8.8.8 ✅, google.com ❌)' }
];

let arcadeIdx = 0;
let arcadeScore = 0;
let arcadeCombo = 0;

function startArcadeGame() {
  arcadeIdx = 0;
  arcadeScore = 0;
  arcadeCombo = 0;
  renderArcadeRound();
}

function renderArcadeRound() {
  const fb = document.getElementById('arcadeFeedback');
  fb.className = 'arcade-feedback';
  fb.innerHTML = '';
  document.getElementById('arcadeNextBtn').style.display = 'none';

  if (arcadeIdx >= ARCADE_ROUNDS.length) {
    document.getElementById('arcadeProgress').textContent = `Fim! ${arcadeScore}/${ARCADE_ROUNDS.length} acertos`;
    document.getElementById('arcadeTicketId').textContent = 'PLANTÃO ENCERRADO 🎉';
    document.getElementById('arcadeTicketMsg').textContent = arcadeScore >= 7
      ? `Brabo demais! Você acertou ${arcadeScore} de ${ARCADE_ROUNDS.length} chamados — já tá pronto pra responder Redes em entrevista N1!`
      : `Você acertou ${arcadeScore} de ${ARCADE_ROUNDS.length}. Dá uma olhada no Diagrama Vivo acima e joga mais uma rodada pra cravar 8/8!`;
    document.getElementById('arcadeTicketClue').textContent = 'Clique em "🔄 Reiniciar" quando quiser treinar de novo.';
    document.getElementById('arcadeOptions').innerHTML = '';
    if (arcadeScore >= 6 && !state.arcadeMastered) {
      state.arcadeMastered = true;
      saveState();
      syncProgressUI(true, '+80 XP — Plantão N1 dominado! 🎖️');
      fireConfetti();
    }
    return;
  }

  const r = ARCADE_ROUNDS[arcadeIdx];
  document.getElementById('arcadeProgress').textContent = `Chamado ${arcadeIdx + 1}/${ARCADE_ROUNDS.length}`;
  document.getElementById('arcadeCombo').textContent = `🔥 Combo: ${arcadeCombo}`;
  document.getElementById('arcadeTicketId').textContent = `CHAMADO ${r.id} • PLANTÃO SUPORTE N1`;
  document.getElementById('arcadeTicketMsg').textContent = r.msg;
  document.getElementById('arcadeTicketClue').textContent = r.clue;

  document.getElementById('arcadeOptions').innerHTML = ARCADE_CHOICES.map(ch => `
    <button class="arcade-opt" data-key="${ch.key}" onclick="answerArcade('${ch.key}', this)">
      ${ch.label}
      <span>${ch.sub}</span>
    </button>
  `).join('');
}

function answerArcade(choiceKey, btn) {
  const r = ARCADE_ROUNDS[arcadeIdx];
  const buttons = document.querySelectorAll('#arcadeOptions .arcade-opt');
  buttons.forEach(b => {
    b.disabled = true;
    if (b.dataset.key === r.ans) b.classList.add('correct');
    else if (b.dataset.key === choiceKey) b.classList.add('wrong');
  });

  const fb = document.getElementById('arcadeFeedback');
  if (choiceKey === r.ans) {
    arcadeScore++;
    arcadeCombo++;
    fb.className = 'arcade-feedback show ok';
    fb.innerHTML = `✅ <strong>Na mosca!</strong> ${r.exp}`;
  } else {
    arcadeCombo = 0;
    fb.className = 'arcade-feedback show err';
    fb.innerHTML = `❌ <strong>Quase! Era ${r.ans}.</strong> ${r.exp}`;
  }
  document.getElementById('arcadeCombo').textContent = `🔥 Combo: ${arcadeCombo}`;
  const nextBtn = document.getElementById('arcadeNextBtn');
  nextBtn.style.display = 'inline-flex';
  nextBtn.textContent = arcadeIdx === ARCADE_ROUNDS.length - 1 ? 'Ver Resultado Final 🏆' : 'Próximo Chamado →';
}

function nextArcadeRound() {
  arcadeIdx++;
  renderArcadeRound();
}

/* =========================================================================
   SIMULADOR CMD + QUIZZES
   ========================================================================= */
const NET_SCENARIOS = {
  ok: {
    banner: 'Cenário A carregado: Estação EST-014 (Rede funcionando normalmente).\nDigite "help" para ver os comandos ou teste ipconfig e ping.',
    ipconfig: 'Configuração de IP do Windows\n\nAdaptador Ethernet Ethernet0:\n   Sufixo DNS específico de conexão. . . : empresa.local\n   Endereço IPv4 . . . . . . . . . . . . : 192.168.1.25\n   Máscara de Sub-rede . . . . . . . . . : 255.255.255.0\n   Gateway Padrão. . . . . . . . . . . . : 192.168.1.1',
    ipconfigAll: 'Configuração de IP do Windows\n   Nome do host. . . . . . . : EST-014\n   DHCP Habilitado . . . . . : Sim\n   Endereço IPv4 . . . . . . : 192.168.1.25\n   Máscara de Sub-rede . . . : 255.255.255.0\n   Gateway Padrão. . . . . . : 192.168.1.1\n   Servidor DHCP . . . . . . : 192.168.1.1\n   Servidores DNS. . . . . . : 8.8.8.8 / 1.1.1.1',
    pingGateway: true, pingInternetIp: true, pingDomain: true, nslookupOk: true
  },
  dns: {
    banner: 'Cenário B (Chamado #401): Usuário do Financeiro reclama que "nenhum site abre".\nUse ipconfig, ping 192.168.1.1, ping 8.8.8.8 e ping google.com para investigar!',
    ipconfig: 'Configuração de IP do Windows\n\nAdaptador Ethernet Ethernet0:\n   Sufixo DNS específico de conexão. . . : empresa.local\n   Endereço IPv4 . . . . . . . . . . . . : 192.168.1.42\n   Máscara de Sub-rede . . . . . . . . . : 255.255.255.0\n   Gateway Padrão. . . . . . . . . . . . : 192.168.1.1',
    ipconfigAll: 'Configuração de IP do Windows\n   Nome do host. . . . . . . : FIN-008\n   DHCP Habilitado . . . . . : Não (Manual)\n   Endereço IPv4 . . . . . . : 192.168.1.42\n   Gateway Padrão. . . . . . : 192.168.1.1\n   Servidores DNS. . . . . . : 192.168.1.250  <-- [SERVIDOR DNS INTERNO FORA DO AR]',
    pingGateway: true, pingInternetIp: true, pingDomain: false, nslookupOk: false
  },
  dhcp: {
    banner: 'Cenário C (Chamado #402): PC da Recepção está com "Rede não identificada / Sem internet".\nRode ipconfig e ping para diagnosticar!',
    ipconfig: 'Configuração de IP do Windows\n\nAdaptador Ethernet Ethernet0:\n   Endereço IPv4 de Config. Automática . : 169.254.88.19\n   Máscara de Sub-rede . . . . . . . . . : 255.255.0.0\n   Gateway Padrão. . . . . . . . . . . . :',
    ipconfigAll: 'Configuração de IP do Windows\n   Nome do host. . . . . . . : REC-002\n   DHCP Habilitado . . . . . : Sim\n   Endereço IPv4 Automático. : 169.254.88.19 (APIPA!)\n   Gateway Padrão. . . . . . : (vazio)\n   Servidor DHCP . . . . . . : (não localizado)',
    pingGateway: false, pingInternetIp: false, pingDomain: false, nslookupOk: false
  }
};

const REDES_QUIZ = [
  { q: '1) "ping 8.8.8.8" responde com 15ms, mas "ping google.com" falha. Qual é o problema?', opts: ['Cabo desconectado.', 'Falha de DNS (resolução de nomes).', 'Placa de rede queimada.', 'Falta de IP.'], ans: 1, explain: 'Se 8.8.8.8 responde, IP, Gateway e operadora estão OK! Só falhou traduzir o nome -> DNS.' },
  { q: '2) "ipconfig" mostra IP 169.254.88.19 e Gateway em branco. O que significa?', opts: ['IP público da operadora.', 'Vírus de rede.', 'IP APIPA: o Windows não recebeu IP do servidor DHCP.', 'DNS do Google fora.'], ans: 2, explain: '169.254.x.x (APIPA) é o sinal clássico de que o DHCP não respondeu.' },
  { q: '3) Para que serve o Gateway Padrão?', opts: ['Traduzir nomes de sites em IP.', 'É a senha do Wi-Fi.', 'É o endereço do roteador que serve como porta de saída da rede local (LAN) para a internet.', 'Aumentar velocidade do Wi-Fi.'], ans: 2, explain: 'O Gateway é o portão de saída da rede interna para redes externas.' },
  { q: '4) PC no Wi-Fi distante oscila em reuniões, e há cabo RJ-45 na mesa. Qual a recomendação?', opts: ['Usar cabo Ethernet (menor latência, sem interferência, conexão estável).', 'Mudar IP para 127.0.0.1.', 'Remover o Gateway.', 'Wi-Fi é sempre mais estável.'], ans: 0, explain: 'Cabo Ethernet entrega estabilidade e latência muito melhores que Wi-Fi.' },
  { q: '5) O comando "ping 127.0.0.1" testa o quê?', opts: ['Velocidade da operadora.', 'Se o Google está online.', 'A pilha TCP/IP do próprio computador (loopback).', 'Se o servidor DHCP está ligado.'], ans: 2, explain: '127.0.0.1 é loopback (localhost), testa a pilha de rede local.' },
  { q: '6) Qual comando mostra também servidores DNS, MAC e se o DHCP está habilitado?', opts: ['ping /dns', 'ipconfig /all', 'cd /network', 'mkdir dns'], ans: 1, explain: 'ipconfig /all exibe todas as informações completas dos adaptadores.' }
];

const PY_LESSON_QUIZZES = {
  1: { q: 'Teste de Mesa (3.1): Se o usuário digitar "5", o que imprime?\n\nx = input("Número: ")\nprint(x + x)', opts: ['10', '55', 'Erro', '5 + 5'], ans: 1, explain: 'Sem int(), input() retorna texto. "5" + "5" concatena e vira "55"!' },
  2: { q: 'Teste de Mesa (3.2): Com nota = 6, o que imprime?\n\nif nota >= 7:\n    print("A")\nelif nota >= 5:\n    print("B")\nelse:\n    print("C")', opts: ['A', 'B', 'C', 'B e C'], ans: 1, explain: 'Entra no elif (6 >= 5 é True), imprime "B" e pula o else.' },
  3: { q: 'Teste de Mesa (3.3): Qual valor final de total?\n\ntotal = 0\nfor i in range(1, 4):\n    total += i\nprint(total)', opts: ['10', '6', '4', '3'], ans: 1, explain: 'range(1, 4) gera 1, 2 e 3. Soma: 1 + 2 + 3 = 6.' },
  4: { q: 'Teste de Mesa (3.4): Qual a saída?\n\nitens = ["IP", "DNS", "DHCP", "Gateway"]\nprint(itens[1], itens[-1])', opts: ['IP Gateway', 'DNS Gateway', 'DNS DHCP', 'Erro'], ans: 1, explain: 'Índice 1 é o segundo elemento ("DNS") e -1 é o último ("Gateway").' },
  5: { q: 'Teste de Mesa (3.5): O que será impresso?\n\nch = {"id": 10, "status": "Aberto"}\nch["status"] = "Fechado"\nprint(ch["status"])', opts: ['Aberto', 'Fechado', 'id', 'Erro'], ans: 1, explain: 'Dicionários são mutáveis: o valor da chave "status" foi atualizado.' },
  6: { q: 'Teste de Mesa (3.6): Qual o valor de res?\n\ndef dobro(n):\n    print(n * 2)\n\nres = dobro(5)', opts: ['10', '5', 'None', 'Erro'], ans: 2, explain: 'A função usou print() em vez de return, então devolveu None!' },
  7: { q: 'Teste de Mesa (Cyber 3.8): O que "2026 | 1.2.3.4 | admin | FALHA".split(" | ")[1] retorna?', opts: ['"2026"', '"1.2.3.4"', '"admin"', '"FALHA"'], ans: 1, explain: 'split(" | ") transforma em lista de 4 itens. Índice 1 é o IP "1.2.3.4"!' },
  8: { q: 'Teste de Mesa (Cyber 3.9): Qual porta TCP é usada pelo acesso remoto seguro SSH e qual é usada pelo HTTPS?', opts: ['22 (SSH) e 443 (HTTPS)', '80 (SSH) e 21 (HTTPS)', '53 (SSH) e 3306 (HTTPS)', '3389 (SSH) e 80 (HTTPS)'], ans: 0, explain: 'Porta 22 = SSH, Porta 443 = HTTPS (e 80 = HTTP, 53 = DNS, 3389 = RDP).' }
};

const SIMULADO_GERAL = [
  { q: '[Redes] Um PC pinga 192.168.0.1 (Gateway), mas NÃO pinga 8.8.8.8. Onde está a falha mais provável?', opts: ['No cabo do PC até o roteador.', 'Na conexão do roteador para fora (link da operadora/WAN).', 'Apenas no servidor DNS.', 'Na placa de vídeo.'], ans: 1, explain: 'Chega no Gateway (LAN OK), mas não alcança nenhum IP externo -> operadora/WAN.' },
  { q: '[Redes] Qual serviço entrega automaticamente IP, Máscara, Gateway e DNS?', opts: ['DNS', 'HTTP', 'DHCP', 'SSH'], ans: 2, explain: 'DHCP (Recepcionista) distribui as configurações automaticamente.' },
  { q: '[Redes] No ipconfig apareceu 169.254.12.77. O que isso indica?', opts: ['Loopback OK.', 'APIPA — a máquina não recebeu resposta do servidor DHCP.', 'Site fora do ar.', 'Internet funcionando.'], ans: 1, explain: '169.254.x.x é APIPA (falha ao contatar DHCP).' },
  { q: '[Redes/Cyber] Qual porta padrão corresponde a DNS e qual corresponde a HTTPS?', opts: ['53 (DNS) e 443 (HTTPS)', '22 (DNS) e 80 (HTTPS)', '3389 (DNS) e 21 (HTTPS)', '80 (DNS) e 3306 (HTTPS)'], ans: 0, explain: 'DNS usa porta 53 e HTTPS usa porta 443.' },
  { q: '[SQL] Qual consulta retorna nome e cidade dos clientes de Curitiba?', opts: ["SELECT nome, cidade FROM clientes WHERE cidade == 'Curitiba';", "SELECT nome, cidade FROM clientes WHERE cidade = 'Curitiba';", "GET nome, cidade FROM clientes IF cidade = 'Curitiba';", "SELECT * WHERE cidade = 'Curitiba' FROM clientes;"], ans: 1, explain: 'SQL usa um único "=" no WHERE e SELECT antes de FROM.' },
  { q: '[SQL] Qual a ordem correta das cláusulas SQL?', opts: ['SELECT -> WHERE -> FROM -> ORDER BY', 'FROM -> SELECT -> ORDER BY -> WHERE', 'SELECT -> FROM -> INNER JOIN -> WHERE -> GROUP BY -> ORDER BY -> LIMIT', 'SELECT -> ORDER BY -> FROM -> WHERE'], ans: 2, explain: 'SELECT, FROM, JOIN, WHERE, GROUP BY, ORDER BY, LIMIT.' },
  { q: '[SQL/SOC] Para achar qual IP teve mais falhas de login na tabela logs_acesso, usamos:', opts: ['WHERE evento = \'LOGIN_FALHA\' GROUP BY ip ORDER BY COUNT(*) DESC', 'DELETE FROM logs_acesso', 'SELECT ip FROM clientes', 'ORDER BY ip ASC apenas'], ans: 0, explain: 'Filtra as falhas com WHERE, agrupa por ip com GROUP BY e ordena do maior para o menor!' },
  { q: '[SQL] Para juntar chamados.cliente_id com clientes.id usamos:', opts: ['INNER JOIN clientes ON chamados.cliente_id = clientes.id', 'MERGE TABLE clientes', 'ORDER BY cliente_id', 'WHERE IN clientes'], ans: 0, explain: 'INNER JOIN ... ON liga a Chave Estrangeira (FK) à Chave Primária (PK).' },
  { q: '[Python] Como ler uma idade convertida para inteiro?', opts: ['idade = input("Idade: ")', 'idade = int(input("Idade: "))', 'int idade = input()', 'idade = str(input())'], ans: 1, explain: 'Envolvendo input() com int(...).' },
  { q: '[Python] O que "for i in range(3):" gera?', opts: ['1, 2, 3', '0, 1, 2', '0, 1, 2, 3', '3, 2, 1'], ans: 1, explain: 'range(3) começa em 0 e para antes do 3.' },
  { q: '[Python/SOC] Qual o jeito seguro de abrir e ler um arquivo .log em Python?', opts: ['with open("acessos.log", "r") as f:', 'read("acessos.log")', 'import log.txt', 'print("acessos.log")'], ans: 0, explain: 'with open(...) fecha o arquivo automaticamente ao final do bloco.' },
  { q: '[Python] Qual a diferença entre print() e return numa função?', opts: ['Nenhuma.', 'return devolve o resultado para o programa usar em variáveis/ifs; print() só escreve texto na tela.', 'print() não funciona dentro de def.', 'return só aceita números.'], ans: 1, explain: 'return devolve o valor para quem chamou a função.' }
];

/* =========================================================================
   BANCO DE DADOS & MOTOR SQL (COM TABELA SOC logs_acesso)
   ========================================================================= */
const SQL_DB = {
  clientes: [
    { id: 1, nome: 'Ana Paula', cidade: 'Sao Paulo', plano: 'Empresarial' },
    { id: 2, nome: 'Bruno Souza', cidade: 'Curitiba', plano: 'Basico' },
    { id: 3, nome: 'Carla Lima', cidade: 'Sao Paulo', plano: 'Empresarial' },
    { id: 4, nome: 'Diego Alves', cidade: 'Belo Horizonte', plano: 'Basico' },
    { id: 5, nome: 'Eduarda Rocha', cidade: 'Curitiba', plano: 'Empresarial' },
    { id: 6, nome: 'Felipe Costa', cidade: 'Rio de Janeiro', plano: 'Basico' }
  ],
  tecnicos: [
    { id: 1, nome: 'Lucas N1', nivel: 'N1' },
    { id: 2, nome: 'Mariana N1', nivel: 'N1' },
    { id: 3, nome: 'Rafael N2', nivel: 'N2' }
  ],
  chamados: [
    { id: 101, cliente_id: 1, tecnico_id: 1, titulo: 'Sem DNS no financeiro', prioridade: 'Alta', status: 'Aberto', tempo_min: 45 },
    { id: 102, cliente_id: 2, tecnico_id: 2, titulo: 'Impressora offline', prioridade: 'Baixa', status: 'Fechado', tempo_min: 15 },
    { id: 103, cliente_id: 3, tecnico_id: 3, titulo: 'Queda de link WAN', prioridade: 'Alta', status: 'Aberto', tempo_min: 90 },
    { id: 104, cliente_id: 1, tecnico_id: 1, titulo: 'Wi-Fi oscilando na sala 3', prioridade: 'Media', status: 'Fechado', tempo_min: 30 },
    { id: 105, cliente_id: 4, tecnico_id: 2, titulo: 'IP 169.254 falha DHCP', prioridade: 'Alta', status: 'Aberto', tempo_min: 50 },
    { id: 106, cliente_id: 5, tecnico_id: 1, titulo: 'Reset de senha ERP', prioridade: 'Baixa', status: 'Fechado', tempo_min: 10 },
    { id: 107, cliente_id: 2, tecnico_id: 3, titulo: 'Erro DNS no servidor web', prioridade: 'Alta', status: 'Fechado', tempo_min: 65 },
    { id: 108, cliente_id: 6, tecnico_id: 2, titulo: 'Cabo de rede com mau contato', prioridade: 'Media', status: 'Aberto', tempo_min: 25 }
  ],
  logs_acesso: [
    { id: 1,  ip: '192.168.1.15',  usuario: 'ana.paula',     evento: 'LOGIN_OK',    horario: '08:11:02' },
    { id: 2,  ip: '185.220.101.4', usuario: 'admin',         evento: 'LOGIN_FALHA', horario: '08:12:44' },
    { id: 3,  ip: '185.220.101.4', usuario: 'admin',         evento: 'LOGIN_FALHA', horario: '08:12:46' },
    { id: 4,  ip: '185.220.101.4', usuario: 'root',          evento: 'LOGIN_FALHA', horario: '08:12:48' },
    { id: 5,  ip: '185.220.101.4', usuario: 'suporte',       evento: 'LOGIN_FALHA', horario: '08:12:51' },
    { id: 6,  ip: '185.220.101.4', usuario: 'admin',         evento: 'LOGIN_FALHA', horario: '08:12:54' },
    { id: 7,  ip: '192.168.1.22',  usuario: 'bruno.souza',   evento: 'LOGIN_OK',    horario: '08:15:10' },
    { id: 8,  ip: '45.133.1.99',   usuario: 'root',          evento: 'LOGIN_FALHA', horario: '08:17:03' },
    { id: 9,  ip: '45.133.1.99',   usuario: 'root',          evento: 'LOGIN_FALHA', horario: '08:17:09' },
    { id: 10, ip: '192.168.1.30',  usuario: 'carla.lima',    evento: 'LOGIN_FALHA', horario: '08:19:40' },
    { id: 11, ip: '192.168.1.30',  usuario: 'carla.lima',    evento: 'LOGIN_OK',    horario: '08:20:01' },
    { id: 12, ip: '45.133.1.99',   usuario: 'admin',         evento: 'LOGIN_FALHA', horario: '08:24:00' }
  ]
};

const SQL_CHALLENGES = [
  { id: 1,  soc: false, title: '1. SELECT básico',       prompt: 'Liste <strong>todas as colunas</strong> de todos os clientes.', hint: 'Use SELECT * FROM clientes;', solution: 'SELECT * FROM clientes;', ordered: false },
  { id: 2,  soc: false, title: '2. Colunas específicas', prompt: 'Mostre apenas <code>nome</code> e <code>cidade</code> da tabela <code>clientes</code>.', hint: 'SELECT nome, cidade FROM clientes;', solution: 'SELECT nome, cidade FROM clientes;', ordered: false },
  { id: 3,  soc: false, title: '3. Filtro WHERE',        prompt: "Liste <code>id</code>, <code>titulo</code> e <code>status</code> dos chamados com <code>status = 'Aberto'</code>.", hint: "Use WHERE status = 'Aberto'", solution: "SELECT id, titulo, status FROM chamados WHERE status = 'Aberto';", ordered: false },
  { id: 4,  soc: false, title: '4. WHERE + AND',         prompt: "Mostre <code>titulo</code>, <code>prioridade</code> e <code>tempo_min</code> dos chamados com <code>prioridade = 'Alta'</code> E <code>tempo_min >= 50</code>.", hint: "WHERE prioridade = 'Alta' AND tempo_min >= 50", solution: "SELECT titulo, prioridade, tempo_min FROM chamados WHERE prioridade = 'Alta' AND tempo_min >= 50;", ordered: false },
  { id: 5,  soc: false, title: '5. Busca LIKE',          prompt: 'Encontre <code>id</code> e <code>titulo</code> dos chamados cujo título contém a palavra <code>DNS</code>.', hint: "WHERE titulo LIKE '%DNS%'", solution: "SELECT id, titulo FROM chamados WHERE titulo LIKE '%DNS%';", ordered: false },
  { id: 6,  soc: false, title: '6. ORDER + LIMIT',       prompt: 'Liste <code>titulo</code> e <code>tempo_min</code> dos <strong>3 chamados mais demorados</strong> (maior primeiro).', hint: 'ORDER BY tempo_min DESC LIMIT 3', solution: 'SELECT titulo, tempo_min FROM chamados ORDER BY tempo_min DESC LIMIT 3;', ordered: true },
  { id: 7,  soc: false, title: '7. Primeiro INNER JOIN', prompt: 'Junte <code>chamados</code> com <code>clientes</code> e mostre <code>ch.id</code>, <code>ch.titulo</code> e <code>c.nome AS cliente</code>.', hint: 'FROM chamados ch INNER JOIN clientes c ON ch.cliente_id = c.id', solution: 'SELECT ch.id, ch.titulo, c.nome AS cliente FROM chamados ch INNER JOIN clientes c ON ch.cliente_id = c.id;', ordered: false },
  { id: 8,  soc: false, title: '8. JOIN + WHERE + ORDER',prompt: 'Mostre <code>ch.titulo</code>, <code>c.nome AS cliente</code> e <code>ch.tempo_min</code> dos chamados <strong>Abertos</strong>, ordenados do maior <code>tempo_min</code> para o menor.', hint: "INNER JOIN clientes ... WHERE ch.status = 'Aberto' ORDER BY ch.tempo_min DESC", solution: "SELECT ch.titulo, c.nome AS cliente, ch.tempo_min FROM chamados ch INNER JOIN clientes c ON ch.cliente_id = c.id WHERE ch.status = 'Aberto' ORDER BY ch.tempo_min DESC;", ordered: true },
  { id: 9,  soc: false, title: '9. JOIN duplo (3 tabs)', prompt: "Junte <code>chamados</code>, <code>clientes</code> e <code>tecnicos</code> para mostrar <code>ch.id</code>, <code>c.nome AS cliente</code>, <code>t.nome AS tecnico</code> e <code>ch.status</code> dos clientes do plano <code>'Empresarial'</code>.", hint: "Encadeie dois INNER JOINs e filtre WHERE c.plano = 'Empresarial'", solution: "SELECT ch.id, c.nome AS cliente, t.nome AS tecnico, ch.status FROM chamados ch INNER JOIN clientes c ON ch.cliente_id = c.id INNER JOIN tecnicos t ON ch.tecnico_id = t.id WHERE c.plano = 'Empresarial';", ordered: false },
  { id: 10, soc: false, title: '10. COUNT + GROUP BY',   prompt: 'Conte quantos chamados existem por <code>status</code>, retornando <code>status</code> e <code>total</code> (use <code>COUNT(*) AS total</code>).', hint: 'SELECT status, COUNT(*) AS total FROM chamados GROUP BY status;', solution: 'SELECT status, COUNT(*) AS total FROM chamados GROUP BY status;', ordered: false },
  { id: 11, soc: true,  title: '🕵️ 11. SOC: Logs Falha', prompt: "<strong>Missão SOC #1:</strong> Na tabela <code>logs_acesso</code>, liste <code>ip</code>, <code>usuario</code> e <code>horario</code> de todos os registros onde <code>evento = 'LOGIN_FALHA'</code>.", hint: "SELECT ip, usuario, horario FROM logs_acesso WHERE evento = 'LOGIN_FALHA';", solution: "SELECT ip, usuario, horario FROM logs_acesso WHERE evento = 'LOGIN_FALHA';", ordered: false },
  { id: 12, soc: true,  title: '🕵️ 12. SOC: Brute Force', prompt: "<strong>Missão SOC #2 (Caçando o Invasor!):</strong> Na tabela <code>logs_acesso</code>, filtre <code>evento = 'LOGIN_FALHA'</code>, agrupe por <code>ip</code>, conte como <code>COUNT(*) AS tentativas</code> e ordene por <code>tentativas DESC</code> para revelar quem está atacando o servidor!", hint: "SELECT ip, COUNT(*) AS tentativas FROM logs_acesso WHERE evento = 'LOGIN_FALHA' GROUP BY ip ORDER BY tentativas DESC;", solution: "SELECT ip, COUNT(*) AS tentativas FROM logs_acesso WHERE evento = 'LOGIN_FALHA' GROUP BY ip ORDER BY tentativas DESC;", ordered: true }
];

function splitTopLevel(str, delimiter = ',') {
  const parts = [];
  let cur = '', inStr = null, depth = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (inStr) { cur += ch; if (ch === inStr && str[i - 1] !== '\\') inStr = null; }
    else if (ch === "'" || ch === '"') { inStr = ch; cur += ch; }
    else if (ch === '(') { depth++; cur += ch; }
    else if (ch === ')') { depth--; cur += ch; }
    else if (ch === delimiter && depth === 0) { parts.push(cur.trim()); cur = ''; }
    else cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function tokenizeWhere(expr) {
  const tokens = [];
  let i = 0;
  while (i < expr.length) {
    if (/\s/.test(expr[i])) { i++; continue; }
    if ('(),'.includes(expr[i])) { tokens.push({ type: 'PUNC', val: expr[i++] }); continue; }
    if (expr[i] === "'" || expr[i] === '"') {
      const q = expr[i++]; let s = '';
      while (i < expr.length && expr[i] !== q) s += expr[i++];
      i++; tokens.push({ type: 'STR', val: s }); continue;
    }
    const two = expr.slice(i, i + 2);
    if (['>=', '<=', '!=', '<>'].includes(two)) {
      tokens.push({ type: 'OP', val: two === '<>' ? '!=' : two }); i += 2; continue;
    }
    if (['=', '>', '<'].includes(expr[i])) { tokens.push({ type: 'OP', val: expr[i++] }); continue; }
    if (/[0-9]/.test(expr[i]) || (expr[i] === '-' && /[0-9]/.test(expr[i + 1]))) {
      let num = expr[i++];
      while (i < expr.length && /[0-9.]/.test(expr[i])) num += expr[i++];
      tokens.push({ type: 'NUM', val: Number(num) }); continue;
    }
    if (/[a-zA-Z_]/.test(expr[i])) {
      let id = '';
      while (i < expr.length && /[a-zA-Z0-9_.*]/.test(expr[i])) id += expr[i++];
      const up = id.toUpperCase();
      if (['AND', 'OR', 'NOT', 'LIKE', 'IN', 'IS', 'NULL'].includes(up)) tokens.push({ type: 'KW', val: up });
      else tokens.push({ type: 'ID', val: id });
      continue;
    }
    throw new Error(`Caractere inesperado no WHERE: "${expr[i]}"`);
  }
  return tokens;
}

function resolveField(row, ident) {
  const key = ident.trim();
  if (key in row) return row[key];
  const lower = key.toLowerCase();
  for (const k of Object.keys(row)) if (k.toLowerCase() === lower) return row[k];
  if (!key.includes('.')) {
    const matches = Object.keys(row).filter(k => k.toLowerCase().endsWith('.' + lower));
    if (matches.length === 1) return row[matches[0]];
    if (matches.length > 1) throw new Error(`Coluna "${key}" é ambígua. Use apelido (ex: ch.${key}).`);
  }
  throw new Error(`Coluna "${key}" não encontrada.`);
}

function evalWhere(expr, row) {
  const tokens = tokenizeWhere(expr);
  let pos = 0;
  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];

  function parseOr() {
    let left = parseAnd();
    while (peek() && peek().type === 'KW' && peek().val === 'OR') {
      consume();
      const right = parseAnd();
      left = Boolean(left || right);
    }
    return left;
  }
  function parseAnd() {
    let left = parseNot();
    while (peek() && peek().type === 'KW' && peek().val === 'AND') {
      consume();
      const right = parseNot();
      left = Boolean(left && right);
    }
    return left;
  }
  function parseNot() {
    if (peek() && peek().type === 'KW' && peek().val === 'NOT') { consume(); return !parseNot(); }
    return parsePrimary();
  }
  function parseVal() {
    const t = consume();
    if (!t) throw new Error('Expressão WHERE incompleta.');
    if (t.type === 'STR' || t.type === 'NUM') return t.val;
    if (t.type === 'KW' && t.val === 'NULL') return null;
    if (t.type === 'ID') return resolveField(row, t.val);
    throw new Error(`Valor inesperado no WHERE: ${t.val}`);
  }
  function parsePrimary() {
    if (peek() && peek().type === 'PUNC' && peek().val === '(') {
      consume(); const val = parseOr();
      if (!peek() || peek().val !== ')') throw new Error('Faltou fechar ")" no WHERE.');
      consume(); return val;
    }
    const left = parseVal();
    const next = peek();
    if (!next) return Boolean(left);
    if (next.type === 'KW' && next.val === 'IS') {
      consume(); let neg = false;
      if (peek() && peek().type === 'KW' && peek().val === 'NOT') { consume(); neg = true; }
      if (!peek() || peek().val !== 'NULL') throw new Error('Esperado NULL após IS.');
      consume(); return neg ? left != null : left == null;
    }
    if (next.type === 'KW' && next.val === 'IN') {
      consume(); if (!peek() || peek().val !== '(') throw new Error('Esperado "(" após IN.'); consume();
      const list = [];
      while (peek() && peek().val !== ')') { list.push(parseVal()); if (peek() && peek().val === ',') consume(); }
      if (!peek() || peek().val !== ')') throw new Error('Faltou ")" no IN.'); consume();
      return list.some(v => String(v).toLowerCase() === String(left).toLowerCase());
    }
    if (next.type === 'KW' && next.val === 'LIKE') {
      consume(); const pattern = String(parseVal());
      const escaped = pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.');
      return new RegExp('^' + escaped + '$', 'i').test(String(left ?? ''));
    }
    if (next.type === 'OP') {
      const op = consume().val; const right = parseVal();
      const eq = (a, b) => (typeof a === 'string' && typeof b === 'string') ? a.toLowerCase() === b.toLowerCase() : a == b;
      if (op === '=') return eq(left, right);
      if (op === '!=') return !eq(left, right);
      if (op === '>') return Number(left) > Number(right);
      if (op === '<') return Number(left) < Number(right);
      if (op === '>=') return Number(left) >= Number(right);
      if (op === '<=') return Number(left) <= Number(right);
    }
    throw new Error(`Operador inválido perto de "${next.val}".`);
  }
  const res = parseOr();
  if (pos < tokens.length) throw new Error(`Trecho extra inesperado no WHERE perto de "${tokens[pos].val}".`);
  return res;
}

function executeSQL(rawSql) {
  let sql = rawSql.replace(/--[^\n]*/g, ' ').replace(/\s+/g, ' ').trim().replace(/;+$/, '').trim();
  if (!sql) throw new Error('Digite uma consulta SQL antes de executar.');
  if (!/^SELECT\b/i.test(sql)) throw new Error('Este laboratório aceita consultas começando com SELECT.');

  const clauseRe = /\b(SELECT|FROM|WHERE|GROUP\s+BY|ORDER\s+BY|LIMIT)\b/gi;
  let inStr = null;
  const cleanScan = sql.split('').map(ch => {
    if (inStr) { if (ch === inStr) inStr = null; return ' '; }
    if (ch === "'" || ch === '"') { inStr = ch; return ' '; }
    return ch;
  }).join('');

  const matches = [];
  let m;
  while ((m = clauseRe.exec(cleanScan)) !== null) {
    matches.push({ kw: m[1].toUpperCase().replace(/\s+/g, ' '), idx: m.index, len: m[0].length });
  }
  const sections = {};
  for (let i = 0; i < matches.length; i++) {
    const start = matches[i].idx + matches[i].len;
    const end = i + 1 < matches.length ? matches[i + 1].idx : sql.length;
    sections[matches[i].kw] = sql.slice(start, end).trim();
  }
  if (!sections['SELECT'] || !sections['FROM']) throw new Error('Sua consulta precisa ter SELECT ... FROM tabela.');

  function parseTableSpec(spec) {
    const parts = spec.trim().split(/\s+/);
    const tableName = parts[0].toLowerCase();
    if (!SQL_DB[tableName]) throw new Error(`Tabela "${parts[0]}" não existe. Use: clientes, tecnicos, chamados ou logs_acesso.`);
    let alias = tableName;
    if (parts.length === 2) alias = parts[1].toLowerCase();
    else if (parts.length === 3 && parts[1].toUpperCase() === 'AS') alias = parts[2].toLowerCase();
    return { tableName, alias };
  }

  const joinParts = sections['FROM'].split(/\b(?:INNER\s+JOIN|JOIN)\b/i);
  const base = parseTableSpec(joinParts[0]);
  const tableMeta = [base];
  let rows = SQL_DB[base.tableName].map(r => {
    const o = {};
    for (const [k, v] of Object.entries(r)) o[`${base.alias}.${k}`] = v;
    return o;
  });

  for (let j = 1; j < joinParts.length; j++) {
    const onSplit = joinParts[j].split(/\bON\b/i);
    if (onSplit.length !== 2) throw new Error('Todo INNER JOIN precisa de uma condição ON.');
    const jt = parseTableSpec(onSplit[0]);
    const onCond = onSplit[1].trim();
    tableMeta.push(jt);
    const joined = [];
    for (const lr of rows) {
      for (const rr of SQL_DB[jt.tableName]) {
        const comb = { ...lr };
        for (const [k, v] of Object.entries(rr)) comb[`${jt.alias}.${k}`] = v;
        if (evalWhere(onCond, comb)) joined.push(comb);
      }
    }
    rows = joined;
  }

  if (sections['WHERE']) rows = rows.filter(r => evalWhere(sections['WHERE'], r));

  let selectRaw = sections['SELECT'];
  let isDistinct = false;
  if (/^DISTINCT\b/i.test(selectRaw)) { isDistinct = true; selectRaw = selectRaw.replace(/^DISTINCT\b/i, '').trim(); }

  const selectItems = splitTopLevel(selectRaw, ',').map(item => {
    const asM = item.match(/^(.+?)\s+AS\s+([a-zA-Z_][a-zA-Z0-9_]*)$/i);
    if (asM) return { expr: asM[1].trim(), alias: asM[2].trim() };
    const imp = item.match(/^([a-zA-Z_][a-zA-Z0-9_.]*)\s+([a-zA-Z_][a-zA-Z0-9_]*)$/);
    if (imp) return { expr: imp[1].trim(), alias: imp[2].trim() };
    return { expr: item.trim(), alias: null };
  });

  const aggRe = /^(COUNT|SUM|AVG|MIN|MAX)\s*\(\s*(.+?)\s*\)$/i;
  const hasAgg = selectItems.some(s => aggRe.test(s.expr));
  const groupByCols = sections['GROUP BY'] ? splitTopLevel(sections['GROUP BY'], ',') : null;

  let resultRows = [], columns = [];
  if (hasAgg || groupByCols) {
    const groups = new Map();
    if (groupByCols) {
      for (const r of rows) {
        const gKey = JSON.stringify(groupByCols.map(c => resolveField(r, c)));
        if (!groups.has(gKey)) groups.set(gKey, []);
        groups.get(gKey).push(r);
      }
    } else groups.set('__ALL__', rows);

    for (const [, gRows] of groups) {
      const out = {};
      for (const item of selectItems) {
        const am = item.expr.match(aggRe);
        if (am) {
          const fn = am[1].toUpperCase(), arg = am[2].trim();
          const colName = item.alias || item.expr;
          if (fn === 'COUNT') out[colName] = arg === '*' ? gRows.length : gRows.filter(r => resolveField(r, arg) != null).length;
          else {
            const nums = gRows.map(r => Number(resolveField(r, arg))).filter(n => !Number.isNaN(n));
            if (fn === 'SUM') out[colName] = nums.reduce((a, b) => a + b, 0);
            if (fn === 'AVG') out[colName] = nums.length ? Number((nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(2)) : 0;
            if (fn === 'MIN') out[colName] = nums.length ? Math.min(...nums) : null;
            if (fn === 'MAX') out[colName] = nums.length ? Math.max(...nums) : null;
          }
        } else {
          const colName = item.alias || (item.expr.includes('.') ? item.expr.split('.')[1] : item.expr);
          out[colName] = gRows.length ? resolveField(gRows[0], item.expr) : null;
        }
      }
      resultRows.push(out);
    }
    columns = selectItems.map(item => item.alias || (aggRe.test(item.expr) ? item.expr : (item.expr.includes('.') ? item.expr.split('.')[1] : item.expr)));
  } else {
    for (const r of rows) {
      const out = {}, rowCols = [];
      for (const item of selectItems) {
        if (item.expr === '*') {
          for (const tm of tableMeta) {
            for (const key of Object.keys(SQL_DB[tm.tableName][0])) {
              const outName = tableMeta.length > 1 ? `${tm.alias}.${key}` : key;
              out[outName] = r[`${tm.alias}.${key}`]; rowCols.push(outName);
            }
          }
        } else if (item.expr.endsWith('.*')) {
          const pref = item.expr.slice(0, -2).toLowerCase();
          const tm = tableMeta.find(t => t.alias === pref || t.tableName === pref);
          if (!tm) throw new Error(`Tabela/apelido "${pref}" não encontrado.`);
          for (const key of Object.keys(SQL_DB[tm.tableName][0])) { out[key] = r[`${tm.alias}.${key}`]; rowCols.push(key); }
        } else {
          const outName = item.alias || (item.expr.includes('.') ? item.expr.split('.')[1] : item.expr);
          out[outName] = resolveField(r, item.expr); rowCols.push(outName);
        }
      }
      if (!columns.length) columns = rowCols;
      out.__raw = r;
      resultRows.push(out);
    }
    if (!resultRows.length) {
      for (const item of selectItems) {
        if (item.expr === '*') {
          for (const tm of tableMeta) for (const key of Object.keys(SQL_DB[tm.tableName][0])) columns.push(tableMeta.length > 1 ? `${tm.alias}.${key}` : key);
        } else columns.push(item.alias || (item.expr.includes('.') ? item.expr.split('.')[1] : item.expr));
      }
    }
  }

  if (isDistinct) {
    const seen = new Set();
    resultRows = resultRows.filter(r => {
      const sig = JSON.stringify(columns.map(c => r[c]));
      if (seen.has(sig)) return false;
      seen.add(sig); return true;
    });
  }

  if (sections['ORDER BY']) {
    const orderSpecs = splitTopLevel(sections['ORDER BY'], ',').map(spec => {
      const parts = spec.trim().split(/\s+/);
      const dir = (parts[1] && parts[1].toUpperCase() === 'DESC') ? -1 : 1;
      return { field: parts[0], dir };
    });
    resultRows.sort((a, b) => {
      for (const os of orderSpecs) {
        const getVal = (row) => {
          if (os.field in row) return row[os.field];
          const clean = os.field.includes('.') ? os.field.split('.')[1] : os.field;
          if (clean in row) return row[clean];
          if (row.__raw) return resolveField(row.__raw, os.field);
          return undefined;
        };
        const va = getVal(a), vb = getVal(b);
        if (va === vb) continue;
        if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * os.dir;
        return String(va ?? '').localeCompare(String(vb ?? '')) * os.dir;
      }
      return 0;
    });
  }

  if (sections['LIMIT']) {
    const lim = parseInt(sections['LIMIT'], 10);
    if (Number.isNaN(lim) || lim < 0) throw new Error('LIMIT precisa ser número inteiro positivo.');
    resultRows = resultRows.slice(0, lim);
  }

  return {
    columns,
    rows: resultRows.map(r => { const o = {}; for (const c of columns) o[c] = r[c]; return o; })
  };
}

/* =========================================================================
   ESTADO, XP, PATENTES, TOAST E CONFETE
   ========================================================================= */
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        lessons: p.lessons || {},
        days: p.days || {},
        sqlSolved: p.sqlSolved || {},
        arcadeMastered: Boolean(p.arcadeMastered),
        activeTab: p.activeTab || 'overview'
      };
    }
  } catch (e) {}
  return { lessons: {}, days: {}, sqlSolved: {}, arcadeMastered: false, activeTab: 'overview' };
}

let state = loadState();
let lastRankLevel = 1;

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}

function calcXP() {
  let xp = 0;
  for (const [id, ok] of Object.entries(state.lessons)) if (ok) xp += (LESSON_XP[id] || 30);
  for (const [, ok] of Object.entries(state.days)) if (ok) xp += 25;
  for (const [, ok] of Object.entries(state.sqlSolved)) if (ok) xp += 40;
  if (state.arcadeMastered) xp += 80;
  return xp;
}

function getRankForXP(xp) {
  let cur = RANKS[0];
  let next = RANKS[1] || null;
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].minXp) {
      cur = RANKS[i];
      next = RANKS[i + 1] || null;
    }
  }
  return { cur, next };
}

function showToast(msg, isRankUp = false) {
  const stack = document.getElementById('xpToastStack');
  if (!stack) return;
  const el = document.createElement('div');
  el.className = 'xp-toast' + (isRankUp ? ' rank-up' : '');
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

function fireConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = ['#22d3ee', '#34d399', '#fbbf24', '#818cf8', '#fb7185'];
  const pieces = Array.from({ length: 70 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 120,
    w: 6 + Math.random() * 6,
    h: 10 + Math.random() * 6,
    vx: (Math.random() - 0.5) * 4,
    vy: 3 + Math.random() * 4.5,
    rot: Math.random() * 360,
    vrot: (Math.random() - 0.5) * 10,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));
  let frames = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.rot += p.vrot; p.vy += 0.06;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot * Math.PI / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frames++;
    if (frames < 95) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  tick();
}

function switchTab(tabId) {
  state.activeTab = tabId;
  saveState();
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  const panel = document.getElementById('tab-' + tabId);
  if (panel) panel.classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
  toggleSidebar(false);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleSidebar(open) {
  document.getElementById('sidebar').classList.toggle('open', open);
  document.getElementById('overlay').classList.toggle('open', open);
}

function toggleLesson(lessonId, checked) {
  state.lessons[lessonId] = checked;
  saveState();
  syncProgressUI(checked, checked ? `+${LESSON_XP[lessonId] || 30} XP — Missão concluída!` : null);
}

function toggleDay(dayNum, checked) {
  state.days[dayNum] = checked;
  saveState();
  renderRoadmap();
  syncProgressUI(checked, checked ? `+25 XP — Dia ${dayNum} concluído!` : null);
}

function syncProgressUI(announce = false, toastMsg = null) {
  document.querySelectorAll('.lesson-card').forEach(card => {
    const id = card.dataset.lesson;
    const done = Boolean(state.lessons[id]);
    card.classList.toggle('done', done);
    const cb = card.querySelector('input[type="checkbox"]');
    if (cb) cb.checked = done;
  });

  const countDone = (arr) => arr.filter(id => state.lessons[id]).length;
  const rDone = countDone(LESSON_GROUPS.redes);
  const sDone = countDone(LESSON_GROUPS.sql);
  const pDone = countDone(LESSON_GROUPS.python);
  const totalDone = rDone + sDone + pDone;
  const totalPct = Math.round((totalDone / ALL_LESSONS.length) * 100);

  document.getElementById('globalProgressText').textContent = `${totalPct}% (${totalDone}/${ALL_LESSONS.length} aulas)`;
  document.getElementById('globalProgressBar').style.width = `${totalPct}%`;
  document.getElementById('pill-redes').textContent = `${rDone}/${LESSON_GROUPS.redes.length}`;
  document.getElementById('pill-sql').textContent = `${sDone}/${LESSON_GROUPS.sql.length}`;
  document.getElementById('pill-python').textContent = `${pDone}/${LESSON_GROUPS.python.length}`;

  const daysDone = ROADMAP_DAYS.filter(d => state.days[d.day]).length;
  document.getElementById('pill-days').textContent = `${daysDone}/${ROADMAP_DAYS.length}`;

  const setCardBar = (prefix, done, total) => {
    const pct = Math.round((done / total) * 100);
    document.getElementById(`card-${prefix}-pct`).textContent = `${pct}%`;
    document.getElementById(`card-${prefix}-bar`).style.width = `${pct}%`;
  };
  setCardBar('redes', rDone, LESSON_GROUPS.redes.length);
  setCardBar('sql', sDone, LESSON_GROUPS.sql.length);
  setCardBar('py', pDone, LESSON_GROUPS.python.length);

  // XP & Patente
  const xp = calcXP();
  const { cur, next } = getRankForXP(xp);
  document.getElementById('xpDisplay').textContent = `${xp} XP`;
  document.getElementById('rankLevelLabel').textContent = `NÍVEL ${cur.level}`;
  document.getElementById('rankName').textContent = cur.name;

  if (next) {
    const span = next.minXp - cur.minXp;
    const prog = Math.min(100, Math.round(((xp - cur.minXp) / span) * 100));
    document.getElementById('rankBar').style.width = `${prog}%`;
    document.getElementById('rankNextText').textContent = `Faltam ${next.minXp - xp} XP para ${next.name}`;
  } else {
    document.getElementById('rankBar').style.width = '100%';
    document.getElementById('rankNextText').textContent = 'Patente máxima alcançada! 🏆';
  }

  if (announce) {
    if (toastMsg) showToast(toastMsg);
    if (cur.level > lastRankLevel) {
      showToast(`🏆 PROMOÇÃO! Nível ${cur.level}: ${cur.name}`, true);
      fireConfetti();
    }
  }
  lastRankLevel = cur.level;
}

function renderRoadmap() {
  const container = document.getElementById('roadmapContainer');
  container.innerHTML = ROADMAP_DAYS.map(d => {
    const done = Boolean(state.days[d.day]);
    const tagColor = d.tag.includes('Redes') ? 'var(--cyan)' : d.tag.includes('SQL') ? 'var(--amber)' : d.tag.includes('Cyber') ? 'var(--purple)' : 'var(--emerald-bright)';
    return `
      <div class="day-row ${done ? 'completed' : ''}">
        <input type="checkbox" ${done ? 'checked' : ''} onchange="toggleDay(${d.day}, this.checked)" style="width:17px;height:17px;accent-color:var(--emerald-bright);cursor:pointer;" />
        <span class="day-badge" style="color:${tagColor};">DIA ${String(d.day).padStart(2, '0')}</span>
        <div>
          <div class="day-title">${d.title}</div>
          <div class="day-desc">${d.desc}</div>
        </div>
        <button class="btn btn-sm" onclick="switchTab('${d.tab}')">Abrir →</button>
      </div>
    `;
  }).join('');
}

function exportProgress() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'progresso-estudos-ferias.json'; a.click();
  URL.revokeObjectURL(url);
}

function importProgress(ev) {
  const file = ev.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      state = { lessons: data.lessons || {}, days: data.days || {}, sqlSolved: data.sqlSolved || {}, arcadeMastered: Boolean(data.arcadeMastered), activeTab: data.activeTab || 'overview' };
      saveState(); renderRoadmap(); renderSqlPills(); syncProgressUI();
      showToast('Progresso restaurado com sucesso!');
    } catch (e) { alert('Arquivo JSON inválido.'); }
  };
  reader.readAsText(file);
}

function resetProgress() {
  if (!confirm('Tem certeza que deseja zerar todo o seu progresso e XP?')) return;
  state = { lessons: {}, days: {}, sqlSolved: {}, arcadeMastered: false, activeTab: 'overview' };
  lastRankLevel = 1;
  saveState(); renderRoadmap(); renderSqlPills(); syncProgressUI();
}

/* =========================================================================
   TIMER 30 MIN
   ========================================================================= */
let timerSeconds = 30 * 60;
let timerInterval = null;
function updateTimerDisplay() {
  const m = Math.floor(timerSeconds / 60), s = timerSeconds % 60;
  document.getElementById('timerDisplay').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
function toggleTimer() {
  const btn = document.getElementById('timerStartBtn');
  const widget = document.getElementById('timerWidget');
  if (timerInterval) {
    clearInterval(timerInterval); timerInterval = null; btn.textContent = 'Retomar'; widget.classList.remove('running');
  } else {
    if (timerSeconds <= 0) timerSeconds = 30 * 60;
    btn.textContent = 'Pausar'; widget.classList.add('running');
    timerInterval = setInterval(() => {
      timerSeconds--; updateTimerDisplay();
      if (timerSeconds <= 0) {
        clearInterval(timerInterval); timerInterval = null; btn.textContent = 'Iniciar'; widget.classList.remove('running');
        fireConfetti();
        alert('🎉 Missão diária concluída! Marque o dia no Mapa para ganhar +25 XP e dê git push se mexeu em Python.');
      }
    }, 1000);
  }
}
function resetTimer(minutes) {
  if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
  timerSeconds = minutes * 60;
  document.getElementById('timerStartBtn').textContent = 'Iniciar';
  document.getElementById('timerWidget').classList.remove('running');
  updateTimerDisplay();
}

/* =========================================================================
   TERMINAL CMD INTERATIVO
   ========================================================================= */
let currentNetScenario = 'ok', termHistory = [], termHistIdx = -1;
function termAppend(text) {
  const out = document.getElementById('termOutput');
  out.textContent += (out.textContent ? '\n' : '') + text;
  out.scrollTop = out.scrollHeight;
}
function setNetScenario(id) {
  currentNetScenario = id;
  document.querySelectorAll('.scenario-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('sc-' + id).classList.add('active');
  document.getElementById('termOutput').textContent = '';
  termAppend(NET_SCENARIOS[id].banner);
}
function runTermFromInput() {
  const inp = document.getElementById('termInput');
  const cmd = inp.value.trim();
  if (!cmd) return;
  termHistory.push(cmd); termHistIdx = termHistory.length; inp.value = '';
  runTermCmd(cmd);
}
function runTermCmd(raw) {
  const cmd = raw.trim().toLowerCase().replace(/\s+/g, ' ');
  const sc = NET_SCENARIOS[currentNetScenario];
  if (cmd === 'cls' || cmd === 'clear') { document.getElementById('termOutput').textContent = sc.banner; return; }
  termAppend(`\nC:\\SuporteN1> ${raw}`);
  if (cmd === 'help') {
    termAppend('Comandos:\n  ipconfig | ipconfig /all | ping 127.0.0.1 | ping 192.168.1.1\n  ping 8.8.8.8 | ping google.com | nslookup google.com | cls');
  } else if (cmd === 'ipconfig') termAppend(sc.ipconfig);
  else if (cmd === 'ipconfig /all') termAppend(sc.ipconfigAll);
  else if (cmd === 'ping 127.0.0.1' || cmd === 'ping localhost') termAppend('Resposta de 127.0.0.1: bytes=32 tempo<1ms TTL=128 (x3)\n[Diagnóstico]: Placa TCP/IP local OK!');
  else if (cmd === 'ping 192.168.1.1') termAppend(sc.pingGateway ? 'Resposta de 192.168.1.1: bytes=32 tempo=1ms TTL=64 (x3)\n[Diagnóstico]: Gateway (Portão da rua) OK!' : 'PING: falha na transmissão. Falha geral.\n[Diagnóstico]: Sem comunicação com o Gateway (cheque ipconfig / DHCP / cabo).');
  else if (cmd === 'ping 8.8.8.8' || cmd === 'ping 1.1.1.1') termAppend(sc.pingInternetIp ? `Resposta de ${cmd.split(' ')[1]}: bytes=32 tempo=14ms TTL=117 (x3)\n[Diagnóstico]: Internet por IP OK! Agora teste "ping google.com".` : 'PING: falha na transmissão. 100% de perda.');
  else if (cmd === 'ping google.com') termAppend(sc.pingDomain ? 'Resposta de 142.250.219.14 (google.com): bytes=32 tempo=16ms (x2)\n[Diagnóstico]: Internet + DNS funcionando!' : 'A solicitação ping não pôde encontrar o host google.com.\n[Dica]: Compare com "ping 8.8.8.8" e "ipconfig /all"!');
  else if (cmd.startsWith('nslookup')) termAppend(sc.nslookupOk ? 'Servidor: dns.google (8.8.8.8)\nNome: google.com -> Address: 142.250.219.14' : 'DNS request timed out.\n*** Tempo limite para o servidor DNS excedido.');
  else termAppend(`'${raw}' não reconhecido. Digite "help".`);
}
document.getElementById('termInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') runTermFromInput();
  if (e.key === 'ArrowUp' && termHistory.length) { termHistIdx = Math.max(0, termHistIdx - 1); e.target.value = termHistory[termHistIdx] || ''; e.preventDefault(); }
  if (e.key === 'ArrowDown' && termHistory.length) { termHistIdx = Math.min(termHistory.length, termHistIdx + 1); e.target.value = termHistory[termHistIdx] || ''; e.preventDefault(); }
});

/* =========================================================================
   UI DO LABORATÓRIO SQL
   ========================================================================= */
let activeSqlChallengeId = 1;
function renderSqlPills() {
  document.getElementById('sqlChallengePills').innerHTML = SQL_CHALLENGES.map(ch => {
    const solved = Boolean(state.sqlSolved[ch.id]);
    const active = activeSqlChallengeId === ch.id;
    return `<button class="ch-pill ${ch.soc ? 'soc' : ''} ${active ? 'active' : ''} ${solved ? 'solved' : ''}" onclick="selectSqlChallenge(${ch.id})">${solved ? '✅ ' : ''}${ch.title}</button>`;
  }).join('');
}
function selectSqlChallenge(id) {
  activeSqlChallengeId = id;
  const ch = SQL_CHALLENGES.find(c => c.id === id);
  document.getElementById('sqlChallengePrompt').innerHTML = `<strong>Desafio ${ch.id} de ${SQL_CHALLENGES.length}:</strong> ${ch.prompt}`;
  document.getElementById('btnCheckSql').style.display = 'inline-flex';
  document.getElementById('btnHintSql').style.display = 'inline-flex';
  document.getElementById('btnSolSql').style.display = 'inline-flex';
  setSqlFeedback('', ''); renderSqlPills();
}
function setFreeSqlMode() {
  activeSqlChallengeId = null;
  document.getElementById('sqlChallengePrompt').innerHTML = '<strong>Modo Livre:</strong> Teste qualquer consulta SQL em <code>clientes</code>, <code>tecnicos</code>, <code>chamados</code> ou <code>logs_acesso</code>.';
  document.getElementById('btnCheckSql').style.display = 'none';
  document.getElementById('btnHintSql').style.display = 'none';
  document.getElementById('btnSolSql').style.display = 'none';
  setSqlFeedback('', ''); renderSqlPills();
}
function previewSqlTable(name) {
  const res = executeSQL(`SELECT * FROM ${name};`);
  renderSqlTable(res, `Espiando tabela "${name}" (${res.rows.length} registros)`);
}
function setSqlFeedback(type, html) {
  const box = document.getElementById('sqlFeedback');
  box.className = 'sql-feedback' + (type ? ' ' + type : '');
  box.innerHTML = html;
}
function renderSqlTable(res, caption) {
  const area = document.getElementById('sqlResultArea');
  if (!res.columns.length) { area.innerHTML = ''; return; }
  const head = res.columns.map(c => `<th>${escapeHtml(c)}</th>`).join('');
  const body = res.rows.length
    ? res.rows.map(r => `<tr>${res.columns.map(c => `<td>${escapeHtml(String(r[c] ?? 'NULL'))}</td>`).join('')}</tr>`).join('')
    : `<tr><td colspan="${res.columns.length}" style="text-align:center;color:var(--text-soft);">Nenhum registro encontrado.</td></tr>`;
  area.innerHTML = `<div style="font-size:0.8rem; color:var(--text-muted); margin-top:8px;">${caption}</div><div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}
function normalizeRows(res, ordered) {
  const cols = res.columns.map(c => c.toLowerCase());
  const rows = res.rows.map(r => res.columns.map(c => String(r[c] ?? '').toLowerCase()));
  if (!ordered) rows.sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
  return { cols, rows };
}
function runSqlQuery(validate) {
  const sql = document.getElementById('sqlEditor').value;
  try {
    const res = executeSQL(sql);
    renderSqlTable(res, `Resultado da sua consulta: ${res.rows.length} linha(s).`);
    if (validate && activeSqlChallengeId) {
      const ch = SQL_CHALLENGES.find(c => c.id === activeSqlChallengeId);
      const expected = executeSQL(ch.solution);
      const gotN = normalizeRows(res, ch.ordered);
      const expN = normalizeRows(expected, ch.ordered);
      if (JSON.stringify(gotN.cols) !== JSON.stringify(expN.cols)) {
        setSqlFeedback('err', `Quase! Colunas esperadas: <code>${expected.columns.join(', ')}</code>. Você retornou: <code>${res.columns.join(', ')}</code>.`); return;
      }
      if (gotN.rows.length !== expN.rows.length) {
        setSqlFeedback('err', `Esperado <strong>${expN.rows.length}</strong> linha(s), você retornou <strong>${gotN.rows.length}</strong>. Revise seu WHERE/LIMIT.`); return;
      }
      if (JSON.stringify(gotN.rows) !== JSON.stringify(expN.rows)) {
        setSqlFeedback('err', ch.ordered ? 'Os dados ou a ordenação não batem. Confira o ORDER BY (ASC/DESC).' : 'Os registros não batem com o esperado. Revise WHERE/JOIN.'); return;
      }
      const isNew = !state.sqlSolved[ch.id];
      state.sqlSolved[ch.id] = true;
      saveState(); renderSqlPills();
      if (isNew) {
        syncProgressUI(true, `+40 XP — Desafio SQL #${ch.id} resolvido!`);
        if (ch.soc || ch.id === SQL_CHALLENGES.length) fireConfetti();
      }
      setSqlFeedback('ok', `🎉 <strong>Desafio ${ch.id} correto!</strong> ${ch.id === 12 ? '🕵️ Invasor encontrado: IP <code>185.220.101.4</code> liderando o Brute Force com 5 falhas!' : 'Mandou muito bem!'}`);
    } else {
      setSqlFeedback('info', `Consulta executada (${res.rows.length} linha(s)). ${activeSqlChallengeId ? 'Clique em "✅ Corrigir Desafio" para validar!' : ''}`);
    }
  } catch (err) {
    setSqlFeedback('err', `<strong>Erro no SQL:</strong> ${escapeHtml(err.message)}`);
  }
}
function showSqlHint() {
  const ch = SQL_CHALLENGES.find(c => c.id === activeSqlChallengeId);
  if (ch) setSqlFeedback('info', `<strong>💡 Dica:</strong> ${escapeHtml(ch.hint)}`);
}
function showSqlSolution() {
  const ch = SQL_CHALLENGES.find(c => c.id === activeSqlChallengeId);
  if (!ch || !confirm('Tentou resolver antes? Mostrar o gabarito vai preencher o editor.')) return;
  document.getElementById('sqlEditor').value = ch.solution;
  setSqlFeedback('info', 'Gabarito carregado. Leia com atenção e clique em Executar!');
}
document.getElementById('sqlEditor').addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); runSqlQuery(Boolean(activeSqlChallengeId)); }
});

/* =========================================================================
   QUIZZES & SIMULADO GERAL
   ========================================================================= */
function escapeHtml(str) { return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function renderQuizList(containerId, items, onAnswerCallback) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = items.map((item, idx) => `
    <div class="quiz-item" data-qidx="${idx}">
      <div class="quiz-q" style="white-space:pre-line;">${escapeHtml(item.q)}</div>
      <div class="quiz-options">
        ${item.opts.map((opt, oIdx) => `<button class="quiz-opt" onclick="answerQuiz('${containerId}', ${idx}, ${oIdx}, ${item.ans})">${escapeHtml(opt)}</button>`).join('')}
      </div>
      <div class="quiz-explain" id="${containerId}-exp-${idx}"><strong>Explicação:</strong> ${escapeHtml(item.explain)}</div>
    </div>
  `).join('');
  el._onAnswer = onAnswerCallback || null;
}
const simAnswers = {};
function answerQuiz(containerId, qIdx, chosen, correct) {
  const container = document.getElementById(containerId);
  const qCard = container.querySelector(`[data-qidx="${qIdx}"]`);
  qCard.querySelectorAll('.quiz-opt').forEach((b, i) => {
    b.disabled = true;
    if (i === correct) b.classList.add('correct');
    else if (i === chosen) b.classList.add('wrong');
  });
  document.getElementById(`${containerId}-exp-${qIdx}`).classList.add('show');
  if (container._onAnswer) container._onAnswer(qIdx, chosen === correct);
}
function updateSimScore(qIdx, isRight) {
  simAnswers[qIdx] = isRight;
  const answered = Object.keys(simAnswers).length;
  const hits = Object.values(simAnswers).filter(Boolean).length;
  document.getElementById('simScoreText').textContent = `${hits} acertos de ${answered} respondidas (Total: ${SIMULADO_GERAL.length})`;
  document.getElementById('pill-sim').textContent = `${hits}/${SIMULADO_GERAL.length}`;
  if (answered === SIMULADO_GERAL.length && hits >= 9) fireConfetti();
}
function resetSimulado() {
  for (const k of Object.keys(simAnswers)) delete simAnswers[k];
  document.getElementById('simScoreText').textContent = `0 / ${SIMULADO_GERAL.length} respondidas`;
  document.getElementById('pill-sim').textContent = `${SIMULADO_GERAL.length} Q`;
  renderQuizList('simuladoContainer', SIMULADO_GERAL, updateSimScore);
}

/* =========================================================================
   INICIALIZAÇÃO
   ========================================================================= */
lastRankLevel = getRankForXP(calcXP()).cur.level;
renderRoadmap();
syncProgressUI(false);
setNetVisual('ok');
animatePacketLoop();
startArcadeGame();
setNetScenario('ok');
renderQuizList('redesQuizContainer', REDES_QUIZ);
Object.entries(PY_LESSON_QUIZZES).forEach(([num, qObj]) => renderQuizList(`py-quiz-${num}`, [qObj]));
renderQuizList('simuladoContainer', SIMULADO_GERAL, updateSimScore);
selectSqlChallenge(1);
updateTimerDisplay();
switchTab(state.activeTab || 'overview');
