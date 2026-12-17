let ovdvData = null;

async function loadOvdvData() {
  try {
    const response = await fetch('ovdv.json');
    ovdvData = await response.json();
  } catch (e) {
    console.error('Ошибка загрузки ovdv.json:', e);
  }
}

function getOvdvText(item, lang) {
  return item[lang] || item.ru || '';
}

function renderOvdvTable(item, lang) {
  const tableData = item[lang] || item.ru;
  const wrapper = document.createElement('div');
  wrapper.className = 'ovdv-table-wrap';

  const table = document.createElement('table');
  table.className = 'ovdv-table';
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  tableData.headers.forEach(text => {
    const th = document.createElement('th');
    th.scope = 'col';
    th.textContent = text;
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);
  table.appendChild(thead);

  const tbody = document.createElement('tbody');
  tableData.rows.forEach(row => {
    const tr = document.createElement('tr');
    row.forEach(text => {
      const td = document.createElement('td');
      td.textContent = text;
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  wrapper.appendChild(table);
  return wrapper;
}

function renderOvdv(lang) {
  if (!ovdvData) return;

  const title = getOvdvText(ovdvData.find(item => item.id === 'title'), lang);
  document.title = `ССГ 2222 — ${title}`;
  document.getElementById('tr-title').textContent = title;
  document.getElementById('tr-subtitle').textContent =
    getOvdvText(ovdvData.find(item => item.id === 'subtitle'), lang);

  const backLink = document.getElementById('tr-back');
  backLink.textContent = getOvdvText(ovdvData.find(item => item.id === 'back'), lang);
  backLink.href = '../thry.html';

  const content = document.getElementById('ovdv-content');
  content.replaceChildren();
  ovdvData.forEach(item => {
    if (item.id === 'title' || item.id === 'subtitle' || item.id === 'back') return;

    if (item.type === 'section') {
      const heading = document.createElement('h2');
      heading.className = 'sc-sec-title';
      heading.textContent = getOvdvText(item, lang);
      content.appendChild(heading);
    } else if (item.type === 'paragraph') {
      const paragraph = document.createElement('p');
      paragraph.className = 'ovdv-paragraph';
      paragraph.textContent = getOvdvText(item, lang);
      content.appendChild(paragraph);
    } else if (item.type === 'table') {
      content.appendChild(renderOvdvTable(item, lang));
    }
  });
}

window.addEventListener('langChanged', e => {
  renderOvdv(e.detail);
});

document.addEventListener('DOMContentLoaded', async () => {
  await loadOvdvData();
  renderOvdv(document.documentElement.dataset.lang || 'ru');
});
