/**
 * 노후 나침반 — 문의·주제 제안 접수 서버리스 함수
 * 경로: /.netlify/functions/submit-inquiry (리다이렉트: /api/submit-inquiry)
 *
 * 보안 원칙:
 * - 모든 API 키와 비밀번호는 환경변수(process.env.*)로만 읽습니다.
 * - 프론트엔드로 민감한 내부 오류나 키 정보를 반환하지 않습니다.
 * - 허니팟 차단, 입력값 검증, 간단한 메모리 기반 요청 제한을 수행합니다.
 */

const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1분
const RATE_LIMIT_MAX_REQUESTS = 5; // 1분당 동일 IP 최대 5회
const rateLimitStore = new Map();

function getClientIp(headers = {}) {
  const forwarded = headers['x-forwarded-for'] || headers['X-Forwarded-For'] || '';
  if (forwarded) return forwarded.split(',')[0].trim();
  return headers['client-ip'] || headers['x-nf-client-connection-ip'] || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  // 오래된 항목 간단 정리
  if (rateLimitStore.size > 500) {
    for (const [key, val] of rateLimitStore.entries()) {
      if (now - val.start > RATE_LIMIT_WINDOW_MS) rateLimitStore.delete(key);
    }
  }

  if (!entry || now - entry.start > RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.set(ip, { count: 1, start: now });
    return false;
  }

  entry.count += 1;
  rateLimitStore.set(ip, entry);
  return entry.count > RATE_LIMIT_MAX_REQUESTS;
}

function jsonResponse(statusCode, payload, extraHeaders = {}) {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders,
    },
    body: JSON.stringify(payload),
  };
}

function escapeHtml(text = '') {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

exports.handler = async (event) => {
  const method = (event.httpMethod || '').toUpperCase();

  // CORS Preflight (동일 도메인 기본, 필요 시 환경변수 ALLOWED_ORIGIN 사용)
  const allowedOrigin = process.env.ALLOWED_ORIGIN || '';
  const corsHeaders = allowedOrigin
    ? {
        'Access-Control-Allow-Origin': allowedOrigin,
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
      }
    : {};

  if (method === 'OPTIONS') {
    return jsonResponse(204, {}, corsHeaders);
  }

  if (method !== 'POST') {
    return jsonResponse(
      405,
      { ok: false, message: '올바른 요청 방식(POST)이 아닙니다.' },
      corsHeaders
    );
  }

  // 간단한 요청 제한
  const clientIp = getClientIp(event.headers);
  if (isRateLimited(clientIp)) {
    return jsonResponse(
      429,
      { ok: false, message: '짧은 시간에 너무 많은 요청이 있었습니다. 1분 후 다시 시도해 주세요.' },
      corsHeaders
    );
  }

  // 본문 파싱
  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch {
    return jsonResponse(
      400,
      { ok: false, message: '입력 데이터 형식이 올바르지 않습니다. 다시 시도해 주세요.' },
      corsHeaders
    );
  }

  // 허니팟(스팸 봇) 차단: 사람은 볼 수 없는 숨겨진 필드가 채워져 있으면 조용히 성공 처리
  const honeypot = String(body.website || body.hp_field || '').trim();
  if (honeypot.length > 0) {
    return jsonResponse(
      200,
      { ok: true, message: '문의가 정상적으로 접수되었습니다.' },
      corsHeaders
    );
  }

  // 입력값 정제 및 검증
  const nickname = String(body.nickname || '').trim();
  const email = String(body.email || '').trim().toLowerCase();
  const message = String(body.message || '').trim();
  const privacyAgreed = Boolean(body.privacyAgreed);

  if (!nickname || nickname.length < 1 || nickname.length > 50) {
    return jsonResponse(
      400,
      { ok: false, message: '닉네임 또는 이름을 1자 이상 50자 이하로 입력해 주세요.' },
      corsHeaders
    );
  }

  if (!email || email.length > 120 || !isValidEmail(email)) {
    return jsonResponse(
      400,
      { ok: false, message: '회신받으실 올바른 이메일 주소를 입력해 주세요.' },
      corsHeaders
    );
  }

  if (!message || message.length < 5 || message.length > 2000) {
    return jsonResponse(
      400,
      { ok: false, message: '문의 내용은 5자 이상 2,000자 이하로 작성해 주세요.' },
      corsHeaders
    );
  }

  if (!privacyAgreed) {
    return jsonResponse(
      400,
      { ok: false, message: '개인정보 수집·이용 동의에 체크하셔야 접수됩니다.' },
      corsHeaders
    );
  }

  // 환경변수 확인 (하드코딩 금지)
  const supabaseUrl = (process.env.SUPABASE_URL || '').replace(/\/+$/, '');
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  const resendApiKey = process.env.RESEND_API_KEY || '';
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || '';
  const fromEmail = process.env.RESEND_FROM_EMAIL || '노후 나침반 <onboarding@resend.dev>';

  if (!supabaseUrl || !supabaseServiceKey) {
    return jsonResponse(
      503,
      {
        ok: false,
        code: 'NOT_CONFIGURED',
        message:
          '아직 온라인 접수 서버(Supabase 환경변수)가 연결되지 않았습니다. 미리보기 단계라면 README_배포가이드.md의 환경변수 설정을 먼저 완료해 주세요.',
      },
      corsHeaders
    );
  }

  const now = new Date();
  const expiresAt = new Date(now);
  expiresAt.setFullYear(expiresAt.getFullYear() + 1); // 수집일로부터 1년 후 파기 대상

  // 1) Supabase REST API로 안전하게 Insert (SERVICE_ROLE_KEY 사용)
  try {
    const dbRes = await fetch(`${supabaseUrl}/rest/v1/inquiries`, {
      method: 'POST',
      headers: {
        apikey: supabaseServiceKey,
        Authorization: `Bearer ${supabaseServiceKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      },
      body: JSON.stringify({
        nickname,
        email,
        message,
        privacy_agreed: true,
        agreed_at: now.toISOString(),
        expires_at: expiresAt.toISOString(),
        status: 'received',
      }),
    });

    if (!dbRes.ok) {
      console.error('Supabase insert failed:', dbRes.status);
      return jsonResponse(
        502,
        { ok: false, message: '저장소 연결 중 일시적인 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.' },
        corsHeaders
      );
    }
  } catch (err) {
    console.error('Supabase request error:', err && err.message);
    return jsonResponse(
      502,
      { ok: false, message: '네트워크 오류로 접수를 완료하지 못했습니다. 잠시 후 다시 시도해 주세요.' },
      corsHeaders
    );
  }

  // 2) Resend 관리자 알림 이메일 발송 (환경변수가 설정된 경우에만 시도)
  let emailSent = false;
  if (resendApiKey && adminEmail) {
    try {
      const htmlBody = `
        <div style="font-family: 'Malgun Gothic', Arial, sans-serif; color: #222831; line-height: 1.7; max-width: 600px;">
          <h2 style="color: #1B365D; border-bottom: 2px solid #C58F28; padding-bottom: 8px;">
            [노후 나침반] 새 질문·주제 제안이 도착했습니다
          </h2>
          <p><strong>닉네임/이름:</strong> ${escapeHtml(nickname)}</p>
          <p><strong>회신용 이메일:</strong> ${escapeHtml(email)}</p>
          <p><strong>접수 시각:</strong> ${now.toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })}</p>
          <p><strong>보관 만료 예정일:</strong> ${expiresAt.toLocaleDateString('ko-KR', { timeZone: 'Asia/Seoul' })} (1년 후 파기)</p>
          <hr style="border: 0; border-top: 1px solid #ddd; margin: 16px 0;" />
          <p style="white-space: pre-wrap; background: #FAF8F4; padding: 14px; border-radius: 8px;">${escapeHtml(message)}</p>
        </div>
      `;

      const mailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [adminEmail],
          reply_to: email,
          subject: `[노후 나침반 문의] ${nickname}님의 질문·주제 제안`,
          html: htmlBody,
        }),
      });

      emailSent = mailRes.ok;
      if (!mailRes.ok) {
        console.error('Resend notification failed:', mailRes.status);
      }
    } catch (err) {
      console.error('Resend request error:', err && err.message);
    }
  }

  return jsonResponse(
    200,
    {
      ok: true,
      emailNotified: emailSent,
      message: '소중한 질문·주제 제안이 안전하게 접수되었습니다. 확인 후 작성하신 이메일로 답변드리겠습니다.',
    },
    corsHeaders
  );
};
