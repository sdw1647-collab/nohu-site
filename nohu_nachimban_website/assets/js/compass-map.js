/* ============================================================
 * 🧭 한눈에 보는 노후 나침반 지도 — 등장 애니메이션 + 세부 서랍 (compass-map.js)
 * 2026-12-27 신설 · index.html #compass-map 전용 (외부 라이브러리 0)
 * ------------------------------------------------------------
 * - 스크롤로 화면에 들어올 때(IntersectionObserver) 1회만 .is-visible 부여
 * - 등장 전 상태는 JS가 .is-ready 를 붙였을 때만 적용되므로
 *   JS가 없거나 실패해도 내용은 처음부터 그대로 보입니다. (영구 숨김 없음)
 * - prefers-reduced-motion: reduce → 애니메이션 없이 즉시 표시
 * - 2026-12-27: '생활금융·법률' 카드의 ▾ 세부 버튼 → #cmSubDrawer 서랍 열기/닫기
 *   (다시 누르기 · 바깥 클릭 · Esc · 닫기 ✕ · 한 번에 하나만 열림)
 * ============================================================ */
(function () {
  'use strict';

  var stage = document.querySelector('[data-compass-map]');
  if (!stage) return;

  var reduce = false;
  try {
    reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  } catch (e) {}

  initReveal();
  initSubDrawer();

  /* ---------- 1) 등장 애니메이션 ---------- */
  function initReveal() {
    function reveal() {
      stage.classList.add('is-visible');
    }

    // 움직임 줄이기 설정 : 바로 표시 (CSS에서도 동일하게 처리)
    if (reduce) {
      reveal();
      return;
    }

    // 관찰자를 쓸 수 없는 환경 : 바로 표시
    if (!('IntersectionObserver' in window)) {
      reveal();
      return;
    }

    var revealed = false;
    var observer = null;

    function showOnce() {
      if (revealed) return;
      revealed = true;
      reveal();
      if (observer) {
        try { observer.disconnect(); } catch (e) {}
      }
    }

    // 등장 전 초기 상태는 여기서부터 적용 (기본은 보임)
    stage.classList.add('is-ready');

    try {
      observer = new IntersectionObserver(function (entries) {
        for (var k = 0; k < entries.length; k++) {
          if (entries[k].isIntersecting) {
            showOnce();
            break;
          }
        }
      }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });
      observer.observe(stage);
    } catch (e) {
      showOnce();
      return;
    }

    // 안전장치 : 어떤 이유로든 관찰자가 반응하지 않아도
    // 화면에 들어와 있으면 반드시 보이도록 (영구 숨김 방지)
    window.setTimeout(function () {
      if (revealed) return;
      var r = stage.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight || 0;
      if (r.top < vh && r.bottom > 0) showOnce();
    }, 1200);
  }

  /* ---------- 2) 생활금융·법률 세부 주제 서랍 ---------- */
  function initSubDrawer() {
    var drawer = document.getElementById('cmSubDrawer');
    var toggle = document.querySelector('[data-cm-sub-toggle]');
    if (!drawer || !toggle) return;

    var closeBtn = drawer.querySelector('[data-cm-sub-close]');
    var isOpen = false;

    // 서랍 칩의 건수 배지 — data.js(SAFETY_CASES)와 항상 맞추고,
    // 0건(준비 중) 주제는 .is-empty 로 표시
    function refreshChipCounts() {
      var data = window.NOHU_DATA;
      var cases = data && Array.isArray(data.SAFETY_CASES) ? data.SAFETY_CASES : null;
      if (!cases) return;
      var counts = {};
      for (var i = 0; i < cases.length; i++) {
        var c = cases[i] || {};
        var cat = c.lawCategory || c.category || '기타';
        counts[cat] = (counts[cat] || 0) + 1;
      }
      var chips = drawer.querySelectorAll('.cm-sub-chip[data-law]');
      for (var k = 0; k < chips.length; k++) {
        var law = chips[k].getAttribute('data-law');
        var n = counts[law] || 0;
        var state = chips[k].querySelector('.cm-sub-chip-state');
        if (state) state.textContent = n > 0 ? n + '건' : '준비 중';
        chips[k].classList.toggle('is-empty', n === 0);
      }
    }

    function setOpen(next) {
      isOpen = !!next;
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      toggle.setAttribute(
        'aria-label',
        isOpen ? '생활금융·법률 세부 주제 접기' : '생활금융·법률 세부 주제 펼치기'
      );
      drawer.classList.toggle('is-open', isOpen);
      drawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      if (isOpen) {
        drawer.removeAttribute('inert');
        try { drawer.inert = false; } catch (e) {}
        // 펼쳐진 서랍이 화면 밖이면 부드럽게 끌어올려 보여 줌
        window.setTimeout(function () {
          if (!isOpen) return;
          var r = drawer.getBoundingClientRect();
          var vh = window.innerHeight || document.documentElement.clientHeight || 0;
          if (r.top < 0 || r.bottom > vh - 8) {
            try {
              drawer.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' });
            } catch (e) {
              drawer.scrollIntoView();
            }
          }
        }, 520);
      } else {
        drawer.setAttribute('inert', '');
        try { drawer.inert = true; } catch (e) {}
      }
    }

    toggle.addEventListener('click', function (e) {
      e.preventDefault();
      setOpen(!isOpen);
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        setOpen(false);
        try { toggle.focus(); } catch (e) {}
      });
    }

    // Esc 로 닫기 + 포커스 되돌리기
    document.addEventListener('keydown', function (e) {
      if (!isOpen) return;
      if (e.key === 'Escape' || e.key === 'Esc' || e.keyCode === 27) {
        setOpen(false);
        try { toggle.focus(); } catch (err) {}
      }
    });

    // 서랍 바깥(보드·다른 메뉴·빈 곳) 클릭으로 닫기
    document.addEventListener('click', function (e) {
      if (!isOpen) return;
      var t = e.target;
      if (drawer.contains(t) || toggle.contains(t)) return;
      setOpen(false);
    });

    refreshChipCounts();
  }
})();
