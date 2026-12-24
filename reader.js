const id = new URLSearchParams(location.search).get('id');
const item = (window.ABHYUDAY_ITEMS || []).find(entry => entry.id === id);
const title = document.getElementById('reader-title');
const author = document.getElementById('reader-author');
const pages = document.getElementById('reader-pages');
const pdfFrame = document.getElementById('pdf');
const mobileReader = document.getElementById('mobile-pdf');
const fullscreenToggle = document.getElementById('fullscreen-toggle');

function updateFullscreenControl() {
  const expanded = mobileReader.classList.contains('mobile-fullscreen');
  const label = expanded ? 'Close full screen' : 'Full screen';
  fullscreenToggle.textContent = label;
  fullscreenToggle.setAttribute('aria-label', expanded ? 'Close full screen' : 'Open full screen');
  fullscreenToggle.setAttribute('aria-pressed', String(expanded));
}

function setFallbackFullscreen(open) {
  mobileReader.classList.toggle('mobile-fullscreen', open);
  document.body.classList.toggle('pdf-fullscreen-open', open);
  updateFullscreenControl();
}

fullscreenToggle.addEventListener('click', () => {
  setFallbackFullscreen(!mobileReader.classList.contains('mobile-fullscreen'));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobileReader.classList.contains('mobile-fullscreen')) {
    setFallbackFullscreen(false);
  }
});

async function initMobilePdf(file) {
  const previous = document.getElementById('previous-page');
  const next = document.getElementById('next-page');
  const status = document.getElementById('pdf-page-status');
  const canvas = document.getElementById('pdf-canvas');
  const stage = canvas.parentElement;
  const errorMessage = document.getElementById('mobile-pdf-error');
  const zoomOut = document.getElementById('zoom-out');
  const zoomIn = document.getElementById('zoom-in');
  const zoomLabel = document.getElementById('zoom-level');
  let currentPage = 1;
  let zoomLevel = 1;

  const updateZoomControls = () => {
    zoomLabel.textContent = `${Math.round(zoomLevel * 100)}%`;
    zoomOut.disabled = zoomLevel <= 0.75;
    zoomIn.disabled = zoomLevel >= 2.5;
  };

  const showError = () => {
    status.textContent = 'Preview unavailable';
    previous.disabled = true;
    next.disabled = true;
    zoomOut.disabled = true;
    zoomIn.disabled = true;
    canvas.hidden = true;
    errorMessage.hidden = false;
  };

  try {
    if (!window.pdfjsLib) throw new Error('PDF viewer unavailable');
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'assets/pdfjs/pdf.worker.min.js';
    const pdf = await window.pdfjsLib.getDocument(file).promise;

    const renderPage = async () => {
      previous.disabled = true;
      next.disabled = true;
      zoomOut.disabled = true;
      zoomIn.disabled = true;
      status.textContent = `Loading page ${currentPage}…`;

      const page = await pdf.getPage(currentPage);
      const baseViewport = page.getViewport({ scale: 1 });
      const cssScale = (stage.clientWidth / baseViewport.width) * zoomLevel;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = page.getViewport({ scale: cssScale * pixelRatio });

      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = `${zoomLevel * 100}%`;
      canvas.style.height = 'auto';

      await page.render({
        canvasContext: canvas.getContext('2d', { alpha: false }),
        viewport
      }).promise;

      status.textContent = `Page ${currentPage} of ${pdf.numPages}`;
      previous.disabled = currentPage === 1;
      next.disabled = currentPage === pdf.numPages;
      updateZoomControls();
    };

    previous.addEventListener('click', () => {
      if (currentPage > 1) {
        currentPage -= 1;
        renderPage().catch(showError);
      }
    });

    next.addEventListener('click', () => {
      if (currentPage < pdf.numPages) {
        currentPage += 1;
        renderPage().catch(showError);
      }
    });

    zoomOut.addEventListener('click', () => {
      if (zoomLevel > 0.75) {
        zoomLevel = Math.max(0.75, zoomLevel - 0.25);
        updateZoomControls();
        renderPage().catch(showError);
      }
    });

    zoomIn.addEventListener('click', () => {
      if (zoomLevel < 2.5) {
        zoomLevel = Math.min(2.5, zoomLevel + 0.25);
        updateZoomControls();
        renderPage().catch(showError);
      }
    });

    updateZoomControls();
    await renderPage();
  } catch (error) {
    showError();
  }
}

if (!item) {
  title.textContent = 'Contribution not found';
  author.remove();
  pages.textContent = 'This link is invalid or the contribution is no longer available. Return to the contents to choose another section.';
  pdfFrame.remove();
  mobileReader.remove();
  document.getElementById('download').remove();
  document.getElementById('open-pdf').remove();
  document.getElementById('share-facebook').remove();
  document.querySelector('.reader-help').remove();
} else {
  const pageLabel = item.pageStart === item.pageEnd
    ? `Original PDF page ${item.pageStart}`
    : item.pages;
  const pageText = item.note ? `${pageLabel} · ${item.note}` : pageLabel;

  document.title = `${item.title} | অভ্যুদয়`;
  title.textContent = item.title;
  author.textContent = item.author || '';
  pages.textContent = pageText;

  const download = document.getElementById('download');
  download.href = item.file;
  download.setAttribute('download', `${item.id}.pdf`);
  document.getElementById('open-pdf').href = item.file;

  const articleUrl = `https://abhuday2026.github.io/article.html?id=${encodeURIComponent(item.id)}`;
  document.getElementById('share-facebook').href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(articleUrl)}`;

  if (window.matchMedia('(max-width: 760px)').matches) {
    pdfFrame.hidden = true;
    mobileReader.hidden = false;
    initMobilePdf(item.file);
  } else {
    mobileReader.remove();
    pdfFrame.src = `${item.file}#view=FitH`;
  }
}
