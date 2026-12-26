/* Páginas do continente inteiro: linha do tempo, relações, fé e vida diária */
const PAGINAS = {
  cronologia: ['Linha do tempo', renderizarCronologia],
  relacoes: ['Relações entre os reinos', renderizarRelacoes],
  fe: ['A fé no continente', renderizarFe],
  vida: ['A vida no continente', renderizarVida],
  trama: ['Trama', renderizarTrama]
};
const ROTULOS = { cronologia: 'Linha do tempo', relacoes: 'Relações', fe: 'Fé', vida: 'Vida diária', trama: 'Trama' };
$('mundo-nav').innerHTML = Object.keys(PAGINAS).map((p) => `<a href="#/${p}" data-pagina="${p}">${ROTULOS[p]}</a>`).join('');

function abrirPagina(pagina, item) {
  $('mundo-titulo').innerText = PAGINAS[pagina][0];
  document.title = PAGINAS[pagina][0];
  PAGINAS[pagina][1](item);
  const alvo = item && item !== 'geral' && $(item);
  if (alvo) { alvo.classList.add('achado'); requestAnimationFrame(() => alvo.scrollIntoView({ block: 'start' })); } else window.scrollTo(0, 0);
}
const botaoNovo = (tabela, rotulo) => `<div class="linha-acoes so-edicao"><button class="btn" onclick="abrirModal('${tabela}', null)">${rotulo}</button></div>`;
const etiquetaReino = (id) => { const r = acharReino(id); return r ? `<a class="etiqueta" style="--c:${corDo(r)}" href="${link(r)}">${esc(r.nome)}</a>` : '<span class="etiqueta">Todo o continente</span>'; };

function buscaMundo(add) {
  (db.cronologia || []).forEach((e) => add(e.titulo, 'Linha do tempo', '#/cronologia/evento-' + e.id_evento, 3));
  (db.vida || []).forEach((v) => add(v.nome, v.categoria, '#/vida/vida-' + v.id_vida, 2));
  (db.trama || []).forEach((x) => add(x.titulo, `Trama, ${x.secao}`, '#/trama/trama-' + x.id_trama, 4));
  (db.relacoes || []).forEach((r) => add(r.nome, 'Relações entre os reinos', '#/relacoes/relacao-' + r.id_relacao, 3));
}

/* Linha do tempo */
function renderizarCronologia(item) {
  const l = [...(db.cronologia || [])].sort((a, b) => num(a.ano) - num(b.ano));
  const atual = $('filtro-cronologia')?.value || '';
  $('mundo-corpo').innerHTML = `<p class="intro">Os anos são contados a partir da Queda de Montalvar. Quem escreve a data é sempre um Ouvinte, e por isso quase todas são aproximadas.</p>
    ${botaoNovo('cronologia', 'Novo acontecimento')}
    <p class="filtro"><label for="filtro-cronologia">Reino</label> <select id="filtro-cronologia"><option value="">Todos</option>${reinos().map((r) => `<option value="${esc(r.id_reino)}">${esc(r.nome)}</option>`).join('')}</select></p>
    <ol class="tempo" id="tempo"></ol>`;
  const sel = $('filtro-cronologia');
  sel.value = item && item !== 'geral' ? '' : atual;
  sel.onchange = () => {
    const v = l.filter((e) => !sel.value || !e.id_reino || e.id_reino == sel.value);
    $('tempo').innerHTML = v.map((e) => `<li id="evento-${esc(e.id_evento)}" style="--c:${acharReino(e.id_reino) ? corDo(acharReino(e.id_reino)) : 'var(--tinta)'}"><div class="ano">${esc(e.data_texto || e.ano)}</div><div><h2>${esc(e.titulo)}</h2>${etiquetaReino(e.id_reino)}<p>${esc(e.descricao)}</p>${acoes('cronologia', e.id_evento)}</div></li>`).join('') || vazio('Nenhum acontecimento registrado.');
  };
  sel.onchange();
}

/* Relações: roda de brasões ligada por linhas, com a lista embaixo */
const TIPOS_RELACAO = { 'Conflito': ['#a3221b', ''], 'Aliança': ['#1f6b35', ''], 'Comércio': ['#96690a', '26 12'], 'Fé': ['#5a2f8c', '8 12'], 'Intriga': ['#47524a', '3 11'] };
let relacaoReino = '', relacaoTipo = '';
function renderizarRelacoes() {
  const rs = reinos(), C = 500, raio = 385;
  const pos = Object.fromEntries(rs.map((r, i) => { const a = i / rs.length * 2 * Math.PI - Math.PI / 2; return [r.id_reino, [C + raio * Math.cos(a), C + raio * Math.sin(a)]]; }));
  const todas = (db.relacoes || []).filter((x) => pos[x.id_reino_1] && pos[x.id_reino_2]);
  const vale = (x) => (!relacaoReino || x.id_reino_1 == relacaoReino || x.id_reino_2 == relacaoReino) && (!relacaoTipo || x.tipo === relacaoTipo);
  const par = {};
  const linhas = todas.map((x) => {
    const [a, b] = [pos[x.id_reino_1], pos[x.id_reino_2]], k = [x.id_reino_1, x.id_reino_2].sort().join('-');
    par[k] = (par[k] || 0) + 1;
    const f = 0.22 + (par[k] - 1) * 0.3, m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const [cor, traco] = TIPOS_RELACAO[x.tipo] || TIPOS_RELACAO.Intriga;
    return `<path class="${vale(x) ? '' : 'apagada'}" d="M${a} Q${[m[0] + (C - m[0]) * f, m[1] + (C - m[1]) * f]} ${b}" stroke="${cor}" stroke-dasharray="${traco}"><title>${esc(x.nome)}</title></path>`;
  }).join('');
  const nos = rs.map((r) => {
    const [x, y] = pos[r.id_reino];
    return `<g class="no${r.id_reino == relacaoReino ? ' ativo' : ''}" role="button" tabindex="0" aria-pressed="${r.id_reino == relacaoReino}" aria-label="${esc(r.nome)}" data-id="${esc(r.id_reino)}" style="--c:${corDo(r)}"><circle cx="${x}" cy="${y}" r="52"/>${r.url_emblema ? `<image href="${esc(r.url_emblema)}" x="${x - 34}" y="${y - 40}" width="68" height="80"/>` : ''}<text x="${x}" y="${y + 80}">${esc(r.nome)}</text></g>`;
  }).join('');
  const lista = todas.filter(vale);
  $('mundo-corpo').innerHTML = `<p class="intro">Cada linha é um laço entre dois reinos. Escolha um brasão para ver só os laços dele.</p>
    ${botaoNovo('relacoes', 'Nova relação')}
    <div class="lore-tabs" role="group" aria-label="Tipo de laço">${['', ...Object.keys(TIPOS_RELACAO)].map((t) => `<button class="lore-tab-btn${t === relacaoTipo ? ' active' : ''}" aria-pressed="${t === relacaoTipo}" data-tipo="${t}">${t ? `<svg width="30" height="8" aria-hidden="true"><path d="M0 4H30" stroke="${TIPOS_RELACAO[t][0]}" stroke-width="4" stroke-dasharray="${TIPOS_RELACAO[t][1] && TIPOS_RELACAO[t][1].split(' ').map((n) => n / 3).join(' ')}"/></svg> ` : ''}${t || 'Todos'}</button>`).join('')}</div>
    <div class="teia"><svg viewBox="-20 40 1040 960" aria-label="Laços entre os reinos">${linhas}${nos}</svg>
    <div class="teia-lista" aria-live="polite">${relacaoReino ? `<p>Laços de ${esc(acharReino(relacaoReino).nome)}. <button class="link" id="ver-todos">Ver todos os reinos</button></p>` : ''}
    ${lista.map((x) => `<article class="verbete" id="relacao-${esc(x.id_relacao)}" style="--c:${(TIPOS_RELACAO[x.tipo] || TIPOS_RELACAO.Intriga)[0]}"><h3>${esc(x.nome)}</h3><p class="quem">${esc(x.tipo)}: ${esc(acharReino(x.id_reino_1).nome)} e ${esc(acharReino(x.id_reino_2).nome)}</p><p>${esc(x.descricao)}</p>${acoes('relacoes', x.id_relacao)}</article>`).join('') || vazio('Nenhum laço deste tipo.')}</div></div>`;
  const escolher = (id) => { relacaoReino = relacaoReino == id ? '' : id; renderizarRelacoes(); };
  document.querySelectorAll('.teia .no').forEach((g) => {
    g.onclick = () => escolher(g.dataset.id);
    g.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const id = g.dataset.id; escolher(id); document.querySelector(`.teia .no[data-id="${id}"]`).focus(); } };
  });
  document.querySelectorAll('#mundo-corpo [data-tipo]').forEach((b) => { b.onclick = () => { relacaoTipo = b.dataset.tipo; renderizarRelacoes(); }; });
  if ($('ver-todos')) $('ver-todos').onclick = () => escolher(relacaoReino);
}

/* Fé: os registros gerais (sem reino) sobre a fé e o verbete de religião de cada reino */
function renderizarFe() {
  const gerais = (db.registros || []).filter((r) => !r.id_reino && /escuta|sil[eê]ncio/i.test(r.titulo));
  const fes = (db.lore || []).filter((l) => slug(l.categoria) === 'religiao' && acharReino(l.id_reino)).sort(porNome);
  $('mundo-corpo').innerHTML = `<div class="fe-geral">${gerais.map((r) => `<article><h2>${esc(r.titulo)}</h2><p>${esc(r.descricao)}</p>${acoes('registros', r.id_registro)}</article>`).join('')}</div>
    <h2 class="separa">Como cada reino escuta</h2>
    <div class="verbetes">${fes.map((l) => `<article class="verbete" id="fe-${esc(l.id_lore)}"><h3>${esc(l.nome)}</h3>${etiquetaReino(l.id_reino)}<p>${esc(l.descricao)}</p>${acoes('lore', l.id_lore)}</article>`).join('')}</div>`;
}

/* Vida diária */
function renderizarVida() {
  const l = db.vida || [], cats = [...new Set(l.map((v) => v.categoria || 'Outros'))];
  $('mundo-corpo').innerHTML = `<p class="intro">O que vale em quase todo lugar. O que cada reino tem de seu está na enciclopédia dele.</p>${botaoNovo('vida', 'Novo verbete')}` +
    (cats.map((c) => `<section class="grupo"><h2>${esc(c)}</h2><div class="verbetes">${l.filter((v) => (v.categoria || 'Outros') === c).map((v) => verbete('vida-' + esc(v.id_vida), 'vida', v.id_vida, v.nome, '', v.descricao, v.url_imagem)).join('')}</div></section>`).join('') || vazio('Nada registrado ainda.'));
}

/* Trama: visão geral do livro, uma aba por vez. As seções vêm da planilha:
   "Parte..." vira linha do tempo, "Quem é quem" agrupa pessoas pelo campo lugar, e o resto é texto corrido */
const guardaTrama = {
  ler() { try { return JSON.parse(localStorage.getItem('trama-dobras')) || {}; } catch { return {}; } },
  por(chave, aberto) { try { localStorage.setItem('trama-dobras', JSON.stringify({ ...this.ler(), [chave]: aberto })); } catch { /* sem armazenamento, só não lembra */ } }
};
function renderizarTrama(item) {
  const l = [...(db.trama || [])].sort((a, b) => num(a.ordem) - num(b.ordem)), secaoDe = (x) => x.secao || 'Outros';
  const secoes = [...new Set(l.map(secaoDe))], abertas = l.filter((x) => x.perguntas), DECIDIR = 'Falta decidir';
  const abas = [...secoes, ...(abertas.length ? [DECIDIR] : [])];
  const pedido = l.find((x) => 'trama-' + x.id_trama === item);
  const atual = pedido ? secaoDe(pedido) : abas.find((s) => slug(s) === item) || abas[0];
  const href = (s) => '#/trama/' + slug(s), curto = (s) => s.replace(/^(Parte \d+):.*/, '$1');
  const paragrafos = (t) => esc(t).replace(/\n+/g, '</p><p>');
  const pessoa = (nome) => (db.personagens || []).find((p) => p.nome === nome);
  const resto = (x) => `<p>${paragrafos(x.descricao)}</p>
    ${x.perguntas ? `<p class="em-aberto"><b>Falta decidir:</b> ${esc(x.perguntas)}</p>` : ''}
    ${x.notas ? `<div class="meu-texto"><b>Aprofundamento</b><p>${paragrafos(x.notas)}</p></div>` : ''}${acoes('trama', x.id_trama)}`;
  const id = (x) => `id="trama-${esc(x.id_trama)}"`;
  // Dobras: trechos começam fechados, grupos começam abertos, e o navegador lembra o que você mudou
  const dobras = guardaTrama.ler();
  const dobra = (chave, padrao, cabeca, dentro, classe) => `<details class="${classe}" data-dobra="${esc(chave)}"${(dobras[chave] ?? padrao) ? ' open' : ''}><summary>${cabeca}</summary>${dentro}</details>`;
  const grupo = (g, dentro, n) => dobra('grupo-' + slug(atual) + '-' + slug(g), true, `<h2>${esc(g)}</h2><small>${n}</small>`, dentro, 'grupo dobra-grupo');
  const eventos = l.filter((x) => /^parte/i.test(secaoDe(x)));
  const seguir = (x) => { const i = eventos.indexOf(x), a = eventos[i - 1], b = eventos[i + 1]; return `<p class="seguir">${a ? `<a href="#/trama/trama-${esc(a.id_trama)}">Antes: ${esc(a.titulo)}</a>` : ''}${b ? `<a href="#/trama/trama-${esc(b.id_trama)}">Depois: ${esc(b.titulo)}</a>` : ''}</p>`; };
  const itens = l.filter((x) => secaoDe(x) === atual);
  let corpo;
  if (!l.length) corpo = vazio('Nenhum trecho escrito ainda.');
  else if (atual === DECIDIR) {
    corpo = `<p class="intro">Perguntas que só você responde. Quando resolver uma, escreva no Aprofundamento do trecho e apague a pergunta.</p>` +
      secoes.map((s) => [s, abertas.filter((x) => secaoDe(x) === s)]).filter(([, a]) => a.length).map(([s, a]) => grupo(s, `<ul class="decidir">${a.map((x) => `<li><a href="#/trama/trama-${esc(x.id_trama)}">${esc(x.titulo)}</a><span>${esc(x.perguntas)}</span></li>`).join('')}</ul>`, a.length)).join('');
  } else if (/^parte/i.test(atual)) {
    const resumo = l.find((x) => x.titulo === atual && secaoDe(x) !== atual);
    corpo = `<h2 class="titulo-parte">${esc(atual)}</h2>${resumo ? `<p class="intro">${esc(resumo.descricao)}</p>` : ''}
      <ol class="tempo">${itens.map((x) => `<li ${id(x)} style="--c:var(--rio)"><div class="ano">${esc(x.quando)}</div><div>${dobra('trama-' + x.id_trama, false, `<h3>${esc(x.titulo)}</h3>${x.lugar ? `<small>${esc(x.lugar)}${x.notas ? ', com aprofundamento' : ''}</small>` : ''}`, resto(x) + seguir(x), 'dobra-trecho')}</div></li>`).join('')}</ol>`;
  } else if (itens.every((x) => x.lugar)) {
    corpo = [...new Set(itens.map((x) => x.lugar))].map((g) => grupo(g, `<div class="verbetes">${itens.filter((x) => x.lugar === g).map((x) => `<article class="verbete" ${id(x)}><h3>${esc(x.titulo)}</h3>${x.quando ? `<p class="quem">${esc(x.quando)}</p>` : ''}${resto(x)}${pessoa(x.titulo) ? `<p>${botaoPessoa(pessoa(x.titulo), 'Ver a ficha no códice')}</p>` : ''}</article>`).join('')}</div>`, itens.filter((x) => x.lugar === g).length)).join('');
  } else {
    corpo = `<div class="resumo-trama">${itens.map((x) => `<article ${id(x)}><h2>${secoes.includes(x.titulo) ? `<a href="${href(x.titulo)}">${esc(x.titulo)}</a>` : esc(x.titulo)}</h2>${resto(x)}${secoes.includes(x.titulo) ? dobra('mapa-' + x.id_trama, false, `Ver os ${l.filter((y) => secaoDe(y) === x.titulo).length} trechos`, `<ol class="mapa-parte">${l.filter((y) => secaoDe(y) === x.titulo).map((y) => `<li><a href="#/trama/trama-${esc(y.id_trama)}">${esc(y.titulo)}</a></li>`).join('')}</ol>`, 'dobra-mapa') : ''}</article>`).join('')}</div>`;
  }
  const i = abas.indexOf(atual), vizinho = (s, r) => s ? `<a href="${href(s)}">${r}: ${esc(s)}</a>` : '<span></span>';
  $('mundo-corpo').innerHTML = `<nav class="lore-tabs abas-trama" aria-label="Partes da trama">${abas.map((s) => `<a class="lore-tab-btn${s === atual ? ' active' : ''}" href="${href(s)}"${s === atual ? ' aria-current="page"' : ''} title="${esc(s)}">${esc(curto(s))}${s === DECIDIR ? ` (${abertas.length})` : ''}</a>`).join('')}</nav>
    ${botaoNovo('trama', 'Novo trecho')}${corpo.includes('data-dobra') ? '<p class="dobrar-tudo"><button class="link" data-tudo="1">Abrir tudo</button><button class="link" data-tudo="">Fechar tudo</button></p>' : ''}<div class="trama">${corpo}</div>
    ${l.length ? `<nav class="trama-passos" aria-label="Seguir a leitura">${vizinho(abas[i - 1], 'Anterior')}${vizinho(abas[i + 1], 'Próxima')}</nav>` : ''}`;
  const todas = [...document.querySelectorAll('#mundo-corpo [data-dobra]')];
  const alvo = pedido && document.querySelector(`#mundo-corpo [data-dobra="trama-${pedido.id_trama}"]`);
  const dentroDe = pedido && $(item).closest('[data-dobra]');
  [alvo, dentroDe].forEach((d) => { if (d) d.open = true; });
  todas.forEach((d) => { d.querySelector('summary').addEventListener('click', () => guardaTrama.por(d.dataset.dobra, !d.open)); });
  document.querySelectorAll('[data-tudo]').forEach((b) => { b.onclick = () => todas.forEach((d) => { d.open = !!b.dataset.tudo; guardaTrama.por(d.dataset.dobra, d.open); }); });
  const abaAtual = document.querySelector('.abas-trama .active');
  if (abaAtual) abaAtual.parentNode.scrollLeft = abaAtual.offsetLeft - abaAtual.parentNode.clientWidth / 2 + abaAtual.clientWidth / 2;
}
