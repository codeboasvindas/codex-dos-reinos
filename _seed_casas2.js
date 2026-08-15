const BASE = 'http://localhost:3000';

const NOVAS_CASAS = [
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

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function main() {
  await sleep(45000);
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

    await sleep(2000);

    const resCidade = await fetch(`${BASE}/api/cidades/${item.id_cidade}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id_casa_governante: idCasaGerado }),
    });
    const dataCidade = await resCidade.json();
    if (!resCidade.ok) throw new Error('Falha ao atualizar cidade ' + item.id_cidade + ': ' + JSON.stringify(dataCidade));

    console.log('OK', item.id_cidade, '->', item.nome, '(id_casa ' + idCasaGerado + ')');
    await sleep(2000);
  }
  console.log('\nConcluído.');
}

main().catch(e => { console.error('ERRO:', e.message); process.exit(1); });
