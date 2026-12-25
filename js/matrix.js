const Matrix = (() => {
  const c = document.getElementById('matrix'), x = c.getContext('2d');
  let drops = [], timer = null;
  const size = () => { c.width = innerWidth; c.height = innerHeight; drops = Array(Math.ceil(c.width / 16)).fill(0); };
  addEventListener('resize', size); size();
  function draw(){
    x.globalCompositeOperation = 'destination-out';
    x.fillStyle = 'rgba(0,0,0,.1)'; x.fillRect(0, 0, c.width, c.height);
    x.globalCompositeOperation = 'source-over';
    x.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--fg');
    x.font = '15px monospace';
    drops.forEach((y, i) => {
      x.fillText('01ABCDEF$#<>'[Math.random() * 12 | 0], i * 16, y * 16);
      drops[i] = y * 16 > c.height && Math.random() > .97 ? 0 : y + 1;
    });
  }
  return { toggle(){
    if (timer) { clearInterval(timer); timer = null; x.clearRect(0, 0, c.width, c.height); }
    else timer = setInterval(draw, 60);
    return !!timer;
  }};
})();
