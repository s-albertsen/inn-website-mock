/* Mock-only helper: toggles "review mode", which highlights every detail
   still needed from the owner (.tbc) and shows draft-photo chips.
   Remove this file (and the mock banner) before launch. */
(function () {
  var KEY = 'sri-review-mode';
  var root = document.documentElement;
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var initial;
  try {
    var params = new URLSearchParams(location.search);
    initial = params.has('review') ? params.get('review') !== '0' : get() === '1';
  } catch (e) { initial = get() === '1'; }
  if (initial) root.classList.add('review');

  function sync() {
    var on = root.classList.contains('review');
    document.querySelectorAll('.mock-toggle').forEach(function (b) {
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    /* Count distinct open questions, not every tag: a question repeated on
       six room cards, or a sample dish, counts once. */
    var asks = {};
    document.querySelectorAll('.tbc[data-ask]').forEach(function (e) {
      asks[e.getAttribute('data-ask')] = 1;
    });
    var count = Object.keys(asks).length;
    document.querySelectorAll('.mock-toggle').forEach(function (btn) {
      var c = btn.querySelector('.count');
      if (c) c.textContent = count;
      btn.addEventListener('click', function () {
        var on = root.classList.toggle('review');
        set(on ? '1' : '0');
        sync();
      });
    });
    sync();
  });
})();
