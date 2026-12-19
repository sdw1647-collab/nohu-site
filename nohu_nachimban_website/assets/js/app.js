/**
 * 노후 나침반 — 공통 UI 및 페이지 렌더링 스크립트 (assets/js/app.js)
 * - 글씨 크기 조절(17px / 20px / 23px) + localStorage 저장
 * - 모바일 메뉴 열기/닫기
 * - 공유하기(navigator.share + 링크 복사 토스트)
 * - 각 페이지 콘텐츠 자동 렌더링(data.js 기반)
 * - 문의 폼 제출(허니팟, 연타/중복 방지, 서버리스 연동)
 */

(function () {
  'use strict';

  const FONT_KEY = 'nohu_font_size';
  const CHECKLIST_KEY = 'nohu_health_checklist_v1';
  const VALID_SIZES = ['17', '20', '23'];

  // 1. 글씨 크기 즉시 적용
  function applyFontSize(size) {
    const chosen = VALID_SIZES.includes(String(size)) ? String(size) : '17';
    document.documentElement.setAttribute('data-font-size', chosen);
    try {
      localStorage.setItem(FONT_KEY, chosen);
    } catch {
      // localStorage 비활성 환경 무시
    }
    document.querySelectorAll('.font-btn').forEach((btn) => {
      const isActive = btn.getAttribute('data-size') === chosen;
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      btn.classList.toggle('is-active', isActive);
    });
  }

  function initFontControls() {
    let saved = '17';
    try {
      saved = localStorage.getItem(FONT_KEY) || '17';
    } catch {
      saved = '17';
    }
    applyFontSize(saved);

    document.querySelectorAll('.font-btn').forEach((btn) => {
      btn.addEventListener('click', function () {
        applyFontSize(btn.getAttribute('data-size'));
        const label = btn.textContent.trim();
        showToast(`글씨 크기를 '${label}'로 변경했습니다.`);
      });
    });
  }

  // 2. 토스트 안내
  let toastTimer = null;
  function showToast(message) {
    let toast = document.getElementById('nohuToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'nohuToast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2800);
  }

  // 3. 공유하기 (외부 API 키 없음: navigator.share + 링크 복사)
  function copyTextFallback(text) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  function initShareButtons() {
    document.querySelectorAll('[data-action="share"]').forEach((btn) => {
      btn.addEventListener('click', async function () {
        const shareData = {
          title: document.title || '노후 나침반',
          text: '5070 시니어를 위한 쉬운 연금·건보료·건강·올드팝 안내소 — 노후 나침반',
          url: window.location.href,
        };

        if (navigator.share) {
          try {
            await navigator.share(shareData);
            return;
          } catch (err) {
            if (err && err.name === 'AbortError') return;
          }
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          try {
            await navigator.clipboard.writeText(window.location.href);
            showToast('링크가 복사되었습니다. 카카오톡에 붙여넣어 공유해 보세요!');
            return;
          } catch {
            // 아래 fallback 시도
          }
        }

        if (copyTextFallback(window.location.href)) {
          showToast('링크가 복사되었습니다. 카카오톡에 붙여넣어 공유해 보세요!');
        } else {
          showToast('주소창의 링크를 직접 복사해 공유해 주세요.');
        }
      });
    });
  }

  // 4. 모바일 메뉴 토글
  function initMobileMenu() {
    const toggleBtn = document.getElementById('menuToggle');
    const nav = document.getElementById('mainNav');
    if (!toggleBtn || !nav) return;

    toggleBtn.addEventListener('click', function () {
      const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      nav.classList.toggle('is-open', !expanded);
    });
  }

  // 5. HTML 이스케이프 (XSS 방지)
  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // 6. 홈(index.html) 오늘의 핵심 요약 & 최신 블로그 렌더링
  function renderHomeHighlights() {
    const data = window.NOHU_DATA;
    if (!data) return;

    const highlightBox = document.getElementById('todayHighlights');
    if (highlightBox && Array.isArray(data.TODAY_HIGHLIGHTS)) {
      highlightBox.innerHTML = data.TODAY_HIGHLIGHTS.map(
        (item) => `
          <a class="summary-card" href="${esc(item.link)}">
            <span class="pill pill-gold">${esc(item.tag)}</span>
            <h3>${esc(item.title)}</h3>
            <p>${esc(item.summary)}</p>
          </a>
        `
      ).join('');
    }

    const blogBox = document.getElementById('blogPostList');
    if (blogBox && Array.isArray(data.BLOG_POSTS)) {
      blogBox.innerHTML = data.BLOG_POSTS.map(
        (post) => `
          <a class="list-card" href="${esc(post.url)}" target="_blank" rel="noopener noreferrer">
            <div class="list-card-meta">
              <span class="pill pill-navy">${esc(post.category)}</span>
              <span class="meta-date">${esc(post.date)}</span>
            </div>
            <h3>${esc(post.title)}</h3>
            <span class="card-link-label">네이버 블로그에서 보기 ↗</span>
          </a>
        `
      ).join('');
    }
  }

  // 7. 연금·건보료(pension.html) 6탭 렌더링
  function renderPensionTabs() {
    const tabList = document.getElementById('pensionTabList');
    const tabPanel = document.getElementById('pensionTabPanel');
    const data = window.NOHU_DATA;
    if (!tabList || !tabPanel || !data || !Array.isArray(data.PENSION_TABS)) return;

    const tabs = data.PENSION_TABS;

    function selectTab(id) {
      const tab = tabs.find((t) => t.id === id) || tabs[0];
      tabList.querySelectorAll('button').forEach((btn) => {
        const active = btn.getAttribute('data-tab') === tab.id;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      tabPanel.innerHTML = `
        <article class="tab-card" role="tabpanel">
          <h3>${esc(tab.heading)}</h3>
          <ul class="check-bullet-list">
            ${tab.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}
          </ul>
          ${tab.note ? `<p class="tab-note">${esc(tab.note)}</p>` : ''}
        </article>
      `;
    }

    tabList.innerHTML = tabs
      .map(
        (t, idx) => `
          <button
            type="button"
            class="tab-btn${idx === 0 ? ' is-active' : ''}"
            role="tab"
            aria-selected="${idx === 0 ? 'true' : 'false'}"
            data-tab="${esc(t.id)}"
          >
            ${esc(t.label)}
          </button>
        `
      )
      .join('');

    tabList.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => selectTab(btn.getAttribute('data-tab')));
    });

    selectTab(tabs[0].id);
  }

  // 8. 건강 정보(health.html) 쇼츠 검색·필터 + 체크리스트 저장
  function renderHealthPage() {
    const data = window.NOHU_DATA;
    if (!data) return;

    // 8-1) 쇼츠 목록 + 검색·필터
    const grid = document.getElementById('shortsGrid');
    const searchInput = document.getElementById('healthSearchInput');
    const filterWrap = document.getElementById('healthCategoryFilters');
    const countEl = document.getElementById('shortsCount');

    if (grid && Array.isArray(data.HEALTH_SHORTS)) {
      const categories = ['전체', ...new Set(data.HEALTH_SHORTS.map((s) => s.category))];
      let activeCat = '전체';

      if (filterWrap) {
        filterWrap.innerHTML = categories
          .map(
            (cat) => `
              <button
                type="button"
                class="filter-chip${cat === '전체' ? ' is-active' : ''}"
                data-cat="${esc(cat)}"
              >
                ${esc(cat)}
              </button>
            `
          )
          .join('');

        filterWrap.querySelectorAll('button').forEach((btn) => {
          btn.addEventListener('click', () => {
            activeCat = btn.getAttribute('data-cat');
            filterWrap.querySelectorAll('button').forEach((b) => {
              b.classList.toggle('is-active', b === btn);
            });
            updateShorts();
          });
        });
      }

      function updateShorts() {
        const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
        const filtered = data.HEALTH_SHORTS.filter((item) => {
          const catOk = activeCat === '전체' || item.category === activeCat;
          const textBlob = [item.title, item.summary, item.category, ...(item.keywords || [])]
            .join(' ')
            .toLowerCase();
          const queryOk = !q || textBlob.includes(q);
          return catOk && queryOk;
        });

        if (countEl) {
          countEl.textContent = `총 ${filtered.length}개 건강 쇼츠`;
        }

        if (filtered.length === 0) {
          grid.innerHTML =
            '<p class="empty-state">검색어와 일치하는 건강 쇼츠가 없습니다. 다른 단어로 찾아보시거나 필터를 ‘전체’로 바꿔 주세요.</p>';
          return;
        }

        grid.innerHTML = filtered
          .map(
            (item) => `
              <article class="content-card">
                <div class="list-card-meta">
                  <span class="pill pill-green">${esc(item.category)}</span>
                  <span class="meta-date">${esc(item.duration)}</span>
                </div>
                <h3>${esc(item.title)}</h3>
                <p>${esc(item.summary)}</p>
                <div class="keyword-row">
                  ${(item.keywords || []).map((k) => `<span class="kw-tag">#${esc(k)}</span>`).join('')}
                </div>
                <a class="btn btn-outline-navy btn-full" href="${esc(item.youtubeUrl)}" target="_blank" rel="noopener noreferrer">
                  유튜브에서 관련 쇼츠 보기 ↗
                </a>
              </article>
            `
          )
          .join('');
      }

      if (searchInput) {
        searchInput.addEventListener('input', updateShorts);
      }
      updateShorts();
    }

    // 8-2) 부모님과 함께 보는 체크리스트 (localStorage 유지)
    const checklistWrap = document.getElementById('healthChecklist');
    const progressEl = document.getElementById('checklistProgress');
    const resetBtn = document.getElementById('resetChecklistBtn');

    if (checklistWrap && Array.isArray(data.HEALTH_CHECKLIST)) {
      let checkedMap = {};
      try {
        checkedMap = JSON.parse(localStorage.getItem(CHECKLIST_KEY) || '{}') || {};
      } catch {
        checkedMap = {};
      }

      function saveMap() {
        try {
          localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checkedMap));
        } catch {
          // ignore
        }
      }

      function updateProgress() {
        const total = data.HEALTH_CHECKLIST.length;
        const done = data.HEALTH_CHECKLIST.filter((c) => Boolean(checkedMap[c.id])).length;
        if (progressEl) {
          progressEl.textContent = `오늘 확인한 항목: ${done} / ${total}개`;
        }
      }

      checklistWrap.innerHTML = data.HEALTH_CHECKLIST.map(
        (item) => `
          <label class="check-item" for="chk_${esc(item.id)}">
            <input
              type="checkbox"
              id="chk_${esc(item.id)}"
              data-chk-id="${esc(item.id)}"
              ${checkedMap[item.id] ? 'checked' : ''}
            />
            <span>${esc(item.text)}</span>
          </label>
        `
      ).join('');

      checklistWrap.querySelectorAll('input[type="checkbox"]').forEach((box) => {
        box.addEventListener('change', () => {
          checkedMap[box.getAttribute('data-chk-id')] = box.checked;
          saveMap();
          updateProgress();
        });
      });

      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          checkedMap = {};
          saveMap();
          checklistWrap.querySelectorAll('input[type="checkbox"]').forEach((b) => {
            b.checked = false;
          });
          updateProgress();
          showToast('체크리스트를 모두 초기화했습니다.');
        });
      }

      updateProgress();
    }
  }

    // 9. 오늘의 올드팝(oldpop.html) 월~토 라운지 렌더링
  function renderOldpopPage() {
    const grid = document.getElementById('oldpopGrid');
    const filterWrap = document.getElementById('oldpopDayFilters');
    const data = window.NOHU_DATA;
    if (!grid || !data || !Array.isArray(data.OLDPOP_LIST)) return;

    const days = ['전체', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];

    let activeDay = '전체';

    if (filterWrap) {
      filterWrap.innerHTML = days
        .map(
          (d) => `
            <button type="button" class="filter-chip${d === '전체' ? ' is-active' : ''}" data-day="${esc(d)}">
              ${esc(d)}
            </button>
          `
        )
        .join('');

      filterWrap.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeDay = btn.getAttribute('data-day');
          filterWrap.querySelectorAll('button').forEach((b) => b.classList.toggle('is-active', b === btn));
          updateList();
        });
      });
    }

    function updateList() {
      const items = data.OLDPOP_LIST.filter((p) => activeDay === '전체' || p.day === activeDay);
      if (items.length === 0) {
        grid.innerHTML = '<p class="empty-state">선택한 요일의 추천 곡이 아직 없습니다.</p>';
        return;
      }

      grid.innerHTML = items
        .map(
          (song) => `
            <article class="content-card oldpop-card">
              <div class="list-card-meta">
                <span class="pill pill-gold">${esc(song.day)}</span>
                <span class="pill pill-navy">${esc(song.mood)}</span>
                <span class="meta-date">${esc(song.year)}</span>
              </div>
              <h3>${esc(song.title)}</h3>
              <p class="oldpop-artist">${esc(song.artist)}</p>
              <p>${esc(song.story)}</p>
              <a class="btn btn-gold btn-full" href="${esc(song.youtubeUrl)}" target="_blank" rel="noopener noreferrer">
                유튜브에서 듣기 ↗
              </a>
            </article>
          `
        )
        .join('');
    }

    updateList();
  }

  // 10. 문의·주제 제안 폼(contact.html)
  function initContactForm() {
    const form = document.getElementById('inquiryForm');
    const feedback = document.getElementById('inquiryFeedback');
    const submitBtn = document.getElementById('inquirySubmitBtn');
    const charCount = document.getElementById('messageCharCount');
    const msgInput = document.getElementById('message');

    if (!form || !feedback || !submitBtn) return;

    let isSubmitting = false;
    let lastSubmittedAt = 0;

    if (msgInput && charCount) {
      msgInput.addEventListener('input', () => {
        charCount.textContent = `${msgInput.value.length} / 2,000자`;
      });
    }

    function showFeedback(type, text) {
      feedback.className = `form-feedback ${type === 'success' ? 'is-success' : 'is-error'}`;
      feedback.textContent = text;
      feedback.hidden = false;
    }

    form.addEventListener('submit', async function (e) {
      e.preventDefault();

      // 연타/중복 제출 방지
      const now = Date.now();
      if (isSubmitting || now - lastSubmittedAt < 4000) {
        showFeedback('error', '요청을 처리 중이거나 방금 접수했습니다. 잠시만 기다려 주세요.');
        return;
      }

      const nickname = form.nickname.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const privacyAgreed = form.privacyAgreed.checked;
      const website = form.website ? form.website.value.trim() : ''; // 허니팟

      if (!nickname) {
        showFeedback('error', '닉네임 또는 이름을 입력해 주세요.');
        form.nickname.focus();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        showFeedback('error', '회신받으실 올바른 이메일 주소를 입력해 주세요.');
        form.email.focus();
        return;
      }
      if (message.length < 5) {
        showFeedback('error', '문의 내용을 5자 이상 적어 주세요.');
        form.message.focus();
        return;
      }
      if (!privacyAgreed) {
        showFeedback('error', '개인정보 수집·이용 동의에 체크해 주세요.');
        form.privacyAgreed.focus();
        return;
      }

      isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = '접수 중입니다...';
      feedback.hidden = true;

      try {
        const res = await fetch('/.netlify/functions/submit-inquiry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            nickname,
            email,
            message,
            privacyAgreed,
            website,
          }),
        });

        let payload = {};
        try {
          payload = await res.json();
        } catch {
          payload = {};
        }

        if (res.ok && payload.ok) {
          lastSubmittedAt = Date.now();
          form.reset();
          if (charCount) charCount.textContent = '0 / 2,000자';
          showFeedback(
            'success',
            payload.message || '소중한 문의가 정상적으로 접수되었습니다. 확인 후 회신드리겠습니다.'
          );
          showToast('문의가 정상적으로 접수되었습니다.');
        } else if (res.status === 503 && payload.code === 'NOT_CONFIGURED') {
          showFeedback('error', payload.message);
        } else if (res.status === 404) {
          showFeedback(
            'error',
            '현재 로컬 미리보기 환경이라 서버리스 접수 기능이 연결되지 않았습니다. Netlify 배포 및 환경변수 설정 후 정상 작동합니다.'
          );
        } else {
          showFeedback(
            'error',
            payload.message || '접수 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.'
          );
        }
      } catch {
        showFeedback(
          'error',
          '로컬 미리보기이거나 네트워크 연결이 불안정합니다. 배포 후 다시 시도하거나 안내 페이지의 이메일로 연락해 주세요.'
        );
      } finally {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = '질문·주제 제안 보내기';
      }
    });
  }

  // 11. 사이트 공통 정보(개인정보 이메일·공식 블로그·유튜브 채널 링크 등) 반영
  function applySiteMeta() {
    const meta = window.NOHU_DATA && window.NOHU_DATA.SITE_META;
    if (!meta) return;
    document.querySelectorAll('[data-meta="privacyEmail"]').forEach((el) => {
      el.textContent = meta.privacyEmail;
      if (el.tagName === 'A') el.href = `mailto:${meta.privacyEmail}`;
    });

    const blogUrl = meta.blogUrl || 'https://blog.naver.com/nohu_nachimban';
    const youtubeChannelUrl =
      meta.youtubeChannelUrl || 'https://www.youtube.com/@노후나침반-w3q';

    // 하단(푸터) 네이버 블로그 링크 동기화 및 유튜브 채널 링크 자동 추가 (6개 페이지 공통)
    document.querySelectorAll('.site-footer .footer-links').forEach((list) => {
      const blogLink = list.querySelector('a[href*="blog.naver.com"]');
      if (!blogLink) return;
      blogLink.href = blogUrl;

      const existingYt = list.querySelector(
        'a[data-channel="youtube"], a[href*="youtube.com"]'
      );
      if (existingYt) {
        existingYt.href = youtubeChannelUrl;
        return;
      }

      const li = document.createElement('li');
      const ytLink = document.createElement('a');
      ytLink.href = youtubeChannelUrl;
      ytLink.target = '_blank';
      ytLink.rel = 'noopener noreferrer';
      ytLink.setAttribute('data-channel', 'youtube');
      ytLink.textContent =
        blogLink && blogLink.textContent.includes('노후 나침반')
          ? '노후 나침반 유튜브 채널 ↗'
          : '유튜브 채널 ↗';
      li.appendChild(ytLink);

      if (blogLink && blogLink.parentElement && blogLink.parentElement.parentElement === list) {
        blogLink.parentElement.insertAdjacentElement('afterend', li);
      } else {
        list.appendChild(li);
      }
    });
        // 하단(푸터) 올드팝 메뉴 문구 자동 갱신 (6개 페이지 공통: 화·목·토 -> 월~토)
    document.querySelectorAll('.site-footer .footer-links a[href="oldpop.html"]').forEach((a) => {
      a.textContent = '월~토 오늘의 올드팝';
    });

  }

  document.addEventListener('DOMContentLoaded', function () {
    initFontControls();
    initMobileMenu();
    initShareButtons();
    applySiteMeta();
    renderHomeHighlights();
    renderPensionTabs();
    renderHealthPage();
    renderOldpopPage();
    initContactForm();
  });
})();
