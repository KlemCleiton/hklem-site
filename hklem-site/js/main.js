/* ==========================================
   H.KLEM — SCRIPTS PRINCIPAIS
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initForm();
  initAnimations();
  initCurrentPageHighlight();
});

/* --- Navegação com scroll --- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

/* --- Menu mobile --- */
function initMobileMenu() {
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');

  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.style.display === 'flex';
    links.style.display = isOpen ? 'none' : 'flex';
    links.style.flexDirection = 'column';
    links.style.position = 'absolute';
    links.style.top = '70px';
    links.style.left = '0';
    links.style.right = '0';
    links.style.background = 'rgba(255, 255, 255, 0.98)';
    links.style.padding = '20px';
    links.style.boxShadow = 'var(--sombra)';
    links.style.borderTop = '1px solid #e2e8f0';
    links.style.zIndex = '999';
    links.style.gap = '20px';
    links.style.alignItems = 'center';

    const spans = toggle.querySelectorAll('span');
    if (!isOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  });

  // Fecha o menu ao clicar em um link
  const navLinks = links.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      links.style.display = 'none';
      const spans = toggle.querySelectorAll('span');
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    });
  });
}

/* --- Formulário de contato --- */
function initForm() {
  const form = document.querySelector('.form-contato');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('button[type="submit"]');
    const textoOriginal = btn.textContent;

    // Simula envio
    btn.textContent = 'Enviando...';
    btn.disabled = true;
    btn.style.opacity = '0.7';

    setTimeout(() => {
      btn.textContent = 'Mensagem enviada com sucesso!';
      btn.style.background = '#10b981';
      form.reset();

      setTimeout(() => {
        btn.textContent = textoOriginal;
        btn.disabled = false;
        btn.style.opacity = '1';
        btn.style.background = '';
      }, 3000);
    }, 1500);
  });

  // Máscara simples de telefone
  const telefone = document.getElementById('telefone');
  if (telefone) {
    telefone.addEventListener('input', (e) => {
      let valor = e.target.value.replace(/\D/g, '');
      if (valor.length > 11) valor = valor.slice(0, 11);
      if (valor.length > 10) {
        valor = valor.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
      } else if (valor.length > 6) {
        valor = valor.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
      } else if (valor.length > 2) {
        valor = valor.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
      }
      e.target.value = valor;
    });
  }
}

/* --- Animações ao scroll (Intersection Observer) --- */
function initAnimations() {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const elementos = document.querySelectorAll(
    '.servico-card, .grade-item, .servico-detalhe, .segmento-card, .cert-card, .info-card, .confianca-imagem img, .sobre-imagem img'
  );

  elementos.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// Adiciona classe visível quando entra na tela
const style = document.createElement('style');
style.textContent = `
  .visible {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(style);

/* --- Destacar página atual na navegação --- */
function initCurrentPageHighlight() {
  const paginaAtual = window.location.pathname.split('/').pop() || 'index.html';
  const links = document.querySelectorAll('.nav-links li a');

  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === paginaAtual) {
      link.classList.add('active');
    }
  });
}

/* --- Smooth scroll para links internos --- */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const alvo = document.querySelector(link.getAttribute('href'));
    if (alvo) {
      e.preventDefault();
      alvo.scrollIntoView({ behavior: 'smooth' });
    }
  });
});