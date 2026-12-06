(() => {
  const WHATSAPP_NUMBER = '5511943489008';

  // Ano automático no rodapé
  const anoEl = document.getElementById('ano');
  if (anoEl) {
    anoEl.textContent = String(new Date().getFullYear());
  }

  // Sombra no header ao rolar
  const header = document.getElementById('site-header');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menu mobile
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('icon-open');
  const iconClose = document.getElementById('icon-close');

  const setMenuState = (open) => {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    mobileMenu.classList.toggle('mobile-open', open);
    mobileMenu.classList.toggle('mobile-collapsed', !open);
    if (iconOpen && iconClose) {
      iconOpen.classList.toggle('hidden', open);
      iconClose.classList.toggle('hidden', !open);
    }
  };

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      setMenuState(!isOpen);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuState(false));
    });
  }

  // Animação reveal ao rolar
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // Lightbox para as fotos reais da estrutura
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.add('hidden');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-lightbox-src]').forEach((card) => {
    card.addEventListener('click', () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      const src = card.getAttribute('data-lightbox-src');
      const caption = card.getAttribute('data-lightbox-caption') || '';
      const img = card.querySelector('img');
      lightboxImg.src = src || '';
      lightboxImg.alt = img ? img.alt : caption;
      lightboxCaption.textContent = caption;
      lightbox.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      setMenuState(false);
    }
  });

  // Validação e envio do formulário para o WhatsApp
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');

  const setFieldError = (input, message) => {
    const errEl = document.querySelector(`[data-error-for="${input.id}"]`);
    if (errEl) errEl.textContent = message;
    input.classList.toggle('is-invalid', Boolean(message));
  };

  if (form) {
    const nome = document.getElementById('f-nome');
    const tel = document.getElementById('f-tel');
    const email = document.getElementById('f-email');
    const assunto = document.getElementById('f-assunto');
    const msg = document.getElementById('f-msg');

    [nome, tel, email, assunto, msg].forEach((input) => {
      if (!input) return;
      input.addEventListener('input', () => setFieldError(input, ''));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      if (!nome.value.trim()) {
        setFieldError(nome, 'Informe seu nome.');
        valid = false;
      }

      if (!tel.value.trim() || tel.value.replace(/\D/g, '').length < 8) {
        setFieldError(tel, 'Informe um telefone/WhatsApp válido.');
        valid = false;
      }

      if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        setFieldError(email, 'Informe um e-mail válido.');
        valid = false;
      }

      if (!assunto.value.trim()) {
        setFieldError(assunto, 'Escolha um assunto.');
        valid = false;
      }

      if (!msg.value.trim() || msg.value.trim().length < 6) {
        setFieldError(msg, 'Escreva uma breve mensagem com datas ou sua dúvida.');
        valid = false;
      }

      if (!valid) {
        if (statusEl) {
          statusEl.textContent = 'Revise os campos destacados antes de enviar.';
          statusEl.className = 'mt-4 text-sm font-medium rounded-xl px-4 py-3 bg-coral/10 text-coral border border-coral/25';
        }
        return;
      }

      const linhas = [
        `Olá! Vim pelo site do *Le House Hostel SP*.`,
        `*Nome:* ${nome.value.trim()}`,
        `*Telefone:* ${tel.value.trim()}`,
        email.value.trim() ? `*E-mail:* ${email.value.trim()}` : null,
        `*Interesse:* ${assunto.value.trim()}`,
        `*Mensagem:* ${msg.value.trim()}`
      ].filter(Boolean);

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(linhas.join('\n'))}`;

      if (statusEl) {
        statusEl.textContent = 'Abrindo o WhatsApp com sua mensagem pronta...';
        statusEl.className = 'mt-4 text-sm font-medium rounded-xl px-4 py-3 bg-teal/15 text-tealdark border border-teal/30';
      }

      window.open(url, '_blank', 'noopener');
    });
  }
})();
