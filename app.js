(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const primaryNav = document.querySelector('.primary-nav');

  if (menuButton && primaryNav) {
    menuButton.addEventListener('click', () => {
      const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isExpanded));
      menuButton.setAttribute('aria-label', isExpanded ? 'Open navigation' : 'Close navigation');
      primaryNav.classList.toggle('is-open', !isExpanded);
    });
    primaryNav.addEventListener('click', event => {
      if (event.target.closest('a') && window.matchMedia('(max-width: 760px)').matches) {
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
        primaryNav.classList.remove('is-open');
      }
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
        primaryNav.classList.remove('is-open');
        menuButton.focus();
      }
    });
  }

  document.querySelectorAll('[data-year]').forEach(node => {
    node.textContent = String(new Date().getFullYear());
  });

  document.querySelectorAll('[data-optin-form]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const feedback = form.querySelector('.form-feedback');
      const name = String(new FormData(form).get('name') || '').trim();
      const interest = String(new FormData(form).get('interest') || 'upcoming events');
      const consent = form.querySelector('[name="consent"]');

      if (!form.reportValidity()) return;
      if (!consent || !consent.checked) return;

      const message = `Hello WKND, my name is ${name}. Please send me WhatsApp updates about ${interest}. I agree to receive these event updates.`;
      const url = `https://wa.me/920000000000?text=${encodeURIComponent(message)}`;
      if (feedback) {
        feedback.replaceChildren();
        feedback.append(document.createTextNode('Your message is ready. Tap Send in WhatsApp to confirm your opt-in. '));
        const confirmationLink = document.createElement('a');
        confirmationLink.href = url;
        confirmationLink.target = '_blank';
        confirmationLink.rel = 'noopener noreferrer';
        confirmationLink.textContent = 'Open WhatsApp ↗';
        feedback.append(confirmationLink);
      }
      const newWindow = window.open(url, '_blank', 'noopener,noreferrer');
      if (newWindow) newWindow.opener = null;
    });
  });

  const dialog = document.querySelector('.lightbox');
  const galleryItems = [...document.querySelectorAll('[data-gallery-item]')];
  if (dialog && galleryItems.length) {
    const image = dialog.querySelector('[data-lightbox-image]');
    const caption = dialog.querySelector('[data-lightbox-caption]');
    let activeIndex = 0;

    const showItem = index => {
      activeIndex = (index + galleryItems.length) % galleryItems.length;
      const item = galleryItems[activeIndex];
      image.src = item.dataset.src;
      image.alt = item.dataset.alt || '';
      caption.textContent = item.dataset.caption || '';
    };

    galleryItems.forEach((item, index) => item.addEventListener('click', () => {
      showItem(index);
      dialog.showModal();
    }));
    dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
    dialog.querySelector('.lightbox-prev').addEventListener('click', () => showItem(activeIndex - 1));
    dialog.querySelector('.lightbox-next').addEventListener('click', () => showItem(activeIndex + 1));
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') showItem(activeIndex - 1);
      if (event.key === 'ArrowRight') showItem(activeIndex + 1);
    });
  }
})();
