/* ============================================================
 * 🧭 한눈에 보는 노후 나침반 지도 — 등장 애니메이션 (compass-map.js)
 * 2026-12-27 신설 · index.html #compass-map 전용 (외부 라이브러리 0)
 * ------------------------------------------------------------
 * - 스크롤로 화면에 들어올 때(IntersectionObserver) 1회만 .is-visible 부여
 * - 등장 전 상태는 JS가 .is-ready 를 붙였을 때만 적용되므로
 *   JS가 없거나 실패해도 내용은 처음부터 그대로 보입니다. (영구 숨김 없음)
 * - prefers-reduced-motion: reduce → 애니메이션 없이 즉시 표시
 * ============================================================ */
(function () {
  'use strict';

  var stage = document.querySelector('[data-compass-map]');
  if (!stage) return;

  function reveal() {
    stage.classList.add('is-visible');
  }

  var reduce = false;
  try {
    reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  } catch (e) {}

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
})();
