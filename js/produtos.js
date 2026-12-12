// ===== Catálogo HDA Eletroshop =====
const SEM_PRECO = 'Preço no Mercado Livre';
const WHATSAPP = 'https://wa.me/5521999829021';
const produtos = [
  // Produto EXCLUSIVO da HDA (fictício, criado para o projeto): vendido só pelo WhatsApp
  { nome: 'Console HDA Nova X1 2 TB', descricao: 'Edição exclusiva, vendida só na HDA. Potência de sobra para jogar em 4K com fluidez e sem travar.', categoria: 'Eletrônicos', imagem: 'img/hda-console-nova.svg', preco: 'Consulte o preço no WhatsApp', exclusivo: true,
    pecas: ['Processador de 8 núcleos e 16 threads, até 4,5 GHz', 'Placa de vídeo com 16 GB GDDR7 e ray tracing', '32 GB de memória RAM DDR5', 'SSD NVMe de 2 TB ultrarrápido', 'Imagem em 4K a 120 Hz, com HDMI 2.1', 'Wi-Fi 7, Bluetooth 5.4 e refrigeração líquida silenciosa'] },
  { nome: 'Smart TV Samsung 70" Crystal 4K', descricao: 'Resolução 4K e sistema Tizen, em 70 polegadas.', categoria: 'Eletrônicos', imagem: 'img/smart-tv-4k.png', mlId: null, mlUrl: 'https://lista.mercadolivre.com.br/samsung-crystal-uhd-4k' },
  { nome: 'Geladeira Electrolux Frost Free 261 L', descricao: 'Frost Free, prática para o dia a dia.', categoria: 'Eletrodomésticos', imagem: 'img/geladeira-frost-free.png', mlId: 'MLB1015256531', mlUrl: 'https://produto.mercadolivre.com.br/MLB-1015256531-geladeira-electrolux-frost-free-261-litros-branco-df35a-110v-_JM' },
  { nome: 'Notebook Lenovo IdeaPad 3', descricao: 'Ryzen 7, 8 GB de RAM e SSD.', categoria: 'Eletrônicos', imagem: 'img/notebook-lenovo-ideapad-3.png', mlId: 'MLB2217919790', mlUrl: 'https://produto.mercadolivre.com.br/MLB-2217919790-notebook-lenovo-ideapad-3-r7-5700u-8gb-256gb-ssd-w11-156-_JM' },
  { nome: 'Smartphone Samsung Galaxy A16 128 GB', descricao: '128 GB de armazenamento e tela de 6,7 polegadas.', categoria: 'Eletrônicos', imagem: 'img/galaxy-a16-128gb.webp', mlId: 'MLB5405500286', mlUrl: 'https://produto.mercadolivre.com.br/MLB-5405500286-smartphone-samsung-galaxy-a16-4g-128gb-4gb-ram-dual-sim-67-_JM' },
  { nome: 'Fone Bluetooth JBL Tune 510BT', descricao: 'Sem fio, com microfone e bateria de longa duração.', categoria: 'Acessórios', imagem: 'img/fone-bluetooth-jbl.png', mlId: 'MLB1894048621', mlUrl: 'https://produto.mercadolivre.com.br/MLB-1894048621-fone-bluetooth-jbl-tune-510bt-pure-bass-sem-fio-c-microfone-_JM' },
  { nome: 'Micro-ondas Brastemp 32 L BMS46AB', descricao: '32 litros, com Menu Gourmet.', categoria: 'Eletrodomésticos', imagem: 'img/microondas-brastemp.png', mlId: 'MLB2604859973', mlUrl: 'https://produto.mercadolivre.com.br/MLB-2604859973-micro-ondas-32-litros-com-menu-gourmet-bms46ab-brastemp-_JM' },
  { nome: 'Lavadora Electrolux 14,5 kg LEP15', descricao: 'Cesto inox e tecnologia Jet&Clean.', categoria: 'Eletrodomésticos', imagem: 'img/lavadora-electrolux.png', mlId: null, mlUrl: 'https://www.mercadolivre.com.br/maquina-de-lavar-electrolux-145kg-cesto-inox-lep15-preto/p/MLB50374755' },
  { nome: 'Ventilador Torre WAP Air Silence', descricao: '4 velocidades, oscilação e controle remoto.', categoria: 'Eletrodomésticos', imagem: 'img/ventilador-torre-wap.webp', mlId: 'MLB3636981986', mlUrl: 'https://produto.mercadolivre.com.br/MLB-3636981986-ventilador-torre-wap-air-silence-ajuste-de-4-velocidades-70w-_JM' },
  { nome: 'Air Fryer Mondial Family 4 L', descricao: '4 litros, 1500 W e controle de temperatura.', categoria: 'Eletrodomésticos', imagem: 'img/air-fryer-mondial.jpg', mlId: 'MLB4133351422', mlUrl: 'https://produto.mercadolivre.com.br/MLB-4133351422-fritadeira-air-fryer-mondial-family-4l-afn-40-bfs-220v-_JM' }
];
const DESTAQUES = [0, 1, 2, 4]; // Console HDA (exclusivo), TV, geladeira, Galaxy A16
const CATEGORIAS = ['Todos', 'Exclusivos', 'Eletrodomésticos', 'Eletrônicos', 'Acessórios'];
let categoriaAtual = 'Todos';

const escapar = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[c]));
const normalizar = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function cardProduto(p) {
  const ex = !!p.exclusivo;
  const url = ex
    ? `${WHATSAPP}?text=${encodeURIComponent('Olá! Tenho interesse no ' + p.nome + '.')}`
    : p.mlUrl;
  const botao = ex
    ? `<a class="btn btn-wa" href="${escapar(url)}" target="_blank" rel="noopener noreferrer">Pedir no WhatsApp</a>`
    : `<a class="btn btn-blue" href="${escapar(url)}" target="_blank" rel="noopener noreferrer">Ver no Mercado Livre <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg></a>`;
  return `
  <article class="card${ex ? ' excl' : ''}">
    <a class="foto" href="${escapar(url)}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">${ex ? '<span class="selo-excl">Exclusivo HDA</span>' : ''}<img src="${escapar(p.imagem)}" alt="" loading="lazy"></a>
    <div class="corpo">
      <span class="cat">${escapar(p.categoria)}</span>
      <h3>${escapar(p.nome)}</h3>
      <p>${escapar(p.descricao)}</p>
      ${p.pecas ? '<ul class="ficha">' + p.pecas.map(x => '<li>' + escapar(x) + '</li>').join('') + '</ul>' : ''}
      <div class="preco">${escapar(p.preco || SEM_PRECO)}</div>
      ${botao}
    </div>
  </article>`;
}

function renderDestaques() {
  const el = document.getElementById('destaques');
  if (el) el.innerHTML = DESTAQUES.map(i => cardProduto(produtos[i])).join('');
}

function renderAbas() {
  const el = document.getElementById('abas');
  if (!el) return;
  el.innerHTML = CATEGORIAS.map(c =>
    `<button type="button" aria-pressed="${c === categoriaAtual}" data-cat="${escapar(c)}">${c === 'Todos' ? 'Todos os produtos' : c === 'Exclusivos' ? 'Exclusivos HDA' : c}</button>`).join('');
}

function renderLista() {
  const grade = document.getElementById('grade');
  if (!grade) return;
  const termo = normalizar((document.getElementById('busca').value || '').trim());
  const lista = produtos.filter(p =>
    (categoriaAtual === 'Todos' || (categoriaAtual === 'Exclusivos' ? p.exclusivo : p.categoria === categoriaAtual)) &&
    (!termo || normalizar(p.nome + ' ' + p.descricao + ' ' + p.categoria).includes(termo)));
  document.getElementById('contagem').textContent =
    lista.length === 1 ? '1 produto encontrado.' : lista.length + ' produtos encontrados.';
  grade.innerHTML = lista.length
    ? lista.map(cardProduto).join('')
    : '<div class="vazio"><b>Nenhum produto encontrado</b><span>Confira a grafia ou escolha outra categoria.</span></div>';
}

function iniciarCatalogo() {
  const grade = document.getElementById('grade');
  if (!grade) return;
  const busca = document.getElementById('busca');
  const params = new URLSearchParams(location.search);
  const cat = params.get('categoria');
  if (cat && CATEGORIAS.includes(cat)) categoriaAtual = cat;
  if (params.get('busca')) busca.value = params.get('busca');
  renderAbas(); renderLista();
  document.getElementById('abas').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    categoriaAtual = b.dataset.cat; renderAbas(); renderLista();
  });
  busca.addEventListener('input', renderLista);
  busca.form.addEventListener('submit', e => e.preventDefault());
}

// ===== Dados atualizados do Mercado Livre (opcional) =====
// Se a API responder, atualiza nome, preço, foto e link. Se falhar, mantém os dados locais.
async function buscarItemML(p) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 6000);
  try {
    const r = await fetch(`https://api.mercadolibre.com/items/${p.mlId}`, { signal: ctrl.signal });
    if (!r.ok) return false;
    const item = await r.json();
    if (item.title) p.nome = item.title;
    if (typeof item.price === 'number') p.preco = item.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    if (item.pictures && item.pictures[0] && item.pictures[0].secure_url) p.imagem = item.pictures[0].secure_url;
    if (item.permalink) p.mlUrl = item.permalink;
    return true;
  } catch (e) { return false; } finally { clearTimeout(timer); }
}
async function carregarDadosMercadoLivre() {
  const r = await Promise.all(produtos.filter(p => p.mlId).map(buscarItemML));
  if (r.some(Boolean)) { renderDestaques(); renderLista(); }
}

document.addEventListener('DOMContentLoaded', () => {
  renderDestaques(); iniciarCatalogo(); carregarDadosMercadoLivre();
});
