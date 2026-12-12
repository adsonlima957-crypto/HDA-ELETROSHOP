// ===== Carrossel de banners =====
(function () {
  const c = document.querySelector('.carrossel');
  if (!c) return;
  const trilho = c.querySelector('.slides');
  const slides = [...trilho.children];
  const ctrl = c.querySelector('.controles');
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let atual = 0, pausado = reduz, temporario = false;

  const pontos = slides.map((_, k) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'pt'; b.setAttribute('aria-label', `Ir para o banner ${k + 1}`);
    b.addEventListener('click', () => ir(k));
    ctrl.insertBefore(b, ctrl.querySelector('.pausa'));
    return b;
  });
  const btnPausa = ctrl.querySelector('.pausa');
  const iconePausa = '<path d="M9 5v14M15 5v14"/>', iconePlay = '<path d="M8 5v14l11-7z"/>';

  function ir(n) {
    atual = (n + slides.length) % slides.length;
    trilho.style.transform = `translateX(-${atual * 100}%)`;
    slides.forEach((s, k) => { s.inert = k !== atual; s.setAttribute('aria-hidden', k !== atual); });
    pontos.forEach((p, k) => p.setAttribute('aria-current', k === atual));
  }
  function rotulo() {
    btnPausa.setAttribute('aria-label', pausado ? 'Retomar a troca automática' : 'Pausar a troca automática');
    btnPausa.querySelector('svg').innerHTML = pausado ? iconePlay : iconePausa;
  }
  btnPausa.addEventListener('click', () => { pausado = !pausado; rotulo(); });
  c.querySelector('.ant').addEventListener('click', () => ir(atual - 1));
  c.querySelector('.prox').addEventListener('click', () => ir(atual + 1));
  c.addEventListener('mouseenter', () => temporario = true);
  c.addEventListener('mouseleave', () => temporario = false);
  c.addEventListener('focusin', () => temporario = true);
  c.addEventListener('focusout', () => temporario = false);
  setInterval(() => { if (!pausado && !temporario) ir(atual + 1); }, 6500);
  ir(0); rotulo();
})();
