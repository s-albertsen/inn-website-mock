/* Mock-only: a simple password screen for the private preview.
   It keeps casual visitors out; it is not real security (the site files
   are public). Remove this file and its <script> tag before launch. */
(function () {
  var HASH = '0e85aada14911d10c165a4f6761649a95d83c67692853dc7b8d6e2aed4cc6f87';
  var KEY = 'sri-preview-ok';
  var root = document.documentElement;
  try { if (localStorage.getItem(KEY) === HASH) return; } catch (e) {}

  root.classList.add('gated');
  var css = document.createElement('style');
  css.textContent =
    'html.gated body{visibility:hidden;overflow:hidden}' +
    '#gate{visibility:visible;position:fixed;inset:0;z-index:9999;display:grid;place-items:center;' +
    'background:#F4EFE4;color:#1F2A27;font-family:"Libre Franklin",system-ui,sans-serif;padding:1.5rem}' +
    '#gate form{width:100%;max-width:22rem;text-align:center}' +
    '#gate img{width:3rem;height:auto;margin:0 auto 1rem;display:block}' +
    '#gate h1{font-family:Besley,Georgia,serif;font-weight:500;font-size:1.6rem;margin:0 0 .35rem}' +
    '#gate p{margin:0 0 1.25rem;color:#5A6066;font-size:.95rem}' +
    '#gate input{width:100%;box-sizing:border-box;font:inherit;font-size:1rem;padding:.7rem .8rem;' +
    'border:1px solid #A58258;background:#fff;border-radius:2px;margin-bottom:.75rem}' +
    '#gate input:focus{outline:2px solid #8A2F24;outline-offset:2px}' +
    '#gate button{width:100%;font:inherit;font-weight:600;letter-spacing:.04em;padding:.75rem;border:0;' +
    'background:#303B39;color:#F4EFE4;border-radius:2px;cursor:pointer}' +
    '#gate button:hover{background:#1F2A27}' +
    '#gate .err{color:#8A2F24;min-height:1.4em;margin:.6rem 0 0;font-size:.9rem}';
  (document.head || root).appendChild(css);

  function sha256(text) {
    var data = new TextEncoder().encode(text);
    return crypto.subtle.digest('SHA-256', data).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) {
        return ('0' + b.toString(16)).slice(-2);
      }).join('');
    });
  }

  function build() {
    var gate = document.createElement('div');
    gate.id = 'gate';
    gate.setAttribute('role', 'dialog');
    gate.setAttribute('aria-modal', 'true');
    gate.setAttribute('aria-labelledby', 'gate-title');
    gate.innerHTML =
      '<form novalidate>' +
      '<img src="assets/img/tower-mark.svg" alt="">' +
      '<h1 id="gate-title">Private preview</h1>' +
      '<p>This draft website is shared for review only. Please enter the password.</p>' +
      '<label for="gate-pw" class="visually-hidden">Password</label>' +
      '<input id="gate-pw" type="password" autocomplete="current-password" placeholder="Password" required>' +
      '<button type="submit">View the preview</button>' +
      '<p class="err" aria-live="polite"></p>' +
      '</form>';
    document.body.appendChild(gate);
    var input = gate.querySelector('input');
    var err = gate.querySelector('.err');
    input.focus();
    gate.querySelector('form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      sha256(input.value).then(function (h) {
        if (h === HASH) {
          try { localStorage.setItem(KEY, HASH); } catch (e) {}
          gate.remove();
          root.classList.remove('gated');
        } else {
          err.textContent = 'That password didn’t match. Please try again.';
          input.select();
        }
      }, function () {
        err.textContent = 'Your browser couldn’t check the password. Please try another browser.';
      });
    });
  }

  if (document.body) build();
  else document.addEventListener('DOMContentLoaded', build);
})();
