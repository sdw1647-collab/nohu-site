/**
 * 노후 나침반 — 📱 QR로 공유 (assets/js/qr-share.js)
 * ------------------------------------------------------------
 * 2026-12-25 신설
 * - 모든 공통 페이지 푸터에 작은 '📱 QR로 공유' 알약 버튼을 자동으로 넣습니다.
 *   (공통 푸터의 '이 페이지 공유하기' 버튼 바로 옆)
 * - 누르면 QR 안내 카드 모달이 열립니다. 100% 저장소 안 파일만 사용(외부 요청 0건).
 *   · 안내 카드 저장 / 기본 QR 저장 / 주소 복사 / 닫기
 * - info.html의 #qr-share 코너에 있는 '안내 카드 저장 · 기본 QR 저장 · 홈페이지 주소 복사'도 함께 동작합니다.
 * - QR 한가운데 황금 나침반 로고(compass-emblem.png) 배지가 들어간 이미지(v=20261225-logo)를 씁니다.
 */
(function () {
  'use strict';

  var SITE_URL = 'https://sdw1647-collab.github.io/nohu-site/nohu_nachimban_website/';
  // 2026-12-25: QR 한가운데 나침반 로고를 넣은 새 이미지(?v=20261225-logo)로 교체
  var CARD_SRC = 'assets/img/nohu-nachimban-qr-card.png?v=20261225-logo';
  var PLAIN_SRC = 'assets/img/nohu-nachimban-qr-plain.png?v=20261225-logo';
  var CARD_DL = '노후나침반-홈페이지-QR카드.png';
  var PLAIN_DL = '노후나침반-기본-QR.png';
  var COPIED_TEXT = '복사됐어요!';
  var COPIED_MS = 1800;

  var modal = null;
  var dialog = null;
  var closeBtn = null;
  var statusEl = null;
  var lastFocus = null;

  // ------------------------------------------------------------
  // 1. 주소 복사 (클립보드 API → 실패 시 execCommand 대체)
  // ------------------------------------------------------------
  function copyTextFallback(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    area.style.top = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function copyUrl() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(SITE_URL).then(
        function () { return true; },
        function () { return copyTextFallback(SITE_URL); }
      );
    }
    return Promise.resolve(copyTextFallback(SITE_URL));
  }

  function flashCopied(btn) {
    if (!btn) return;
    if (!btn.getAttribute('data-qr-label')) {
      btn.setAttribute('data-qr-label', btn.textContent);
    }
    if (btn._qrRestoreTimer) clearTimeout(btn._qrRestoreTimer);
    btn.textContent = COPIED_TEXT;
    btn.classList.add('is-copied');
    if (statusEl) statusEl.textContent = '홈페이지 주소를 복사했어요.';
    btn._qrRestoreTimer = setTimeout(function () {
      btn.textContent = btn.getAttribute('data-qr-label') || '주소 복사';
      btn.classList.remove('is-copied');
      btn._qrRestoreTimer = null;
      if (statusEl) statusEl.textContent = '';
    }, COPIED_MS);
  }

  function bindCopyButtons(root) {
    (root || document).querySelectorAll('[data-qr-copy-url]').forEach(function (btn) {
      if (btn.getAttribute('data-qr-bound') === '1') return;
      btn.setAttribute('data-qr-bound', '1');
      btn.addEventListener('click', function () {
        copyUrl().then(function (ok) {
          if (ok) {
            flashCopied(btn);
          } else if (statusEl) {
            statusEl.textContent = '주소를 복사하지 못했어요. 주소창의 주소를 직접 복사해 주세요.';
          }
        });
      });
    });
  }

  // ------------------------------------------------------------
  // 2. QR 모달
  // ------------------------------------------------------------
  function ensureModal() {
    modal = document.getElementById('qrShareModal');
    if (modal) return;

    modal = document.createElement('div');
    modal.id = 'qrShareModal';
    modal.className = 'qr-share-modal';
    modal.hidden = true;
    modal.innerHTML =
      '<div class="qr-share-backdrop" data-qr-close></div>' +
      '<div class="qr-share-dialog" role="dialog" aria-modal="true" aria-labelledby="qrShareTitle" aria-describedby="qrShareCaption" tabindex="-1">' +
        '<div class="qr-share-head">' +
          '<h2 class="qr-share-title" id="qrShareTitle"><span aria-hidden="true">📱</span> QR로 공유</h2>' +
          '<button type="button" class="qr-share-close" data-qr-close aria-label="QR 공유 창 닫기">×</button>' +
        '</div>' +
        '<div class="qr-share-body">' +
          '<div class="qr-share-preview">' +
            '<img class="qr-share-img" src="' + CARD_SRC + '" alt="노후 나침반 홈페이지 QR 안내 카드" width="1080" height="1350" loading="lazy" decoding="async" />' +
          '</div>' +
          '<p class="qr-share-caption" id="qrShareCaption">휴대폰 카메라로 비추면 바로 열려요!</p>' +
          '<p class="qr-share-hint">인쇄·유인물에는 <strong>안내 카드</strong>, 카톡·문자에는 가벼운 <strong>기본 QR</strong>을 써 보세요.</p>' +
          '<div class="qr-share-actions">' +
            '<a class="btn btn-gold qr-share-act" href="' + CARD_SRC + '" download="' + CARD_DL + '">안내 카드 저장</a>' +
            '<a class="btn btn-outline-navy qr-share-act" href="' + PLAIN_SRC + '" download="' + PLAIN_DL + '">기본 QR 저장</a>' +
            '<button type="button" class="btn btn-outline-navy qr-share-act" data-qr-copy-url>주소 복사</button>' +
            '<button type="button" class="btn btn-outline-navy qr-share-act" data-qr-close>닫기</button>' +
          '</div>' +
          '<p class="qr-share-url"><span>홈페이지 주소</span> <code>sdw1647-collab.github.io/nohu-site/nohu_nachimban_website/</code></p>' +
          '<p class="qr-share-sr" role="status" aria-live="polite"></p>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);

    dialog = modal.querySelector('.qr-share-dialog');
    closeBtn = modal.querySelector('.qr-share-close');
    statusEl = modal.querySelector('.qr-share-sr');

    bindCopyButtons(modal);

    modal.addEventListener('click', function (e) {
      if (e.target === modal || (e.target.closest && e.target.closest('[data-qr-close]'))) {
        closeModal();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (!modal || modal.hidden) return;
      if (e.key === 'Escape' || e.key === 'Esc') {
        e.preventDefault();
        closeModal();
      } else if (e.key === 'Tab' && dialog) {
        var focusables = dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  function openModal() {
    ensureModal();
    if (!modal.hidden) return;
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('qr-share-open');
    window.requestAnimationFrame(function () {
      try {
        dialog.focus();
      } catch (err) {}
    });
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('qr-share-open');
    if (lastFocus && typeof lastFocus.focus === 'function') {
      try {
        lastFocus.focus();
      } catch (err) {}
    }
    lastFocus = null;
  }

  // ------------------------------------------------------------
  // 3. 푸터 알약 버튼 자동 주입
  // ------------------------------------------------------------
  function injectFooterButton() {
    if (document.querySelector('.qr-share-pill')) return;
    var footer = document.querySelector('.site-footer');
    if (!footer) return;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'qr-share-pill';
    btn.innerHTML = '<span class="qr-share-pill-icon" aria-hidden="true">📱</span> QR로 공유';
    btn.addEventListener('click', openModal);

    var shareBtn = footer.querySelector('[data-action="share"]');
    if (shareBtn && shareBtn.parentNode) {
      // 기존 '이 페이지 공유하기' 버튼과 한 줄에 나란히 놓이도록 작은 flex 줄로 감쌉니다.
      var row = document.createElement('div');
      row.className = 'qr-share-footer-row';
      shareBtn.parentNode.insertBefore(row, shareBtn);
      row.appendChild(shareBtn);
      row.appendChild(btn);
    } else {
      var col = footer.querySelector('.footer-grid > div') || footer.querySelector('.container');
      if (col) col.appendChild(btn);
    }
  }

  // ------------------------------------------------------------
  // 4. 시작
  // ------------------------------------------------------------
  function init() {
    injectFooterButton();
    bindCopyButtons(document);
    // 모달은 첫 클릭 때 만듭니다(페이지 첫 로딩 가볍게 유지).
  }

  window.NOHU_QR_SHARE = { open: openModal, close: closeModal, url: SITE_URL };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
