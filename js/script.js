/* ══════════════════════════════════════════
   DADOS — catálogo completo SENAI Stenio Lopes
   tipos: tecnico | qualificacao | aperfeicoamento | ead
══════════════════════════════════════════ */
const COURSES = {
  eletro: [
    {
      icon:'⚡', title:'Técnico em Eletroeletrônica', tag:'Técnico · EAD', badge:'🔥 Alta Demanda',
      desc:'Formação técnica completa em sistemas eletroeletrônicos, automação e instalações elétricas.',
      duration:'1200h', level:'Técnico', modality:'EAD', turno:'Noite',
      salary:'18x de R$ 134,00', vagas:20, tipos:['tecnico','ead'],
      detail:'Eletrônica analógica e digital, CLP, automação, instalações elétricas e manutenção industrial.',
      mascotMsg:'Eletroeletrônica tem emprego em todo tipo de indústria! EAD com horário flexível! ⚡',
    },
    {
      icon:'🔧', title:'Eletricista Industrial', tag:'Aperfeiçoamento · Presencial', badge:'🏆 Destaque',
      desc:'Instalações e manutenção elétrica em ambientes industriais com segurança e precisão.',
      duration:'120h', level:'Aperfeiçoamento', modality:'Presencial', turno:'',
      salary:'10x de R$ 84,00', vagas:20, tipos:['aperfeicoamento'],
      detail:'Painéis elétricos, motores, acionamentos, NR10 e instalações industriais.',
      mascotMsg:'Eletricista industrial tem vagas em toda indústria do Nordeste! 🔧',
    },
    {
      icon:'🏠', title:'Eletricista Predial', tag:'Qualificação · Presencial', badge:'',
      desc:'Instalações elétricas residenciais e prediais conforme normas técnicas vigentes.',
      duration:'160h', level:'Qualificação', modality:'Presencial', turno:'',
      salary:'10x de R$ 112,00', vagas:20, tipos:['qualificacao'],
      detail:'NR10, diagramas elétricos, aterramento, eficiência energética e SPDA.',
      mascotMsg:'Eletricista predial sempre tem serviço! Autônomo ou contratado! 🏠',
    },
    {
      icon:'⚠️', title:'NR 10 – 40h', tag:'Qualificação · Presencial', badge:'',
      desc:'Segurança em instalações e serviços com eletricidade. Norma obrigatória — carga horária básica.',
      duration:'40h', level:'Qualificação', modality:'Presencial', turno:'',
      salary:'', vagas:20, tipos:['qualificacao'],
      detail:'Riscos elétricos, normas regulamentadoras, EPI, primeiros socorros e procedimentos de segurança.',
      mascotMsg:'NR10 é obrigatório para quem trabalha com eletricidade! Exigido em todo Brasil! ⚠️',
    },
    {
      icon:'⚡', title:'NR 10 – 20h', tag:'Qualificação · Presencial', badge:'',
      desc:'Versão resumida da NR10 para trabalhadores com contato indireto com instalações elétricas.',
      duration:'20h', level:'Qualificação', modality:'Presencial', turno:'',
      salary:'', vagas:20, tipos:['qualificacao'],
      detail:'Noções de riscos elétricos, EPI, bloqueio, etiquetagem e procedimentos básicos de segurança.',
      mascotMsg:'Mesmo quem não é eletricista precisa de NR10 em muitas empresas! ⚡',
    },
    {
      icon:'🔄', title:'NR 10 – Renovação', tag:'Renovação · Presencial', badge:'',
      desc:'Reciclagem da NR10 para manutenção da certificação em segurança elétrica.',
      duration:'20h', level:'Renovação', modality:'Presencial', turno:'',
      salary:'', vagas:20, tipos:['qualificacao'],
      detail:'Atualização das normas de segurança em eletricidade e revisão de procedimentos.',
      mascotMsg:'Mantenha sua NR10 sempre atualizada! É exigência legal nas empresas! 🔄',
    },
  ],
  metal: [
    {
      icon:'🔥', title:'Soldagem Elétrica Eletrodo Revestido', tag:'Qualificação · Presencial', badge:'🏆 Destaque',
      desc:'Técnicas de soldagem elétrica com eletrodo revestido para uso industrial e estrutural.',
      duration:'80h', level:'Qualificação', modality:'Presencial', turno:'Noite',
      salary:'10x de R$ 70,00', vagas:20, tipos:['qualificacao'],
      detail:'Processos de soldagem SMAW, segurança, leitura de plantas, inspeção de solda e materiais.',
      mascotMsg:'Soldador qualificado tem emprego garantido em toda indústria metalmecânica! 🔥',
    },
    {
      icon:'⚙️', title:'Fresador Mecânico', tag:'Qualificação · Presencial', badge:'',
      desc:'Operação de fresadoras para usinagem de peças mecânicas com precisão dimensional.',
      duration:'200h', level:'Qualificação', modality:'Presencial', turno:'Noite',
      salary:'10x de R$ 90,00', vagas:20, tipos:['qualificacao'],
      detail:'Operação de fresadora, leitura de desenho técnico, metrologia e controle de qualidade.',
      mascotMsg:'Fresador mecânico é essencial na indústria de usinagem! Mão de obra muito valorizada! ⚙️',
    },
    {
      icon:'🔩', title:'Torneiro Mecânico', tag:'Qualificação · Presencial', badge:'',
      desc:'Operação de torno mecânico para fabricação e reparo de peças industriais.',
      duration:'200h', level:'Qualificação', modality:'Presencial', turno:'Noite',
      salary:'10x de R$ 90,00', vagas:20, tipos:['qualificacao'],
      detail:'Operação de torno paralelo, roscamento, faceamento, metrologia e materiais metálicos.',
      mascotMsg:'Torneiro mecânico tem alta empregabilidade em toda cadeia industrial! 🔩',
    },
    {
      icon:'🏭', title:'Técnico em Eletromecânica', tag:'Técnico · Presencial', badge:'🔥 Alta Demanda',
      desc:'Une eletricidade e mecânica para manutenção industrial completa e eficiente.',
      duration:'1240h', level:'Técnico', modality:'Presencial', turno:'Noite',
      salary:'10x de R$ 250,00', vagas:20, tipos:['tecnico'],
      detail:'Manutenção eletromecânica, motores elétricos, pneumática, hidráulica e CLP.',
      mascotMsg:'Eletromecânica é uma das áreas mais requisitadas nas indústrias do Nordeste! 🏭',
    },
  ],
  ti: [
    {
      icon:'🌐', title:'Técnico em Informática para Internet', tag:'Técnico · Presencial', badge:'🔥 Alta Demanda',
      desc:'Desenvolvimento web, redes, sistemas operacionais e banco de dados para a era digital.',
      duration:'1000h', level:'Técnico', modality:'Presencial', turno:'Noite',
      salary:'18x de R$ 250,00', vagas:20, tipos:['tecnico'],
      detail:'HTML, CSS, JavaScript, banco de dados, redes, sistemas operacionais e desenvolvimento web.',
      mascotMsg:'TI tem as maiores demandas de vagas no Brasil todo! Futuro garantido! 💻',
    },
    {
      icon:'📊', title:'Excel do Básico ao Avançado', tag:'Qualificação · Presencial', badge:'',
      desc:'Domine planilhas, fórmulas, tabelas dinâmicas e automação com Excel.',
      duration:'100h', level:'Qualificação', modality:'Presencial', turno:'Noite',
      salary:'4x de R$ 57,50', vagas:20, tipos:['qualificacao'],
      detail:'Fórmulas avançadas, tabelas dinâmicas, gráficos, macros, VBA e Power Query.',
      mascotMsg:'Excel é exigido em quase todas as vagas de escritório e gestão! Habilidade essencial! 📊',
    },
    {
      icon:'📐', title:'Projeto de Edificação no AutoCAD', tag:'Qualificação · Presencial', badge:'',
      desc:'Elabore projetos arquitetônicos e de edificação com AutoCAD profissional.',
      duration:'80h', level:'Qualificação', modality:'Presencial', turno:'Noite',
      salary:'3x de R$ 65,00', vagas:20, tipos:['qualificacao'],
      detail:'Interface AutoCAD, comandos 2D/3D, projetos arquitetônicos, cotas, layers e impressão técnica.',
      mascotMsg:'AutoCAD é a ferramenta padrão de projetos na construção civil! Muito requisitado! 📐',
    },
    {
      icon:'🏗️', title:'Revit', tag:'Qualificação · Presencial', badge:'',
      desc:'Modelagem BIM com Revit para projetos arquitetônicos e de engenharia.',
      duration:'80h', level:'Qualificação', modality:'Presencial', turno:'Noite',
      salary:'3x de R$ 65,00', vagas:20, tipos:['qualificacao'],
      detail:'BIM, modelagem 3D, famílias, views, schedules, colaboração e exportação de projetos.',
      mascotMsg:'BIM com Revit é o futuro da construção civil! Mercado exige cada vez mais! 🏗️',
    },
    {
      icon:'💻', title:'Programador Front-End', tag:'Qualificação · Presencial', badge:'🔥 Alta Demanda',
      desc:'Desenvolva interfaces web modernas com HTML, CSS, JavaScript e frameworks atuais.',
      duration:'220h', level:'Qualificação', modality:'Presencial', turno:'Noite',
      salary:'10x de R$ 57,80', vagas:20, tipos:['qualificacao'],
      detail:'HTML5, CSS3, JavaScript, responsividade, Git, frameworks e boas práticas de desenvolvimento.',
      mascotMsg:'Dev Front-End tem vagas em todo Brasil! Dá pra trabalhar remoto de qualquer lugar! 🌐',
    },
  ],
  refrig: [
    {
      icon:'❄️', title:'Técnico em Refrigeração e Climatização', tag:'Técnico · Presencial', badge:'🏆 Destaque',
      desc:'Instalação, manutenção e reparo de sistemas de refrigeração e ar-condicionado.',
      duration:'1200h', level:'Técnico', modality:'Presencial', turno:'Manhã ou Noite',
      salary:'18x de R$ 134,00', vagas:20, tipos:['tecnico'],
      detail:'Ciclo de refrigeração, sistemas Split, VRF, câmaras frias, HVAC e normas técnicas.',
      mascotMsg:'Refrigeração tem demanda enorme no Nordeste! Clima quente = muito serviço! ❄️',
    },
    {
      icon:'🌡️', title:'Mecânico de Climatização Residencial', tag:'Qualificação · Presencial', badge:'🔥 Alta Demanda',
      desc:'Instalação e manutenção de sistemas de ar-condicionado residencial e comercial.',
      duration:'160h', level:'Qualificação', modality:'Presencial', turno:'Manhã ou Noite',
      salary:'10x de R$ 74,00', vagas:20, tipos:['qualificacao'],
      detail:'Split, multi-split, inverter, gases refrigerantes, ferramentas e normas de segurança.',
      mascotMsg:'Instalador de ar-condicionado tem serviço o ano todo no Nordeste! 🌡️',
    },
  ],
  automacao: [
    {
      icon:'🤖', title:'Técnico em Automação Industrial', tag:'Técnico · Presencial', badge:'🔥 Alta Demanda',
      desc:'Formação técnica presencial em automação, CLP, robótica e sistemas industriais inteligentes.',
      duration:'1240h', level:'Técnico', modality:'Presencial', turno:'Noite',
      salary:'19x de R$ 250,00', vagas:20, tipos:['tecnico'],
      detail:'CLP Siemens/Allen Bradley, SCADA, robótica, pneumática, hidráulica e redes industriais Profibus/Profinet.',
      mascotMsg:'Automação industrial é o coração da Indústria 4.0! Profissional muito valorizado! 🤖',
    },
    {
      icon:'🏡', title:'Automação Residencial', tag:'Aperfeiçoamento · Presencial', badge:'',
      desc:'Projete e implante sistemas de automação e controle inteligente em residências.',
      duration:'60h', level:'Aperfeiçoamento', modality:'Presencial', turno:'Noite',
      salary:'10x de R$ 60,00', vagas:20, tipos:['aperfeicoamento'],
      detail:'Protocolos KNX/Z-Wave, assistentes de voz, automação de iluminação, segurança e eficiência energética.',
      mascotMsg:'Smart home está crescendo muito no Brasil! Uma área nova e muito rentável! 🏡',
    },
  ],
};

const TAB_MESSAGES = {
  all:       'Aqui estão todos os cursos da Stenio Lopes! Use os filtros para encontrar o ideal para você! 🗂️',
  eletro:    'Eletroeletrônica é a base da indústria moderna! Escolha seu curso e entre no mercado! ⚡',
  metal:     'Metalmecânica é o coração das fábricas! Aprenda na prática com o melhor equipamento! ⚙️',
  ti:        'Tecnologia da Informação está em todo lugar! Salários altos e vagas em abundância! 💻',
  refrig:    'Refrigeração tem demanda enorme no Nordeste! Calor = muito trabalho garantido! ❄️',
  automacao: 'Automação é o futuro da indústria! Indústria 4.0 precisa de você! 🤖',
};

const ALL_COURSES = Object.values(COURSES).flat();
let currentFilter = 'todos';
let dropdownHighlight = -1;
let dropdownItems = [];

/* ══ INICIALIZAÇÃO ══ */
document.addEventListener('DOMContentLoaded', () => {
  buildAllGrids();
  animateCounter();
  spawnParticles();
  populateDropdown('');
  initCarousel();

  // Botão X do modal
  const closeBtn = document.querySelector('.modal-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      document.getElementById('modal-overlay').classList.remove('open');
      document.body.style.overflow = '';
    });
  }
});

// Fecha modal com ESC
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.getElementById('modal-overlay').classList.remove('open');
    document.body.style.overflow = '';
    hideSearchDropdown();
  }
});

/* ══ GRIDS ══ */
function buildAllGrids() {
  Object.entries(COURSES).forEach(([area, list]) => {
    const grid = document.getElementById('grid-' + area);
    if (grid) grid.innerHTML = list.map(c => buildCardHTML(c, ALL_COURSES.indexOf(c))).join('');
  });
  const gridAll = document.getElementById('grid-all');
  if (gridAll) gridAll.innerHTML = ALL_COURSES.map((c, i) => buildCardHTML(c, i)).join('');
}

function buildCardHTML(c, idx) {
  const bg = randomBg();
  const tiposAttr = c.tipos.join(',');
  return `
    <div class="course-card" data-tipos="${tiposAttr}" onclick="openModalByIndex(${idx})">
      <div class="card-thumb" style="background:${bg}">
        <span>${c.icon}</span>
        ${c.badge ? `<div class="card-badge">${c.badge}</div>` : ''}
      </div>
      <div class="card-body">
        <div class="card-tag">${c.tag}</div>
        <div class="card-title">${c.title}</div>
        <div class="card-desc">${c.desc}</div>
        <div class="card-meta">
          <span>⏱ ${c.duration}</span>
          <span>📍 ${c.modality}</span>
          ${c.turno ? `<span>🌙 ${c.turno}</span>` : ''}
          <span>👥 ${c.vagas} vagas</span>
        </div>
      </div>
      <div class="card-footer">
        <span class="card-level">${c.level}</span>
        <button class="card-cta" onclick="event.stopPropagation(); openModalByIndex(${idx})">Ver detalhes</button>
      </div>
    </div>`;
}

function randomBg() {
  const bgs = [
    'linear-gradient(135deg,#001f5c,#0035a0)',
    'linear-gradient(135deg,#002070,#003dcc)',
    'linear-gradient(135deg,#001840,#00296b)',
    'linear-gradient(135deg,#0d2b5e,#1a4db5)',
    'linear-gradient(135deg,#001530,#003087)',
  ];
  return bgs[Math.floor(Math.random() * bgs.length)];
}

/* ══ ABAS ══ */
function switchTab(btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  const tab = btn.dataset.tab;
  const panel = document.getElementById('tab-' + tab);
  if (panel) panel.classList.add('active');
  if (TAB_MESSAGES[tab]) updateMascot(TAB_MESSAGES[tab]);
  filterCards();
}

/* ══ FILTROS ══ */
function toggleFilter(btn, filter) {
  document.querySelectorAll('.filter-chip').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentFilter = filter;
  filterCards();
}

function filterCards() {
  document.querySelectorAll('.course-card').forEach(card => {
    if (currentFilter === 'todos') {
      card.classList.remove('filter-hidden');
    } else {
      const tipos = card.dataset.tipos ? card.dataset.tipos.split(',') : [];
      card.classList.toggle('filter-hidden', !tipos.includes(currentFilter));
    }
  });
}

/* ══ BUSCA ══ */
function showSearchDropdown() {
  document.getElementById('search-dropdown').classList.add('open');
  document.getElementById('search-overlay').classList.add('active');
  populateDropdown(document.getElementById('header-search').value);
}

function hideSearchDropdown() {
  document.getElementById('search-dropdown').classList.remove('open');
  document.getElementById('search-overlay').classList.remove('active');
  dropdownHighlight = -1;
}

function handleSearchInput(value) {
  populateDropdown(value);
  dropdownHighlight = -1;
}

function handleSearchKey(e) {
  if (!document.getElementById('search-dropdown').classList.contains('open')) return;
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    dropdownHighlight = Math.min(dropdownHighlight + 1, dropdownItems.length - 1);
    updateHighlight();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    dropdownHighlight = Math.max(dropdownHighlight - 1, 0);
    updateHighlight();
  } else if (e.key === 'Enter' && dropdownHighlight >= 0) {
    e.preventDefault();
    selectFromDropdown(dropdownHighlight);
  } else if (e.key === 'Escape') {
    hideSearchDropdown();
  }
}

function updateHighlight() {
  document.querySelectorAll('.dropdown-item').forEach((el, i) =>
    el.classList.toggle('highlighted', i === dropdownHighlight)
  );
}

function populateDropdown(query) {
  const list  = document.getElementById('dropdown-list');
  const label = document.querySelector('.dropdown-label');
  const q = query.trim().toLowerCase();
  dropdownItems = q
    ? ALL_COURSES.filter(c =>
        c.title.toLowerCase().includes(q) ||
        c.desc.toLowerCase().includes(q)  ||
        c.tag.toLowerCase().includes(q)
      )
    : ALL_COURSES;
  label.textContent = q
    ? `${dropdownItems.length} resultado${dropdownItems.length !== 1 ? 's' : ''} para "${query}"`
    : 'Todos os cursos disponíveis';
  if (dropdownItems.length === 0) {
    list.innerHTML = `<div class="dropdown-empty">Nenhum curso encontrado para "${query}"</div>`;
    return;
  }
  list.innerHTML = dropdownItems.map((c, i) => `
    <div class="dropdown-item" onclick="selectFromDropdown(${i})">
      <span class="di-icon">${c.icon}</span>
      <div class="di-info">
        <div class="di-title">${c.title}</div>
        <div class="di-meta">⏱ ${c.duration} · 📍 ${c.modality}</div>
      </div>
      <span class="di-tag">${c.level}</span>
    </div>
  `).join('');
}

function selectFromDropdown(index) {
  const course = dropdownItems[index];
  if (!course) return;
  hideSearchDropdown();
  document.getElementById('header-search').value = '';
  openModal(course);
}

/* ══ MASCOTE ══ */
let bubbleVisible = true;
function toggleMascot() {
  bubbleVisible = !bubbleVisible;
  document.getElementById('float-bubble').classList.toggle('hidden', !bubbleVisible);
}
function updateMascot(msg) {
  const bubble = document.getElementById('float-bubble');
  bubble.classList.remove('hidden');
  bubbleVisible = true;
  bubble.style.opacity = '0';
  setTimeout(() => { bubble.innerHTML = msg; bubble.style.opacity = '1'; }, 150);
}

/* ══ MODAL ══ */
function openModalByIndex(index) {
  const course = ALL_COURSES[index];
  if (course) openModal(course);
}

function openModal(course) {
  document.getElementById('modal-icon').textContent  = course.icon;
  document.getElementById('modal-title').textContent = course.title;
  document.getElementById('modal-tag').textContent   = course.tag;
  document.getElementById('modal-desc').textContent  = course.desc + ' ' + course.detail;

  const salaryRow = course.salary
    ? `<div class="detail-item"><div class="detail-label">Investimento</div><div class="detail-val">💰 ${course.salary}</div></div>`
    : '';
  const turnoRow = course.turno
    ? `<div class="detail-item"><div class="detail-label">Turno</div><div class="detail-val">🌙 ${course.turno}</div></div>`
    : '';

  document.getElementById('modal-grid').innerHTML = `
    <div class="detail-item"><div class="detail-label">Carga Horária</div><div class="detail-val">⏱ ${course.duration}</div></div>
    <div class="detail-item"><div class="detail-label">Nível</div><div class="detail-val">🎓 ${course.level}</div></div>
    <div class="detail-item"><div class="detail-label">Modalidade</div><div class="detail-val">📍 ${course.modality}</div></div>
    <div class="detail-item"><div class="detail-label">Vagas</div><div class="detail-val">👥 ${course.vagas} vagas</div></div>
    ${salaryRow}
    ${turnoRow}
  `;

  document.getElementById('modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  updateMascot('Boa escolha! ' + course.mascotMsg);
  fetchMarketData(course);
}

function closeModal(e) {
  if (e.target === document.getElementById('modal-overlay')) {
    document.getElementById('modal-overlay').classList.remove('open');
    document.body.style.overflow = '';
  }
}

/* ══ MERCADO AO VIVO ══ */
async function fetchMarketData(course) {
  const loading = document.getElementById('market-loading');
  const result  = document.getElementById('market-result');
  loading.style.display = 'flex';
  result.style.display  = 'none';
  result.innerHTML      = '';

  const prompt = `Você é um analista de mercado de trabalho especializado em educação profissional.

Para o curso: "${course.title}" (${course.level}, modalidade: ${course.modality})
Oferecido pelo SENAI Stenio Lopes, em Campina Grande – PB.

Pesquise e forneça um relatório CONCISO e ATUALIZADO sobre:
1. **Situação atual do mercado** — demanda por esses profissionais hoje
2. **Tendências** — crescimento ou retração da área em 2024/2025
3. **Principais empregadores** — tipos de empresa que contratam
4. **Salários** — faixa salarial atual
5. **Perspectivas** — o que esperar nos próximos 2–3 anos

Use dados reais e seja direto. Formate com títulos em negrito.
Marque tendências positivas com 🟢, negativas com 🔴, e neutras com 🟡.
Máximo 250 palavras.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        tools: [{ type: 'web_search_20250305', name: 'web_search' }],
        messages: [{ role: 'user', content: prompt }],
      })
    });
    if (!response.ok) throw new Error('Status ' + response.status);
    const data = await response.json();
    const text = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('\n');
    if (!text.trim()) throw new Error('Resposta vazia');
    const html = formatMarketText(text);
    const now = new Date().toLocaleString('pt-BR', { day:'2-digit', month:'2-digit', year:'numeric', hour:'2-digit', minute:'2-digit' });
    loading.style.display = 'none';
    result.style.display  = 'block';
    result.innerHTML = html + `<div class="market-timestamp">Consultado em ${now} via busca em tempo real</div>`;
  } catch (err) {
    console.error('fetchMarketData:', err);
    loading.style.display = 'none';
    result.style.display  = 'block';
    result.innerHTML = `<p style="color:var(--blue-tint)">⚠️ Não foi possível carregar dados ao vivo neste momento.${course.salary ? '<br><strong style="color:var(--white)">Investimento:</strong> ' + course.salary : ''}</p>`;
  }
}

function formatMarketText(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/^#{1,3} (.+)$/gm, '<h4>$1</h4>')
    .replace(/^[\-\*] (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>[\s\S]*?<\/li>)/g, '<ul>$1</ul>')
    .replace(/🟢([^\n]+)/g, '<span class="trend-up">🟢$1</span>')
    .replace(/🔴([^\n]+)/g, '<span class="trend-down">🔴$1</span>')
    .replace(/🟡([^\n]+)/g, '<span class="trend-mid">🟡$1</span>')
    .split('\n\n').map(p => p.trim() ? `<p>${p.replace(/\n/g,'<br>')}</p>` : '').join('');
}

/* ══ CARROSSEL ══ */
let carouselIndex = 0, carouselTimer = null, carouselTotal = 0;

function initCarousel() {
  const slides = document.querySelectorAll('.carousel-slide');
  carouselTotal = slides.length;
  if (!carouselTotal) return;
  const dotsWrap = document.getElementById('carousel-dots');
  if (dotsWrap) {
    dotsWrap.innerHTML = Array.from({ length: carouselTotal }, (_, i) =>
      `<div class="carousel-dot${i === 0 ? ' active' : ''}" onclick="goToSlide(${i})"></div>`
    ).join('');
  }
  startCarouselTimer();
  const frame = document.querySelector('.carousel-frame');
  if (frame) {
    frame.addEventListener('mouseenter', () => clearInterval(carouselTimer));
    frame.addEventListener('mouseleave', startCarouselTimer);
  }
}

function startCarouselTimer() {
  clearInterval(carouselTimer);
  carouselTimer = setInterval(() => carouselStep(1), 4000);
}

function carouselStep(dir) {
  goToSlide((carouselIndex + dir + carouselTotal) % carouselTotal);
}

function goToSlide(index) {
  carouselIndex = index;
  const track = document.getElementById('carousel-track');
  if (track) track.style.transform = `translateX(-${carouselIndex * 100}%)`;
  document.querySelectorAll('.carousel-dot').forEach((dot, i) =>
    dot.classList.toggle('active', i === carouselIndex)
  );
}

/* ══ ANIMAÇÕES ══ */
function animateCounter() {
  const el = document.getElementById('counter-cursos');
  if (!el) return;
  const target = ALL_COURSES.length;
  let current = 0;
  const step = Math.ceil(target / 40);
  const interval = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = '+' + current;
    if (current >= target) clearInterval(interval);
  }, 40);
}

function spawnParticles() {
  const container = document.getElementById('hero-particles');
  if (!container) return;
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 60 + 20;
    p.style.width             = size + 'px';
    p.style.height            = size + 'px';
    p.style.left              = Math.random() * 100 + '%';
    p.style.animationDuration = (Math.random() * 12 + 8) + 's';
    p.style.animationDelay    = (Math.random() * 8) + 's';
    p.style.opacity           = Math.random() * 0.4;
    container.appendChild(p);
  }
}