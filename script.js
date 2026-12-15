function alvo(){
  var now = new Date(), t = new Date(2026,1,21,0,0,0);
  while(t <= now){ t = new Date(t.getFullYear()+1,1,21,0,0,0); }
  return t;
}
var T = alvo();
function f(n){ return n.toLocaleString('pt-BR'); }

function tick(){
  var diff = Math.max(0, T - new Date()), sec = Math.floor(diff/1000);
  var d = Math.floor(sec/86400), h = Math.floor(sec%86400/3600),
      m = Math.floor(sec%3600/60), s = sec%60;
  document.getElementById('d').textContent = d;
  document.getElementById('h').textContent = String(h).padStart(2,'0');
  document.getElementById('m').textContent = String(m).padStart(2,'0');
  document.getElementById('s').textContent = String(s).padStart(2,'0');
  document.getElementById('td').textContent = d;
  document.getElementById('tm').textContent = f(Math.floor(diff/60000));
  document.getElementById('ts').textContent = f(sec);
}
tick();
setInterval(tick, 1000);

function entrar(){
  document.getElementById('start').style.display = 'none';
  var VOLUME = 25; // de 0 a 100
  var id = 'smHN_DoeyX8';
  var player = document.getElementById('player');

  function ajustarVolume(){
    player.contentWindow.postMessage(JSON.stringify({
      event: 'command', func: 'setVolume', args: [VOLUME]
    }), '*');
  }

  player.onload = function(){
    ajustarVolume();
    setTimeout(ajustarVolume, 500);
    setTimeout(ajustarVolume, 1500);
    setTimeout(ajustarVolume, 3000);
  };

  player.src = 'https://www.youtube.com/embed/' + id +
    '?autoplay=1&loop=1&playlist=' + id + '&controls=0&enablejsapi=1';
}
