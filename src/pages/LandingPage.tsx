import { Link } from 'react-router-dom';
import { ArrowRight, Check, Sparkles, Phone } from 'lucide-react';

// 내용 출처: 「애드컨센트 회사소개 · 광고대행 제안 브로셔」(2026-12-23). 수치·문구는 브로셔 그대로.

const COLORS = {
  bgDark: '#0A0A0F',
  bgSlate: '#0F172A',
  bgFooter: '#020209',
  white: '#ffffff',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray600: '#4B5563',
  cardBg: 'rgba(255,255,255,0.04)',
  cardBorder: 'rgba(255,255,255,0.1)',
};

const TEL = '1533-9077';
const TEL_HREF = 'tel:15339077';

const sectionPadding: React.CSSProperties = { padding: '96px 0' };
const containerStyle: React.CSSProperties = { maxWidth: '1152px', margin: '0 auto', padding: '0 24px' };
const cardStyle: React.CSSProperties = {
  backgroundColor: COLORS.cardBg,
  border: `1px solid ${COLORS.cardBorder}`,
  borderRadius: '16px',
  backdropFilter: 'blur(8px)',
};
const gradientText: React.CSSProperties = {
  background: 'linear-gradient(135deg, #60A5FA, #A78BFA)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
};
const h2Style: React.CSSProperties = {
  fontSize: 'clamp(28px, 4vw, 44px)',
  fontWeight: 800,
  color: COLORS.white,
  marginBottom: 16,
  lineHeight: 1.25,
};
const leadStyle: React.CSSProperties = { color: COLORS.gray400, fontSize: 17, lineHeight: 1.7, maxWidth: 760, margin: '0 auto' };
const noteStyle: React.CSSProperties = { color: COLORS.gray500, fontSize: 13, lineHeight: 1.7, marginTop: 20, textAlign: 'center' };
const eyebrowStyle: React.CSSProperties = { color: '#93C5FD', fontSize: 14, fontWeight: 600, marginBottom: 12, letterSpacing: '0.02em' };
const grid = (min: number): React.CSSProperties => ({
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`,
  gap: 20,
});

const business = [
  { title: '홈페이지 제작', desc: '현장마다 휴대폰·PC 화면을 따로 설계하고 방문예약·전화 접수를 연결합니다.' },
  { title: '광고 집행', desc: '유튜브·구글, 메타, 네이버, 문자까지 현장에 맞는 수단을 고릅니다.' },
  { title: '영상·소재 제작', desc: '현장 브리핑 영상, 쇼츠·릴스, 광고 이미지를 만듭니다.' },
  { title: '접수 관리 시스템', desc: '접수 즉시 알림, 통화 확인, 상담 결과 기록을 한 곳에서 합니다.' },
];

const principles = [
  { title: '실제 수치로 보고', desc: '노출·클릭·접수를 있는 그대로 보고합니다. 성과를 보장한다고 말하지 않습니다.' },
  { title: '과장 없는 문구', desc: '근거 없는 가격 상승 전망은 광고에 쓰지 않습니다.' },
  { title: '끝까지 확인', desc: '광고를 켠 것이 아니라 접수가 영업사원에게 닿았는지를 확인합니다.' },
];

const results = [
  { site: '용현 우방 아이유쉘 센트럴마린', views: '200만', clicks: '13,418' },
  { site: '송도 센트럴파크 리버리치', views: '132만', clicks: '10,871' },
  { site: '연수 월드메르디앙 어반포레', views: '108만', clicks: '6,099' },
  { site: '송도 월드메르디앙', views: '96만', clicks: '9,405' },
  { site: '숭의역 라온프라이빗 스카이브', views: '87만', clicks: '20,915' },
  { site: '송도 한내들 센트럴리버', views: '85만', clicks: '6,152' },
];

// 브로셔 「함께한 현장」: 광고를 집행한 현장 12 + 홈페이지를 만든 현장(일부) 7
const sites = [
  '용현 우방 아이유쉘 센트럴마린',
  '인하대역 수자인 로이센트',
  '시티오씨엘 9단지 오션파크뷰',
  '포레나 인천학익',
  '송도 센트럴파크 리버리치',
  '송도 월드메르디앙',
  '송도 한내들 센트럴리버',
  '더샵 송도그란테르 오피스텔',
  '연수 월드메르디앙 어반포레',
  '숭의역 라온프라이빗 스카이브',
  '평택고덕 수자인풍경채',
  '인덕원 퍼스비엘 민간임대',
  '송도 센트로드',
  '더샵 검단레이크파크',
  '송도 더샵 그란알레',
  '이편한세상 제물포역 민간임대',
  'SK원삼 센트레빌 퍼스트원',
  '시흥 거모 B1 호반써밋',
  '청라 아크원 푸르지오',
];

const homepages = [
  { img: 'hp1', name: '인하대역 수자인 로이센트' },
  { img: 'hp2', name: '숭의역 라온프라이빗' },
  { img: 'hp3', name: '용현 우방 아이유쉘' },
  { img: 'hp4', name: '송도 월드메르디앙' },
  { img: 'hp5', name: '연수 월드메르디앙' },
  { img: 'hp21', name: '인덕원 퍼스비엘' },
  { img: 'hp22', name: '송도 센트로드' },
  { img: 'hp23', name: '더샵 송도그란테르' },
  { img: 'hp24', name: '더샵 검단레이크파크' },
  { img: 'hp25', name: '송도 센트럴파크 리버리치' },
];

const designRules = ['큰 글자 한 줄로 핵심 조건', '조감도를 살린 첫 화면', '어디서든 누르는 방문예약·전화 버튼', '휴대폰 화면을 따로 설계'];
const afterBuild = ['네이버·구글 검색 등록', '광고별 유입 기록', '접수 즉시 영업사원 알림', '조건이 바뀌면 문구 수정'];

const videos = [
  { img: 'yt1', name: '용현 우방 아이유쉘', views: '15.6만' },
  { img: 'yt2', name: '포레나 인천학익', views: '11.1만' },
  { img: 'yt3', name: '송도 한내들 센트럴리버', views: '10.5만' },
  { img: 'yt4', name: '연수 월드메르디앙', views: '9.7만' },
  { img: 'yt5', name: '숭의역 라온프라이빗', views: '8.9만' },
  { img: 'yt6', name: 'e편한세상 제물포역', views: '8.5만' },
  { img: 'yt7', name: '인하대역 수자인 로이센트', views: '7.3만' },
  { img: 'yt8', name: '송도 센트럴파크 리버리치', views: '6.8만' },
];

const reels = [
  { img: 'reel1', name: '판교 4정거장 새 아파트' },
  { img: 'reel2', name: '교통을 한눈에' },
  { img: 'reel3', name: '인천 41층 새 아파트' },
  { img: 'reel4', name: '개통 예정 교통 안내' },
  { img: 'reel5', name: '성수 오피스텔' },
];

const services = [
  { name: '유튜브·구글', desc: '브리핑 영상과 쇼츠 제작, 지역·연령을 정한 영상·배너 광고' },
  { name: '메타 (인스타·페이스북)', desc: '릴스·이미지 광고와 앱 안 상담 접수' },
  { name: '네이버·구글 검색', desc: '현장을 직접 찾는 사람에게 노출, 키워드·입찰 관리' },
  { name: '타겟 문자 (LMS)', desc: '수신에 동의한 지역 고객에게 방문 안내' },
  { name: '분양 홈페이지', desc: '현장 전용 홈페이지 제작과 접수 연결' },
];

const afterLead = [
  { title: '즉시 전달', desc: '접수가 들어오면 담당 영업사원에게 바로 알립니다. 주말·야간 접수도 전달합니다.' },
  { title: '통화 확인', desc: '통화 버튼을 누른 기록으로 누가 언제 걸었는지 확인합니다.' },
  { title: '결과 입력·재촉', desc: '결과를 입력하지 않으면 다시 알려 방치를 줄입니다.' },
  { title: '광고에 반영', desc: '매주 접수와 상담 결과를 맞춰 보고 문구·대상·예산을 고칩니다.' },
];

const fakeReasons = [
  { title: '이름·번호 자동 입력', desc: '몇 번만 눌러도 접수가 끝납니다.' },
  { title: '영상을 넘기다 누름', desc: '전화를 받으면 신청한 기억이 없습니다.' },
  { title: '접수 버튼을 잘 누르는 사람을 찾음', desc: '알려주지 않으면 광고는 접수 숫자만 늘립니다.' },
  { title: '연락이 늦음', desc: '시간이 지나면 관심이 식습니다.' },
];

const filterSteps = [
  { title: '질문으로 한 번 더', desc: '접수 양식에 궁금한 것을 고르게 합니다.' },
  { title: '즉시 전달', desc: '접수가 자동으로 들어와 영업사원에게 바로 갑니다.' },
  { title: '결과 기록', desc: '부재·통화·방문 예약을 휴대폰에서 입력합니다.' },
  { title: '메타에 되돌려 보냄', desc: '어떤 접수가 진짜였는지 메타에 신호를 보냅니다.' },
  { title: '광고 수정', desc: '결과를 보고 소재·대상·예산을 고칩니다.' },
  { title: '중복·시험 분리', desc: '유효 접수를 따로 셉니다.' },
];

const crmFeatures = [
  { title: '새 접수 알림', desc: '접수가 들어오면 담당자에게 바로 알립니다.' },
  { title: '통화 버튼', desc: '버튼을 눌러 전화하고 누른 기록이 남습니다.' },
  { title: '상담 결과 입력', desc: '상태를 고르고 메모를 남깁니다.' },
  { title: '고객 목록', desc: '방문 예정일, 메모, 최근 연락을 봅니다.' },
  { title: '방문 일정 달력', desc: '날짜별 방문 고객을 확인합니다.' },
  { title: '직접 등록', desc: '전화·방문 고객도 바로 올립니다.' },
];

const crmChange = [
  { before: '고객 정보가 개인 폰에 흩어짐', after: '현장 단위로 한곳에 쌓임' },
  { before: '전화했는지 말로만 확인', after: '버튼 기록과 상담 결과로 확인' },
  { before: '광고와 영업이 따로 움직임', after: '상담 결과를 보고 광고를 고침' },
];

const prices = [
  { name: '유튜브', price: '300만 원부터' },
  { name: '메타 (인스타·페이스북)', price: '300만 원부터' },
  { name: '타겟 문자 (LMS)', price: '500만 원부터' },
  { name: '네이버·구글 검색', price: '입찰가에 따라 예산이 달라집니다' },
  { name: '분양 홈페이지', price: '애드컨센트 광고를 이용하시면 무료 제공' },
];

const steps = [
  { title: '현장 분석', desc: '가격·경쟁 단지·입지·교통을 조사합니다.' },
  { title: '제안·견적', desc: '현장에 맞게 매체와 예산을 조정해 드립니다.' },
  { title: '제작', desc: '홈페이지·영상·광고 소재를 만들고 접수를 시험합니다.' },
  { title: '광고 집행', desc: '매주 성과와 상담 결과를 보고 광고를 고칩니다.' },
  { title: '결산', desc: '사용 내역과 결과를 자료로 제출합니다.' },
];

const prepare = [
  { title: '분양 조건', desc: '잔여 세대, 분양가, 계약 조건, 혜택' },
  { title: '현장 자료', desc: '입주자모집공고문, 조감도·평면도·배치도' },
  { title: '운영 정보', desc: '견본주택 운영 시간, 접수 담당자' },
];

function Head({ eyebrow, children, lead }: { eyebrow: string; children: React.ReactNode; lead?: string }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: 56 }}>
      <p style={eyebrowStyle}>{eyebrow}</p>
      <h2 style={h2Style}>{children}</h2>
      {lead && <p style={leadStyle}>{lead}</p>}
    </div>
  );
}

function Cards({ items, min = 260, numbered = false }: { items: { title: string; desc: string }[]; min?: number; numbered?: boolean }) {
  return (
    <div style={grid(min)}>
      {items.map((it, i) => (
        <div key={it.title} style={{ ...cardStyle, padding: 26 }}>
          {numbered && (
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 999,
                background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: 14,
                marginBottom: 14,
              }}
            >
              {i + 1}
            </div>
          )}
          <h3 style={{ fontSize: 18, fontWeight: 600, color: COLORS.white, marginBottom: 8 }}>{it.title}</h3>
          <p style={{ fontSize: 14, color: COLORS.gray400, lineHeight: 1.7 }}>{it.desc}</p>
        </div>
      ))}
    </div>
  );
}

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <div style={{ ...cardStyle, overflow: 'hidden' }}>
      {rows.map((r, i) => (
        <div
          key={r[0]}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '6px 20px',
            padding: '16px 24px',
            borderTop: i ? `1px solid ${COLORS.cardBorder}` : 'none',
            fontSize: 15,
          }}
        >
          <span style={{ color: COLORS.white, fontWeight: 600, flex: '1 1 200px' }}>{r[0]}</span>
          <span style={{ color: COLORS.gray300, flex: '2 1 240px' }}>{r[1]}</span>
        </div>
      ))}
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div
      style={{
        backgroundColor: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: 16,
        padding: 32,
        textAlign: 'center',
        backdropFilter: 'blur(8px)',
      }}
    >
      <p style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800, ...gradientText, marginBottom: 8 }}>{value}</p>
      <p style={{ fontSize: 14, color: '#E0E7FF' }}>{label}</p>
    </div>
  );
}

function Strip({ children }: { children: React.ReactNode }) {
  return (
    <div className="adc-strip" style={{ display: 'flex', gap: 16, overflowX: 'auto', padding: '4px 24px 16px', scrollSnapType: 'x proximity' }}>
      {children}
    </div>
  );
}

function CheckList({ title, items }: { title: string; items: string[] }) {
  return (
    <div style={{ ...cardStyle, padding: 26 }}>
      <h3 style={{ fontSize: 17, fontWeight: 600, color: COLORS.white, marginBottom: 14 }}>{title}</h3>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map((t) => (
          <li key={t} style={{ display: 'flex', gap: 8, fontSize: 14, color: COLORS.gray300 }}>
            <Check style={{ width: 16, height: 16, color: '#60A5FA', flexShrink: 0, marginTop: 3 }} />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LandingPage() {
  const phoneImg: React.CSSProperties = {
    width: 184,
    height: 368,
    objectFit: 'cover',
    objectPosition: 'top',
    borderRadius: 18,
    border: '4px solid #1E293B',
    display: 'block',
  };
  const caption: React.CSSProperties = { fontSize: 13, color: COLORS.gray400, marginTop: 10, textAlign: 'center' };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: COLORS.bgDark, color: COLORS.white, wordBreak: 'keep-all' }}>
      <style>{`
        @keyframes adc-marquee-l { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes adc-marquee-r { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        @media (prefers-reduced-motion: reduce) { .adc-marquee-track { animation-duration: 240s !important; } }
        .adc-strip { scrollbar-width: thin; scrollbar-color: #334155 transparent; }
        .adc-strip > * { scroll-snap-align: start; flex-shrink: 0; }
      `}</style>

      {/* Navigation */}
      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          backdropFilter: 'blur(12px)',
          backgroundColor: 'rgba(0,0,0,0.5)',
          borderBottom: `1px solid ${COLORS.cardBorder}`,
        }}
      >
        <div style={{ ...containerStyle, height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <img src="/logo.svg" alt="A" width={32} height={32} style={{ width: 32, height: 32, borderRadius: 8 }} />
            <span style={{ color: COLORS.white, fontWeight: 600, fontSize: 18 }}>애드컨센트</span>
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            {/* Worker 로그인 페이지(/login)로 full page reload — Workers Route가 가로챈다. */}
            <a href="/login" style={{ fontSize: 14, color: COLORS.gray400, textDecoration: 'none' }}>
              로그인
            </a>
            <a
              href="#contact"
              style={{ fontSize: 14, backgroundColor: '#2563EB', color: COLORS.white, padding: '8px 16px', borderRadius: 8, fontWeight: 500, textDecoration: 'none' }}
            >
              상담 신청
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ position: 'relative', overflow: 'hidden', background: 'radial-gradient(ellipse at center, rgba(37,99,235,0.18) 0%, transparent 70%), #0A0A0F' }}>
        <div style={{ ...containerStyle, maxWidth: 960, padding: '88px 24px 72px', textAlign: 'center', position: 'relative' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 16px',
              borderRadius: 999,
              border: '1px solid rgba(59,130,246,0.3)',
              backgroundColor: 'rgba(59,130,246,0.05)',
              marginBottom: 32,
            }}
          >
            <Sparkles style={{ width: 14, height: 14, color: '#60A5FA' }} />
            <span style={{ fontSize: 12, color: '#93C5FD', fontWeight: 500 }}>회사소개 · 광고대행 제안 2026–2027</span>
          </div>

          <h1 style={{ fontSize: 'clamp(34px, 6vw, 66px)', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 24, lineHeight: 1.18, color: COLORS.white }}>
            분양은 보여주는 것에서
            <br />
            <span style={gradientText}>끝나지 않습니다</span>
          </h1>

          <p style={{ fontSize: 'clamp(16px, 2vw, 20px)', color: COLORS.gray400, maxWidth: 640, margin: '0 auto 40px', lineHeight: 1.6 }}>
            홈페이지 제작부터 광고 집행, 접수 뒤의 응대 확인까지
            <br />
            아파트 분양 광고를 한 곳에서 맡습니다.
          </p>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
            <a
              href="#contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                backgroundColor: '#2563EB',
                color: COLORS.white,
                padding: '16px 32px',
                borderRadius: 999,
                fontWeight: 600,
                textDecoration: 'none',
                boxShadow: '0 0 60px rgba(37,99,235,0.35)',
              }}
            >
              상담 신청하기
              <ArrowRight style={{ width: 16, height: 16 }} />
            </a>
            <a href={TEL_HREF} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: COLORS.white, fontWeight: 700, fontSize: 20, textDecoration: 'none' }}>
              <Phone style={{ width: 18, height: 18, color: '#93C5FD' }} />
              {TEL}
            </a>
          </div>

          <div style={{ display: 'flex', gap: 18, justifyContent: 'center', alignItems: 'flex-end', marginTop: 64, flexWrap: 'nowrap' }}>
            {homepages.slice(0, 3).map((h, i) => (
              <img
                key={h.img}
                src={`/brochure/${h.img}.jpg`}
                alt={`${h.name} 홈페이지`}
                width={184}
                height={368}
                style={{ ...phoneImg, width: 'min(184px, 28vw)', height: 'auto', aspectRatio: '1 / 2', transform: i === 1 ? 'translateY(-18px)' : 'none' }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section style={{ backgroundColor: COLORS.bgSlate, ...sectionPadding }}>
        <div style={containerStyle}>
          <Head
            eyebrow="회사소개"
            lead="애드컨센트는 아파트 분양 현장의 광고를 맡는 광고대행사입니다. 현장 홈페이지를 직접 만들고, 광고를 집행하고, 자체 개발한 시스템으로 접수와 응대까지 관리합니다."
          >
            광고를 켜는 회사가 아니라
            <br />
            <span style={gradientText}>접수까지 챙기는 회사</span>
          </Head>
          <Cards items={business} min={240} />
          <h3 style={{ fontSize: 20, fontWeight: 700, margin: '56px 0 20px', textAlign: 'center' }}>일하는 방식</h3>
          <Cards items={principles} min={260} />
        </div>
      </section>

      {/* Results */}
      <section style={{ background: 'linear-gradient(to right, #1E3A8A, #581C87)', padding: '88px 0' }}>
        <div style={{ ...containerStyle, maxWidth: 960 }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <p style={{ ...eyebrowStyle, color: '#C7D2FE' }}>2026년 실적</p>
            <h2 style={h2Style}>
              숫자로 보여드리는
              <br />
              애드컨센트의 한 해
            </h2>
          </div>
          <div style={{ ...grid(240), marginBottom: 24 }}>
            <Stat value="1,011만 회" label="구글·유튜브 광고 노출 (2026.5~12)" />
            <Stat value="11.3만 회" label="구글·유튜브 광고 클릭 (2026.5~12)" />
          </div>
          <div style={{ backgroundColor: 'rgba(2,2,9,0.35)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 16, overflow: 'hidden' }}>
            <div style={{ display: 'flex', padding: '14px 24px', fontSize: 13, color: '#C7D2FE', fontWeight: 600 }}>
              <span style={{ flex: 1 }}>현장별 광고 노출·클릭 (구글·유튜브)</span>
              <span style={{ width: 72, textAlign: 'right' }}>노출</span>
              <span style={{ width: 72, textAlign: 'right' }}>클릭</span>
            </div>
            {results.map((r) => (
              <div key={r.site} style={{ display: 'flex', padding: '14px 24px', fontSize: 15, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <span style={{ flex: 1, color: COLORS.white }}>{r.site}</span>
                <span style={{ width: 72, textAlign: 'right', color: '#E0E7FF' }}>{r.views}</span>
                <span style={{ width: 72, textAlign: 'right', color: '#E0E7FF' }}>{r.clicks}</span>
              </div>
            ))}
          </div>
          <p style={{ ...noteStyle, color: '#C7D2FE' }}>
            자체 광고·접수 시스템 집계(2026년 12월 23일 조회). 노출·클릭은 구글 광고 기준이며 다른 매체는 뺐습니다. 성과는 현장·시기·예산에 따라
            다르며 보장하지 않습니다.
          </p>
        </div>
      </section>

      {/* Sites */}
      <section style={{ backgroundColor: COLORS.bgDark, ...sectionPadding }}>
        <div style={containerStyle}>
          <Head eyebrow="함께한 현장">
            인천에서 수도권까지
            <br />
            <span style={gradientText}>분양 현장을 맡아 왔습니다</span>
          </Head>
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            overflow: 'hidden',
            maskImage: 'linear-gradient(to right, transparent, #000 18%, #000 82%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, #000 18%, #000 82%, transparent)',
          }}
        >
          {[0, 1, 2].map((row) => {
            const names = sites.filter((_, i) => i % 3 === row);
            return (
              <div
                key={row}
                className="adc-marquee-track"
                style={{
                  display: 'flex',
                  width: 'max-content',
                  animation: `${row % 2 === 0 ? 'adc-marquee-l' : 'adc-marquee-r'} ${46 + row * 8}s linear infinite`,
                }}
              >
                {[...names, ...names].map((name, i) => (
                  <span
                    key={i}
                    aria-hidden={i >= names.length}
                    style={{ ...cardStyle, borderRadius: 999, padding: '8px 18px', marginRight: 12, fontSize: 14, color: COLORS.gray300, whiteSpace: 'nowrap' }}
                  >
                    {name}
                  </span>
                ))}
              </div>
            );
          })}
        </div>
      </section>

      {/* Homepage design */}
      <section style={{ backgroundColor: COLORS.bgSlate, ...sectionPadding }}>
        <div style={containerStyle}>
          <Head eyebrow="홈페이지 디자인" lead="현장마다 다른 색, 같은 완성도로 만듭니다.">
            첫 화면 3초 안에
            <br />
            <span style={gradientText}>전화를 걸고 싶게</span>
          </Head>
        </div>
        <div style={{ maxWidth: 1152, margin: '0 auto' }}>
          <Strip>
            {homepages.map((h) => (
              <figure key={h.img} style={{ margin: 0 }}>
                <img src={`/brochure/${h.img}.jpg`} alt={`${h.name} 홈페이지`} width={184} height={368} loading="lazy" style={phoneImg} />
                <figcaption style={caption}>{h.name}</figcaption>
              </figure>
            ))}
          </Strip>
        </div>
        <div style={{ ...containerStyle, marginTop: 32 }}>
          <div style={grid(280)}>
            <CheckList title="디자인 원칙" items={designRules} />
            <CheckList title="만든 뒤에도" items={afterBuild} />
          </div>
          <p style={noteStyle}>화면은 2026년 12월 23일 실제 홈페이지를 촬영한 것이며, 문구와 분양 조건은 촬영 시점 기준입니다.</p>
        </div>
      </section>

      {/* YouTube */}
      <section style={{ backgroundColor: COLORS.bgDark, ...sectionPadding }}>
        <div style={containerStyle}>
          <Head eyebrow="유튜브 롱폼 · 집현전 채널 (구독 6,110명)">
            현장 영상이
            <br />
            <span style={gradientText}>조회수로 답했습니다</span>
          </Head>
          <div style={grid(240)}>
            {videos.map((v) => (
              <figure key={v.img} style={{ ...cardStyle, margin: 0, overflow: 'hidden' }}>
                <img
                  src={`/brochure/${v.img}.jpg`}
                  alt={`${v.name} 영상`}
                  width={640}
                  height={360}
                  loading="lazy"
                  style={{ width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'cover', display: 'block' }}
                />
                <figcaption style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 14 }}>
                  <span style={{ color: COLORS.gray300 }}>{v.name}</span>
                  <span style={{ color: '#93C5FD', fontWeight: 700, whiteSpace: 'nowrap' }}>조회 {v.views}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p style={noteStyle}>2026년 12월 23일 유튜브 조회수이며, 광고로 노출해 본 조회가 포함됩니다.</p>
        </div>
      </section>

      {/* Meta reels */}
      <section style={{ backgroundColor: COLORS.bgSlate, ...sectionPadding }}>
        <div style={containerStyle}>
          <Head eyebrow="메타 광고 · 인스타그램과 페이스북">
            넘기던 손을
            <br />
            <span style={gradientText}>멈추게 하는 릴스</span>
          </Head>
        </div>
        <div style={{ maxWidth: 1152, margin: '0 auto' }}>
          <Strip>
            {reels.map((r) => (
              <figure key={r.img} style={{ margin: 0 }}>
                <img src={`/brochure/${r.img}.jpg`} alt={r.name} width={200} height={250} loading="lazy" style={{ ...phoneImg, width: 200, height: 250 }} />
                <figcaption style={caption}>{r.name}</figcaption>
              </figure>
            ))}
          </Strip>
        </div>
        <div style={{ ...containerStyle, maxWidth: 720, marginTop: 32 }}>
          <div style={grid(220)}>
            <Stat value="21.1만" label="메타 광고 노출" />
            <Stat value="6,399" label="클릭" />
          </div>
          <p style={noteStyle}>
            2026.10.31~12.23 릴스·이미지 광고 합계. 2026년 12월 23일 메타 광고 라이브러리에서 송출 중인 광고 화면입니다. 노출·클릭은 자체 시스템
            집계입니다.
          </p>
        </div>
      </section>

      {/* Services */}
      <section style={{ backgroundColor: COLORS.bgDark, ...sectionPadding }}>
        <div style={{ ...containerStyle, maxWidth: 960 }}>
          <Head eyebrow="광고 서비스">
            알리고, 찾게 하고,
            <br />
            <span style={gradientText}>접수를 놓치지 않습니다</span>
          </Head>
          <Rows rows={services.map((s) => [s.name, s.desc])} />
          <h3 style={{ fontSize: 20, fontWeight: 700, margin: '56px 0 20px', textAlign: 'center' }}>애드컨센트의 관리: 접수 이후</h3>
          <Cards items={afterLead} min={210} numbered />
          <p style={noteStyle}>허수 접수를 완전히 없앨 수는 없습니다. 중복·시험 접수를 빼고, 유효 접수를 따로 보고하며 줄여 나갑니다.</p>
        </div>
      </section>

      {/* Lead quality */}
      <section style={{ backgroundColor: COLORS.bgSlate, ...sectionPadding }}>
        <div style={containerStyle}>
          <Head eyebrow="기술력 · 상담 결과 피드백" lead="영업사원이 누른 버튼 하나가 다음 광고를 바꿉니다. 결과가 쌓일수록 광고 판단이 정확해집니다.">
            상담 결과를 메타에 돌려주며
            <br />
            <span style={gradientText}>허수 접수를 줄입니다</span>
          </Head>
          <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>허수가 생기는 이유</h3>
          <Cards items={fakeReasons} min={220} />
          <h3 style={{ fontSize: 18, fontWeight: 700, margin: '48px 0 16px' }}>애드컨센트의 선별 구조</h3>
          <Cards items={filterSteps} min={260} numbered />

          <div style={{ ...cardStyle, padding: 32, marginTop: 48 }}>
            <p style={eyebrowStyle}>메타 공식 안내로 보는 근거</p>
            <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>메타도 상담 결과를 돌려주라고 권합니다</h3>
            <p style={{ fontSize: 15, color: COLORS.gray400, lineHeight: 1.7, marginBottom: 24 }}>
              애드컨센트의 상담 결과 피드백은 메타가 공식으로 안내하는 방식(CRM 전환 API)을 따릅니다. CRM을 연결하고 「전환 리드」 성과 목표를 쓰면,
              실제 고객이 될 가능성이 높은 접수를 얻는 데 도움이 될 수 있다고 안내합니다.
            </p>
            <div style={grid(220)}>
              <Stat value="15%↓" label="품질 접수 1건당 비용" />
              <Stat value="44%↑" label="접수가 품질 접수로 바뀌는 비율" />
            </div>
            <p style={{ ...noteStyle, textAlign: 'left' }}>
              메타가 공개한 평균치입니다. CRM을 연결해 「전환 리드」 목표를 쓴 광고를 「리드 수」 목표 광고와 비교한 값이며, 애드컨센트의 성과나 보장
              수치가 아닙니다. 출처: facebook.com/business/ads/meta-advantage-plus/leads · Meta for Developers 안내 문서(2026년 12월 23일 확인).
              메타가 제시하는 적용 조건은 리드 광고 접수 양식, 결과 전송 하루 1회 이상, 접수 후 28일 안에 발생하는 단계, 접수량 월 200건
              이상입니다. 접수량이 적은 현장은 효과가 제한될 수 있어, 사람이 결과를 보고 광고를 고치는 방식을 함께 씁니다.
            </p>
          </div>
        </div>
      </section>

      {/* CRM */}
      <section style={{ backgroundColor: COLORS.bgDark, ...sectionPadding }}>
        <div style={containerStyle}>
          <Head
            eyebrow="영업사원에게 열어드리는 고객관리 시스템"
            lead="접수를 넘겨 드리고 끝내지 않습니다. 영업사원이 휴대폰에서 바로 쓰는 고객관리 화면을 추가 비용 없이 열어 드립니다."
          >
            접수부터 계약까지,
            <br />
            <span style={gradientText}>영업사원 손 안에서</span>
          </Head>
          <Cards items={crmFeatures} min={240} />
          <h3 style={{ fontSize: 18, fontWeight: 700, margin: '48px 0 16px' }}>달라지는 점</h3>
          <div style={{ ...cardStyle, overflow: 'hidden' }}>
            <div style={{ display: 'flex', gap: 16, padding: '14px 24px', fontSize: 13, fontWeight: 600, color: COLORS.gray400 }}>
              <span style={{ flex: 1 }}>이전</span>
              <span style={{ flex: 1, color: '#93C5FD' }}>애드컨센트와 함께</span>
            </div>
            {crmChange.map((c) => (
              <div key={c.before} style={{ display: 'flex', gap: 16, padding: '16px 24px', fontSize: 15, borderTop: `1px solid ${COLORS.cardBorder}` }}>
                <span style={{ flex: 1, color: COLORS.gray400 }}>{c.before}</span>
                <span style={{ flex: 1, color: COLORS.white }}>{c.after}</span>
              </div>
            ))}
          </div>
          <p style={noteStyle}>상담 결과가 입력돼야 돌아가는 구조이며, 착수할 때 입력 방법을 안내해 드립니다.</p>
        </div>
      </section>

      {/* Pricing + process */}
      <section style={{ backgroundColor: COLORS.bgSlate, ...sectionPadding }}>
        <div style={{ ...containerStyle, maxWidth: 960 }}>
          <Head eyebrow="일반 제안서 · 광고 비용 안내" lead="광고비는 원하시는 노출수에 비례해 정해집니다. 최대 금액은 제한이 없습니다.">
            광고는 300만 원부터
            <br />
            <span style={gradientText}>시작할 수 있습니다</span>
          </Head>
          <Rows rows={prices.map((p) => [p.name, p.price])} />
          <div
            style={{
              marginTop: 20,
              padding: '22px 24px',
              borderRadius: 16,
              border: '1px solid rgba(96,165,250,0.45)',
              background: 'linear-gradient(180deg, rgba(59,130,246,0.18), rgba(139,92,246,0.06))',
              textAlign: 'center',
            }}
          >
            <p style={{ fontSize: 14, color: '#C7D2FE', marginBottom: 6 }}>유튜브와 메타를 함께 하시면</p>
            <p style={{ fontSize: 22, fontWeight: 800 }}>500만 원부터 · 100만 원 할인</p>
          </div>
          <p style={noteStyle}>금액은 부가세 별도입니다. 노출수는 대상·지역·시기에 따라 달라집니다.</p>

          <h3 style={{ fontSize: 20, fontWeight: 700, margin: '56px 0 20px', textAlign: 'center' }}>진행 순서</h3>
          <Cards items={steps} min={170} numbered />
          <p style={noteStyle}>집행하지 못한 광고 예산은 협의해 다른 매체로 옮기거나 정산합니다.</p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={{ background: 'linear-gradient(to right, #2563EB, #9333EA)', padding: '96px 0', textAlign: 'center' }}>
        <div style={{ ...containerStyle, maxWidth: 860 }}>
          <p style={{ ...eyebrowStyle, color: '#DBEAFE' }}>문의</p>
          <h2 style={h2Style}>
            다음 현장,
            <br />
            같이 채워 보겠습니다
          </h2>
          <p style={{ fontSize: 'clamp(16px, 2vw, 19px)', color: '#DBEAFE', marginBottom: 36, lineHeight: 1.6 }}>
            현장명과 잔여 세대, 분양 조건을 알려 주시면 현장에 맞춘 제안서와 견적서를 준비해 드립니다.
          </p>
          <a
            href={TEL_HREF}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              backgroundColor: COLORS.white,
              color: '#1D4ED8',
              padding: '20px 40px',
              borderRadius: 999,
              fontSize: 20,
              fontWeight: 700,
              textDecoration: 'none',
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.4)',
            }}
          >
            <Phone style={{ width: 20, height: 20 }} />
            {TEL}
          </a>
          <p style={{ fontSize: 14, color: '#DBEAFE', margin: '48px 0 14px', fontWeight: 600 }}>상담 전에 준비해 주시면 좋은 것</p>
          <div style={{ ...grid(220), textAlign: 'left' }}>
            {prepare.map((p) => (
              <div key={p.title} style={{ backgroundColor: 'rgba(2,2,9,0.3)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 16, padding: 22 }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: '#E0E7FF', lineHeight: 1.6 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: COLORS.bgFooter, borderTop: `1px solid ${COLORS.cardBorder}`, padding: '48px 0' }}>
        <div style={containerStyle}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <img src="/logo.svg" alt="A" width={28} height={28} style={{ width: 28, height: 28, borderRadius: 8 }} />
              <p style={{ fontSize: 18, fontWeight: 600, color: COLORS.white, margin: 0 }}>애드컨센트</p>
            </div>
            <p style={{ fontSize: 14, color: COLORS.gray400, margin: 0 }}>분양 광고 대행</p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, fontSize: 14, color: COLORS.gray500, marginBottom: 32 }}>
            <Link to="/terms" style={{ color: COLORS.gray500, textDecoration: 'none' }}>
              이용약관
            </Link>
            <span style={{ color: COLORS.gray600 }}>|</span>
            <Link to="/privacy" style={{ color: COLORS.gray500, textDecoration: 'none' }}>
              개인정보처리방침
            </Link>
          </div>

          <div style={{ borderTop: `1px solid ${COLORS.cardBorder}`, paddingTop: 24, textAlign: 'center', fontSize: 12, color: COLORS.gray600, lineHeight: 1.7 }}>
            <p style={{ margin: '4px 0' }}>
              애드컨센트 | 대표 이광철 | 사업자등록번호 589-24-01721 | 통신판매업 제2025-인천부평-0992호 | 개업 2023년 6월
            </p>
            <p style={{ margin: '4px 0' }}>인천광역시 부평구 경원대로1344번길 34, 2층 256호 | 대표전화 1533-9077</p>
            <p style={{ marginTop: 8 }}>&copy; 2026 AdConcent. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
