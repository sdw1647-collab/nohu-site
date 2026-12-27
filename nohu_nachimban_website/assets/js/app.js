/**
 * 노후 나침반 — 공통 UI 및 페이지 렌더링 스크립트 (assets/js/app.js)
 * - 글씨 크기 조절(17px / 20px / 23px) + localStorage 저장
 * - 모바일 메뉴 열기/닫기
 * - 공유하기(navigator.share + 링크 복사 토스트)
 * - 각 페이지 콘텐츠 자동 렌더링(data.js 기반)
 * - 질문·주제 제안 구글 설문지 링크 반영(contact.html)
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

  // 5-1. 유튜브 링크에서 영상 ID 추출 (youtu.be / shorts / watch / embed 모두 지원)
  function getYouTubeInfo(url) {
    if (!url) return null;
    const raw = String(url).trim();
    const patterns = [
      /youtu\.be\/([A-Za-z0-9_-]{11})/,
      /youtube\.com\/shorts\/([A-Za-z0-9_-]{11})/,
      /youtube\.com\/watch\?[^#]*\bv=([A-Za-z0-9_-]{11})/,
      /youtube\.com\/embed\/([A-Za-z0-9_-]{11})/,
      /youtube\.com\/live\/([A-Za-z0-9_-]{11})/,
    ];
    for (const re of patterns) {
      const m = raw.match(re);
      if (m) {
        return { id: m[1], isShort: /\/shorts\//i.test(raw) };
      }
    }
    return null;
  }

  // 5-2. 유튜브 썸네일 + 재생 아이콘 배지 HTML (썸네일이 없으면 빈 문자열)
  //   - 가로 영상: hqdefault.jpg
  //   - 쇼츠(세로 9:16 포스터): oardefault.jpg(1080×1920) → sardefault.jpg → hqdefault.jpg 순서로 대체
  function buildThumbHtml(url, titleText) {
    const info = getYouTubeInfo(url);
    if (!info) return '';
    const base = `https://i.ytimg.com/vi/${info.id}`;
    const thumbUrl = info.isShort ? `${base}/oardefault.jpg` : `${base}/hqdefault.jpg`;
    const fallbackList = info.isShort
      ? [`${base}/sardefault.jpg`, `${base}/hqdefault.jpg`]
      : [`${base}/frame0.jpg`];
    const altText = titleText ? `${titleText} 영상 썸네일` : '유튜브 영상 썸네일';
    return `
      <a class="card-thumb ${info.isShort ? 'is-shorts' : 'is-landscape'}" href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(altText)} 유튜브에서 보기">
        <img src="${thumbUrl}" data-fallback-src="${fallbackList.join(',')}" alt="${esc(altText)}" loading="lazy" decoding="async" />
        <span class="play-badge" aria-hidden="true"></span>
      </a>
    `;
  }

  // 썸네일 이미지 로드 실패 시 다음 대체 주소로 넘어가고, 모두 실패하면 대체 배경 표시
  document.addEventListener(
    'error',
    function (e) {
      const t = e.target;
      if (t && t.tagName === 'IMG' && t.closest && t.closest('.card-thumb')) {
        const queue = (t.getAttribute('data-fallback-src') || '').split(',').filter(Boolean);
        if (queue.length > 0) {
          const nextSrc = queue.shift();
          t.setAttribute('data-fallback-src', queue.join(','));
          t.setAttribute('src', nextSrc);
          return;
        }
        const box = t.closest('.card-thumb');
        box.classList.add('is-fallback');
        t.style.display = 'none';
      }
    },
    true
  );

  // 쇼츠 oardefault.jpg 대신 120px 자리표시 이미지가 내려오는 영상은 다음 대체 주소(sardefault → hqdefault)로 넘어감
  document.addEventListener(
    'load',
    function (e) {
      const t = e.target;
      if (t && t.tagName === 'IMG' && t.closest && t.closest('.card-thumb')) {
        if (t.naturalWidth > 0 && t.naturalWidth <= 200) {
          const queue = (t.getAttribute('data-fallback-src') || '').split(',').filter(Boolean);
          if (queue.length > 0) {
            const nextSrc = queue.shift();
            t.setAttribute('data-fallback-src', queue.join(','));
            t.setAttribute('src', nextSrc);
          }
        }
      }
    },
    true
  );

  // 6. 네이버 블로그 글 렌더링 (홈 주제별 필터 + 블로그 전체 보관함 + 연금·건강 페이지 관련 글 자동 연동)
  const BLOG_CATEGORY_ORDER = ['연금·기초연금', '건보료·세금·혜택', '자산·투자', '시니어 건강', '생활·AI·기타'];
  const SHORTS_CATEGORY_ORDER = [
    '연금·세금·혜택',
    '생활금융·사기예방',
    '뇌·기억력',
    '혈압·혈관',
    '식단·약',
    '관절·근력',
    '치아·검진',
    '혈당·식습관',
    '기타 건강',
  ];

  function blogCardHtml(post) {
    return `
      <a class="list-card" href="${esc(post.url)}" target="_blank" rel="noopener noreferrer">
        <div class="list-card-meta">
          <span class="pill pill-navy">${esc(post.category)}</span>
          <span class="meta-date">${esc(post.date)}</span>
        </div>
        <h3>${esc(post.title)}</h3>
        <span class="card-link-label">네이버 블로그에서 보기 ↗</span>
      </a>
    `;
  }

  function renderBlogPosts() {
    const data = window.NOHU_DATA;
    if (!data || !Array.isArray(data.BLOG_POSTS)) return;
    const posts = data.BLOG_POSTS;

    // 블로그 전체 편수 버튼(홈) 글자 자동 갱신
    document.querySelectorAll('[data-blog-total]').forEach((el) => {
      el.textContent = `📚 블로그 전체 글(${posts.length}편) 찾아보기 →`;
    });

    // 6-1) 홈(index.html): 주제별 필터 버튼 + 최신 6편만 표시
    const blogBox = document.getElementById('blogPostList');
    if (blogBox) {
      const HOME_LIMIT = 6;
      const filterWrap = document.getElementById('blogCategoryFilters');
      const showingEl = document.getElementById('homeBlogShowing');
      const extraCats = [...new Set(posts.map((p) => p.category))].filter(
        (cat) => !BLOG_CATEGORY_ORDER.includes(cat)
      );
      const categories = [
        '전체',
        ...BLOG_CATEGORY_ORDER.filter((cat) => posts.some((p) => p.category === cat)),
        ...extraCats,
      ];
      let activeCat = '전체';

      function updateBlogList() {
        const filtered = posts.filter((p) => activeCat === '전체' || p.category === activeCat);
        if (showingEl) {
          const shownCount = Math.min(HOME_LIMIT, filtered.length);
          showingEl.textContent =
            activeCat === '전체'
              ? `전체 ${posts.length}편 중 최신 ${shownCount}편을 보여 드립니다.`
              : `‘${activeCat}’ 주제 ${filtered.length}편 중 최신 ${shownCount}편을 보여 드립니다.`;
        }
        if (filtered.length === 0) {
          blogBox.innerHTML =
            '<p class="empty-state">선택한 주제의 블로그 글이 아직 없습니다. ‘전체’를 눌러 모든 글을 확인해 주세요.</p>';
          return;
        }
        blogBox.innerHTML = filtered.slice(0, HOME_LIMIT).map(blogCardHtml).join('');
      }

      if (filterWrap) {
        filterWrap.innerHTML = categories
          .map(
            (cat) => `
              <button
                type="button"
                class="filter-chip${cat === '전체' ? ' is-active' : ''}"
                data-cat="${esc(cat)}"
                aria-pressed="${cat === '전체' ? 'true' : 'false'}"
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
              const isOn = b === btn;
              b.classList.toggle('is-active', isOn);
              b.setAttribute('aria-pressed', isOn ? 'true' : 'false');
            });
            updateBlogList();
          });
        });
      }

      updateBlogList();
    }

    // 6-2) 서브페이지(pension.html, health.html): 지정 주제의 블로그 글 최신 N편 자동 렌더링
    document.querySelectorAll('[data-blog-categories]').forEach((box) => {
      const cats = (box.getAttribute('data-blog-categories') || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const limit = parseInt(box.getAttribute('data-blog-limit') || '6', 10) || 6;
      const related = posts.filter((p) => cats.includes(p.category));
      const section = box.closest('section');
      if (related.length === 0) {
        if (section) section.hidden = true;
        return;
      }
      const shown = related.slice(0, limit);
      box.innerHTML = shown.map(blogCardHtml).join('');
      const note = section ? section.querySelector('[data-blog-note]') : null;
      if (note) {
        note.textContent = `${cats.join(' · ')} 글 ${related.length}편 중 최신 ${shown.length}편을 보여 드립니다. 전체 글은 ‘블로그 전체’에서 찾아보실 수 있습니다.`;
      }
    });
  }

  // 6-3) 쇼츠 카드 HTML (health.html · shorts.html · 홈 대표 3선 · pension.html 공통)
  function shortsCardHtml(item, options) {
    const opts = options || {};
    const btnLabel = opts.btnLabel || '유튜브에서 관련 쇼츠 보기 ↗';
    const pillClass = ['연금·세금·혜택', '생활금융·사기예방'].includes(item.category) ? 'pill-navy' : 'pill-green';
    return `
      <article class="content-card shorts-card">
        ${buildThumbHtml(item.youtubeUrl, item.title)}
        <div class="card-body">
          <div class="list-card-meta">
            <span class="pill ${pillClass}">${esc(item.category)}</span>
            <span class="meta-date">${esc(item.duration)}</span>
          </div>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.summary)}</p>
          <div class="keyword-row">
            ${(item.keywords || []).map((k) => `<span class="kw-tag">#${esc(k)}</span>`).join('')}
          </div>
          ${item.guideUrl ? `<a class="btn btn-gold btn-full" href="${esc(item.guideUrl)}">${esc(item.guideLabel || '자세히 보기')}</a>` : ''}
          <a class="btn btn-outline-navy btn-full" href="${esc(item.youtubeUrl)}" target="_blank" rel="noopener noreferrer">
            ${btnLabel}
          </a>
        </div>
      </article>
    `;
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

        grid.innerHTML = filtered.map((item) => shortsCardHtml(item)).join('');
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
              ${buildThumbHtml(song.youtubeUrl, song.title)}
              <div class="card-body">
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
              </div>
            </article>
          `
        )
        .join('');
    }

    updateList();
  }

  // 10. 오늘의 올드팝 일요일 쉬어가기 안내 (oldpop.html)
  function initOldpopRestNotice() {
    const banner = document.getElementById('oldpopRestBanner');
    if (!banner) return;
    const message = document.getElementById('oldpopRestMessage');
    const isSunday = new Date().getDay() === 0;
    banner.classList.toggle('is-sunday', isSunday);
    if (!message) return;
    if (isSunday) {
      message.textContent =
        '오늘은 일요일이에요. 음악 라운지가 잠시 쉬어가고, 내일 월요일 오전 6시에 새 곡으로 찾아뵙겠습니다. 지난 선곡을 천천히 다시 들어 보세요.';
    } else {
      message.textContent =
        '월요일 오전 6시에 새 곡이 올라옵니다. 아래에서 지난 선곡도 천천히 들어 보세요.';
    }
  }

  // 11-1. 홈(index.html): 노후 나침반 대표 쇼츠 3선 (최신 건강 쇼츠 2편 + 연금·세금 쇼츠 1편)
  function renderHomeFeaturedShorts() {
    const grid = document.getElementById('homeFeaturedShorts');
    const data = window.NOHU_DATA;
    if (!grid || !data || !Array.isArray(data.SHORTS_LIST)) return;
    const list = data.SHORTS_LIST;
    const PENSION_CAT = '연금·세금·혜택';
    const MONEY_CATS = [PENSION_CAT, '생활금융·사기예방'];
    const healthPicks = list.filter((s) => !MONEY_CATS.includes(s.category)).slice(0, 2);
    const moneyPicks = list.filter((s) => MONEY_CATS.includes(s.category)).slice(0, 1);
    const picks = [...healthPicks, ...moneyPicks].sort((a, b) => list.indexOf(a) - list.indexOf(b));
    if (picks.length === 0) {
      const section = grid.closest('section');
      if (section) section.hidden = true;
      return;
    }
    grid.innerHTML = picks
      .map((item) => shortsCardHtml(item, { btnLabel: '유튜브에서 쇼츠 보기 ↗' }))
      .join('');
  }

  // 11-2. 연금·건보료(pension.html): 연금·세금 관련 쇼츠 최신 3편
  function renderPensionShorts() {
    const grid = document.getElementById('pensionRelatedShorts');
    const data = window.NOHU_DATA;
    if (!grid || !data || !Array.isArray(data.SHORTS_LIST)) return;
    const related = data.SHORTS_LIST.filter((s) => s.category === '연금·세금·혜택');
    const section = grid.closest('section');
    if (related.length === 0) {
      if (section) section.hidden = true;
      return;
    }
    const shown = related.slice(0, 3);
    grid.innerHTML = shown
      .map((item) => shortsCardHtml(item, { btnLabel: '유튜브에서 쇼츠 보기 ↗' }))
      .join('');
    const note = document.getElementById('pensionShortsNote');
    if (note) {
      note.textContent = `연금·세금·혜택 쇼츠 ${related.length}편 중 최신 ${shown.length}편을 골라 담았습니다.`;
    }
  }

  // 11-3. 쇼츠 모아보기(shorts.html): 검색·주제 필터 + 총 편수 표시
  function renderShortsArchive() {
    const grid = document.getElementById('shortsArchiveGrid');
    const data = window.NOHU_DATA;
    if (!grid || !data || !Array.isArray(data.SHORTS_LIST)) return;
    const items = data.SHORTS_LIST;
    const searchInput = document.getElementById('shortsArchiveSearchInput');
    const filterWrap = document.getElementById('shortsArchiveFilters');
    const countEl = document.getElementById('shortsArchiveCount');

    const extraCats = [...new Set(items.map((s) => s.category))].filter(
      (cat) => !SHORTS_CATEGORY_ORDER.includes(cat)
    );
    const categories = [
      '전체',
      ...SHORTS_CATEGORY_ORDER.filter((cat) => items.some((s) => s.category === cat)),
      ...extraCats,
    ];
    let activeCat = '전체';

    function update() {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const filtered = items.filter((item) => {
        const catOk = activeCat === '전체' || item.category === activeCat;
        const textBlob = [item.title, item.summary, item.category, ...(item.keywords || [])]
          .join(' ')
          .toLowerCase();
        const queryOk = !q || textBlob.includes(q);
        return catOk && queryOk;
      });
      if (countEl) countEl.textContent = `총 ${filtered.length}편`;
      if (filtered.length === 0) {
        grid.innerHTML =
          '<p class="empty-state">검색어와 일치하는 쇼츠가 없습니다. 다른 단어로 찾아보시거나 필터를 ‘전체’로 바꿔 주세요.</p>';
        return;
      }
      grid.innerHTML = filtered
        .map((item) => shortsCardHtml(item, { btnLabel: '유튜브에서 쇼츠 보기 ↗' }))
        .join('');
    }

    if (filterWrap) {
      filterWrap.innerHTML = categories
        .map(
          (cat) => `
            <button
              type="button"
              class="filter-chip${cat === '전체' ? ' is-active' : ''}"
              data-cat="${esc(cat)}"
              aria-pressed="${cat === '전체' ? 'true' : 'false'}"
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
            const isOn = b === btn;
            b.classList.toggle('is-active', isOn);
            b.setAttribute('aria-pressed', isOn ? 'true' : 'false');
          });
          update();
        });
      });
    }

    if (searchInput) searchInput.addEventListener('input', update);
    update();
  }

  // 11-4. 블로그 전체 글 보관함(blog.html): 검색·주제 필터 + 총 OO편 표시
  function renderBlogArchive() {
    const grid = document.getElementById('blogArchiveGrid');
    const data = window.NOHU_DATA;
    if (!grid || !data || !Array.isArray(data.BLOG_POSTS)) return;
    const posts = data.BLOG_POSTS;
    const searchInput = document.getElementById('blogArchiveSearchInput');
    const filterWrap = document.getElementById('blogArchiveFilters');
    const countEl = document.getElementById('blogArchiveCount');

    const extraCats = [...new Set(posts.map((p) => p.category))].filter(
      (cat) => !BLOG_CATEGORY_ORDER.includes(cat)
    );
    const categories = [
      '전체',
      ...BLOG_CATEGORY_ORDER.filter((cat) => posts.some((p) => p.category === cat)),
      ...extraCats,
    ];
    let activeCat = '전체';

    function update() {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const filtered = posts.filter((p) => {
        const catOk = activeCat === '전체' || p.category === activeCat;
        const textBlob = [p.title, p.category, p.date].join(' ').toLowerCase();
        const queryOk = !q || textBlob.includes(q);
        return catOk && queryOk;
      });
      if (countEl) countEl.textContent = `총 ${filtered.length}편`;
      if (filtered.length === 0) {
        grid.innerHTML =
          '<p class="empty-state">검색어와 일치하는 블로그 글이 없습니다. 다른 단어로 찾아보시거나 필터를 ‘전체’로 바꿔 주세요.</p>';
        return;
      }
      grid.innerHTML = filtered.map(blogCardHtml).join('');
    }

    if (filterWrap) {
      filterWrap.innerHTML = categories
        .map(
          (cat) => `
            <button
              type="button"
              class="filter-chip${cat === '전체' ? ' is-active' : ''}"
              data-cat="${esc(cat)}"
              aria-pressed="${cat === '전체' ? 'true' : 'false'}"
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
            const isOn = b === btn;
            b.classList.toggle('is-active', isOn);
            b.setAttribute('aria-pressed', isOn ? 'true' : 'false');
          });
          update();
        });
      });
    }

    if (searchInput) searchInput.addEventListener('input', update);
    update();
  }

  // 10-1) 생활금융·사기 예방 페이지(safety.html): 알짜 생활금융 혜택 & 금융피해 사례·예방법 카드 목록
  //  2026-12-26: RULES_MASTER 15장 「생활법률 6개 카테고리」 — 카드의 lawCategory로 동적 서브 탭을 만들고
  //  글이 1편 이상 있는 카테고리 버튼만 자동 표시합니다(0건 카테고리는 화면에 노출하지 않음).
  const SAFETY_CATEGORY_ORDER = ['생활금융·실질경제', '사기·피싱 예방'];
  const SAFETY_LAW_ORDER = [
    '금융사기·보이스피싱',
    '소비자·금전거래',
    '집·부동산·이웃',
    '가족·상속·증여',
    '교통·운전·생활안전',
    '일·연금·복지 권리',
    '생활금융·혜택',
  ];

  function safetyLawCategory(item) {
    return item.lawCategory || item.category || '기타';
  }

  function safetyCaseCardHtml(item) {
    const isFinance = item.category === '생활금융·실질경제';
    const pillClass = isFinance ? 'pill-gold' : 'pill-navy';
    const tipLabel = isFinance ? '챙기는 법' : '예방법';
    const lawLabel = safetyLawCategory(item);
    const typeBadge = item.type
      ? `<span class="pill pill-type">${esc(item.type)}</span>`
      : '';
    const guideLink = item.guideUrl
      ? `<a class="btn btn-gold" style="align-self: flex-start;" href="${esc(item.guideUrl)}">${esc(item.guideLabel || '자세히 보기')}</a>`
      : '';
    // 2026-12-26 — 대표 카드 카툰(선택 필드 thumb). thumb 없는 카드는 기존과 100% 동일하게 렌더링
    const thumbHtml = item.thumb
      ? `<img class="safety-case-thumb" src="${esc(item.thumb)}" alt="${esc(item.thumbAlt || item.title)}" width="800" height="450" loading="lazy" decoding="async" />`
      : '';

    return `
      <article class="list-card safety-case-card${isFinance ? ' is-finance' : ''}">
        <div class="list-card-meta">
          <span class="pill ${pillClass}">${esc(lawLabel)}</span>
          ${typeBadge}
        </div>
        ${thumbHtml}
        <h3>${esc(item.title)}</h3>
        <p class="safety-case-desc">${esc(item.method)}</p>
        <p class="safety-case-tip"><strong>${tipLabel}</strong> ${esc(item.tip)}</p>
        <p class="safety-case-source">출처: ${esc(item.source)}</p>
        ${guideLink}
      </article>
    `;
  }

  function renderSafetyCases() {
    const grid = document.getElementById('safetyCaseGrid');
    const data = window.NOHU_DATA;
    if (!grid || !data || !Array.isArray(data.SAFETY_CASES)) return;
    const cases = data.SAFETY_CASES;
    const searchInput = document.getElementById('safetyCaseSearchInput');
    const filterWrap = document.getElementById('safetyCaseFilters');
    const countEl = document.getElementById('safetyCaseCount');

    const presentLawCats = [...new Set(cases.map(safetyLawCategory))];
    const lawCats = [
      ...SAFETY_LAW_ORDER.filter((cat) => presentLawCats.includes(cat)),
      ...presentLawCats.filter((cat) => !SAFETY_LAW_ORDER.includes(cat)),
    ];
    // 글(카드)이 1편 이상 있는 카테고리만 버튼으로 표시 — 0건 카테고리는 절대 노출하지 않음
    const categories = ['전체', ...lawCats.filter((cat) => cases.some((c) => safetyLawCategory(c) === cat))];
    let activeCat = '전체';
    // 2026-12-27: 홈 지도 서랍의 ?law=주제 링크로 들어오면 해당 주제 탭을 바로 선택
    //  (0건 주제는 빈 화면 대신 전체 탭을 유지하고 안내 문구를 보여 줍니다)
    const lawNoticeEl = document.getElementById('safetyLawNotice');
    let lawNotice = '';
    try {
      const reqLaw = (new URLSearchParams(window.location.search).get('law') || '').trim();
      if (reqLaw && reqLaw !== '전체') {
        if (categories.includes(reqLaw)) activeCat = reqLaw;
        else if (SAFETY_LAW_ORDER.includes(reqLaw)) lawNotice = `‘${reqLaw}’ 주제는 아직 정리 중이에요. 지금은 전체 목록을 보여 드립니다.`;
      }
    } catch (e) {}
    if (lawNoticeEl && lawNotice) {
      lawNoticeEl.textContent = lawNotice;
      lawNoticeEl.hidden = false;
    }

    function update() {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const filtered = cases.filter((c) => {
        const lawCat = safetyLawCategory(c);
        const catOk = activeCat === '전체' || lawCat === activeCat;
        const textBlob = [c.title, c.method, c.tip, c.category, lawCat, c.type, c.source, ...(c.keywords || [])]
          .join(' ')
          .toLowerCase();
        const queryOk = !q || textBlob.includes(q);
        return catOk && queryOk;
      });
      if (countEl) {
        if (activeCat === '전체') {
          const parts = lawCats
            .map((cat) => [cat, filtered.filter((c) => safetyLawCategory(c) === cat).length])
            .filter(([, n]) => n > 0)
            .map(([cat, n]) => `${cat} ${n}건`);
          countEl.textContent = parts.length
            ? `총 ${filtered.length}건 — ${parts.join(' · ')}`
            : `총 ${filtered.length}건`;
        } else {
          countEl.textContent = `‘${activeCat}’ ${filtered.length}건`;
        }
      }
      if (filtered.length === 0) {
        grid.innerHTML =
          '<p class="empty-state">검색어와 일치하는 안내가 없습니다. 다른 단어로 찾아보시거나 필터를 ‘전체’로 바꿔 주세요.</p>';
        return;
      }
      grid.innerHTML = filtered.map(safetyCaseCardHtml).join('');
    }

    if (filterWrap) {
      filterWrap.innerHTML = categories
        .map((cat) => {
          const count = cat === '전체' ? cases.length : cases.filter((c) => safetyLawCategory(c) === cat).length;
          const label = `${cat} (${count})`;
          return `
            <button
              type="button"
              class="filter-chip${cat === activeCat ? ' is-active' : ''}"
              data-cat="${esc(cat)}"
              aria-pressed="${cat === activeCat ? 'true' : 'false'}"
            >
              ${esc(label)}
            </button>
          `;
        })
        .join('');

      filterWrap.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeCat = btn.getAttribute('data-cat');
          if (lawNoticeEl) lawNoticeEl.hidden = true;
          filterWrap.querySelectorAll('button').forEach((b) => {
            const isOn = b === btn;
            b.classList.toggle('is-active', isOn);
            b.setAttribute('aria-pressed', isOn ? 'true' : 'false');
          });
          update();
        });
      });
    }

    if (searchInput) searchInput.addEventListener('input', update);
    update();
  }

  // 11. 사이트 공통 정보(개인정보 이메일·공식 블로그·유튜브 채널 링크 등) 반영
  function applySiteMeta() {
    const meta = window.NOHU_DATA && window.NOHU_DATA.SITE_META;
    if (!meta) return;
    document.querySelectorAll('[data-meta="privacyEmail"]').forEach((el) => {
      el.textContent = meta.privacyEmail;
      if (el.tagName === 'A') el.href = `mailto:${meta.privacyEmail}`;
    });

    const inquiryFormUrl = meta.inquiryFormUrl;
    if (inquiryFormUrl) {
      document.querySelectorAll('[data-meta="inquiryUrl"]').forEach((el) => {
        if (el.tagName === 'A') el.href = inquiryFormUrl;
      });
    }

    // 한눈에 보는 6탭 모바일 요약집 링크 동기화
    const sixTabHubUrl = meta.sixTabHubUrl || 'https://sdw1647-collab.github.io/';
    document.querySelectorAll('[data-meta="sixTabHub"]').forEach((el) => {
      if (el.tagName === 'A') {
        el.href = sixTabHubUrl;
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
      }
    });

    // 첫 화면 상단 배지·하단 기준일: data.js의 lastUpdated만 바꾸면 자동 반영
    if (meta.lastUpdated) {
      const raw = String(meta.lastUpdated).trim();
      const dotted = raw.replace(/[.\-/]/g, '.');
      const dashed = raw.replace(/[.\/]/g, '-');
      document.querySelectorAll('[data-meta="lastUpdatedEyebrow"]').forEach((el) => {
        el.textContent = `2027년 최신 기준 반영 · 최근 업데이트 ${dotted}`;
      });
      document.querySelectorAll('[data-meta="lastUpdatedDate"]').forEach((el) => {
        el.textContent = `기준일: ${dashed}`;
      });
    }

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
        document.querySelectorAll('.site-footer a[href*="oldpop"]').forEach((a) => {

      a.textContent = '월~토 오늘의 올드팝';
    });

  }

  /* ---- 웰컴 인트로 게이트 (index.html 전용 · 2026-12-21 v5: 글자 낙하·나침반 회전 · 2026-12-22 매번 표시로 변경) ---- */
  function getWelcomeTodayStr() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
      var y = '', m = '', d = '';
      for (var i = 0; i < parts.length; i++) {
        if (parts[i].type === 'year') y = parts[i].value;
        else if (parts[i].type === 'month') m = parts[i].value;
        else if (parts[i].type === 'day') d = parts[i].value;
      }
      if (y && m && d) return y + '-' + m + '-' + d;
    } catch (e) {}
    var now = new Date();
    return now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2);
  }

  function markWelcomeSeenToday() {
    try {
      localStorage.setItem('nohu_welcome_seen_date', getWelcomeTodayStr());
    } catch (e) {}
  }

  // 2026-12-22 건강맨님 요청: 홈에 들어올 때마다 웰컴 인트로를 매번 표시합니다.
  // 같은 날 재방문 건너뛰기(nohu_welcome_seen_date)는 비활성화 — 날짜 기록만 남기고 판단에는 쓰지 않습니다.
  function isWelcomeSeenToday() {
    return false;
  }

  function initWelcomeNewsPill() {
    var pill = document.getElementById('welcomeNewsPill');
    var titleEl = document.getElementById('welcomeNewsTitle');
    var labelEl = document.getElementById('welcomeNewsLabel');
    if (!pill || !titleEl) return;
    var data = window.NOHU_DATA || {};
    var blog = Array.isArray(data.BLOG_POSTS) && data.BLOG_POSTS[0];
    var oldpop = Array.isArray(data.OLDPOP_LIST) && data.OLDPOP_LIST[0];
    var href = '';
    var title = '';
    if (blog && blog.title && blog.url) {
      // 최신 네이버 블로그 글 바로가기
      if (labelEl) labelEl.textContent = '📰 오늘의 새 글';
      title = blog.title;
      href = blog.url;
    } else if (oldpop && oldpop.title) {
      // 블로그 글이 없을 때는 최신 올드팝으로 대신
      if (labelEl) labelEl.textContent = '🎵 오늘의 올드팝';
      title = oldpop.title + (oldpop.artist ? ' — ' + oldpop.artist : '');
      href = oldpop.youtubeUrl || 'oldpop.html';
    }
    if (!title || !href) {
      pill.hidden = true;
      return;
    }
    titleEl.textContent = title;
    pill.setAttribute('href', href);
    pill.setAttribute('target', '_blank');
    pill.setAttribute('rel', 'noopener noreferrer');
    pill.title = title;
    pill.hidden = false;
  }

  function initWelcomeGate() {
    var gate = document.getElementById('welcomeGate');
    if (!gate) return;
    initWelcomeNewsPill();
    var enterBtn = document.getElementById('welcomeEnterBtn');
    var main = document.getElementById('mainContent');
    var replayBtn = document.querySelector('[data-action="welcome-replay"]');
    var noteEl = document.getElementById('welcomeNote');
    var barEl = document.getElementById('welcomeProgressBar');
    var newsPill = document.getElementById('welcomeNewsPill');
    var pillLinks = Array.prototype.slice.call(gate.querySelectorAll('.welcome-pill-link, .welcome-quick-link'));
    var LEAVE_MS = 580;
    var COUNTDOWN_MS = 6000;
    var COUNTDOWN_TEXT = '초 후 자동으로 홈 화면으로 이동합니다 (버튼을 누르면 바로 열려요)';
    var PAUSED_TEXT = '화면 터치로 자동 이동이 멈췄습니다 (버튼을 누르면 바로 열려요)';
    var leaveTimer = null;
    var rafId = null;
    var countdownStart = 0;
    var lastFrame = 0;
    var lastSec = -1;
    var paused = false;

    function backgroundSiblings() {
      return Array.prototype.filter.call(document.body.children, function (el) {
        return el !== gate && el.tagName !== 'SCRIPT' && el.tagName !== 'STYLE' && el.tagName !== 'NOSCRIPT' && el.tagName !== 'LINK';
      });
    }

    function setBackgroundInert(on) {
      backgroundSiblings().forEach(function (el) {
        if (on) el.setAttribute('inert', '');
        else el.removeAttribute('inert');
      });
    }

    function isOpen() {
      return !gate.hidden && gate.classList.contains('is-open');
    }

    // 2026-12-23: 상단 메뉴 '생활 코너'(index.html#essential-corners)처럼 #앵커로 홈에 들어오면
    // 웰컴 인트로를 건너뛰고 해당 섹션으로 바로 이동합니다. (앵커 없는 보통 방문은 기존처럼 매번 인트로 표시)
    function getHashTarget() {
      if (!location.hash || location.hash.length < 2) return null;
      var id = location.hash.slice(1);
      try { id = decodeURIComponent(id); } catch (e) {}
      var el = document.getElementById(id);
      return el && el !== gate ? el : null;
    }

    function scrollToHashTarget(target, smooth) {
      if (!target) return false;
      var header = document.querySelector('.site-header');
      var offset = 0;
      if (header) {
        var cs = window.getComputedStyle(header);
        if (cs.position === 'sticky' || cs.position === 'fixed') offset = header.getBoundingClientRect().height + 8;
      }
      var top = target.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop || 0) - offset;
      top = Math.max(0, top);
      try {
        window.scrollTo({ top: top, left: 0, behavior: smooth ? 'smooth' : 'instant' });
      } catch (e) {
        window.scrollTo(0, top);
      }
      return true;
    }

    function stopCountdown() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      countdownStart = 0;
      lastFrame = 0;
      lastSec = -1;
    }

    function startCountdown() {
      stopCountdown();
      paused = false;
      gate.classList.remove('is-paused');
      var startSec = Math.ceil(COUNTDOWN_MS / 1000);
      if (noteEl) noteEl.textContent = startSec + COUNTDOWN_TEXT;
      if (barEl) barEl.style.width = '0%';
      lastSec = startSec;
      rafId = window.requestAnimationFrame(stepCountdown);
    }

    function stepCountdown(now) {
      rafId = null;
      if (!isOpen() || paused) return;
      if (!countdownStart) {
        countdownStart = now;
        lastFrame = now;
      } else if (now - lastFrame > 250) {
        // 탭이 뒤로 가 있거나 창이 가려져 잠시 멈춰던 시간은 세지 않습니다.
        countdownStart += now - lastFrame - 16;
      }
      lastFrame = now;
      var elapsed = now - countdownStart;
      var remain = COUNTDOWN_MS - elapsed;
      if (barEl) barEl.style.width = Math.min(100, Math.max(0, (elapsed / COUNTDOWN_MS) * 100)).toFixed(1) + '%';
      if (remain <= 0) {
        if (barEl) barEl.style.width = '100%';
        if (noteEl) noteEl.textContent = '홈 화면으로 이동합니다…';
        closeGate();
        return;
      }
      var sec = Math.ceil(remain / 1000);
      if (noteEl && sec !== lastSec) {
        lastSec = sec;
        noteEl.textContent = sec + COUNTDOWN_TEXT;
      }
      rafId = window.requestAnimationFrame(stepCountdown);
    }

    // 화면(배경·글·카드 바깥)을 터치하거나 클릭하면 자동 이동을 멈추고 천천히 읽을 수 있게 합니다.
    function pauseCountdown() {
      if (!isOpen() || paused) return;
      paused = true;
      stopCountdown();
      gate.classList.add('is-paused');
      if (noteEl) noteEl.textContent = PAUSED_TEXT;
    }

    function isInteractiveTarget(target) {
      if (!target || !target.closest) return false;
      return !!target.closest('#welcomeEnterBtn, .welcome-pill-link, .welcome-quick-link, .welcome-news-pill');
    }

    function stripForceWelcomeParam() {
      try {
        if (!/[?&]welcome=1(?:&|$)/.test(location.search)) return;
        var u = new URL(location.href);
        u.searchParams.delete('welcome');
        var qs = u.searchParams.toString();
        window.history.replaceState(null, '', u.pathname + (qs ? '?' + qs : '') + u.hash);
      } catch (e) {}
    }

    // 다시 보기·재진입 때 글자 낙하와 나침반 회전을 포함한 인트로 등장이 처음부터 깨끗하게 다시 재생되도록
    // (0.45초 첫 글자 대기 + 0.14초 간격 낙하 0.85초 + 나침반 회전 1.0초 → 전체 약 2.6초, 자동 이동 6초 안에 여유롭게 끝남)
    function restartIntroAnimations() {
      var els = gate.querySelectorAll(
        '.welcome-emblem-wrap, .welcome-emblem, .welcome-eyebrow, .welcome-drop-char, .welcome-title-rest, .welcome-title-line-2, .welcome-desc, .welcome-pills li, .welcome-quick, .welcome-quick-link, .welcome-enter-btn, .welcome-timer, .welcome-news-pill'
      );
      if (!els.length) return;
      Array.prototype.forEach.call(els, function (el) { el.style.animation = 'none'; });
      void gate.offsetWidth;
      Array.prototype.forEach.call(els, function (el) { el.style.animation = ''; });
    }

    function openGate() {
      if (leaveTimer) {
        window.clearTimeout(leaveTimer);
        leaveTimer = null;
      }
      gate.hidden = false;
      gate.classList.remove('is-leaving', 'is-paused');
      void gate.offsetWidth; // 재생 애니메이션 재시작
      restartIntroAnimations();
      gate.classList.add('is-open');
      document.body.classList.add('welcome-open');
      setBackgroundInert(true);
      window.scrollTo(0, 0);
      startCountdown();
      window.setTimeout(function () {
        if (enterBtn && isOpen()) enterBtn.focus({ preventScroll: true });
      }, 80);
    }

    function closeGate() {
      if (!isOpen()) return;
      markWelcomeSeenToday();
      stripForceWelcomeParam();
      stopCountdown();
      paused = true;
      gate.classList.remove('is-open');
      gate.classList.add('is-leaving');
      document.body.classList.remove('welcome-open');
      setBackgroundInert(false);
      leaveTimer = window.setTimeout(function () {
        leaveTimer = null;
        gate.hidden = true;
        gate.classList.remove('is-leaving', 'is-paused');
        if (!scrollToHashTarget(getHashTarget(), true)) window.scrollTo(0, 0);
        if (main) {
          if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
          try {
            main.focus({ preventScroll: true });
          } catch (e) {
            main.focus();
          }
        }
      }, LEAVE_MS);
    }

    if (enterBtn) enterBtn.addEventListener('click', closeGate);
    if (replayBtn) {
      replayBtn.addEventListener('click', function () {
        openGate();
      });
    }

    // 카드 링크를 누르면 해당 섹션으로 바로 이동하며 오늘 이미 인트로를 본 것으로 기록합니다.
    pillLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        markWelcomeSeenToday();
      });
    });

    // '오늘의 새 글' 링크를 누르면 새 글 탭이 열리고, 이 화면은 홈으로 들어간 상태로 넘깁니다.
    if (newsPill) {
      newsPill.addEventListener('click', function () {
        markWelcomeSeenToday();
        closeGate();
      });
    }

    function handlePauseTrigger(ev) {
      if (!isOpen() || paused) return;
      if (isInteractiveTarget(ev.target)) return;
      pauseCountdown();
    }
    gate.addEventListener('pointerdown', handlePauseTrigger);
    gate.addEventListener('touchstart', handlePauseTrigger, { passive: true });
    gate.addEventListener('click', handlePauseTrigger);

    document.addEventListener('keydown', function (ev) {
      if (!isOpen()) return;
      if (ev.key === 'Escape') {
        ev.preventDefault();
        closeGate();
      } else if (ev.key === 'Enter' && (ev.target === gate || ev.target === document.body)) {
        ev.preventDefault();
        closeGate();
      } else if (ev.key === 'Tab') {
        // 게이트 안에 포커스를 가둠 (들어가기 버튼 + 카드 링크 4개 + 새 글 링크 순환)
        var items = Array.prototype.filter.call(
          gate.querySelectorAll('a[href], button:not([disabled])'),
          function (el) {
            if (el.hidden || (el.closest && el.closest('[hidden]'))) return false;
            var rect = el.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0;
          }
        );
        if (!items.length) return;
        ev.preventDefault();
        var idx = items.indexOf(document.activeElement);
        var next;
        if (idx === -1) next = ev.shiftKey ? items[items.length - 1] : items[0];
        else next = items[(idx + (ev.shiftKey ? -1 : 1) + items.length) % items.length];
        next.focus();
      }
    });

    // 2026-12-22 매번 인트로 표시로 변경: 뒤로 가기(bfcache 복원)로 돌아온 경우에도
    // 인트로를 건너뛰지 않습니다(열려 있으면 남은 카운트다운을 그대로 이어서 보여 줍니다).

    var initialHashTarget = getHashTarget();
    if (initialHashTarget) {
      // #앵커 진입: 인트로를 건너뛰고 해당 섹션으로 바로 이동 (이미지 로딩으로 위치가 밀리면 load 때 한 번 더 맞춥니다)
      gate.classList.remove('is-open');
      gate.hidden = true;
      document.body.classList.remove('welcome-open');
      setBackgroundInert(false);
      scrollToHashTarget(initialHashTarget, false);
      window.addEventListener('load', function () {
        scrollToHashTarget(initialHashTarget, false);
      });
    } else if (isOpen()) {
      document.body.classList.add('welcome-open');
      setBackgroundInert(true);
      startCountdown();
      window.setTimeout(function () {
        if (isOpen() && enterBtn) enterBtn.focus({ preventScroll: true });
      }, 80);
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initFontControls();
    initMobileMenu();
    initShareButtons();
    initWelcomeGate();
    applySiteMeta();
    renderBlogPosts();
    renderBlogArchive();
    renderSafetyCases();
    renderPensionTabs();
    renderHealthPage();
    renderShortsArchive();
    renderHomeFeaturedShorts();
    renderPensionShorts();
    initOldpopRestNotice();
    renderOldpopPage();
  });
})();
