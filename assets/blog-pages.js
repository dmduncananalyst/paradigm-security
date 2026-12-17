// The static pages contain six posts. Phones group the same sequence into fours.
(() => {
  const source = document.querySelector('#category-posts');
  const grid = document.querySelector('.blog-grid, .journal-previews');
  const pager = document.querySelector('.post-pages');
  const phone = matchMedia('(max-width: 599px)');
  const posts = [...source.content.children];
  const base = source.dataset.base;
  const offset = Number(new URLSearchParams(location.search).get('offset')) || Number(source.dataset.offset);

  function render() {
    const size = phone.matches ? 4 : 6;
    const count = Math.ceil(posts.length / size);
    const current = Math.max(1, Math.min(count, Math.floor(offset / size) + 1));
    grid.replaceChildren(...posts.slice((current - 1) * size, current * size));
    pager.replaceChildren();
    pager.hidden = count === 1;
    function link(number, label) {
      const item = document.createElement(number === current ? 'span' : 'a');
      item.textContent = label;
      if (number === current) item.setAttribute('aria-current', 'page');
      else if (number === 1) item.href = base;
      else item.href = phone.matches ? base + '?offset=' + (number - 1) * size
        : base.replace('.html', '-page-' + number + '.html');
      pager.append(item);
    }
    if (current > 1) link(current - 1, 'Previous');
    for (let n = 1; n <= count; n++) link(n, n);
    if (current < count) link(current + 1, 'Next');
  }
  phone.addEventListener('change', render);
  if (phone.matches || location.search.includes('offset=')) render();
})();
