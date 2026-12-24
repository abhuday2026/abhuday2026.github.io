const id = new URLSearchParams(location.search).get('id');
const item = (window.ABHYUDAY_ITEMS || []).find(entry => entry.id === id);
const title = document.getElementById('reader-title');
const author = document.getElementById('reader-author');
const pages = document.getElementById('reader-pages');
const pdfFrame = document.getElementById('pdf');
const mobileReader = document.getElementById('mobile-pdf');

async function initMobilePdf(file) {
  const previous = document.getElementById('previous-page');
  const next = document.getElementById('next-page');
  const status = document.getElementById('pdf-page-status');
  const canvas = document.getElementById('pdf-canvas');
  const stage = canvas.parentElement;
  const errorMessage = document.getElementById('mobile-pdf-error');

  const showError = () => {
    status.textContent = 'Preview unavailable';
    previous.disabled = true;
    next.disabled = true;
    canvas.hidden = true;
    errorMessage.hidden = false;
  };

  try {
    if (!window.pdfjsLib) throw new Error('PDF viewer unavailable');
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'assets/pdfjs/pdf.worker.min.js';
    const pdf = await window.pdfjsLib.getDocument(file).promise;
    let currentPage = 1;

    const renderPage = async () => {
      previous.disabled = true;
      next.disabled = true;
      status.textContent = `Loading page ${currentPage}…`;

      const page = await pdf.getPage(currentPage);
      const baseViewport = page.getViewport({ scale: 1 });
      const cssScale = stage.clientWidth / baseViewport.width;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = page.getViewport({ scale: cssScale * pixelRatio });

      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = '100%';
      canvas.style.height = 'auto';

      await page.render({
        canvasContext: canvas.getContext('2d', { alpha: false }),
        viewport
      }).promise;

      status.textContent = `Page ${currentPage} of ${pdf.numPages}`;
      previous.disabled = currentPage === 1;
      next.disabled = currentPage === pdf.numPages;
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
  document.querySelector('.reader-help').remove();
} else {
  const pageText = item.pageStart === item.pageEnd
    ? `Original PDF page ${item.pageStart}`
    : item.pages;

  document.title = `${item.title} | অভ্যুদয়`;
  title.textContent = item.title;
  author.textContent = item.author || '';
  pages.textContent = pageText;

  const download = document.getElementById('download');
  download.href = item.file;
  download.setAttribute('download', `${item.id}.pdf`);
  document.getElementById('open-pdf').href = item.file;

  if (window.matchMedia('(max-width: 760px)').matches) {
    pdfFrame.hidden = true;
    mobileReader.hidden = false;
    initMobilePdf(item.file);
  } else {
    mobileReader.remove();
    pdfFrame.src = `${item.file}#view=FitH`;
  }
}
