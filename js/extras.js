// Fun commands: neofetch, hangman, sudo hire, boot screen
const WORDS = ['java', 'python', 'compiler', 'database', 'algorithm', 'recursion', 'pointer', 'supabase'];
let game = null;

function board(){
  const word = [...game.word].map(c => game.tried.has(c) ? c : '_').join(' ');
  print(`${word}\nlives: ${'♥'.repeat(game.lives)}   tried: ${[...game.tried].join(' ')}`);
}
function guess(c){
  if (game.tried.has(c)) return print('already tried ' + c, 'dim');
  game.tried.add(c);
  if (!game.word.includes(c)) game.lives--;
  board();
  const won = [...game.word].every(l => game.tried.has(l));
  if (won || !game.lives) {
    print(won ? 'you win! type hangman to play again' : 'game over. word was ' + game.word, won ? 'hi' : 'err');
    game = null;
  }
}

commands.hangman = () => {
  game = { word: WORDS[Math.random() * WORDS.length | 0], tried: new Set(), lives: 6 };
  print('type one letter and press Enter. type quit to stop.', 'dim');
  board();
};
commands.neofetch = () => print(
`<span class="hi">  .---.     </span>${DATA.name.toLowerCase()}@portfolio
<span class="hi">  |o_o |    </span>---------------
<span class="hi">  |:_/ |    </span>OS: B.Tech IT
<span class="hi"> //   \\ \\   </span>Shell: ${DATA.skills.languages}
<span class="hi">(|     | )  </span>Projects: ${DATA.projects.length}
<span class="hi"> \\___)=(___/ </span>Uptime: still learning`);
commands['sudo hire'] = () => {
  print('[sudo] checking recruiter permissions... granted ✔', 'hi');
  print(`<a href="mailto:${DATA.contact.email}?subject=Interview%20opportunity">send an interview invite</a>`);
};

const baseRun = run;
run = raw => {
  const text = raw.trim().toLowerCase();
  if (game && /^[a-z]$/.test(text)) return guess(text), screenEl.scrollTo(0, screenEl.scrollHeight);
  if (game && text === 'quit') { game = null; return print('game closed', 'dim'); }
  baseRun(raw);
  if (text === 'hangman') screenEl.scrollTo(0, screenEl.scrollHeight);
};

['neofetch', 'hangman', 'sudo hire'].forEach(n => {
  const b = document.createElement('button');
  b.textContent = n;
  b.onclick = () => { run(n); if (n === 'hangman') input.focus(); };
  document.getElementById('quick').appendChild(b);
});

// Boot screen: click or press a key to skip
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const boot = document.createElement('pre');
  boot.id = 'boot';
  document.body.appendChild(boot);
  const lines = ['SURYA-OS booting...', '[ OK ] java', '[ OK ] python', '[ OK ] web stack', '[ OK ] curiosity', 'welcome.'];
  let i = 0;
  const done = () => { clearInterval(timer); boot.remove(); };
  const timer = setInterval(() => i < lines.length ? boot.textContent += lines[i++] + '\n' : done(), 350);
  boot.onclick = done;
  addEventListener('keydown', done, { once: true });
}

commands.fullscreen = () => {
  const el = document.documentElement;
  if (document.fullscreenElement) document.exitFullscreen();
  else if (el.requestFullscreen) el.requestFullscreen().catch(() => print('fullscreen blocked by browser', 'err'));
  else print('fullscreen not supported on this device', 'err');
};
const fs = document.createElement('button');
fs.textContent = 'fullscreen';
fs.onclick = () => run('fullscreen');
document.getElementById('quick').appendChild(fs);
