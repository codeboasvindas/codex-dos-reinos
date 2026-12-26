/* Códice de Elvilia */
let db = {};
let currentReinoId = null;
let currentCasaId = null;
let geo = null; // territórios e posição das cidades no mapa

const $ = (id) => document.getElementById(id);
const num = (v) => parseInt(v) || 0;
const formatarNumero = (n) => n.toLocaleString('pt-BR');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const semAcento = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const slug = (s) => semAcento(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const porNome = (a, b) => (a.nome || '').localeCompare(b.nome || '', 'pt-BR');
const plural = (n, um, varios) => `${formatarNumero(n)} ${n === 1 ? um : varios}`;
const nomeCasa = (c) => c.vila ? 'Família ' + c.nome : /^(casa|clã|ordem|chefia|alta) /i.test(c.nome || '') ? c.nome : 'Casa ' + c.nome;
const artigo = (c) => /^clã /i.test(c.nome || '') ? 'o' : 'a';
const brasao = (c, cls = '') => c.url_brasao ? `<img class="brasao-casa ${cls}" loading="lazy" src="${esc(c.url_brasao)}" alt="Brasão d${artigo(c)} ${esc(nomeCasa(c))}">` : '';
/* Vilas: cada família de vila aponta para a cidade ao redor da qual a vila fica; a casa que governa a cidade manda nela */
const acharCidade = (id) => id && (db.cidades || []).find((c) => c.id_cidade == id);
const acharCasa = (id) => id && (db.casas || []).find((c) => c.id_casa == id);
const mandante = (c) => acharCasa(c.vila ? acharCidade(c.id_cidade)?.id_casa_governante : c.id_suserano);
const familiasDe = (casa) => (db.casas || []).filter((f) => f.vila && mandante(f) === casa).sort((a, b) => a.vila.localeCompare(b.vila, 'pt-BR'));
const linkCasa = (c) => `<a href="${link(acharReino(c.id_reino), 'casas', c.id_casa)}" onclick="$('pessoa').close()">${esc(nomeCasa(c))}</a>`;
const linkCidade = (c) => `<a href="${link(acharReino(c.id_reino), 'assentamentos', 'cidade-' + c.id_cidade)}" onclick="$('pessoa').close()">${esc(c.nome)}</a>`;
const linkVila = (nome, cidade) => nome === cidade.nome ? linkCidade(cidade) : `<a href="${link(acharReino(cidade.id_reino), 'assentamentos', idVila(nome, cidade))}" onclick="$('pessoa').close()">${esc(nome)}</a>`;
const idVila = (nome, cidade) => `vila-${cidade.id_cidade}-${slug(nome)}`;
const botaoPessoa = (p, texto = p.nome) => `<button class="link" onclick="abrirPessoa('${esc(p.id_personagem)}')">${esc(texto)}</button>`;
const capitaesDe = (p) => (db.personagens || []).filter((x) => x.id_comandante && x.id_comandante == p.id_personagem && !morto(x)).sort(porNome);
const listaFamilias = (l) => l.length ? `<details class="familias"><summary>Mostrar ${plural(l.length, 'família que chefia vila', 'famílias que chefiam vilas')}</summary><ul>${l.map((f) => `<li>${linkCasa(f)}<small>${esc(f.vila)}${acharCidade(f.id_cidade) ? `, perto de ${esc(acharCidade(f.id_cidade).nome)}` : ''}</small></li>`).join('')}</ul></details>` : '';
const listaCapitaes = (p, comId) => {
  const l = capitaesDe(p);
  return l.length ? `<details class="capitaes"><summary>Mostrar ${plural(l.length, 'capitão', 'capitães')}</summary><ul>${l.map((x) => { const f = acharCasa(x.id_casa), c = acharCidade(x.id_cidade); return `<li${comId ? ` id="pessoa-${esc(x.id_personagem)}"` : ''}>${botaoPessoa(x)}<small>${[x.comando && 'Comanda ' + esc(x.comando), f ? linkCasa(f) : c && 'De ' + linkVila(x.vila, c)].filter(Boolean).join('. ')}</small></li>`; }).join('')}</ul></details>` : '';
};
const vazio = (t) => `<p class="vazio">${t}</p>`;

// Cores tiradas do escudo de cada reino. Reino novo recebe uma da reserva.
const CORES = { 'Romanovia': '#1d5137', 'Merithia': '#4a2377', 'Borghya': '#46564b', 'Borgum': '#1f4590', 'Tudora': '#a0441a', 'Garone': '#6d6b14', 'Ilhas de Vahrin': '#1f5a80', 'Zolérnia': '#8c1420', 'Trastaria': '#8a6410', 'Orsin': '#0f6370', 'Bragancia': '#84277f' };
const RESERVA = ['#5b3a1e', '#2f5d50', '#6b2d4a', '#3c4a7a'];
const corDo = (r) => CORES[r?.nome] || RESERVA[num(r?.id_reino) % RESERVA.length];

const ABAS = [['geral', 'Visão geral', 'aba-geral'], ['assentamentos', 'Assentamentos', 'aba-cidades'], ['exercito', 'Exército', 'aba-exercito'], ['casas', 'Casas e linhagens', 'aba-casas'], ['geografia', 'Geografia', 'aba-geografia'], ['enciclopedia', 'Enciclopédia', 'aba-lore']];
const reinos = () => (db.reinos || []).filter((r) => r.id_reino && r.nome);
const acharReino = (id) => reinos().find((r) => r.id_reino == id);
const link = (r, aba = 'geral', ...resto) => `#/${[slug(r.nome), aba, ...resto].join('/')}`;

function mostrarToast(msg, tipo = 'ok') {
  const t = document.createElement('div');
  t.className = 'toast' + (tipo === 'error' ? ' error' : '');
  t.innerText = msg;
  $('toast-container').appendChild(t);
  setTimeout(() => t.remove(), 4500);
}

async function apiFetch(url, opcoes = {}) {
  const res = await fetch(url, { headers: { 'Content-Type': 'application/json' }, ...opcoes });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'O servidor não respondeu como esperado.');
  return data;
}

async function init() {
  try {
    const [dados, mapa] = await Promise.all([
      apiFetch('/api/db'),
      geo || fetch('/mapa/elvilia.json').then((r) => r.json()).catch(() => ({ territorios: {}, cidades: {} }))
    ]);
    db = dados; geo = mapa;
    $('loader').hidden = true;
    montarNavegacao();
    montarInicio();
    atlas.montar();
    montarBusca();
    navegar();
  } catch (e) {
    $('loader').hidden = false;
    $('loader').innerText = 'Não foi possível abrir o códice: ' + e.message + ' Recarregue a página para tentar de novo.';
  }
}

/* ── Navegação por endereço: #/reino/aba/item ── */
function montarNavegacao() {
  $('main-nav').innerHTML = `<a href="#/">Mapa</a>` + reinos().map((r) => `<a href="${link(r)}" data-id="${esc(r.id_reino)}" style="--c:${corDo(r)}">${esc(r.nome)}</a>`).join('');
}

function navegar() {
  if (!db.reinos) return;
  const [s, aba = 'geral', item, sub] = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/');
  const reino = s && reinos().find((r) => slug(r.nome) === s);
  const pagina = !reino && PAGINAS[s] ? s : null;
  document.querySelectorAll('#main-nav a').forEach((a) => {
    const ativo = reino ? a.dataset.id == reino.id_reino : !a.dataset.id && !pagina;
    a.toggleAttribute('aria-current', ativo);
    if (ativo) a.parentNode.scrollTo({ left: a.offsetLeft - a.parentNode.clientWidth / 2 + a.clientWidth / 2 });
  });
  if ($('pessoa').open) $('pessoa').close();
  document.querySelectorAll('#mundo-nav a').forEach((a) => a.toggleAttribute('aria-current', a.dataset.pagina === pagina));
  $('view-mundo').hidden = !pagina;
  if (pagina) {
    currentReinoId = currentCasaId = null;
    $('view-home').hidden = $('view-kingdom').hidden = true;
    document.documentElement.style.removeProperty('--cor');
    abrirPagina(pagina, aba);
    return;
  }
  if (!reino) {
    currentReinoId = currentCasaId = null;
    $('view-kingdom').hidden = true;
    $('view-home').hidden = false;
    document.documentElement.style.removeProperty('--cor');
    document.title = 'Sangue, Terra e Fera: o códice de Elvilia';
    atlas.aoMostrar();
    return;
  }
  const mudou = currentReinoId != reino.id_reino || $('view-kingdom').hidden;
  $('view-home').hidden = true;
  $('view-kingdom').hidden = false;
  document.documentElement.style.setProperty('--cor', corDo(reino));
  currentReinoId = reino.id_reino;
  carregarReino(reino);
  const [slugAba, rotulo, idAba] = ABAS.find((a) => a[0] === aba) || ABAS[0];
  $('abas').innerHTML = ABAS.map((a) => `<a href="${link(reino, a[0])}"${a[0] === slugAba ? ' aria-current="page"' : ''}>${a[1]}</a>`).join('');
  document.querySelectorAll('.tab-content').forEach((c) => c.classList.toggle('active', c.id === idAba));
  $('view-kingdom').classList.toggle('compacto', slugAba !== 'geral');
  document.title = `${reino.nome}, ${rotulo.toLowerCase()}`;
  currentCasaId = null;
  $('view-lista-casas').hidden = false;
  $('view-arvore-casa').hidden = true;
  if (slugAba === 'casas' && item) {
    abrirArvoreCasa(item);
    if (sub) abrirPessoa(sub);
  } else if (item) {
    const el = $(item);
    if (el) {
      const sec = el.closest('.lore-cat-section');
      if (sec) filtrarLore(sec.id.replace('lore-sec-', ''));
      for (let d = el.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
      el.classList.add('achado');
      requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
      if (item.startsWith('pessoa-')) abrirPessoa(item.slice(7));
      return;
    }
  }
  if (mudou || item) window.scrollTo(0, 0);
}
window.addEventListener('hashchange', navegar);

/* ── Início ── */
function montarInicio() {
  const pop = (db.cidades || []).reduce((s, c) => s + num(c.populacao) + lerObs(c.obs).vilas.reduce((t, v) => t + v.populacao, 0), 0) + reinos().reduce((s, r) => s + num(r.populacao_rural), 0);
  $('resumo-mundo').innerText = `O códice reúne ${reinos().length} reinos, ${plural((db.cidades || []).length, 'assentamento', 'assentamentos')}, ${plural((db.casas || []).length, 'casa', 'casas')} e ${plural((db.personagens || []).length, 'personagem', 'personagens')}. Ao todo, vivem aqui ${formatarNumero(pop)} pessoas.`;
  $('armas-grade').innerHTML = reinos().map((r) => `<a href="${link(r)}" style="--c:${corDo(r)}">${r.url_emblema ? `<img loading="lazy" src="${esc(r.url_emblema)}" alt="Brasão de ${esc(r.nome)}">` : ''}<b>${esc(r.nome)}</b>${r.lema ? `<span>${esc(r.lema)}</span>` : ''}</a>`).join('');
  const sel = $('filtro-reino-conflitos'), atual = sel.value;
  sel.innerHTML = '<option value="">Todos</option>' + reinos().map((r) => `<option value="${esc(r.id_reino)}">${esc(r.nome)}</option>`).join('');
  sel.value = atual;
  renderizarConflitosGlobais();
  renderizarRegistrosGlobais();
}

/* Lugares da geografia: tipo, cor do ponto e ordem na legenda */
const TIPOS_LUGAR = { 'Rio': ['Rios', '#2f8fd0'], 'Lago': ['Lagos', '#8fd6ea'], 'Costa': ['Costas e mares', '#1d3f73'], 'Floresta': ['Florestas', '#1f6b35'], 'Planície': ['Planícies', '#e8c04a'], 'Jardim': ['Jardins', '#d9558f'], 'Montanha': ['Montanhas', '#8a6248'], 'Caverna': ['Cavernas', '#1a1614'], 'Marco': ['Marcos e caminhos', '#c0401f'] };
const tipoLugar = (g) => TIPOS_LUGAR[(g.tipo || '').trim()] ? g.tipo.trim() : 'Marco';
const noMapa = (g) => num(g.mapa_x) > 0 && num(g.mapa_y) > 0;

/* ── Atlas: arrastar, aproximar, escolher território ou cidade ── */
const atlas = {
  x: 0, y: 0, k: 0.2, L: 6616, A: 3958, foco: null, ponteiros: new Map(), ocultos: new Set(),
  montar() {
    const cid = (db.cidades || []);
    const terrs = reinos().filter((r) => geo.territorios[r.nome]).map((r) => `<path class="terr" data-reino="${esc(r.id_reino)}" style="--c:${corDo(r)}" d="${geo.territorios[r.nome].d}"/>`).join('');
    const pontos = cid.filter((c) => geo.cidades[c.nome]).map((c) => {
      const [x, y, t] = geo.cidades[c.nome];
      return `<circle class="cid" data-cidade="${esc(c.id_cidade)}" cx="${x}" cy="${y}" r="${t === 'C' ? 62 : 40}"><title>${esc(c.nome)}</title></circle>`;
    }).join('');
    const lugares = (db.geografia || []).filter(noMapa);
    $('atlas-svg').innerHTML = terrs + pontos + lugares.map((g) => `<g class="lugar" data-lugar="${esc(g.id_geografia)}" data-tipo="${tipoLugar(g)}" transform="translate(${num(g.mapa_x)} ${num(g.mapa_y)})"><title>${esc(g.nome)}</title><circle class="alvo"/><circle class="ponto" style="fill:${TIPOS_LUGAR[tipoLugar(g)][1]}"/></g>`).join('');
    $('legenda-lugares').innerHTML = lugares.length ? `<span>Lugares no mapa</span>${Object.keys(TIPOS_LUGAR).filter((t) => lugares.some((g) => tipoLugar(g) === t)).map((t) => `<button aria-pressed="${!this.ocultos.has(t)}" onclick="atlas.alternarTipo('${t}', this)"><i style="background:${TIPOS_LUGAR[t][1]}"></i>${TIPOS_LUGAR[t][0]}</button>`).join('')}<button class="todos" onclick="atlas.alternarTodos()">${this.ocultos.size ? 'Mostrar todos' : 'Esconder todos'}</button>` : '';
    this.filtrar(); this.raioK = 0;
    if (this.pronto) return;
    this.pronto = true;
    const el = $('atlas');
    let moveu = 0, pinca = 0;
    el.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.atlas-ficha,.atlas-controles')) return;
      this.ponteiros.set(e.pointerId, [e.clientX, e.clientY]);
      if (this.ponteiros.size === 1) moveu = 0;
      pinca = 0;
    });
    window.addEventListener('pointermove', (e) => {
      const p = this.ponteiros.get(e.pointerId);
      if (!p) return;
      const dx = e.clientX - p[0], dy = e.clientY - p[1];
      this.ponteiros.set(e.pointerId, [e.clientX, e.clientY]);
      moveu += Math.abs(dx) + Math.abs(dy);
      if (this.ponteiros.size === 2) {
        const [a, b] = [...this.ponteiros.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), r = el.getBoundingClientRect();
        if (pinca) this.zoom(d / pinca, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top);
        pinca = d;
      } else if (moveu > 5) {
        el.classList.add('arrastando');
        this.x += dx; this.y += dy; this.aplicar();
      }
    });
    const soltar = (e) => {
      if (!this.ponteiros.delete(e.pointerId)) return;
      el.classList.remove('arrastando');
      if (e.type === 'pointerup' && moveu <= 5 && !this.ponteiros.size) this.escolher(document.elementFromPoint(e.clientX, e.clientY));
    };
    window.addEventListener('pointerup', soltar);
    window.addEventListener('pointercancel', soltar);
    el.addEventListener('wheel', (e) => {
      if (!(e.ctrlKey || e.metaKey || el.classList.contains('cheia')) || e.target.closest('.atlas-ficha')) return;
      e.preventDefault();
      const r = el.getBoundingClientRect();
      this.zoom(Math.exp(-e.deltaY * 0.0016), e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    el.addEventListener('dblclick', (e) => {
      if (e.target.closest('.atlas-ficha,.atlas-controles')) return;
      const r = el.getBoundingClientRect();
      this.zoom(1.8, e.clientX - r.left, e.clientY - r.top);
    });
    window.addEventListener('resize', () => { if (!$('view-home').hidden) this.foco ? this.focar(this.foco) : this.enquadrar(); });
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && el.classList.contains('cheia')) this.telaCheia(); });
  },
  aoMostrar() { this.foco ? this.focar(this.foco) : this.enquadrar(); },
  minimo() { const e = $('atlas'); return Math.max(e.clientWidth / this.L, e.clientHeight / this.A); },
  aplicar() {
    const e = $('atlas'), w = e.clientWidth, h = e.clientHeight;
    this.k = Math.min(1.4, Math.max(this.minimo(), this.k));
    this.x = Math.min(0, Math.max(w - this.L * this.k, this.x));
    this.y = Math.min(0, Math.max(h - this.A * this.k, this.y));
    $('atlas-plano').style.transform = `translate(${this.x}px,${this.y}px) scale(${this.k})`;
    // os pontos ficam pequenos na tela em qualquer aproximação
    if (this.raioK !== this.k) {
      this.raioK = this.k;
      const r = (w < 600 ? 1.9 : 2.5) + Math.min(3.2, this.k * 4);
      document.querySelectorAll('.lugar .ponto').forEach((c) => { c.setAttribute('r', r / this.k); c.setAttribute('stroke-width', (this.k < 0.3 ? 0.9 : 1.4) / this.k); });
      document.querySelectorAll('.lugar .alvo').forEach((c) => c.setAttribute('r', Math.min(34, 13 / this.k)));
    }
    // a versão em resolução total só é baixada quando alguém se aproxima
    if (!this.nitido && this.k * devicePixelRatio > 0.44) {
      this.nitido = true;
      const i = new Image();
      i.onload = () => { $('atlas-img').src = i.src; };
      i.src = '/mapa/elvilia-6616.webp';
    }
  },
  zoom(f, cx, cy) {
    const e = $('atlas');
    cx ??= e.clientWidth / 2; cy ??= e.clientHeight / 2;
    const k = Math.min(1.4, Math.max(this.minimo(), this.k * f));
    this.x = cx - (cx - this.x) * k / this.k;
    this.y = cy - (cy - this.y) * k / this.k;
    this.k = k; this.aplicar();
  },
  focar([x0, y0, x1, y1]) {
    this.foco = [x0, y0, x1, y1];
    const e = $('atlas'), w = e.clientWidth, h = e.clientHeight;
    if (!w) return;
    this.k = Math.min(1.1, w / (x1 - x0), h / (y1 - y0));
    this.k = Math.max(this.minimo(), this.k);
    this.x = w / 2 - (x0 + x1) / 2 * this.k; this.y = h / 2 - (y0 + y1) / 2 * this.k;
    this.aplicar();
  },
  enquadrar() { this.focar([700, 420, 6420, 3330]); this.foco = null; this.limpar(); },
  limpar() { document.querySelectorAll('.marcado').forEach((m) => m.classList.remove('marcado')); $('atlas-ficha').innerHTML = ''; },
  telaCheia() {
    const c = $('atlas').classList.toggle('cheia');
    $('btn-tela-cheia').innerText = c ? 'Sair da tela cheia' : 'Tela cheia';
    document.body.style.overflow = c ? 'hidden' : '';
    this.aplicar();
  },
  escolher(alvo) {
    if (!alvo?.closest?.('#atlas-svg,#atlas-img')) return;
    const lugar = alvo.closest('[data-lugar]');
    if (lugar) this.fichaLugar(lugar.dataset.lugar);
    else if (alvo.dataset.cidade) this.fichaCidade(alvo.dataset.cidade);
    else if (alvo.dataset.reino) this.fichaReino(alvo.dataset.reino);
    else this.limpar();
  },
  fichaReino(id) {
    const r = acharReino(id);
    if (!r) return;
    this.limpar();
    document.querySelector(`.terr[data-reino="${CSS.escape(id)}"]`)?.classList.add('marcado');
    this.ficha(r.url_emblema, 'brasao', r.nome, [r.lema, `Capital: ${r.capital}`], link(r), `Entrar em ${r.nome}`);
  },
  fichaCidade(id) {
    const c = (db.cidades || []).find((q) => q.id_cidade == id), r = c && acharReino(c.id_reino);
    if (!r) return;
    this.limpar();
    document.querySelector(`.cid[data-cidade="${CSS.escape(id)}"]`)?.classList.add('marcado');
    document.querySelector(`.terr[data-reino="${CSS.escape(r.id_reino)}"]`)?.classList.add('marcado');
    this.ficha(c.url_imagem, '', c.nome, [`${c.tipo || 'Assentamento'} de ${r.nome}, ${plural(num(c.populacao), 'habitante', 'habitantes')}`], link(r, 'assentamentos', 'cidade-' + c.id_cidade), 'Ler sobre ' + c.nome);
  },
  filtrar() { document.querySelectorAll('.lugar').forEach((l) => l.toggleAttribute('hidden', this.ocultos.has(l.dataset.tipo))); },
  alternarTipo(t, b) {
    this.ocultos.has(t) ? this.ocultos.delete(t) : this.ocultos.add(t);
    b.setAttribute('aria-pressed', !this.ocultos.has(t));
    document.querySelector('#legenda-lugares .todos').innerText = this.ocultos.size ? 'Mostrar todos' : 'Esconder todos';
    this.filtrar();
  },
  alternarTodos() {
    this.ocultos = new Set(this.ocultos.size ? [] : Object.keys(TIPOS_LUGAR));
    document.querySelectorAll('#legenda-lugares button:not(.todos)').forEach((b) => b.setAttribute('aria-pressed', !this.ocultos.size));
    document.querySelector('#legenda-lugares .todos').innerText = this.ocultos.size ? 'Mostrar todos' : 'Esconder todos';
    this.filtrar();
  },
  fichaLugar(id) {
    const g = (db.geografia || []).find((q) => q.id_geografia == id), r = g && acharReino(g.id_reino);
    if (!r) return;
    this.limpar();
    document.querySelector(`.lugar[data-lugar="${CSS.escape(id)}"]`)?.classList.add('marcado');
    const resumo = (String(g.descricao || '').match(/^.*?[.!?](?=\s|$)/s) || [''])[0];
    this.ficha(g.url_imagem, '', g.nome, [`${tipoLugar(g)} de ${r.nome}`, resumo], link(r, 'geografia', 'lugar-' + g.id_geografia), 'Ler a descrição');
  },
  verLugar(id) {
    const g = db.geografia.find((q) => q.id_geografia == id);
    if (!g || !noMapa(g)) return;
    if (this.ocultos.has(tipoLugar(g))) { this.ocultos.delete(tipoLugar(g)); this.montar(); }
    const x = num(g.mapa_x), y = num(g.mapa_y);
    this.foco = [x - 700, y - 420, x + 700, y + 420];
    location.hash = '#/';
    requestAnimationFrame(() => setTimeout(() => { window.scrollTo(0, 0); this.fichaLugar(id); }, 0));
  },
  ficha(img, classe, titulo, linhas, href, botao) {
    $('atlas-ficha').innerHTML = `${img ? `<img class="fig ${classe}" src="${esc(img)}" alt="">` : '<i></i>'}<div class="corpo"><button class="fechar" onclick="atlas.limpar()" aria-label="Fechar">×</button><h2>${esc(titulo)}</h2>${linhas.filter(Boolean).map((l) => `<p>${esc(l)}</p>`).join('')}<a class="btn claro" href="${href}">${esc(botao)}</a></div>`;
  },
  verReino(r) {
    const t = geo.territorios[r.nome];
    if (t) { const [a, b, c, d] = t.caixa, m = 160; this.foco = [a - m, b - m, c + m, d + m]; }
    if ($('atlas').classList.contains('cheia')) this.telaCheia();
    location.hash = '#/';
    requestAnimationFrame(() => setTimeout(() => { window.scrollTo(0, 0); this.fichaReino(r.id_reino); }, 0));
  },
  verCidade(id) {
    const c = db.cidades.find((q) => q.id_cidade == id), p = c && geo.cidades[c.nome];
    if (!p) return;
    this.foco = [p[0] - 700, p[1] - 420, p[0] + 700, p[1] + 420];
    location.hash = '#/';
    requestAnimationFrame(() => setTimeout(() => { window.scrollTo(0, 0); this.fichaCidade(id); }, 0));
  }
};
document.addEventListener('click', (e) => { if (e.target.closest('.atlas-ficha a') && $('atlas').classList.contains('cheia')) atlas.telaCheia(); });

/* ── Busca ── */
let indice = [];
function montarBusca() {
  const add = (nome, sobre, href, peso) => nome && indice.push({ nome, sobre, href, peso, chave: semAcento(nome) });
  indice = [];
  const casas = new Map((db.casas || []).map((c) => [String(c.id_casa), c]));
  reinos().forEach((r) => add(r.nome, 'Reino', link(r), 0));
  (db.cidades || []).forEach((c) => {
    const r = acharReino(c.id_reino); if (!r) return;
    const href = link(r, 'assentamentos', 'cidade-' + c.id_cidade);
    add(c.nome, `${c.tipo || 'Assentamento'} de ${r.nome}`, href, 1);
    lerObs(c.obs).vilas.forEach((v) => add(v.nome, `Vila perto de ${c.nome}`, link(r, 'assentamentos', idVila(v.nome, c)), 4));
  });
  casas.forEach((c) => { const r = acharReino(c.id_reino); if (r) add(nomeCasa(c), c.vila ? `${c.vila}, ${r.nome}` : r.nome, link(r, 'casas', c.id_casa), c.vila ? 4 : 2); });
  (db.personagens || []).forEach((p) => {
    const c = casas.get(String(p.id_casa)), r = c && acharReino(c.id_reino);
    if (r) add(p.nome, [p.titulo, r.nome].filter(Boolean).join(', '), link(r, 'casas', c.id_casa, p.id_personagem), c.vila ? 5 : 3);
    else if (!c && p.id_comandante && acharReino(p.id_reino)) add(p.nome, [p.titulo, acharReino(p.id_reino).nome].filter(Boolean).join(', '), link(acharReino(p.id_reino), 'exercito', 'pessoa-' + p.id_personagem), 5);
  });
  (db.geografia || []).forEach((g) => { const r = acharReino(g.id_reino); if (r) add(g.nome, `${tipoLugar(g)} de ${r.nome}`, link(r, 'geografia', 'lugar-' + g.id_geografia), 2); });
  (db.lore || []).forEach((l) => { const r = acharReino(l.id_reino); if (r) add(l.nome, `${l.categoria}, ${r.nome}`, link(r, 'enciclopedia', 'verbete-' + l.id_lore), 2); });
  buscaMundo(add);
}
(function () {
  const campo = $('busca-campo'), lista = $('busca-lista');
  let achados = [], sel = -1;
  const fechar = () => { lista.hidden = true; campo.setAttribute('aria-expanded', 'false'); campo.removeAttribute('aria-activedescendant'); };
  const marcar = (i) => {
    sel = i;
    lista.querySelectorAll('[data-i]').forEach((li, n) => { li.setAttribute('aria-selected', n === i); if (n === i) { li.scrollIntoView({ block: 'nearest' }); campo.setAttribute('aria-activedescendant', li.id); } });
  };
  const ir = (i) => { if (!achados[i]) return; const h = achados[i].href; campo.value = ''; fechar(); campo.blur(); if (location.hash === h) navegar(); else location.hash = h; };
  campo.addEventListener('input', () => {
    const q = semAcento(campo.value.trim());
    if (q.length < 2) return fechar();
    achados = indice.filter((x) => x.chave.includes(q)).map((x) => [x, (x.chave.startsWith(q) ? 0 : x.chave.includes(' ' + q) ? 5 : 10) + x.peso]).sort((a, b) => a[1] - b[1]).slice(0, 14).map((x) => x[0]);
    lista.innerHTML = achados.length ? achados.map((x, i) => `<li role="option" id="achado-${i}" data-i="${i}"><b>${esc(x.nome)}</b><span>${esc(x.sobre)}</span></li>`).join('') : `<li>Nada com esse nome no códice.</li>`;
    lista.hidden = false; campo.setAttribute('aria-expanded', 'true');
    marcar(achados.length ? 0 : -1);
  });
  campo.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); marcar(Math.min(sel + 1, achados.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); marcar(Math.max(sel - 1, 0)); }
    else if (e.key === 'Enter' && !lista.hidden) ir(sel);
    else if (e.key === 'Escape') fechar();
  });
  lista.addEventListener('pointerdown', (e) => { const li = e.target.closest('[data-i]'); if (li) { e.preventDefault(); ir(+li.dataset.i); } });
  campo.addEventListener('blur', () => setTimeout(fechar, 120));
})();

/* ── Modo de edição ── */
function alternarEdicao(v = !document.body.classList.contains('editando')) {
  document.body.classList.toggle('editando', v);
  $('btn-edicao').setAttribute('aria-pressed', v);
  $('btn-edicao').innerText = v ? 'Parar de editar' : 'Editar códice';
  try { localStorage.setItem('editando', v ? '1' : ''); } catch {}
}
try { if (localStorage.getItem('editando')) alternarEdicao(true); } catch {}
const acoes = (tabela, id) => `<div class="acoes so-edicao"><button onclick="abrirModal('${tabela}','${esc(id)}')">Editar</button><button onclick="excluirRegistro('${tabela}','${esc(id)}')">Excluir</button></div>`;

/* ── Reino ── */
const guerreiros = (c) => num(c.Infantaria) + num(c.Cavalaria) + num(c.Marinha);
function carregarReino(r) {
  $('dom-reino-nome').innerText = r.nome;
  $('dom-reino-lema').innerText = r.lema || '';
  $('dom-reino-dados').innerText = [r.capital && `Capital: ${r.capital}`, r.governo && `Governo: ${r.governo}`].filter(Boolean).join('. ') + '.';
  const b = $('dom-reino-emblema'); b.hidden = !r.url_emblema; if (b.getAttribute('src') !== r.url_emblema) b.src = r.url_emblema || ''; b.alt = 'Brasão de ' + r.nome;
  const v = $('dom-reino-capital-img'); v.hidden = !r.url_img_capital; if (v.getAttribute('src') !== r.url_img_capital) v.src = r.url_img_capital || ''; v.alt = 'Vista de ' + r.capital;
  $('btn-edit-reino').onclick = () => abrirModal('reinos', r.id_reino);
  $('btn-ver-mapa').onclick = () => atlas.verReino(r);
  $('btn-ver-mapa').hidden = !geo.territorios[r.nome];

  const cidades = (db.cidades || []).filter((c) => c.id_reino == r.id_reino);
  // Povos autônomos ficam no território, mas não entram nas contas do reino
  const contadas = cidades.filter((c) => !c.autonomo), autonomas = cidades.filter((c) => c.autonomo);
  const vilas = contadas.flatMap((c) => lerObs(c.obs).vilas);
  const soma = (k) => contadas.reduce((s, c) => s + num(c[k]), 0) + vilas.reduce((s, v) => s + (v[k] || 0), 0);
  const campo = num(r.populacao_rural), pop = soma('populacao') + campo, area = num(r.area_km2);
  const inf = soma('Infantaria'), cav = soma('Cavalaria'), mar = soma('Marinha'), mil = inf + cav + mar;
  // Efetivos são a tropa permanente, contada à parte de quem pode ser convocado
  const efetivos = ['infantaria', 'cavalaria', 'marinha'].map((k) => soma('efetivo_' + k)), efe = efetivos.reduce((s, n) => s + n, 0);
  const porCento = (n, total) => (n / total * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 }) + '%';
  const tropa = (total, rotulo, ramos) => `<div><div class="n">${formatarNumero(total)}</div>${rotulo}
      ${total ? `<div class="barra" aria-hidden="true">${ramos.map((n) => `<i style="flex:${n}"></i>`).join('')}</div>` : ''}
      <div class="legenda">${['Infantaria', 'Cavalaria', 'Marinha'].map((nome, i) => `<span>${nome} <b>${formatarNumero(ramos[i])}</b></span>`).join('')}</div></div>`;
  $('censo').innerHTML = `
    <div><div class="n">${formatarNumero(pop)}</div>habitantes${campo ? `<br>${formatarNumero(campo)} no campo` : ''}${area ? `<br>em ${formatarNumero(area)} km²` : ''}</div>
    <div class="tropas">
      ${efe ? tropa(efe, `efetivos, soldados de carreira${pop ? `, ${porCento(efe, pop)} do reino` : ''}`, efetivos) : '<p class="so-edicao">Efetivos ainda não registrados. Preencha em cada assentamento.</p>'}
      ${tropa(mil, `podem ser convocados${pop ? `, ${porCento(mil, pop)} do reino` : ''}`, [inf, cav, mar])}
    </div>
    <div><div class="n">${formatarNumero(soma('navios_guerra') + soma('navios_patrulha'))}</div>navios, ${formatarNumero(soma('navios_guerra'))} de guerra e ${formatarNumero(soma('navios_patrulha'))} de patrulha</div>
    ${autonomas.map((c) => `<p class="fora-da-conta">Fora desta conta: <a href="${link(r, 'assentamentos', 'cidade-' + c.id_cidade)}">${esc(c.nome)}</a>, povo autônomo no território do reino, com ${plural(num(c.populacao), 'habitante', 'habitantes')} e ${plural(guerreiros(c), 'guerreiro', 'guerreiros')}.</p>`).join('')}`;

  const arm = (titulo, url, desc) => (url || desc) ? `<figure class="${url ? '' : 'sem'}">${url ? `<img src="${esc(url)}" alt="${titulo}" onclick="abrirLightbox(this.src)">` : ''}<figcaption><h3>${titulo}</h3><p>${esc(desc || '')}</p></figcaption></figure>` : '';
  $('armaduras').innerHTML = arm('Armadura da elite', r.url_armadura_cap, r.desc_armadura_cap) + arm('Armadura da guarda', r.url_armadura_geral, r.desc_armadura_geral);

  renderizarConflitos(r.id_reino);
  renderizarRegistros(r.id_reino);
  renderizarCidades(cidades);
  renderizarExercito(r.id_reino);
  renderizarCasas(r);
  renderizarGeografia(r.id_reino);
  renderizarLore(r.id_reino);
}

function mudarSubTab(painelId, btn) {
  const grupo = btn.closest('.subtab-group');
  grupo.querySelectorAll('.subtab-btn').forEach((b) => b.classList.toggle('active', b === btn));
  grupo.querySelectorAll('.subtab-panel').forEach((p) => p.classList.toggle('visible', p.id === painelId));
}

function abrirLightbox(url) {
  if (!url) return;
  $('lightbox-img').src = url;
  $('lightbox-overlay').style.display = 'flex';
}
function fecharLightbox() { $('lightbox-overlay').style.display = 'none'; $('lightbox-img').removeAttribute('src'); }
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { fecharLightbox(); fecharModal(); } });

/* Conflitos e registros */
const idsDoConflito = (c) => (c.reinos_ids ? c.reinos_ids.split(',') : [c.id_reino, c.id_reino_2]).filter(Boolean).map(String);
const acontecimento = (tabela, id, titulo, linhas, texto, img) => `<div class="acontecimento"><details><summary>${esc(titulo)}</summary>${linhas.filter(Boolean).map((l) => `<small>${esc(l)}</small>`).join('')}<p>${esc(texto)}</p>${img ? `<img loading="lazy" src="${esc(img)}" alt="" onclick="abrirLightbox(this.src)">` : ''}</details>${acoes(tabela, id)}</div>`;

function renderizarConflitos(idReino) {
  const l = (db.conflitos || []).filter((c) => c.id_reino == idReino && c.escopo !== 'Externo');
  $('lista-conflitos').innerHTML = l.map((c) => acontecimento('conflitos', c.id_conflito, c.nome, [], c.descricao)).join('') || vazio('Nenhuma tensão interna registrada.');
}
function renderizarConflitosGlobais() {
  const filtro = $('filtro-reino-conflitos').value;
  const l = (db.conflitos || []).filter((c) => c.escopo === 'Externo' && (!filtro || idsDoConflito(c).includes(filtro)));
  $('lista-conflitos-globais').innerHTML = l.map((c) => acontecimento('conflitos', c.id_conflito, c.nome, [idsDoConflito(c).map((i) => acharReino(i)?.nome).filter(Boolean).join(' contra '), c.subtitulo, c.data_periodo], c.descricao)).join('') || vazio('Nenhum conflito entre reinos registrado.');
}
const registro = (r, comReino) => acontecimento('registros', r.id_registro, r.titulo, [comReino && (acharReino(r.id_reino)?.nome || 'Todo o continente'), r.data_periodo], r.descricao, r.url_imagem);
function renderizarRegistros(idReino) {
  $('lista-registros').innerHTML = (db.registros || []).filter((r) => r.id_reino == idReino).map((r) => registro(r)).join('') || vazio('Nenhum registro histórico deste reino.');
}
function renderizarRegistrosGlobais() {
  $('lista-registros-globais').innerHTML = (db.registros || []).map((r) => registro(r, true)).join('') || vazio('Nenhum registro histórico.');
}

/* Assentamentos */
// A observação guarda a descrição e, depois de "Vilas:", a lista "Nome (Família X), ..."
function lerObs(obs) {
  const [texto, resto] = String(obs || '').split(/\n?\s*Vilas:\s*/);
  const vilas = [...(resto || '').matchAll(/([^,()]+)\(([^)]*)\)/g)].map((m) => {
    const [familia, ...n] = m[2].split(';').map((x) => x.trim());
    const ler = (rotulo) => num((n.find((x) => x.includes(rotulo)) || '').replace(/\D/g, ''));
    return { nome: m[1].replace(/^[\s.]+/, '').trim(), familia, populacao: ler('habitante'), Infantaria: ler('soldado'), Marinha: ler('marinheiro'), efetivo_infantaria: num((n.find((x) => /efetivos?$/.test(x)) || '').replace(/\D/g, '')), efetivo_marinha: ler('no mar') };
  });
  return vilas.length || !resto ? { texto: texto.trim(), vilas } : { texto: String(obs), vilas: [] };
}
function renderizarCidades(cidades) {
  const ORDEM = ['Capital', 'Fortaleza', 'Cidade', 'Cidade-Porto', 'Porto', 'Castelo', 'Forte', 'Forte-Porto', 'Vila', 'Vila-Porto', 'Aldeia'];
  const pos = (c) => (ORDEM.indexOf((c.tipo || '').trim()) + 1) || 99;
  const ordenadas = [...cidades].sort((a, b) => pos(a) - pos(b) || (a.tipo || '').localeCompare(b.tipo || '', 'pt-BR') || num(b.populacao) - num(a.populacao));
  const capitais = ordenadas.filter((c) => pos(c) === 1), outras = ordenadas.filter((c) => pos(c) !== 1);
  $('lista-cidades').innerHTML = cidades.length ? (capitais.length ? `<div class="grupo capital"><h2>Capital</h2><div class="povoados">${capitais.map(povoado).join('')}</div></div>` : '') +
    (outras.length ? `<div class="grupo"><h2>Outros assentamentos</h2><div class="povoados">${outras.map(povoado).join('')}</div></div>` : '') : vazio('Nenhum assentamento registrado.');
}
function povoado(c) {
  const casa = c.id_casa_governante && (db.casas || []).find((h) => h.id_casa == c.id_casa_governante);
  const { texto, vilas } = lerObs(c.obs);
  const familias = new Map((db.casas || []).filter((f) => f.vila && f.id_cidade == c.id_cidade).map((f) => [f.vila, f]));
  const linhas = [['Habitantes', c.populacao], ['Navios de guerra', c.navios_guerra], ['Navios de patrulha', c.navios_patrulha]].filter((l) => num(l[1]));
  const ramos = ['Infantaria', 'Cavalaria', 'Marinha'].map((k) => [k, num(c['efetivo_' + k.toLowerCase()]), num(c[k])]).filter((l) => l[1] || l[2]);
  // Soma da cidade com as vilas ao redor
  const naCidade = [1, 2].map((i) => ramos.reduce((s, l) => s + l[i], 0));
  const nasVilas = [vilas.reduce((s, v) => s + v.efetivo_infantaria + v.efetivo_marinha, 0), vilas.reduce((s, v) => s + v.Infantaria + v.Marinha, 0)];
  const linhaSoma = (rotulo, [a, b], cls = '') => `<tr${cls}><th scope="row">${rotulo}</th><td>${formatarNumero(a)}</td><td>${formatarNumero(b)}</td></tr>`;
  const rodape = nasVilas[0] + nasVilas[1] ? `<tfoot>${linhaSoma('Só a cidade', naCidade)}${linhaSoma('Vilas ao redor', nasVilas)}${linhaSoma('Total com as vilas', [naCidade[0] + nasVilas[0], naCidade[1] + nasVilas[1]], ' class="total"')}</tfoot>` : '';
  const tropas = ramos.length ? `<table class="tropas-cidade"><thead><tr><th scope="col">Tropas</th><th scope="col">Efetivos</th><th scope="col">${c.autonomo ? 'Guerreiros' : 'Convocáveis'}</th></tr></thead><tbody>${ramos.map((l) => `<tr><th scope="row">${l[0]}</th><td>${formatarNumero(l[1])}</td><td>${formatarNumero(l[2])}</td></tr>`).join('')}</tbody>${rodape}</table>` : '';
  return `<article class="povoado${c.url_imagem ? '' : ' sem'}" id="cidade-${esc(c.id_cidade)}">
    ${c.url_imagem ? `<img loading="lazy" src="${esc(c.url_imagem)}" alt="Vista de ${esc(c.nome)}" onclick="abrirLightbox(this.src)">` : ''}
    <div>${casa ? brasao(casa, 'mini') : ''}<h3>${esc(c.nome)}</h3>
    <p class="gov">${esc(c.tipo || 'Assentamento')}${casa ? ` sob ${artigo(casa)} <a href="${link(acharReino(casa.id_reino) || acharReino(c.id_reino), 'casas', casa.id_casa)}">${esc(nomeCasa(casa))}</a>` : ''}</p>
    ${c.autonomo ? `<p class="obs">Povo autônomo. Fica no território de ${esc(acharReino(c.id_reino)?.nome)}, mas não entra nas contas do reino.</p>` : ''}
    ${texto ? `<p class="obs">${esc(texto)}</p>` : ''}
    <dl class="numeros">${linhas.map((l) => `<dt>${l[0]}</dt><dd>${formatarNumero(num(l[1]))}</dd>`).join('')}</dl>
    ${tropas}
    ${vilas.length ? `<details class="vilas"><summary>${plural(vilas.length, 'vila ao redor', 'vilas ao redor')}</summary><ul>${vilas.map((v) => `<li id="${idVila(v.nome, c)}"><div>${esc(v.nome)}<small>${familias.get(v.nome) ? linkCasa(familias.get(v.nome)) : esc(v.familia)}</small></div>${v.populacao ? `<span>${formatarNumero(v.populacao)} hab.<small>${plural(v.Infantaria + v.Marinha, 'convocável', 'convocáveis')}${v.Marinha ? `, ${formatarNumero(v.Marinha)} no mar` : ''}</small>${v.efetivo_infantaria + v.efetivo_marinha ? `<small>${plural(v.efetivo_infantaria + v.efetivo_marinha, 'efetivo', 'efetivos')}${v.efetivo_marinha ? `, ${formatarNumero(v.efetivo_marinha)} no mar` : ''}</small>` : ''}</span>` : ''}</li>`).join('')}</ul></details>` : ''}
    ${geo.cidades[c.nome] ? `<button class="link" onclick="atlas.verCidade('${esc(c.id_cidade)}')">Ver no mapa</button>` : ''}
    ${acoes('cidades', c.id_cidade)}</div></article>`;
}

/* Exército, geografia e enciclopédia */
const verbete = (idHtml, tabela, id, nome, quem, texto, img, extra = '') => `<article class="verbete" id="${idHtml}">${img ? `<img loading="lazy" src="${esc(img)}" alt="${esc(nome)}" onclick="abrirLightbox(this.src)">` : ''}<h3>${esc(nome)}</h3>${quem ? `<p class="quem">${esc(quem)}</p>` : ''}<p>${esc(texto)}</p>${extra}${acoes(tabela, id)}</article>`;

/* Alto comando: personagens com patente de general ou almirante */
function altoComando(idReino) {
  const casas = new Map((db.casas || []).map((c) => [String(c.id_casa), c]));
  const l = (db.personagens || []).filter((p) => p.patente && !morto(p) && (casas.get(String(p.id_casa))?.id_reino || p.id_reino) == idReino)
    .sort((a, b) => /mor$/.test(b.patente) - /mor$/.test(a.patente) || porNome(a, b));
  const quadro = (prefixo, titulo) => {
    const x = l.filter((p) => p.patente.startsWith(prefixo));
    return x.length ? `<div class="grupo"><h2>${titulo}</h2><ul class="comando">${x.map((p) => { const c = casas.get(String(p.id_casa)); return `<li id="pessoa-${esc(p.id_personagem)}">${c ? brasao(c, 'mini') : ''}${botaoPessoa(p)}<small>${[esc(p.patente), c && linkCasa(c)].filter(Boolean).join(', ')}</small>${p.comando ? `<p>Comanda ${esc(p.comando)}.</p>` : ''}${listaCapitaes(p, true)}<div class="acoes so-edicao"><button onclick="abrirModal('personagens', null, '${esc(p.id_personagem)}')">Novo capitão</button></div></li>`; }).join('')}</ul></div>` : '';
  };
  return quadro('General', 'Generais') + quadro('Almirante', 'Almirantes');
}
function renderizarExercito(idReino) {
  const l = (db.exercito || []).filter((e) => e.id_reino == idReino);
  const ramos = [...new Set(['Infantaria', 'Cavalaria', ...l.map((e) => e.ramo).filter(Boolean)])];
  const comando = altoComando(idReino);
  $('lista-exercito').innerHTML = comando + (l.length ? ramos.filter((r) => l.some((u) => u.ramo === r)).map((r) => `<div class="grupo"><h2>${esc(r)}</h2><div class="verbetes">${l.filter((u) => u.ramo === r).map((u) => verbete('unidade-' + esc(u.id_exercito), 'exercito', u.id_exercito, u.nome || 'Unidade sem nome', [u.comandante && 'Comando de ' + u.comandante, u.efetivo && `${/^\d+$/.test(u.efetivo) ? formatarNumero(num(u.efetivo)) : u.efetivo} soldados`].filter(Boolean).join(', '), u.descricao, u.url_imagem)).join('')}</div></div>`).join('') : comando ? '' : vazio('Nenhuma unidade militar registrada.'));
}
function renderizarGeografia(idReino) {
  const ordem = Object.keys(TIPOS_LUGAR);
  const l = (db.geografia || []).filter((g) => g.id_reino == idReino);
  $('lista-geografia').innerHTML = l.length ? '<div class="verbetes geografia">' + ordem.map((t) => [t, l.filter((g) => tipoLugar(g) === t).sort(porNome)]).filter((x) => x[1].length).map(([t, x]) => `<section><h2><i class="bolinha" style="background:${TIPOS_LUGAR[t][1]}"></i>${TIPOS_LUGAR[t][0]}</h2>${x.map((g) => verbete('lugar-' + esc(g.id_geografia), 'geografia', g.id_geografia, g.nome, '', g.descricao, g.url_imagem, noMapa(g) ? `<button class="link" onclick="atlas.verLugar('${esc(g.id_geografia)}')">Ver no mapa</button>` : '')).join('')}</section>`).join('') + '</div>' : vazio('Nenhum lugar registrado.');
}
function renderizarLore(idReino) {
  const l = (db.lore || []).filter((x) => x.id_reino == idReino);
  if (!l.length) { $('lista-lore').innerHTML = vazio('Nenhuma entrada na enciclopédia deste reino.'); return; }
  const cats = [...new Set(l.map((x) => x.categoria || 'Outros'))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const ativa = document.querySelector('.lore-tab-btn.active')?.dataset.cat;
  const atual = cats.some((c) => slug(c) === ativa) ? ativa : slug(cats[0]);
  $('lista-lore').innerHTML = `<div class="lore-tabs">${cats.map((c) => `<button class="lore-tab-btn${slug(c) === atual ? ' active' : ''}" data-cat="${slug(c)}" onclick="filtrarLore('${slug(c)}')">${esc(c)}</button>`).join('')}</div>` +
    cats.map((c) => `<div class="lore-cat-section${slug(c) === atual ? ' visible' : ''}" id="lore-sec-${slug(c)}"><div class="verbetes">${l.filter((x) => (x.categoria || 'Outros') === c).map((x) => verbete('verbete-' + esc(x.id_lore), 'lore', x.id_lore, x.nome, '', x.descricao, x.url_imagem)).join('')}</div></div>`).join('');
}
function filtrarLore(cat) {
  document.querySelectorAll('.lore-tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.cat === cat));
  document.querySelectorAll('.lore-cat-section').forEach((s) => s.classList.toggle('visible', s.id === 'lore-sec-' + cat));
}

/* Casas */
function renderizarCasas(reino) {
  const casas = (db.casas || []).filter((c) => c.id_reino == reino.id_reino && !(c.vila && mandante(c)));
  const membros = {};
  (db.personagens || []).forEach((p) => { membros[p.id_casa] = (membros[p.id_casa] || 0) + 1; });
  const ids = new Set(casas.map((c) => String(c.id_casa))), feitas = new Set();
  const ordem = (a, b) => (b.status === 'Real') - (a.status === 'Real') || porNome(a, b);
  const bloco = (c) => {
    if (feitas.has(c.id_casa)) return '';
    feitas.add(c.id_casa);
    const n = membros[c.id_casa] || 0;
    return `<div class="casa"><a class="casa-link" href="${link(reino, 'casas', c.id_casa)}">${brasao(c)}<h3>${esc(nomeCasa(c))}</h3></a>${c.lema ? `<p class="lema">${esc(c.lema)}</p>` : ''}<p class="info">${esc([c.status, n ? plural(n, 'membro', 'membros') : 'sem membros registrados'].filter(Boolean).join(', '))}</p>${acoes('casas', c.id_casa)}${listaFamilias(familiasDe(c))}${casas.filter((v) => v.id_suserano == c.id_casa).sort(ordem).map(bloco).join('')}</div>`;
  };
  const raizes = casas.filter((c) => !c.id_suserano || !ids.has(String(c.id_suserano))).sort(ordem);
  const html = raizes.map(bloco).join('') + casas.map(bloco).join('');
  $('lista-casas-ul').innerHTML = html ? `<div class="linhagens">${html}</div>` : vazio('Nenhuma casa nobre registrada.');
}

function abrirArvoreCasa(idCasa) {
  const casa = (db.casas || []).find((c) => c.id_casa == idCasa);
  if (!casa) return;
  currentCasaId = casa.id_casa;
  $('view-lista-casas').hidden = true;
  $('view-arvore-casa').hidden = false;
  $('voltar-casas').href = link(acharReino(currentReinoId), 'casas');
  $('dom-casa-nome').innerText = nomeCasa(casa);
  $('dom-casa-lema').innerText = casa.lema || '';
  $('dom-casa-brasao').innerHTML = brasao(casa, 'grande');
  const suserana = mandante(casa), cidadeDaVila = casa.vila && acharCidade(casa.id_cidade);
  $('dom-casa-status').innerHTML = [esc(casa.status), suserana && `${casa.vila ? 'sob' : 'vassala d'}${casa.vila ? ' ' : ''}${artigo(suserana)} ${linkCasa(suserana)}`].filter(Boolean).join(', ');
  const daCasa = (db.personagens || []).filter((p) => p.id_casa == casa.id_casa && !morto(p));
  const cidades = (db.cidades || []).filter((c) => c.id_casa_governante == casa.id_casa);
  const comandantes = daCasa.filter((p) => /^(General|Almirante)/.test(p.patente)), capitaes = daCasa.filter((p) => p.id_comandante);
  const comandanteDe = (p) => db.personagens.find((x) => x.id_personagem == p.id_comandante);
  $('dom-casa-lacos').innerHTML = [
    cidadeDaVila && ['Chefia', `<li>${linkVila(casa.vila, cidadeDaVila)}<small>Vila perto de ${linkCidade(cidadeDaVila)}</small></li>`],
    cidades.length && ['Governa', cidades.map((c) => { const n = lerObs(c.obs).vilas.length; return `<li>${linkCidade(c)}<small>${esc(c.tipo || 'Assentamento')}, ${plural(num(c.populacao), 'habitante', 'habitantes')}${n ? `, ${plural(n, 'vila ao redor', 'vilas ao redor')}` : ''}</small></li>`; }).join('')],
    comandantes.length && ['No comando', comandantes.map((p) => `<li>${botaoPessoa(p)}<small>${esc(p.patente)}${p.comando ? `. Comanda ${esc(p.comando)}` : ''}</small>${listaCapitaes(p)}</li>`).join('')],
    capitaes.length && ['Na tropa', capitaes.map((p) => { const g = comandanteDe(p); return `<li>${botaoPessoa(p)}<small>${esc(p.patente || 'Capitão')}${g ? `, sob ${botaoPessoa(g)}` : ''}</small></li>`; }).join('')]
  ].filter(Boolean).map(([titulo, itens]) => `<div><h3>${titulo}</h3><ul>${itens}</ul></div>`).join('');
  $('dom-casa-vilas').innerHTML = listaFamilias(familiasDe(casa));
  $('btn-edit-casa').onclick = () => abrirModal('casas', casa.id_casa);

  desenharArvore(casa);
}

/* Árvore genealógica: segue os laços de pai/mãe e casamento mesmo quando o parente é de outra casa */
function desenharArvore(casa) {
  const todos = db.personagens || [], porId = new Map(todos.map((p) => [String(p.id_personagem), p]));
  const daCasa = (p) => p.id_casa == casa.id_casa, membros = todos.filter(daCasa);
  // id_genitor é o segundo pai ou mãe, para quem nasceu fora do casamento; nesta árvore vale o que for desta casa
  const pais = (p) => [p.id_pai, p.id_genitor].map((i) => porId.get(String(i || ''))).filter(Boolean);
  const pai = (p) => pais(p).find(daCasa) || pais(p)[0];
  // O casamento costuma estar anotado só em um dos dois
  const conjuge = (p) => porId.get(String(p.id_conjuge || '')) || todos.find((x) => x.id_conjuge && x.id_conjuge == p.id_personagem);
  const filhosDe = (p) => { const c = conjuge(p); return todos.filter((x) => (x.id_pai && (x.id_pai == p.id_personagem || (c && x.id_pai == c.id_personagem))) || (x.id_genitor && x.id_genitor == p.id_personagem)).sort((x, y) => num(y.idade) - num(x.idade)); };

  // Sobe até o ancestral mais antigo; quem entrou por casamento segue a linhagem do cônjuge
  const topo = (p) => {
    const vistos = new Set();
    for (let atual = p; ;) {
      if (vistos.has(atual)) return atual;
      vistos.add(atual);
      const c = conjuge(atual), a = pai(atual), b = c && pai(c);
      if (a && daCasa(a)) atual = a;
      else if (b && daCasa(b)) atual = c;
      else if (a && daCasa(atual) && !(c && daCasa(c) && !b && filhosDe(atual).some((f) => f.id_pai == c.id_personagem))) return a;
      else if (b && daCasa(c)) return b;
      else if (c && daCasa(c) && (!daCasa(atual) || (!a && !filhosDe(atual).some((f) => f.id_pai == atual.id_personagem) && (filhosDe(atual).length || atual.id_conjuge)))) return c;
      else return atual;
    }
  };

  const feitos = new Set();
  const cartao = (f) => {
    feitos.add(String(f.id_personagem));
    const outroPai = f.id_genitor && pais(f).find((x) => x !== pai(f));
    const outra = !daCasa(f) && (db.casas || []).find((c) => c.id_casa == f.id_casa);
    return `<button class="membro${morto(f) ? ' morto' : ''}${outra ? ' de-fora' : ''}" data-pessoa="${esc(f.id_personagem)}" onclick="abrirPessoa('${esc(f.id_personagem)}')">${f.url_imagem ? `<img src="${esc(f.url_imagem)}" alt="">` : ''}<b>${esc(f.nome)}</b>${f.titulo ? `<span>${esc(f.titulo)}</span>` : ''}${outroPai ? `<span class="outra-casa">${semAcento(outroPai.sexo).startsWith('f') ? 'Mãe' : 'Pai'}: ${esc(outroPai.nome)}</span>` : ''}${morto(f) || f.idade ? `<span>${esc(morto(f) ? f.status_vida : f.idade + ' anos')}</span>` : ''}${outra ? `<span class="outra-casa">${esc(nomeCasa(outra))}</span>` : ''}</button>`;
  };
  const familia = (f) => {
    const c = conjuge(f), par = c && !feitos.has(String(c.id_personagem)) ? c : null;
    const casal = `<div class="tree-couple">${cartao(f)}${par ? `<div class="tree-couple-link"></div>${cartao(par)}` : ''}</div>`;
    // De um ancestral de outra casa, só interessa o ramo que chega até aqui
    const filhos = filhosDe(f).filter((x) => !feitos.has(String(x.id_personagem)) && (daCasa(f) || (par && daCasa(par)) || daCasa(x) || !membros.some((m) => m.id_pai == f.id_personagem)));
    return `<div class="tree-family">${casal}${filhos.length ? `<div class="tree-children">${filhos.map(familia).join('')}</div>` : ''}</div>`;
  };

  const arvores = [], soltos = [];
  [...new Set(membros.map(topo))].forEach((r) => {
    if (feitos.has(String(r.id_personagem))) return;
    (conjuge(r) || filhosDe(r).length ? arvores : soltos).push(r);
  });
  const desenho = arvores.map((r) => feitos.has(String(r.id_personagem)) ? '' : familia(r)).join('');
  const resto = membros.filter((m) => !feitos.has(String(m.id_personagem)));
  $('dom-arvore').innerHTML = membros.length
    ? (desenho ? `<div class="gen-tree-root" tabindex="0" aria-label="Árvore genealógica"><div class="tree-roots"><svg class="tree-linhas" aria-hidden="true"></svg>${desenho}</div></div>` : '') +
      (resto.length ? `<div class="sem-laco"><h3>${desenho ? 'Ligados à casa, sem laço de sangue' : 'Membros'}</h3><div>${resto.map(cartao).join('')}</div></div>` : '')
    : vazio('Nenhum membro registrado nesta casa.');
  const quadro = document.querySelector('.gen-tree-root');
  if (!quadro) return;
  arrastarParaRolar(quadro);
  ligarArvore();
  quadro.scrollLeft = (quadro.scrollWidth - quadro.clientWidth) / 2;
}

/* As linhas saem do casal (ou do pai sozinho) e chegam à pessoa que é filha, nunca ao cônjuge dela */
function ligarArvore() {
  const raiz = document.querySelector('.tree-roots');
  if (!raiz || !raiz.offsetWidth) return;
  raiz.style.zoom = 1;
  const o = raiz.getBoundingClientRect(), linhas = [];
  raiz.querySelectorAll('.tree-children').forEach((filhos) => {
    const casal = filhos.previousElementSibling, elo = casal.querySelector('.tree-couple-link');
    const c = (elo || casal.querySelector('.membro')).getBoundingClientRect();
    const x = Math.round(c.left + c.width / 2 - o.left) + .5, y0 = elo ? c.top + 2 - o.top : c.bottom - o.top;
    const topos = [...filhos.children].map((f) => { const r = f.querySelector('.membro').getBoundingClientRect(); return [Math.round(r.left + r.width / 2 - o.left) + .5, r.top - o.top]; });
    const meio = Math.round(topos[0][1] - 20) + .5;
    linhas.push(`M${x} ${y0}V${meio}`);
    topos.forEach(([fx, fy]) => linhas.push(`M${x} ${meio}H${fx}V${fy}`));
  });
  const svg = raiz.querySelector('.tree-linhas');
  svg.setAttribute('width', raiz.offsetWidth); svg.setAttribute('height', raiz.offsetHeight);
  svg.innerHTML = `<path d="${linhas.join('')}"/>`;
  // Árvore larga encolhe para caber na tela, sem passar do ponto em que ainda se lê
  const quadro = raiz.parentElement, margem = getComputedStyle(quadro);
  const cabe = quadro.clientWidth - parseFloat(margem.paddingLeft) - parseFloat(margem.paddingRight);
  if (raiz.offsetWidth > cabe) raiz.style.zoom = Math.max(.68, cabe / raiz.offsetWidth);
}
window.addEventListener('resize', ligarArvore);
document.fonts?.ready.then(ligarArvore);

function morto(f) { return !!f.status_vida && !['vivo', 'viva'].includes(f.status_vida.trim().toLowerCase()); }

function arrastarParaRolar(el) {
  if (!el) return;
  let p = null, andou = 0;
  el.addEventListener('mousedown', (e) => { p = [e.clientX, e.clientY, el.scrollLeft, el.scrollTop]; andou = 0; });
  el.addEventListener('mousemove', (e) => { if (!p || !e.buttons) { p = null; return; } andou = Math.max(andou, Math.abs(e.clientX - p[0]) + Math.abs(e.clientY - p[1])); if (andou > 5) { el.scrollLeft = p[2] - e.clientX + p[0]; el.scrollTop = p[3] - e.clientY + p[1]; } });
  el.addEventListener('click', (e) => { if (andou > 5) { e.stopPropagation(); e.preventDefault(); } }, true);
}

function abrirPessoa(id) {
  const p = (db.personagens || []).find((x) => x.id_personagem == id);
  if (!p) return;
  const casa = (db.casas || []).find((c) => c.id_casa == p.id_casa);
  const achar = (i) => i && db.personagens.find((x) => x.id_personagem == i);
  const pais = [achar(p.id_pai), achar(p.id_genitor)].filter(Boolean), conjuge = achar(p.id_conjuge) || db.personagens.find((x) => x.id_conjuge && x.id_conjuge == p.id_personagem);
  const f = semAcento(p.sexo).startsWith('f');
  const nomes = (l) => l.map((x) => botaoPessoa(x)).join(', ');
  const filhos = db.personagens.filter((x) => (x.id_pai && (x.id_pai == p.id_personagem || (conjuge && x.id_pai == conjuge.id_personagem))) || (x.id_genitor && x.id_genitor == p.id_personagem));
  const mesmos = (x) => pais.filter((y) => y.id_personagem == x.id_pai || y.id_personagem == x.id_genitor).length;
  const irmaos = db.personagens.filter((x) => x !== p && mesmos(x));
  const gemeos = irmaos.filter((x) => p.id_genitor && mesmos(x) === 2 && p.idade && x.idade == p.idade), outros = irmaos.filter((x) => !gemeos.includes(x));
  const fatos = [esc(p.titulo), casa && acharReino(casa.id_reino) && linkCasa(casa), p.idade && esc(p.idade) + ' anos', morto(p) && esc(p.status_vida)].filter(Boolean).join(', ');
  const lacos = [pais.length && `${f ? 'filha' : 'filho'} de ${pais.map((x) => botaoPessoa(x)).join(' e ')}`, gemeos.length && `${f ? 'irmã gêmea' : 'irmão gêmeo'} de ${nomes(gemeos)}`, outros.length && `${f ? 'irmã' : 'irmão'} de ${nomes(outros)}`, conjuge && `${f ? 'casada' : 'casado'} com ${nomes([conjuge])}`, filhos.length && `${f ? 'mãe' : 'pai'} de ${nomes(filhos)}`].filter(Boolean).join('; ');
  const general = achar(p.id_comandante), origem = p.vila && acharCidade(p.id_cidade);
  const cidades = casa ? (db.cidades || []).filter((c) => c.id_casa_governante == casa.id_casa) : [];
  const lugar = origem ? `Vem de ${linkVila(p.vila, origem)}${p.vila === origem.nome ? '' : `, perto de ${linkCidade(origem)}`}.` : casa?.vila && acharCidade(casa.id_cidade) ? `A família chefia ${linkVila(casa.vila, acharCidade(casa.id_cidade))}.` : cidades.length ? `A casa governa ${cidades.map(linkCidade).join(', ')}.` : '';
  $('pessoa-corpo').innerHTML = `<button class="fechar" onclick="$('pessoa').close()">Fechar</button>${p.url_imagem ? `<img src="${esc(p.url_imagem)}" alt="Retrato de ${esc(p.nome)}">` : ''}<h2>${esc(p.nome)}</h2><p>${fatos}</p>${lacos ? `<p class="lacos">${lacos}.</p>` : ''}${lugar ? `<p>${lugar}</p>` : ''}${p.patente && p.comando ? `<p>${esc(p.patente)}. Comanda ${esc(p.comando)}${general ? `, sob ${botaoPessoa(general)}` : ''}.</p>` : ''}${listaCapitaes(p)}${p.descricao_fisica ? `<p>${esc(p.descricao_fisica)}</p>` : ''}${p.notas ? `<p>${esc(p.notas)}</p>` : ''}<div class="acoes so-edicao"><button onclick="$('pessoa').close();abrirModal('personagens','${esc(p.id_personagem)}')">Editar</button><button onclick="$('pessoa').close();excluirRegistro('personagens','${esc(p.id_personagem)}')">Excluir</button></div>`;
  $('pessoa').scrollTop = 0;
  if (!$('pessoa').open) $('pessoa').showModal();
}

/* ── Formulários ── */
function fecharModal() {
  document.getElementById('crud-modal').style.display = 'none';
}

function fecharModalFora(event) {
  if (event.target === document.getElementById('crud-modal')) fecharModal();
}

function criarCampo(label, id, valor = '', tipo = 'text', isArea = false, listId = '') {
  if (isArea) {
    return `<div class="modal-form-group"><label>${label}</label><textarea id="${id}" rows="6">${esc(valor)}</textarea></div>`;
  }
  const isImgUrl = id.includes('url_');
  const preview = isImgUrl
    ? `<div class="img-preview-box${valor ? ' visible' : ''}" id="${id}-preview"><img src="${esc(valor)}" alt=""></div>`
    : '';
  const oninput = isImgUrl ? ` oninput="atualizarPreviewImg('${id}')"` : '';
  const list = listId ? ` list="${listId}"` : '';
  return `<div class="modal-form-group"><label>${label}</label><input type="${tipo}" id="${id}" value="${esc(valor)}"${oninput}${list}>${preview}</div>`;
}

function atualizarPreviewImg(id) {
  const input = document.getElementById(id);
  const box = document.getElementById(id + '-preview');
  if (!input || !box) return;
  const url = input.value.trim();
  box.querySelector('img').src = url;
  box.classList.toggle('visible', !!url);
}

function criarSelect(label, id, valor, opcoes) {
  const opts = opcoes.map(o => `<option value="${o}" ${valor === o ? 'selected' : ''}>${o}</option>`).join('');
  return `<div class="modal-form-group"><label>${label}</label><select id="${id}">${opts}</select></div>`;
}

function abrirModal(tabela, idRegistro, ramoDefault, escopoDefault) {
  const modal = document.getElementById('crud-modal');
  const titulo = document.getElementById('modal-titulo');
  const corpo = document.getElementById('modal-corpo');
  const btnSalvar = document.getElementById('modal-save-btn');

  modal.style.display = 'flex';

  let isEdit = false;
  let item = {};

  if (idRegistro && idRegistro !== 'null') {
    isEdit = true;
    const idMap = {
      reinos: 'id_reino', cidades: 'id_cidade', casas: 'id_casa',
      personagens: 'id_personagem', lore: 'id_lore', conflitos: 'id_conflito',
      exercito: 'id_exercito', registros: 'id_registro', geografia: 'id_geografia',
      cronologia: 'id_evento', relacoes: 'id_relacao', vida: 'id_vida', trama: 'id_trama'
    };
    const idField = idMap[tabela] || ('id_' + tabela.slice(0, -1));
    item = (db[tabela] || []).find(d => d[idField] == idRegistro) || {};
  }

  titulo.innerText = isEdit ? 'Editar registro' : 'Novo registro';

  // GERAÇÃO DE FORMULÁRIO BASEADO NA TABELA
  let html = '';
  const campoReino = (rotulo, campo, vazioTexto) => `<div class="modal-form-group"><label for="f-${campo}">${rotulo}</label><select id="f-${campo}">${vazioTexto ? `<option value="">${vazioTexto}</option>` : ''}${reinos().map((r) => `<option value="${esc(r.id_reino)}" ${item[campo] == r.id_reino ? 'selected' : ''}>${esc(r.nome)}</option>`).join('')}</select></div>`;
  const selectCidade = (rotulo) => `<div class="modal-form-group"><label for="f-id_cidade">${rotulo}</label><select id="f-id_cidade"><option value="">Nenhuma</option>${(db.cidades || []).filter((c) => c.id_reino == currentReinoId || c.id_cidade == item.id_cidade).sort(porNome).map((c) => `<option value="${esc(c.id_cidade)}" ${item.id_cidade == c.id_cidade ? 'selected' : ''}>${esc(c.nome)}</option>`).join('')}</select></div>`;
  switch(tabela) {
    case 'cronologia':
      html += criarCampo('Título', 'f-titulo', item.titulo);
      html += criarCampo('Ano, só o número, para pôr em ordem (negativo antes da Queda)', 'f-ano', item.ano, 'number');
      html += criarCampo('Data como deve aparecer', 'f-data_texto', item.data_texto);
      html += campoReino('Reino', 'id_reino', 'Todo o continente');
      html += criarCampo('Descrição', 'f-descricao', item.descricao, 'text', true);
      break;

    case 'relacoes':
      html += campoReino('Primeiro reino', 'id_reino_1');
      html += campoReino('Segundo reino', 'id_reino_2');
      html += criarSelect('Tipo', 'f-tipo', item.tipo, Object.keys(TIPOS_RELACAO));
      html += criarCampo('Nome', 'f-nome', item.nome);
      html += criarCampo('Descrição', 'f-descricao', item.descricao, 'text', true);
      break;

    case 'trama':
      html += criarCampo('Título', 'f-titulo', item.titulo);
      html += criarCampo('Parte da trama', 'f-secao', item.secao, 'text', false, 'dl-secao-trama');
      html += `<datalist id="dl-secao-trama">${[...new Set((db.trama || []).map((x) => x.secao))].map((x) => `<option value="${esc(x)}">`).join('')}</datalist>`;
      html += criarCampo('Aprofundamento, o seu texto', 'f-notas', item.notas, 'text', true);
      html += criarCampo('Resumo', 'f-descricao', item.descricao, 'text', true);
      html += criarCampo('Em aberto, o que falta decidir', 'f-perguntas', item.perguntas, 'text', true);
      html += criarCampo('Quando acontece (ou idade e ocupação, se for pessoa)', 'f-quando', item.quando);
      html += criarCampo('Onde acontece (ou grupo, se for pessoa)', 'f-lugar', item.lugar);
      html += criarCampo('Posição na lista (10, 20, 30...)', 'f-ordem', item.ordem || (Math.max(0, ...(db.trama || []).map((x) => num(x.ordem))) + 10), 'number');
      break;

    case 'vida':
      html += criarCampo('Categoria (Calendário, Dinheiro, Comida, Festas, Leis...)', 'f-categoria', item.categoria);
      html += criarCampo('Nome', 'f-nome', item.nome);
      html += criarCampo('Descrição', 'f-descricao', item.descricao, 'text', true);
      html += criarCampo('URL da Imagem', 'f-url_imagem', item.url_imagem);
      break;

    case 'reinos':
      html += criarCampo('Nome', 'f-nome', item.nome);
      html += criarCampo('Capital', 'f-capital', item.capital);
      html += criarCampo('Tipo de Governo', 'f-governo', item.governo);
      html += criarCampo('Lema', 'f-lema', item.lema);
      html += criarCampo('Área em km²', 'f-area_km2', item.area_km2, 'number');
      html += criarCampo('População do campo (fora das cidades e vilas)', 'f-populacao_rural', item.populacao_rural, 'number');
      html += criarCampo('URL do Emblema', 'f-url_emblema', item.url_emblema);
      html += criarCampo('URL Imagem da Capital', 'f-url_img_capital', item.url_img_capital);
      html += criarCampo('URL Armadura Capital', 'f-url_armadura_cap', item.url_armadura_cap);
      html += criarCampo('Descrição Armadura Capital', 'f-desc_armadura_cap', item.desc_armadura_cap, 'text', true);
      html += criarCampo('URL Armadura Geral', 'f-url_armadura_geral', item.url_armadura_geral);
      html += criarCampo('Descrição Armadura Geral', 'f-desc_armadura_geral', item.desc_armadura_geral, 'text', true);
      break;
    
    case 'cidades': {
      const casasDoReino = (db.casas || []).filter(c => c.id_reino == currentReinoId && !c.vila);
      const optsCasaGov = '<option value="">— Sem casa governante —</option>' + casasDoReino.map(c =>
        `<option value="${c.id_casa}" ${item.id_casa_governante == c.id_casa ? 'selected' : ''}>${esc(c.nome)}</option>`
      ).join('');
      html += criarCampo('Nome da Cidade/Forte', 'f-nome', item.nome);
      html += criarCampo('Tipo (Capital, Cidade, Vila, Forte, Porto...)', 'f-tipo', item.tipo, 'text', false, 'dl-tipo-assentamento');
      html += `<datalist id="dl-tipo-assentamento"><option value="Capital"><option value="Cidade"><option value="Vila"><option value="Forte"><option value="Porto"><option value="Aldeia"></datalist>`;
      html += `<div class="modal-form-group"><label>Casa Governante</label><select id="f-id_casa_governante">${optsCasaGov}</select></div>`;
      html += criarCampo('URL da Imagem do Assentamento', 'f-url_imagem', item.url_imagem);
      html += `<div class="modal-form-group"><label for="f-autonomo">Entra nas contas do reino?</label><select id="f-autonomo"><option value="">Sim</option><option value="sim" ${item.autonomo ? 'selected' : ''}>Não, é um povo autônomo</option></select></div>`;
      html += criarCampo('População Habitante', 'f-populacao', item.populacao, 'number');
      html += criarCampo('Efetivos (soldados de carreira): infantaria', 'f-efetivo_infantaria', item.efetivo_infantaria, 'number');
      html += criarCampo('Efetivos (soldados de carreira): cavalaria', 'f-efetivo_cavalaria', item.efetivo_cavalaria, 'number');
      html += criarCampo('Efetivos (soldados de carreira): marinha', 'f-efetivo_marinha', item.efetivo_marinha, 'number');
      html += criarCampo('Podem ser convocados: infantaria', 'f-Infantaria', item.Infantaria, 'number');
      html += criarCampo('Podem ser convocados: cavalaria', 'f-Cavalaria', item.Cavalaria, 'number');
      html += criarCampo('Podem ser convocados: marinha', 'f-Marinha', item.Marinha, 'number');
      html += criarCampo('Navios de Guerra', 'f-navios_guerra', item.navios_guerra, 'number');
      html += criarCampo('Navios de Patrulha', 'f-navios_patrulha', item.navios_patrulha, 'number');
      html += criarCampo('Observações', 'f-obs', item.obs, 'text', true);
      break;
    }

    case 'conflitos': {
      const isExterno = item.escopo === 'Externo' || (!isEdit && escopoDefault === 'Externo');
      if (isExterno) {
        const reinosOpts = (db.reinos || []).filter(r => r.id_reino && r.nome);
        // Compatível com registros antigos que só tinham id_reino/id_reino_2
        const selecionadosStr = item.reinos_ids || [item.id_reino, item.id_reino_2].filter(Boolean).join(',');
        const selecionados = selecionadosStr.split(',').filter(Boolean).map(String);
        const checkboxesReino = reinosOpts.map(r => `
          <label class="chk-reino-label">
            <input type="checkbox" class="chk-reino-envolvido" value="${r.id_reino}" ${selecionados.includes(String(r.id_reino)) ? 'checked' : ''}>
            ${r.nome}
          </label>
        `).join('');
        html += `<input type="hidden" id="f-escopo" value="Externo">`;
        html += `<div class="modal-form-group"><label>Reinos Envolvidos (marque dois ou mais)</label><div class="chk-reino-list">${checkboxesReino}</div></div>`;
      }
      html += criarCampo('Nome / Local', 'f-nome', item.nome);
      if (isExterno) {
        html += criarCampo('Subtítulo', 'f-subtitulo', item.subtitulo);
        html += criarCampo('Data / Período', 'f-data_periodo', item.data_periodo);
      }
      html += criarCampo('Descrição do Conflito', 'f-descricao', item.descricao, 'text', true);
      break;
    }

    case 'registros':
      html += criarCampo('Título', 'f-titulo', item.titulo);
      html += criarCampo('Data / Período', 'f-data_periodo', item.data_periodo);
      html += criarCampo('Descrição', 'f-descricao', item.descricao, 'text', true);
      html += criarCampo('URL da Imagem (opcional)', 'f-url_imagem', item.url_imagem);
      break;

    case 'geografia':
      html += criarCampo('Nome do lugar', 'f-nome', item.nome);
      html += criarSelect('Tipo', 'f-tipo', tipoLugar(item), Object.keys(TIPOS_LUGAR));
      html += criarCampo('Posição no mapa, da esquerda para a direita (0 a 6616)', 'f-mapa_x', item.mapa_x, 'number');
      html += criarCampo('Posição no mapa, de cima para baixo (0 a 3958)', 'f-mapa_y', item.mapa_y, 'number');
      html += criarCampo('Descrição', 'f-descricao', item.descricao, 'text', true);
      html += criarCampo('URL da Imagem', 'f-url_imagem', item.url_imagem);
      break;

    case 'lore':
      html += criarCampo('Categoria (Fauna, Doença, Bestiário, Mitologia, Religião, Lenda, Artefato, Organização...)', 'f-categoria', item.categoria);
      html += criarCampo('Nome', 'f-nome', item.nome);
      html += criarCampo('Descrição', 'f-descricao', item.descricao, 'text', true);
      html += criarCampo('URL da Imagem Ilustrativa (Imgur, etc.)', 'f-url_imagem', item.url_imagem);
      break;

    case 'exercito':
      html += criarSelect('Ramo', 'f-ramo', item.ramo || ramoDefault || 'Infantaria', ['Infantaria', 'Cavalaria', 'Marinha', 'Arqueiros', 'Guardas de Elite', 'Engenharia de Cerco', 'Outros']);
      html += criarCampo('Nome da Unidade', 'f-nome', item.nome);
      html += criarCampo('Comandante Principal', 'f-comandante', item.comandante);
      html += criarCampo('Descrição / Táticas / Equipamento', 'f-descricao', item.descricao, 'text', true);
      html += criarCampo('URL da Imagem (uniforme, armadura, brasão)', 'f-url_imagem', item.url_imagem);
      break;

    case 'casas': {
      const outrasCasas = (db.casas || []).filter(c => c.id_reino == currentReinoId && c.id_casa != idRegistro && !c.vila);
      const optsSuserana = '<option value="">— Nenhuma (Casa Principal) —</option>' + outrasCasas.map(c =>
        `<option value="${c.id_casa}" ${item.id_suserano == c.id_casa ? 'selected' : ''}>${esc(c.nome)}</option>`
      ).join('');
      html += criarCampo('Nome da Casa', 'f-nome', item.nome);
      html += criarCampo('Status (Ex: Real, Vassalo)', 'f-status', item.status);
      html += criarCampo('Lema', 'f-lema', item.lema);
      html += `<div class="modal-form-group"><label>Casa Suserana (deixe vazio se for casa principal)</label><select id="f-id_suserano">${optsSuserana}</select></div>`;
      html += criarCampo('Vila que chefia (só para família de vila)', 'f-vila', item.vila);
      html += selectCidade('Cidade perto da vila');
      html += criarCampo('URL do Brasão', 'f-url_brasao', item.url_brasao);
      break;
    }

    case 'personagens': {
      const casaAtual = isEdit ? item.id_casa : currentCasaId;
      const membros = (db.personagens || []).filter(p => p.id_personagem != idRegistro && ((casaAtual && p.id_casa == casaAtual) || p.id_personagem == item.id_pai || p.id_personagem == item.id_genitor || p.id_personagem == item.id_conjuge));
      const optsSelect = (campo) => '<option value="">— Nenhum —</option>' + membros.map(p =>
        `<option value="${p.id_personagem}" ${item[campo] == p.id_personagem ? 'selected' : ''}>${esc(p.nome)}</option>`
      ).join('');
      const chefeMilitar = item.id_comandante || (!isEdit && ramoDefault) || '';
      const comandantes = (db.personagens || []).filter((p) => p.id_personagem == chefeMilitar || (/^(General|Almirante)/.test(p.patente) && (acharCasa(p.id_casa)?.id_reino || p.id_reino) == currentReinoId)).sort(porNome);
      html += criarSelect('Sexo', 'f-sexo', item.sexo || 'M', ['M', 'F']);
      html += criarCampo('Nome', 'f-nome', item.nome);
      html += criarCampo('Título / Posto', 'f-titulo', item.titulo);
      html += criarSelect('Patente militar', 'f-patente', item.patente || (chefeMilitar && !isEdit ? 'Capitão' : ''), ['', 'General-mor', 'General', 'Almirante-mor', 'Almirante', 'Capitão']);
      html += criarCampo('Comanda (a frota do norte, a guarda da capital...)', 'f-comando', item.comando);
      html += `<div class="modal-form-group"><label for="f-id_comandante">Serve sob (só para capitães)</label><select id="f-id_comandante"><option value="">Ninguém</option>${comandantes.map((p) => `<option value="${esc(p.id_personagem)}" ${chefeMilitar == p.id_personagem ? 'selected' : ''}>${esc(p.nome)}</option>`).join('')}</select></div>`;
      html += criarCampo('Vila de onde vem', 'f-vila', item.vila);
      html += selectCidade('Cidade perto da vila de onde vem');
      html += criarCampo('Idade', 'f-idade', item.idade, 'number');
      html += criarCampo('Status de Vida (Vivo, Viva, Falecido, Falecida)', 'f-status_vida', item.status_vida);
      html += `<div class="modal-form-group"><label>Pai / Mãe (membro desta casa)</label><select id="f-id_pai">${optsSelect('id_pai')}</select></div>`;
      html += `<div class="modal-form-group"><label for="f-id_genitor">O outro pai ou mãe, se os dois não são casados</label><select id="f-id_genitor"><option value="">Nenhum</option>${[...(db.personagens || [])].filter((x) => x.id_casa && x.id_personagem != idRegistro).sort(porNome).map((x) => `<option value="${esc(x.id_personagem)}" ${item.id_genitor == x.id_personagem ? 'selected' : ''}>${esc(x.nome)}${acharCasa(x.id_casa) ? `, ${esc(acharCasa(x.id_casa).nome)}` : ''}</option>`).join('')}</select></div>`;
      html += `<div class="modal-form-group"><label>Cônjuge (membro desta casa)</label><select id="f-id_conjuge">${optsSelect('id_conjuge')}</select></div>`;
      html += criarCampo('Notas de História', 'f-notas', item.notas, 'text', true);
      html += criarCampo('URL do Retrato', 'f-url_imagem', item.url_imagem);
      break;
    }
  }

  corpo.innerHTML = html;

  btnSalvar.onclick = async () => {
    btnSalvar.innerText = "Salvando…";
    const payload = {};
    
    if(!['reinos', 'cronologia', 'relacoes', 'vida', 'trama'].includes(tabela) && !isEdit) {
      payload.id_reino = currentReinoId || '';
    }
    if(tabela === 'personagens' && !isEdit && currentCasaId) {
      payload.id_casa = currentCasaId;
    }

    const inputs = corpo.querySelectorAll('input, textarea, select');
    inputs.forEach(inp => {
      if (inp.type === 'checkbox') return; // reinos envolvidos são coletados à parte
      const key = inp.id.replace('f-', '');
      if (inp.tagName === 'SELECT' && inp.multiple) {
        payload[key] = Array.from(inp.selectedOptions).map(o => o.value).join(',');
      } else {
        payload[key] = inp.value;
      }
    });

    const reinosMarcados = corpo.querySelectorAll('.chk-reino-envolvido:checked');
    if (reinosMarcados.length > 0 || corpo.querySelector('.chk-reino-envolvido')) {
      payload.reinos_ids = Array.from(reinosMarcados).map(c => c.value).join(',');
    }

    try {
      const method = isEdit ? 'PUT' : 'POST';
      const url = isEdit ? `/api/${tabela}/${idRegistro}` : `/api/${tabela}`;
      await apiFetch(url, { method, body: JSON.stringify(payload) });
      
      mostrarToast('Salvo no códice.');
      fecharModal();
      await init(); 
    } catch(e) {
      mostrarToast(e.message, 'error');
    } finally {
      btnSalvar.innerText = "Salvar";
    }
  };
}

async function excluirRegistro(tabela, idRegistro) {
  if(!confirm("Excluir este registro do códice? Não dá para desfazer.")) return;
  
  try {
    await apiFetch(`/api/${tabela}/${idRegistro}`, { method: 'DELETE' });
    mostrarToast('Registro excluído.');
    await init();
  } catch(e) {
    mostrarToast(e.message, 'error');
  }
}
