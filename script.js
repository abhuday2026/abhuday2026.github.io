const catalog = document.getElementById('catalog');
const search = document.getElementById('search');
const count = document.getElementById('count');
const contributions = window.ABHYUDAY_ITEMS || [];

function pageLabel(item) {
  const label = item.pageStart === item.pageEnd
    ? `Original PDF page ${item.pageStart}`
    : item.pages;
  return item.note ? `${label} · ${item.note}` : label;
}

function render() {
  const query = search.value.toLowerCase().trim();
  const matches = contributions
    .map((item, index) => ({ item, number: index + 1 }))
    .filter(({ item }) => `${item.title} ${item.author || ''} ${item.pages} ${item.id}`.toLowerCase().includes(query));

  count.textContent = `${matches.length} of ${contributions.length} sections`;
  catalog.innerHTML = matches.map(({ item, number }) => `
    <a class="item" href="article.html?v=10&id=${encodeURIComponent(item.id)}">
      <span class="item-no">${String(number).padStart(2, '0')}</span>
      <span class="item-main">
        <b>${item.title}</b>
        ${item.author ? `<span class="item-author">${item.author}</span>` : ''}
        <small>${pageLabel(item)}</small>
      </span>
      <span class="item-arrow">↗</span>
    </a>
  `).join('') || '<p class="empty">No matching contribution. Try a title, author or page number.</p>';
}

search.addEventListener('input', render);
render();

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.getElementById('site-navigation');

menuToggle.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});

navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  });
});
