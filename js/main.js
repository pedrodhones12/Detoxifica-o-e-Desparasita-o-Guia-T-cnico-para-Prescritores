document.addEventListener('DOMContentLoaded', () => {
  const images = [...document.querySelectorAll('main img')];
  if (!images.length) return;

  const modal = document.createElement('div');
  modal.className = 'gallery-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Visualização da imagem');
  modal.innerHTML = '<div class="gallery-dialog"><button class="gallery-close" type="button" aria-label="Fechar imagem">×</button><img alt=""><div class="gallery-caption"></div></div>';
  document.body.appendChild(modal);

  const modalImage = modal.querySelector('img');
  const caption = modal.querySelector('.gallery-caption');
  const closeButton = modal.querySelector('.gallery-close');
  let previousFocus = null;

  function openImage(image) {
    previousFocus = document.activeElement;
    const card = image.closest('.card');
    const title = card?.querySelector('h3')?.textContent?.trim()
      || image.closest('section')?.querySelector('h2')?.textContent?.trim()
      || image.alt || 'Imagem da Botica Funcional';
    const description = card?.querySelector('p')?.textContent?.trim() || image.alt || '';
    modalImage.src = image.currentSrc || image.src;
    modalImage.alt = image.alt || title;
    caption.innerHTML = '';
    const heading = document.createElement('strong');
    heading.textContent = title;
    const detail = document.createElement('span');
    detail.textContent = description;
    caption.append(heading, detail);
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    closeButton.focus();
  }

  function closeImage() {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    modalImage.removeAttribute('src');
    if (previousFocus) previousFocus.focus();
  }

  images.forEach((image) => {
    image.tabIndex = 0;
    image.setAttribute('role', 'button');
    image.setAttribute('aria-label', 'Ampliar imagem: ' + (image.alt || 'imagem da Botica Funcional'));
    image.addEventListener('click', () => openImage(image));
    image.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openImage(image);
      }
    });
  });

  closeButton.addEventListener('click', closeImage);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeImage();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) closeImage();
  });
});