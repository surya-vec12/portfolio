const screenEl = document.getElementById('screen'), input = document.getElementById('cmd');
const history = [], themes = ['green', 'amber', 'ice'];
let pos = 0;

function print(html, cls = ''){
  const d = document.createElement('div');
  d.className = 'block ' + cls;
  d.innerHTML = html;
  screenEl.appendChild(d);
  return d;
}
const link = (url, label) => `<a href="${url}" target="_blank" rel="noopener">${label}</a>`;

function intro(){
  print(`<h1>${DATA.name}</h1><span class="dim">${DATA.tagline}</span>`);
  print('Type <span class="hi">help</span> or tap a command below.');
}

const commands = {
  education: () => print('<h2>education</h2>' + DATA.education.join('\n')),
  certifications: () => print('<h2>certifications</h2>' + DATA.certifications.join('\n')),
  about: () => print(`<h2>about</h2>${DATA.about}\n\n<h2>experience</h2>${DATA.experience.join('\n')}`),
  skills: () => print('<h2>skills</h2>' + Object.entries(DATA.skills).map(([k, v]) => `<span class="dim">${k}:</span> ${v}`).join('\n')),
  projects: () => print('<h2>projects</h2>' + DATA.projects.map(p =>
    `<div class="proj">${p.url ? link(p.url, p.name) : p.name}\n${p.desc}\n<span class="hi">${p.stack}</span></div>`).join('')),
  contact: () => print('<h2>contact</h2>' + Object.entries(DATA.contact).map(([k, v]) =>
    link(k === 'email' ? 'mailto:' + v : v, k)).join('   ')),
  theme: () => {
    const root = document.documentElement;
    const next = themes[(themes.indexOf(root.dataset.theme || 'green') + 1) % themes.length];
    root.dataset.theme = next;
    print('theme: ' + next, 'dim');
  },
  matrix: () => print('matrix: ' + (Matrix.toggle() ? 'on' : 'off'), 'dim'),
  clear: () => { screenEl.innerHTML = ''; intro(); screenEl.scrollTop = 0; },
  help: () => print('commands: ' + Object.keys(commands).join(', ') + '\nTab completes, ↑ ↓ show history.', 'dim')
};

function run(raw){
  const name = raw.trim().toLowerCase();
  if (!name) return;
  history.push(name); pos = history.length;
  const echo = print('', 'hi');
  echo.textContent = '~$ ' + name;
  if (Object.hasOwn(commands, name)) commands[name]();
  else print('command not found. Type help.', 'err');
  if (name !== 'clear') echo.scrollIntoView();
}

input.addEventListener('keydown', e => {
  if (e.key === 'Enter') { run(input.value); input.value = ''; }
  else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
    e.preventDefault();
    pos = Math.max(0, Math.min(history.length, pos + (e.key === 'ArrowUp' ? -1 : 1)));
    input.value = history[pos] || '';
  } else if (e.key === 'Tab' && input.value) {
    const hit = Object.keys(commands).find(c => c.startsWith(input.value.toLowerCase()));
    if (hit && hit !== input.value) { e.preventDefault(); input.value = hit; }
  }
});

['about', 'education', 'skills', 'projects', 'certifications', 'contact', 'theme', 'matrix', 'clear'].forEach(n => {
  const b = document.createElement('button');
  b.textContent = n;
  b.onclick = () => run(n);
  document.getElementById('quick').appendChild(b);
});

intro();
commands.about();
