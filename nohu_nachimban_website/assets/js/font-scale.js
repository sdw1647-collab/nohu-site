/* ============================================================
 * 🔤 글씨 크기 3단계 (가 / 가+ / 가++) — 2026-12-27 신설
 * ------------------------------------------------------------
 * - 저장 키: localStorage 'nohu_font_scale' (normal | large | xlarge)
 * - PC(≥900px): 헤더 안 [가 | 가+ | 가++] 3단 알약 토글
 * - 모바일(<900px): 헤더 안 [가] 순환 알약 (누를 때마다 가 → 가+ → 가++ → 가)
 * - 선택값은 이 브라우저에만 저장(개인정보 0) · 외부 라이브러리 0
 * ============================================================ */
(function () {
  'use strict';

  var KEY = 'nohu_font_scale';
  var LEGACY_KEY = 'nohu_font_size'; // 예전 17/20/23px 글씨 크기 설정 키(app.js)
  var ORDER = ['normal', 'large', 'xlarge'];
  var GLYPH = { normal: '가', large: '가+', xlarge: '가++' };
  var NAME = { normal: '보통', large: '크게', xlarge: '아주 크게' };
  var root = document.documentElement;

  // 2026-12-27 보완: 예전 글씨 크기 설정(20px/23px)이 남아 있으면
  // 새 3단계 배율과 곱해져 이중으로 커지므로 항상 기본 17px 기준으로 되돌림
  function resetLegacyFontSize() {
    try {
      var old = localStorage.getItem(LEGACY_KEY);
      if (old !== null && old !== '17') {
        localStorage.setItem(LEGACY_KEY, '17');
      }
    } catch (e) {}
    var cur = root.getAttribute('data-font-size');
    if (cur && cur !== '17') {
      root.setAttribute('data-font-size', '17');
    }
    var oldBtns = document.querySelectorAll('.font-btn');
    for (var i = 0; i < oldBtns.length; i++) {
      var is17 = oldBtns[i].getAttribute('data-size') === '17';
      oldBtns[i].classList.toggle('is-active', is17);
      oldBtns[i].setAttribute('aria-pressed', is17 ? 'true' : 'false');
    }
  }
  resetLegacyFontSize();

  function read() {
    try {
      var s = localStorage.getItem(KEY);
      if (ORDER.indexOf(s) !== -1) return s;
    } catch (e) {}
    return 'normal';
  }

  function write(v) {
    try {
      localStorage.setItem(KEY, v);
    } catch (e) {}
  }

  var current = read();
  root.setAttribute('data-font-scale', current);

  function sync() {
    var btns = document.querySelectorAll('.fs-btn');
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-fs') === current;
      btns[i].classList.toggle('is-active', on);
      btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    var cyc = document.querySelector('.fs-cycle');
    if (cyc) {
      var next = ORDER[(ORDER.indexOf(current) + 1) % ORDER.length];
      cyc.textContent = GLYPH[current];
      cyc.classList.toggle('is-boosted', current !== 'normal');
      cyc.setAttribute('aria-pressed', current !== 'normal' ? 'true' : 'false');
      cyc.setAttribute('aria-label', '글씨 크기 조절: 현재 ' + NAME[current] + ' (' + GLYPH[current] + '), 누르면 ' + NAME[next] + ' (' + GLYPH[next] + ')');
      cyc.setAttribute('title', '글씨 크기 ' + NAME[current] + ' (' + GLYPH[current] + ') · 누르면 ' + GLYPH[next]);
    }
  }

  function apply(v) {
    if (ORDER.indexOf(v) === -1) v = 'normal';
    current = v;
    root.setAttribute('data-font-scale', v);
    write(v);
    sync();
    var live = document.getElementById('fsLive');
    if (live) live.textContent = '글씨 크기 ' + NAME[v] + ' (' + GLYPH[v] + ')';
  }

  function build() {
    resetLegacyFontSize();
    var actions = document.querySelector('.header-actions');
    if (!actions || actions.querySelector('.fs-control')) return;

    var group = document.createElement('div');
    group.className = 'fs-control';
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', '글씨 크기 조절');
    ORDER.forEach(function (v) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'fs-btn';
      b.setAttribute('data-fs', v);
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-label', '글씨 크기 ' + NAME[v] + ' (' + GLYPH[v] + ')');
      b.setAttribute('title', '글씨 크기 ' + NAME[v] + ' (' + GLYPH[v] + ')');
      b.textContent = GLYPH[v];
      b.addEventListener('click', function () {
        apply(v);
      });
      group.appendChild(b);
    });

    var cyc = document.createElement('button');
    cyc.type = 'button';
    cyc.className = 'fs-cycle';
    cyc.setAttribute('aria-label', '글씨 크기 조절');
    cyc.setAttribute('aria-pressed', 'false');
    cyc.addEventListener('click', function () {
      var i = ORDER.indexOf(current);
      apply(ORDER[(i + 1) % ORDER.length]);
    });

    actions.insertBefore(cyc, actions.firstChild);
    actions.insertBefore(group, actions.firstChild);

    var live = document.createElement('span');
    live.id = 'fsLive';
    live.className = 'fs-sr';
    live.setAttribute('aria-live', 'polite');
    actions.appendChild(live);

    sync();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }

  // 다른 탭/창에서 글씨 크기를 바꾼 경우에도 함께 맞춤
  window.addEventListener('storage', function (e) {
    if (e.key === KEY) {
      current = read();
      root.setAttribute('data-font-scale', current);
      sync();
    }
  });
})();
