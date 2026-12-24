document.querySelectorAll('.gallery-grid img, .scan-card img').forEach(image => {
  const container = image.closest('a') || image.parentElement;

  const showFallback = () => {
    if (container.querySelector('.image-fallback')) return;

    image.hidden = true;
    container.classList.add('has-image-error');
    container.removeAttribute('href');
    container.removeAttribute('target');
    container.removeAttribute('rel');
    container.setAttribute('aria-disabled', 'true');

    const fallback = document.createElement('span');
    fallback.className = 'image-fallback';
    fallback.setAttribute('role', 'img');
    fallback.setAttribute('aria-label', `${image.alt}. Image temporarily unavailable.`);

    const message = document.createElement('span');
    message.textContent = 'Image temporarily unavailable';
    const help = document.createElement('small');
    help.textContent = 'Please try again later.';
    fallback.append(message, help);
    container.appendChild(fallback);
  };

  image.addEventListener('error', showFallback);
  if (image.complete && image.naturalWidth === 0) showFallback();
});
