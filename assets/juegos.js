// Juegos de Ecos: el haiku enigma y «¿Quién lo dijo?».
// Los datos están en assets/juegos-haikus.js y assets/juegos-citas.js.
(function () {
  var MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function hoyUTC() { var h = new Date(); return Date.UTC(h.getFullYear(), h.getMonth(), h.getDate()); }
  function diaDe(inicio, t) { return Math.round((t - Date.UTC(inicio[0], inicio[1], inicio[2])) / 864e5); }
  function fechaDe(inicio, n) { var d = new Date(Date.UTC(inicio[0], inicio[1], inicio[2]) + n * 864e5); return d.getUTCDate() + ' de ' + MESES[d.getUTCMonth()]; }
  function idx(n, len) { return ((n % len) + len) % len; }
  function leer(k) { try { return JSON.parse(localStorage.getItem(k)) || null; } catch (e) { return null; } }
  function guardar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function normal(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim()
      .replace(/^(el|la|los|las) /, '');
  }
  function distancia(a, b) {
    var m = [], i, j;
    for (i = 0; i <= a.length; i++) { m[i] = [i]; }
    for (j = 0; j <= b.length; j++) { m[0][j] = j; }
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++)
      m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return m[a.length][b.length];
  }
  function acierta(resp, validas) {
    var r = normal(resp); if (!r) return false;
    return validas.some(function (v) { v = normal(v); return r === v || (v.length > 5 && distancia(r, v) <= 1); });
  }
  function compartir(texto, boton) {
    var url = location.href.split('#')[0].split('?')[0];
    if (navigator.share) { navigator.share({ text: texto, url: url }).catch(function () {}); return; }
    var hecho = function () { boton.textContent = 'Copiado'; setTimeout(function () { boton.textContent = 'Compartir mi resultado'; }, 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(texto + '\n' + url).then(hecho, function () {});
  }
  function navegacion(caja, n, hoy, pintar, total) {
    var p = document.createElement('p'); p.className = 'juego-nav';
    if (n > hoy - total + 1) {
    var ant = document.createElement('button'); ant.type = 'button'; ant.className = 'juego-enlace'; ant.textContent = '‹ El del día anterior';
    ant.onclick = function () { pintar(n - 1); };
    p.appendChild(ant);
    }
    if (n < hoy) {
      var sig = document.createElement('button'); sig.type = 'button'; sig.className = 'juego-enlace'; sig.textContent = n + 1 === hoy ? 'Volver al de hoy ›' : 'El del día siguiente ›';
      sig.onclick = function () { pintar(n + 1); };
      p.appendChild(sig);
    }
    caja.appendChild(p);
  }

  // ---------- HAIKU ENIGMA ----------
  function haiku(caja) {
    var D = window.ECOS_HAIKUS; if (!D) return;
    var hoy = diaDe(D.inicio, hoyUTC());
    function pintar(n) {
      var h = D.lista[idx(n, D.lista.length)], k = 'ecos-haiku-' + n;
      var e = leer(k) || { fallos: [], fin: null };
      var html = '<p class="juego-fecha">' + (n === hoy ? 'Haiku de hoy, ' : 'Haiku del ') + fechaDe(D.inicio, n) + '</p>' +
        '<blockquote class="haiku" lang="es">' + h.v.map(esc).join('<br>') + '</blockquote>';
      var pistas = h.p.slice(0, Math.min(e.fallos.length, 2));
      if (pistas.length) html += '<ul class="juego-pistas">' + pistas.map(function (p, i) { return '<li><b>Pista ' + (i + 1) + '.</b> ' + esc(p) + '</li>'; }).join('') + '</ul>';
      if (e.fallos.length) html += '<p class="juego-fallos">Has probado: ' + e.fallos.map(esc).join(', ') + '</p>';
      if (!e.fin) {
        html += '<form class="juego-form"><label for="haiku-resp">¿De quién o de qué habla? <span>' + (e.fallos.length === 2 ? 'Te queda un intento' : 'Te quedan ' + (3 - e.fallos.length) + ' intentos') + '</span></label>' +
          '<div class="juego-fila"><input id="haiku-resp" type="text" autocomplete="off" spellcheck="false" required><button class="boton lleno" type="submit">Comprobar</button></div>' +
          '<button type="button" class="juego-enlace juego-rendirse">Me rindo, dime la respuesta</button></form>';
      } else {
        html += '<div class="juego-solucion" role="status"><p class="juego-veredicto">' +
          (e.fin === 'ok' ? '¡Correcto! Es <b>' + esc(h.r) + '</b>' + (e.fallos.length ? ', al ' + (e.fallos.length + 1) + 'º intento.' : ', a la primera.') : 'Era <b>' + esc(h.r) + '</b>.') +
          '</p><p>' + esc(h.e) + '</p><p class="juego-fuente">Fuente: ' + esc(h.f) + '</p>' +
          '<button type="button" class="boton juego-compartir">Compartir mi resultado</button></div>';
      }
      caja.innerHTML = html;
      var f = caja.querySelector('form');
      if (f) {
        f.onsubmit = function (ev) {
          ev.preventDefault();
          var r = f.querySelector('input').value.trim(); if (!r) return;
          if (acierta(r, h.ok.concat([h.r]))) e.fin = 'ok';
          else { e.fallos.push(r); if (e.fallos.length >= 3) e.fin = 'no'; }
          guardar(k, e); pintar(n);
          var nuevo = caja.querySelector('input'); if (nuevo) nuevo.focus();
        };
        caja.querySelector('.juego-rendirse').onclick = function () { e.fin = 'no'; guardar(k, e); pintar(n); };
      }
      var c = caja.querySelector('.juego-compartir');
      if (c) c.onclick = function () {
        var marca = e.fin === 'ok' ? ['🟩', '🟨', '🟧'][e.fallos.length] + ' acertado al ' + (e.fallos.length + 1) + 'º intento' : '⬜ esta vez no';
        compartir('Haiku enigma de Ecos · ' + fechaDe(D.inicio, n) + '\n' + h.v[0] + '…\n' + marca, c);
      };
      navegacion(caja, n, hoy, pintar, D.lista.length);
    }
    pintar(hoy);
  }

  // ---------- ¿QUIÉN LO DIJO? ----------
  function cita(caja) {
    var D = window.ECOS_CITAS; if (!D) return;
    var hoy = diaDe(D.inicio, hoyUTC());
    function pintar(n) {
      var c = D.lista[idx(n, D.lista.length)], k = 'ecos-cita-' + n, e = leer(k);
      // Opciones en un orden fijo para cada día
      var ops = [c.a].concat(c.op), s = idx(n * 7 + 3, 4);
      ops = ops.slice(s).concat(ops.slice(0, s));
      var html = '<p class="juego-fecha">' + (n === hoy ? 'La frase de hoy, ' : 'La frase del ') + fechaDe(D.inicio, n) + '</p>' +
        '<blockquote class="cita-texto">«' + esc(c.t) + '»</blockquote>' +
        '<p class="cita-original" lang="' + (c.l === 'grc' ? 'grc' : 'la') + '">' + esc(c.o) + '</p>' +
        '<div class="cita-opciones" role="group" aria-label="¿Quién lo dijo?">' + ops.map(function (o) {
          var cl = 'cita-op';
          if (e) { if (o === c.a) cl += ' cita-bien'; else if (o === e.elegida) cl += ' cita-mal'; }
          return '<button type="button" class="' + cl + '"' + (e ? ' disabled' : '') + '>' + esc(o) + '</button>';
        }).join('') + '</div>';
      if (e) {
        html += '<div class="juego-solucion" role="status"><p class="juego-veredicto">' + (e.elegida === c.a ? '¡Correcto!' : 'No: es <b>' + esc(c.a) + '</b>.') + '</p>' +
          '<p class="juego-fuente">' + esc(c.ref) + '</p><p>' + esc(c.n) + '</p>' +
          '<button type="button" class="boton juego-compartir">Compartir mi resultado</button></div>';
      }
      caja.innerHTML = html;
      if (!e) Array.prototype.forEach.call(caja.querySelectorAll('.cita-op'), function (b) {
        b.onclick = function () { e = { elegida: b.textContent }; guardar(k, e); pintar(n); };
      });
      var bt = caja.querySelector('.juego-compartir');
      if (bt) bt.onclick = function () {
        compartir('¿Quién lo dijo? · Ecos · ' + fechaDe(D.inicio, n) + '\n«' + c.t + '»\n' + (e.elegida === c.a ? '🟩 acertado' : '⬜ esta vez no'), bt);
      };
      navegacion(caja, n, hoy, pintar, D.lista.length);
    }
    pintar(hoy);
  }

  window.ECOS_JUEGOS = { diaDe: diaDe, hoyUTC: hoyUTC, idx: idx };
  document.addEventListener('DOMContentLoaded', function () {
    var a = document.getElementById('juego-haiku'); if (a) haiku(a);
    var b = document.getElementById('juego-cita'); if (b) cita(b);
  });
})();
