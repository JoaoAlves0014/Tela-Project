// Dados fictícios de exemplo (com imagens placeholder via picsum)
// Expandimos as listas para garantir que o carrossel seja acionável
const sectionsData = {
  'em-alta': [
    {id:1,title:'Cyber Odyssey',genre:'Ação',price:'R$79,90',desc:'Aventura épica futurista.', image:`https://picsum.photos/seed/1/640/360`},
    {id:2,title:'Forest Whisper',genre:'Indie',price:'R$24,90',desc:'Relaxante e atmosférico.', image:`https://picsum.photos/seed/2/640/360`},
    {id:3,title:'Rally Masters',genre:'Corrida',price:'R$39,90',desc:'Velocidade e drift.', image:`https://picsum.photos/seed/3/640/360`},
    {id:4,title:'Spycraft VR',genre:'Simulação',price:'R$59,90',desc:'Espionagem tática em VR.', image:`https://picsum.photos/seed/4/640/360`},
    {id:5,title:'Dungeon Forge',genre:'RPG',price:'R$49,90',desc:'Construa e lute.', image:`https://picsum.photos/seed/5/640/360`},
    {id:12,title:'Blade Horizon',genre:'Ação',price:'R$69,90',desc:'Cortes e combates rápidos.', image:`https://picsum.photos/seed/12/640/360`},
    {id:13,title:'Moonlight Vale',genre:'Aventura',price:'R$19,90',desc:'Exploração serena.', image:`https://picsum.photos/seed/13/640/360`},
    {id:14,title:'Steelbound',genre:'Estratégia',price:'R$49,90',desc:'Comande seu exército.', image:`https://picsum.photos/seed/14/640/360`},
    {id:15,title:'Quantum Drift',genre:'Corrida',price:'R$59,90',desc:'Futurista e veloz.', image:`https://picsum.photos/seed/15/640/360`},
    {id:16,title:'Harvest Light',genre:'Simulação',price:'R$14,90',desc:'Cultive e prospere.', image:`https://picsum.photos/seed/16/640/360`},
    {id:17,title:'Echoes of Dawn',genre:'RPG',price:'R$74,90',desc:'Narrativa profunda.', image:`https://picsum.photos/seed/17/640/360`},
    {id:18,title:'Neptune Run',genre:'Arcade',price:'R$9,90',desc:'Ação rápida em ondas.', image:`https://picsum.photos/seed/18/640/360`}
  ],
  'novidades': [
    {id:6,title:'Neon Outrun',genre:'Arcade',price:'R$29,90',desc:'Corrida ao som de synthwave.', image:`https://picsum.photos/seed/6/640/360`},
    {id:7,title:'Skyline Heist',genre:'Ação',price:'R$69,90',desc:'Roube o impossível.', image:`https://picsum.photos/seed/7/640/360`},
    {id:8,title:'Crystal Tides',genre:'Estratégia',price:'R$34,90',desc:'Domine as marés.', image:`https://picsum.photos/seed/8/640/360`},
    {id:19,title:'Aurora Isles',genre:'Aventura',price:'R$39,90',desc:'Ilhas místicas.', image:`https://picsum.photos/seed/19/640/360`},
    {id:20,title:'Binary Forge',genre:'Indie',price:'R$12,90',desc:'Quebra-cabeças e forja.', image:`https://picsum.photos/seed/20/640/360`},
    {id:21,title:'Valkyrie Skies',genre:'Simulação',price:'R$49,90',desc:'Combates aéreos.', image:`https://picsum.photos/seed/21/640/360`},
    {id:22,title:'Rust & Glory',genre:'Ação',price:'R$54,90',desc:'Táticas em equipe.', image:`https://picsum.photos/seed/22/640/360`},
    {id:23,title:'Glass Harbor',genre:'Puzzle',price:'R$19,90',desc:'Raciocínio em estruturas.', image:`https://picsum.photos/seed/23/640/360`},
    {id:24,title:'Pulse Runner',genre:'Arcade',price:'R$7,90',desc:'Ritmo e reflexos.', image:`https://picsum.photos/seed/24/640/360`}
  ],
  'recomendados': [
    {id:9,title:'Atlas Survivors',genre:'Sobrevivência',price:'R$44,90',desc:'Pulse a resistência.', image:`https://picsum.photos/seed/9/640/360`},
    {id:10,title:'Puzzle Garden',genre:'Quebra-cabeça',price:'Grátis',desc:'Relaxe e resolva.', image:`https://picsum.photos/seed/10/640/360`},
    {id:11,title:'Galactic Frontier',genre:'Sci-Fi',price:'R$89,90',desc:'Explore sistemas distantes.', image:`https://picsum.photos/seed/11/640/360`},
    {id:25,title:'Wanderlust Isle',genre:'Aventura',price:'R$34,90',desc:'Viagem e descoberta.', image:`https://picsum.photos/seed/25/640/360`},
    {id:26,title:'Frostfall',genre:'RPG',price:'R$59,90',desc:'Gele e conquiste.', image:`https://picsum.photos/seed/26/640/360`},
    {id:27,title:'Circuit Breaker',genre:'Indie',price:'R$14,90',desc:'Plataforma desafiante.', image:`https://picsum.photos/seed/27/640/360`},
    {id:28,title:'Shadow Harbor',genre:'Terror',price:'R$29,90',desc:'Atmosfera densa.', image:`https://picsum.photos/seed/28/640/360`},
    {id:29,title:'Orbit Racers',genre:'Corrida',price:'R$49,90',desc:'Velocidade orbital.', image:`https://picsum.photos/seed/29/640/360`},
    {id:30,title:'Cerulean Path',genre:'Indie',price:'R$11,90',desc:'História e puzzles.', image:`https://picsum.photos/seed/30/640/360`}
  ]
};

function createCard(game){
  const el = document.createElement('div');
  el.className = 'card';
  el.tabIndex = 0; // make focusable
  el.dataset.title = (game.title || '').toLowerCase();
  el.innerHTML = `
    <div class="card-cover">
      <img src="${game.image || 'https://picsum.photos/400/220'}" loading="lazy" alt="Capa de ${game.title}" />
    </div>
    <div class="card-body">
      <div class="card-title">${game.title}</div>
      <div class="card-sub">${game.genre}</div>
      <div class="price">${game.price}</div>
    </div>
  `;
  el.addEventListener('click', ()=> openModal(game));
  el.addEventListener('keydown', (ev)=>{ if(ev.key === 'Enter'){ openModal(game); } });
  return el;
}


function showSkeleton(container, count=5){
  container.innerHTML = '';
  for(let i=0;i<count;i++){
    const s = document.createElement('div');
    s.className = 'card skeleton';
    s.innerHTML = `<div class="card-cover"></div><div class="card-body"></div>`;
    container.appendChild(s);
  }
}

function renderSection(id, data){
  const container = document.getElementById(id);
  container.innerHTML = '';
  data.forEach(game => container.appendChild(createCard(game)));
}

function renderSectionWithSkeleton(id, data, delay=400){
  const container = document.getElementById(id);
  showSkeleton(container, Math.min(6, data.length));
  setTimeout(()=> renderSection(id, data), delay);
}

function wireNavButtons(){
  document.querySelectorAll('.carousel-wrap').forEach(wrap =>{
    const prev = wrap.querySelector('.nav.prev');
    const next = wrap.querySelector('.nav.next');
    const carousel = wrap.querySelector('.carousel');
    prev && prev.addEventListener('click', ()=> carousel.scrollBy({left:-520, behavior:'smooth'}));
    next && next.addEventListener('click', ()=> carousel.scrollBy({left:520, behavior:'smooth'}));
    // keyboard support for arrows when carousel is focused
    carousel && (carousel.tabIndex = 0) && carousel.addEventListener('keydown', (e)=>{
      if(e.key === 'ArrowLeft') carousel.scrollBy({left:-260, behavior:'smooth'});
      if(e.key === 'ArrowRight') carousel.scrollBy({left:260, behavior:'smooth'});
    });
  });
}


function openModal(game){
  const modal = document.getElementById('modal');
  const content = document.getElementById('modal-content');
  content.innerHTML = `
    <h2 id="modal-title">${game.title}</h2>
    <img src="${game.image}" alt="Capa de ${game.title}" style="width:100%;max-height:320px;object-fit:cover;border-radius:6px;margin-top:8px" loading="lazy" />
    <p style="color:var(--muted);margin-top:8px">${game.genre} • ${game.price}</p>
    <p style="margin-top:12px">${game.desc}</p>
  `;
  modal.classList.remove('hidden');
  // focus modal for accessibility
  modal.querySelector('.modal-inner').focus?.();
}

function closeModal(){
  document.getElementById('modal').classList.add('hidden');
}

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal').addEventListener('click', (e)=>{ if(e.target.id === 'modal') closeModal(); });
// close modal with Escape
document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeModal(); });

// Render inicial com skeletons para sensação de carregamento
renderSectionWithSkeleton('carousel-em-alta', sectionsData['em-alta']);
renderSectionWithSkeleton('carousel-novidades', sectionsData['novidades']);
renderSectionWithSkeleton('carousel-recomendados', sectionsData['recomendados']);
wireNavButtons();

// Debounce helper
function debounce(fn, wait=250){
  let t;
  return function(...args){ clearTimeout(t); t = setTimeout(()=> fn.apply(this,args), wait); };
}

// Busca simples: filtra por título (debounced)
const handleSearch = debounce(function (e) {
  const q = e.target.value.trim().toLowerCase();
  document.querySelectorAll('.card').forEach(card =>{
    const t = card.dataset.title || '';
    card.style.display = q && !t.includes(q) ? 'none' : '';
  });
}, 220);

document.getElementById('search').addEventListener('input', handleSearch);

// Ajuste do hero (pegar primeiro destaque)
const hero = document.getElementById('hero');
const heroTitle = document.getElementById('hero-title');
const heroDesc = document.getElementById('hero-desc');
const featured = sectionsData['em-alta'][0];
if(featured){
  heroTitle.textContent = featured.title;
  heroDesc.textContent = featured.desc;
}

