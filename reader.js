const id = new URLSearchParams(location.search).get('id');
const item = (window.ABHYUDAY_ITEMS || []).find(entry => entry.id === id);
const title = document.getElementById('reader-title');
const author = document.getElementById('reader-author');
const pages = document.getElementById('reader-pages');

if (!item) {
  title.textContent = 'Contribution not found';
  author.remove();
  pages.textContent = 'This link is invalid or the contribution is no longer available. Return to the contents to choose another section.';
  document.getElementById('pdf').remove();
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
  document.getElementById('pdf').src = `${item.file}#view=FitH`;

  const download = document.getElementById('download');
  download.href = item.file;
  download.setAttribute('download', `${item.id}.pdf`);
  document.getElementById('open-pdf').href = item.file;
}
