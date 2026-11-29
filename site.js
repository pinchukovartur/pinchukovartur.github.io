const filters = document.querySelector('#filters');
const projectList = document.querySelector('#project-list');
const results = document.querySelector('#results');
const categories = [...new Set(projects.map(project => project.category))];

document.querySelector('[data-project-count]').textContent = projects.length;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

const cards = projects.map(project => {
  const card = element('article', '', 'project');
  const details = element('div');
  details.append(element('p', project.category, 'eyebrow'), element('h3', project.name),
    element('p', project.description));
  if (project.achievement) details.append(element('p', project.achievement, 'achievement'));
  if (project.googlePlay) {
    const link = element('a', 'Google Play ↗', 'store');
    link.href = 'https://play.google.com/store/apps/details?id=' + encodeURIComponent(project.googlePlay);
    link.setAttribute('aria-label', project.name + ' в Google Play (новая вкладка)');
    link.target = '_blank';
    link.rel = 'noopener';
    details.append(link);
  }
  const icon = element('img', '', 'app-icon');
  icon.src = project.icon;
  icon.alt = 'Иконка приложения «' + project.name + '»';
  icon.width = 256;
  icon.height = 256;
  icon.loading = 'lazy';
  card.append(icon, details);
  projectList.append(card);
  return card;
});

['Все проекты', ...categories].forEach((category, index) => {
  const button = element('button', category, 'filter');
  button.type = 'button';
  button.setAttribute('aria-pressed', String(index === 0));
  button.addEventListener('click', () => {
    for (const filter of filters.children) filter.setAttribute('aria-pressed', String(filter === button));
    cards.forEach((card, position) => { card.hidden = index !== 0 && projects[position].category !== category; });
    results.textContent = 'Показано проектов: ' + cards.filter(card => !card.hidden).length;
  });
  filters.append(button);
});
