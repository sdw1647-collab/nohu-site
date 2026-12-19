/**
 * 노후 나침반 — 2026년 공식 기준 간단 계산기 2종 (assets/js/calculators.js)
 *
 * 1) 국민연금 조기·연기 수령액 비교기
 *    - 조기수령: 1년당 연 6% (월 0.5%) 감액, 최대 5년(-30%), 평생 유지
 *    - 연기연금: 1년당 연 7.2% (월 0.6%) 증액, 최대 5년(+36%)
 *    - 2026년 A값: 3,193,511원
 *
 * 2) 건강보험 피부양자 기준 간단 체크기 (2026년 기준)
 *    - 소득요건: 연 합산 소득 2,000만 원 이하 (과세표준 5.4억 초과~9억 이하 시 1,000만 원 이하)
 *    - 사업소득: 원칙적으로 없음 (사업자 미등록·장애인·국가유공자 상이등급은 연 500만 원 이하 예외, 주택임대소득 예외 없음)
 *    - 재산요건(재산세 과세표준): 기본 5.4억 이하 / 5.4억 초과~9억 이하(연 소득 1,000만 이하 조건) / 9억 초과 탈락
 *    - 형제·자매: 과세표준 1.8억 이하
 *
 * ※ 모든 계산 결과는 이해를 돕기 위한 참고용 추정치이며 공식 판정은 반드시 공단에서 확인해야 합니다.
 */

(function () {
  'use strict';

  const NPS_EARLY_RATE_PER_MONTH = 0.005; // 월 0.5% = 연 6%
  const NPS_DELAY_RATE_PER_MONTH = 0.006; // 월 0.6% = 연 7.2%
  const NPS_A_VALUE_2026 = 3193511; // 2026년 A값 (원)

  function getNormalStartAge(birthGroup) {
    const map = {
      '1953-1956': 61,
      '1957-1960': 62,
      '1961-1964': 63,
      '1965-1968': 64,
      '1969+': 65,
    };
    return map[birthGroup] || 65;
  }

  function formatManwon(won) {
    const man = won / 10000;
    return `${man.toLocaleString('ko-KR', { maximumFractionDigits: 1 })}만 원`;
  }

  function formatWon(won) {
    return `${Math.round(won).toLocaleString('ko-KR')}원`;
  }

  /**
   * 1) 국민연금 조기·연기 수령액 비교기 초기화
   */
  function initPensionCalculator() {
    const form = document.getElementById('pensionCalcForm');
    const resultEl = document.getElementById('pensionCalcResult');
    if (!form || !resultEl) return;

    function calculate() {
      const birthGroup = form.querySelector('#npsBirthGroup').value;
      const monthlyManwon = Number(form.querySelector('#npsMonthlyAmount').value) || 0;
      const yearsDiff = Number(form.querySelector('#npsYearsDiff').value) || 0; // -5 ~ +5
      const targetAge = Number(form.querySelector('#npsTargetAge').value) || 85;

      if (monthlyManwon <= 0) {
        resultEl.innerHTML =
          '<p class="calc-alert calc-alert-warn">예상 월 노령연금액(만 원)을 1 이상 입력해 주세요.</p>';
        return;
      }

      const normalAge = getNormalStartAge(birthGroup);
      const baseWon = monthlyManwon * 10000;
      const monthsDiff = Math.abs(yearsDiff) * 12;

      let rate = 1;
      let modeLabel = '정상 수령';
      let changeText = '감액·증액 없음 (100%)';

      if (yearsDiff < 0) {
        const discount = Math.min(monthsDiff * NPS_EARLY_RATE_PER_MONTH, 0.30);
        rate = 1 - discount;
        modeLabel = `${Math.abs(yearsDiff)}년 조기 수령`;
        changeText = `${Math.round(discount * 100)}% 감액 (원래 금액의 ${Math.round(rate * 100)}%)`;
      } else if (yearsDiff > 0) {
        const bonus = Math.min(monthsDiff * NPS_DELAY_RATE_PER_MONTH, 0.36);
        rate = 1 + bonus;
        modeLabel = `${yearsDiff}년 연기 수령`;
        changeText = `${Math.round(bonus * 100)}% 증액 (원래 금액의 ${Math.round(rate * 100)}%)`;
      }

      const adjustedStartAge = normalAge + yearsDiff;
      const adjustedMonthlyWon = baseWon * rate;

      // 누적 수령액 단순 비교 (물가상승분·세금·건보료 제외)
      const normalMonths = Math.max(0, (targetAge - normalAge) * 12);
      const adjustedMonths = Math.max(0, (targetAge - adjustedStartAge) * 12);
      const normalTotal = normalMonths * baseWon;
      const adjustedTotal = adjustedMonths * adjustedMonthlyWon;
      const diffTotal = adjustedTotal - normalTotal;

      // 조기/연기별 손익분기 나이(근사치) 계산
      let breakEvenText = '';
      if (yearsDiff < 0) {
        // 조기 vs 정상 역전 시점: base * r * (age - (N-k)) = base * (age - N)
        const k = Math.abs(yearsDiff);
        const beAge = normalAge + (rSafe(rate) * k) / (1 - rate);
        breakEvenText = `약 만 ${beAge.toFixed(1)}세 이전에는 조기수령 누적액이, 이후에는 정상수령 누적액이 더 큽니다.`;
      } else if (yearsDiff > 0) {
        const k = yearsDiff;
        const beAge = normalAge + (rate * k) / (rate - 1);
        breakEvenText = `약 만 ${beAge.toFixed(1)}세 이후부터 연기수령 누적액이 정상수령 누적액을 추월합니다.`;
      } else {
        breakEvenText = '조기(-5~-1년) 또는 연기(+1~+5년)를 선택하면 손익분기 나이를 비교해 드립니다.';
      }

      function rSafe(v) {
        return v;
      }

      // 2026년 기준 피부양자 소득선 참고 알림
      const annualAdjustedMan = (adjustedMonthlyWon * 12) / 10000;
      let nhisTip = '';
      if (annualAdjustedMan > 2000) {
        nhisTip = `연 환산 연금액이 약 <strong>${annualAdjustedMan.toLocaleString('ko-KR', { maximumFractionDigits: 0 })}만 원</strong>으로, 다른 소득이 없어도 2026년 건강보험 피부양자 기본 소득 기준(연 2,000만 원)을 초과할 수 있습니다.`;
      } else if (annualAdjustedMan > 1000) {
        nhisTip = `연 환산 연금액이 약 <strong>${annualAdjustedMan.toLocaleString('ko-KR', { maximumFractionDigits: 0 })}만 원</strong>입니다. 재산세 과세표준이 5억 4,000만 원을 초과하는 경우 연 소득 1,000만 원 이하 기준을 확인하세요.`;
      } else {
        nhisTip = `연 환산 연금액이 약 <strong>${annualAdjustedMan.toLocaleString('ko-KR', { maximumFractionDigits: 0 })}만 원</strong>으로, 연금만 놓고 보면 피부양자 소득 기준 안에 들어옵니다(다른 소득·재산 합산 확인 필요).`;
      }

      const diffClass = diffTotal >= 0 ? 'calc-positive' : 'calc-negative';
      const diffPrefix = diffTotal >= 0 ? '+' : '';

      resultEl.innerHTML = `
        <div class="calc-result-grid">
          <div class="calc-metric">
            <span class="calc-metric-label">정상 수령 (${normalAge}세 시작)</span>
            <strong class="calc-metric-value">월 ${formatWon(baseWon)}</strong>
            <span class="calc-metric-sub">${targetAge}세까지 누적 약 ${formatManwon(normalTotal)}</span>
          </div>
          <div class="calc-metric calc-metric-accent">
            <span class="calc-metric-label">${modeLabel} (${adjustedStartAge}세 시작)</span>
            <strong class="calc-metric-value">월 ${formatWon(adjustedMonthlyWon)}</strong>
            <span class="calc-metric-sub">${changeText}</span>
          </div>
          <div class="calc-metric">
            <span class="calc-metric-label">${targetAge}세 기준 누적 차이</span>
            <strong class="calc-metric-value ${diffClass}">${diffPrefix}${formatManwon(diffTotal)}</strong>
            <span class="calc-metric-sub">누적 약 ${formatManwon(adjustedTotal)}</span>
          </div>
        </div>
        <div class="calc-notes">
          <p><strong>손익분기 참고:</strong> ${breakEvenText}</p>
          <p><strong>건보료 연계 참고:</strong> ${nhisTip}</p>
          <p><strong>조기수령 유의:</strong> 가입기간 10년 이상, 2026년 월평균소득금액이 A값(${formatWon(NPS_A_VALUE_2026)}) 이하일 때만 신청 가능하며, 감액은 평생 유지됩니다.</p>
          <p class="calc-disclaimer-inline">※ 본 계산은 물가상승률·세금·부양가족연금을 제외한 <strong>참고용 추정치</strong>이며, 정확한 금액은 <strong>국민연금공단(1355 / nps.or.kr)</strong>에서 반드시 확인하세요.</p>
        </div>
      `;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      calculate();
    });
    form.addEventListener('change', calculate);
    calculate();
  }

  /**
   * 2) 건강보험 피부양자 기준 간단 체크기 초기화 (2026년 기준)
   */
  function initNhisChecker() {
    const form = document.getElementById('nhisCalcForm');
    const resultEl = document.getElementById('nhisCalcResult');
    if (!form || !resultEl) return;

    function check() {
      const relation = form.querySelector('#nhisRelation').value; // family | sibling
      const annualIncomeMan = Math.max(0, Number(form.querySelector('#nhisIncome').value) || 0);
      const propertyTaxBaseMan = Math.max(0, Number(form.querySelector('#nhisProperty').value) || 0); // 만 원 단위 (54000 = 5.4억)
      const businessStatus = form.querySelector('#nhisBusiness').value; // none | under500_exempt | over500_or_reg | rental
      const spouseOver = form.querySelector('#nhisSpouseOver').checked;

      const reasons = [];
      let status = 'pass'; // pass | caution | fail
      let title = '간단 점검 결과: 주요 요건을 충족하는 편입니다';

      // 1. 주택임대·사업소득 점검
      if (businessStatus === 'rental') {
        status = 'fail';
        reasons.push('주택임대소득이 있으면 사업자등록 여부·금액과 관계없이 피부양자에서 제외됩니다.');
      } else if (businessStatus === 'over500_or_reg') {
        status = 'fail';
        reasons.push('사업자등록이 되어 있거나, 미등록 사업소득이 연 500만 원을 초과하면 소득요건 미충족으로 탈락할 수 있습니다.');
      } else if (businessStatus === 'under500_exempt') {
        reasons.push('미등록 사업소득(또는 장애인·국가유공자 상이등급)이 연 500만 원 이하인 경우 예외로 인정되나, 반드시 다른 소득과 합산해 확인하세요.');
      }

      // 2. 부부 동반 탈락 점검
      if (spouseOver) {
        status = 'fail';
        reasons.push('배우자가 소득요건을 초과하면 기혼자는 부부 모두 피부양자 자격을 상실(동반 탈락)할 수 있습니다.');
      }

      // 3. 재산요건(재산세 과세표준) + 소득요건 연계 점검
      if (relation === 'sibling') {
        if (propertyTaxBaseMan > 18000) {
          status = 'fail';
          reasons.push('형제·자매는 재산세 과세표준 1억 8,000만 원 이하 기준을 넘으면 탈락합니다.');
        }
        if (annualIncomeMan > 2000) {
          status = 'fail';
          reasons.push(`연간 합산 소득(${annualIncomeMan.toLocaleString('ko-KR')}만 원)이 2,000만 원을 초과합니다.`);
        }
        if (status === 'pass') {
          status = 'caution';
          reasons.push('형제·자매는 미혼이면서 만 30세 미만·만 65세 이상·장애인·국가유공자 등 부양요건도 함께 충족해야 합니다.');
        }
      } else {
        // 배우자·직계존비속
        if (propertyTaxBaseMan > 90000) {
          status = 'fail';
          reasons.push('재산세 과세표준 합계가 9억 원을 초과하면 소득과 관계없이 피부양자 자격이 상실됩니다.');
        } else if (propertyTaxBaseMan > 54000) {
          if (annualIncomeMan > 1000) {
            status = 'fail';
            reasons.push(`과세표준이 5.4억 원 초과~9억 원 이하 구간에서는 연 소득이 1,000만 원 이하여야 합니다(현재 입력: ${annualIncomeMan.toLocaleString('ko-KR')}만 원).`);
          } else if (status === 'pass') {
            status = 'caution';
            reasons.push('과세표준 5.4억 원 초과~9억 원 이하 구간에 해당하며, 연 소득 1,000만 원 이하 조건을 계속 유지해야 합니다.');
          }
        } else {
          if (annualIncomeMan > 2000) {
            status = 'fail';
            reasons.push(`연간 합산 소득(${annualIncomeMan.toLocaleString('ko-KR')}만 원)이 기본 기준인 2,000만 원을 초과합니다.`);
          }
        }
      }

      if (status === 'pass') {
        title = '간단 점검 결과: 주요 요건을 충족할 가능성이 높습니다';
        if (reasons.length === 0) {
          reasons.push('입력하신 기준으로는 소득·재산(재산세 과세표준)·사업소득 핵심 선 안에 들어옵니다.');
        }
      } else if (status === 'caution') {
        title = '간단 점검 결과: 추가 조건 확인이 필요합니다';
      } else {
        title = '간단 점검 결과: 탈락 또는 지역가입자 전환 가능성이 있습니다';
      }

      const badgeClass =
        status === 'pass'
          ? 'calc-status-pass'
          : status === 'caution'
          ? 'calc-status-caution'
          : 'calc-status-fail';

      const listHtml = reasons.map((r) => `<li>${r}</li>`).join('');

      resultEl.innerHTML = `
        <div class="calc-status-box ${badgeClass}">
          <strong>${title}</strong>
          <ul>${listHtml}</ul>
          <p class="calc-disclaimer-inline">※ 본 결과는 2026년 기준 <strong>참고용 추정치</strong>입니다. 재산 기준은 시세가 아니라 <strong>재산세 과세표준</strong>이며, 최종 자격 판정은 <strong>국민건강보험공단(1577-1000 / nhis.or.kr)</strong>에서 반드시 확인하세요.</p>
        </div>
      `;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      check();
    });
    form.addEventListener('change', check);
    check();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initPensionCalculator();
    initNhisChecker();
  });
})();
