const BASE = 'http://localhost:3000';

// id_cidade -> { nome, lema, id_reino, id_suserano, status }
const NOVAS_CASAS = [
  // Reino 1 — Terras de Romanovos (suserano: Rovanov, id 1)
  { id_cidade: 87, id_reino: 1, id_suserano: 1, status: 'Vassalo', nome: 'Voldrik', lema: 'O gelo guarda o que o fogo esquece.' },
  { id_cidade: 88, id_reino: 1, id_suserano: 1, status: 'Vassalo', nome: 'Zimenko', lema: 'Neve funda, raiz firme.' },
  { id_cidade: 89, id_reino: 1, id_suserano: 1, status: 'Vassalo', nome: 'Draskov', lema: 'A rede não teme o gelo.' },
  { id_cidade: 91, id_reino: 1, id_suserano: 1, status: 'Vassalo', nome: 'Kalinor', lema: 'Quem teme o inverno, não verá a primavera.' },

  // Reino 2 — Principado de Medícia (suserano: Medísio, id 3)
  { id_cidade: 95,  id_reino: 2, id_suserano: 3, status: 'Vassalo', nome: 'Fiorendi',  lema: 'Quem estuda o vento, prevê a tempestade.' },
  { id_cidade: 96,  id_reino: 2, id_suserano: 3, status: 'Vassalo', nome: 'Marzetto',  lema: 'A estrada ensina mais que o mestre.' },
  { id_cidade: 97,  id_reino: 2, id_suserano: 3, status: 'Vassalo', nome: 'Ostrelli',  lema: 'O campo generoso paga em silêncio.' },
  { id_cidade: 98,  id_reino: 2, id_suserano: 3, status: 'Vassalo', nome: 'Cavendi',   lema: 'Toda jornada começa com um mapa errado.' },
  { id_cidade: 99,  id_reino: 2, id_suserano: 3, status: 'Vassalo', nome: 'Tornielli', lema: 'O atalho é a arte dos audazes.' },
  { id_cidade: 100, id_reino: 2, id_suserano: 3, status: 'Vassalo', nome: 'Ravenzo',   lema: 'Pequena vila, grandes ouvidos.' },

  // Reino 3 — Borgiath (suserano: Brenn, id 4)
  { id_cidade: 15,  id_reino: 3, id_suserano: 4, status: 'Vassalo', nome: 'Kravel',   lema: 'Barreira de ferro, promessa de aço.' },
  { id_cidade: 49,  id_reino: 3, id_suserano: 4, status: 'Vassalo', nome: 'Dorvik',   lema: 'Cinco portões, um só juramento.' },
  { id_cidade: 101, id_reino: 3, id_suserano: 4, status: 'Vassalo', nome: 'Bracken',  lema: 'A pedra sombria guarda o que é nosso.' },
  { id_cidade: 102, id_reino: 3, id_suserano: 4, status: 'Vassalo', nome: 'Vorhagen', lema: 'Vigor não se herda, se forja.' },
  { id_cidade: 103, id_reino: 3, id_suserano: 4, status: 'Vassalo', nome: 'Ilmar',    lema: 'Aço duro, vontade mais dura.' },
  { id_cidade: 104, id_reino: 3, id_suserano: 4, status: 'Vassalo', nome: 'Sten',     lema: 'Os exilados também erguem muralhas.' },

  // Reino 4 — Bourbon (suserano: Casa Orbel, id 9)
  { id_cidade: 105, id_reino: 4, id_suserano: 9, status: 'Vassalo', nome: 'Casa Sylvane',   lema: 'Onde a floresta floresce, nós protegemos.' },
  { id_cidade: 106, id_reino: 4, id_suserano: 9, status: 'Vassalo', nome: 'Casa Brumel',    lema: 'Na sombra do tronco, a casa vigia.' },
  { id_cidade: 107, id_reino: 4, id_suserano: 9, status: 'Vassalo', nome: 'Casa Montclaire',lema: 'Do alto do cerro, vemos o que vem.' },
  { id_cidade: 108, id_reino: 4, id_suserano: 9, status: 'Vassalo', nome: 'Casa Vaillant',  lema: 'O arco não erra na mata que conhece.' },
  { id_cidade: 109, id_reino: 4, id_suserano: 9, status: 'Vassalo', nome: 'Casa Duvent',    lema: 'O javali não foge, o vento sim.' },
  { id_cidade: 110, id_reino: 4, id_suserano: 9, status: 'Vassalo', nome: 'Casa Loureau',   lema: 'A montanha selvagem cede ao paciente.' },
  { id_cidade: 111, id_reino: 4, id_suserano: 9, status: 'Vassalo', nome: 'Casa Ferrand',   lema: 'O coiote ri por último.' },

  // Reino 5 — Tudória (suserano: Casa Holt, id 14)
  { id_cidade: 92,  id_reino: 5, id_suserano: 14, status: 'Vassalo', nome: 'Casa Rendel',  lema: 'O rio baixo ainda carrega segredos.' },
  { id_cidade: 93,  id_reino: 5, id_suserano: 14, status: 'Vassalo', nome: 'Casa Ashwyn',  lema: 'A maré alta não perdoa os lentos.' },
  { id_cidade: 94,  id_reino: 5, id_suserano: 14, status: 'Vassalo', nome: 'Casa Marwick', lema: 'Do outro lado da maré, resistimos.' },
  { id_cidade: 112, id_reino: 5, id_suserano: 14, status: 'Vassalo', nome: 'Casa Corvane', lema: 'Bastardos por nome, leais por sangue.' },

  // Reino 6 — Grãos-Gerais (suserano: Needle, id 17)
  { id_cidade: 113, id_reino: 6, id_suserano: 17, status: 'Vassalo', nome: 'Clã Dorvenn', lema: 'A rocha não recua, apenas espera.' },
  { id_cidade: 114, id_reino: 6, id_suserano: 17, status: 'Vassalo', nome: 'Clã Rasker',  lema: 'Sono de pedra, vigília eterna.' },
  { id_cidade: 115, id_reino: 6, id_suserano: 17, status: 'Vassalo', nome: 'Clã Ilvem',   lema: 'Quem vê longe, vê primeiro o perigo.' },
  { id_cidade: 116, id_reino: 6, id_suserano: 17, status: 'Vassalo', nome: 'Clã Bragorn', lema: 'O penhasco separa os fracos dos nossos.' },
  { id_cidade: 117, id_reino: 6, id_suserano: 17, status: 'Vassalo', nome: 'Clã Senvara', lema: 'Vila pequena, raiz que não se arranca.' },

  // Reino 7 — Ilhas de Valos (suserano: Real de Valos, id 18)
  { id_cidade: 118, id_reino: 7, id_suserano: 18, status: 'Vassalo', nome: 'Kelmar', lema: 'Quem domina o cais, domina o reino.' },
  { id_cidade: 119, id_reino: 7, id_suserano: 18, status: 'Vassalo', nome: 'Ashor',  lema: 'A onda que quebra aqui, nasceu longe.' },
  { id_cidade: 120, id_reino: 7, id_suserano: 18, status: 'Vassalo', nome: 'Tirene', lema: 'Escamas de aço, coração de sal.' },
  { id_cidade: 121, id_reino: 7, id_suserano: 18, status: 'Vassalo', nome: 'Brask',  lema: 'Âncora lançada, promessa cumprida.' },

  // Reino 8 — Império de Zolernia (suserano: Casa Cassivorn, id 20)
  { id_cidade: 122, id_reino: 8, id_suserano: 20, status: 'Nobreza', nome: 'Casa Dravmoor', lema: 'Força sem ordem é apenas ruído.' },
  { id_cidade: 123, id_reino: 8, id_suserano: 20, status: 'Nobreza', nome: 'Casa Ostwind',  lema: 'Quem guarda a fronteira, guarda o Império.' },
  { id_cidade: 124, id_reino: 8, id_suserano: 20, status: 'Nobreza', nome: 'Casa Belmarch', lema: 'Um só passo, uma só bandeira.' },

  // Reino 10 — Vasto de Orsini (suserano: Casa Orsini, id 23)
  { id_cidade: 86, id_reino: 10, id_suserano: 23, status: 'Vassalo', nome: 'Casa Torvane', lema: 'O escudo negro nunca recua.' },
];

async function main() {
  const resultados = [];
  for (const item of NOVAS_CASAS) {
    const body = {
      id_reino: item.id_reino,
      nome: item.nome,
      status: item.status,
      lema: item.lema,
      id_suserano: item.id_suserano,
    };
    const resCasa = await fetch(`${BASE}/api/casas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const dataCasa = await resCasa.json();
    if (!resCasa.ok) throw new Error('Falha ao criar casa ' + item.nome + ': ' + JSON.stringify(dataCasa));
    const idCasaGerado = dataCasa.id_gerado;

    const resCidade = await fetch(`${BASE}/api/cidades/${item.id_cidade}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id_casa_governante: idCasaGerado }),
    });
    const dataCidade = await resCidade.json();
    if (!resCidade.ok) throw new Error('Falha ao atualizar cidade ' + item.id_cidade + ': ' + JSON.stringify(dataCidade));

    resultados.push({ cidade: item.id_cidade, casa: item.nome, id_casa: idCasaGerado });
    console.log('OK', item.id_cidade, '->', item.nome, '(id_casa ' + idCasaGerado + ')');
  }
  console.log('\nTotal criado:', resultados.length);
}

main().catch(e => { console.error('ERRO:', e.message); process.exit(1); });
