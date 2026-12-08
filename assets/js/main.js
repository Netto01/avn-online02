/**
 * CONFIGURAÇÃO ÚNICA DO LINK DE CHECKOUT
 * Substitua '#checkout-pendente' pelo link real do seu checkout (Stripe, Eduzz, Hotmart, Asaas, etc.)
 */
const CHECKOUT_URL = '#checkout-pendente';

(function () {
  // 1. Aplica o link de checkout em todos os botões marcados com [data-checkout-cta]
  const checkoutButtons = document.querySelectorAll('[data-checkout-cta]');
  const notice = document.getElementById('checkout-notice');
  let noticeTimer = null;

  checkoutButtons.forEach((btn) => {
    btn.setAttribute('href', CHECKOUT_URL);

    if (CHECKOUT_URL.startsWith('http')) {
      btn.setAttribute('target', '_blank');
      btn.setAttribute('rel', 'noopener noreferrer');
    } else {
      btn.addEventListener('click', (e) => {
        if (CHECKOUT_URL === '#checkout-pendente') {
          e.preventDefault();
          if (notice) {
            notice.classList.add('is-visible');
            clearTimeout(noticeTimer);
            noticeTimer = setTimeout(() => {
              notice.classList.remove('is-visible');
            }, 5000);
          }
        }
      });
    }
  });

  // 2. Scroll reveal (compatível com data-reveal do Open Design System)
  const reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-revealed', 'true');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.setAttribute('data-revealed', 'true'));
  }

  // 3. Headroom no cabeçalho sticky (.site-chrome)
  const chrome = document.querySelector('.site-chrome');
  if (chrome) {
    let lastY = window.scrollY;
    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        if (y > 140 && y > lastY) {
          chrome.classList.add('is-hidden');
        } else {
          chrome.classList.remove('is-hidden');
        }
        lastY = y;
      },
      { passive: true }
    );
  }

  // 4. Menu mobile toggle
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.getElementById('primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open', !expanded);
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
      });
    });
  }
})();
