import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Sparkles,
  Megaphone,
  PlaySquare,
  Search,
  Globe,
  BellRing,
  LineChart,
  Phone,
} from 'lucide-react';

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

const sectionPadding: React.CSSProperties = { padding: '96px 0' };

const containerStyle: React.CSSProperties = {
  maxWidth: '1152px',
  margin: '0 auto',
  padding: '0 24px',
};

const cardStyle: React.CSSProperties = {
  backgroundColor: COLORS.cardBg,
  border: `1px solid ${COLORS.cardBorder}`,
  borderRadius: '16px',
  backdropFilter: 'blur(8px)',
};

const TEL = '1533-9077';
const TEL_HREF = 'tel:15339077';

const services = [
  {
    icon: Megaphone,
    color: '#60A5FA',
    bg: 'rgba(59,130,246,0.1)',
    title: '메타 광고',
    items: ['인스타그램·페이스북 집행', '소재·타깃 구성', '접수 양식 연결'],
  },
  {
    icon: PlaySquare,
    color: '#F87171',
    bg: 'rgba(239,68,68,0.1)',
    title: '유튜브 광고',
    items: ['영상 광고 집행', '지역·관심사 타깃', '조회·접수 성과 확인'],
  },
  {
    icon: Search,
    color: '#34D399',
    bg: 'rgba(16,185,129,0.1)',
    title: '네이버 광고',
    items: ['파워링크 검색광고', '키워드·입찰 관리', '부정클릭 의심 IP 차단'],
  },
  {
    icon: Globe,
    color: '#A78BFA',
    bg: 'rgba(139,92,246,0.1)',
    title: '구글 광고',
    items: ['검색·디맨드젠 캠페인', '전환 추적 설정', '매체 간 성과 비교'],
  },
];

const management = [
  {
    icon: BellRing,
    title: '접수 실시간 알림',
    desc: '방문 예약이나 전화 문의가 들어오면 현장 담당자에게 바로 알립니다.',
  },
  {
    icon: LineChart,
    title: '현장별 통합 관리',
    desc: '매체별 광고비와 접수 현황을 현장 단위로 한 화면에서 보여 드립니다.',
  },
  {
    icon: Sparkles,
    title: '정기 성과 보고',
    desc: '어느 매체에서 접수가 들어왔는지 확인할 수 있게 정리해 드립니다.',
  },
];

// 통합 관리에 등록된 현장(공개 범위는 대표 확인 사항 — PR 본문 참조)
const sites = [
  '송도 한내들 센트럴리버',
  '송도 월드메르디앙',
  '송도 센트럴파크 리버리치',
  '송도 하늘채 아이비스퀘어',
  '더샵 송도그란테르 오피스텔',
  'e편한세상 제물포역 파크메종',
  '용현 우방 아이유쉘 센트럴마린',
  '연수 월드메르디앙 어반포레',
  '포레나 인천학익',
  '포레나 더샵 인천시청역',
  '숭의역 라온프라이빗 스카이브',
  '인하대역 수자인 로이센트',
  '힐스테이트 구월아트파크',
  '더샵 검단레이크파크',
  '시티오씨엘 9단지 오션파크뷰',
  '두산위브더제니스 부천 오피스텔',
  '시흥거모 B1 호반써밋',
  '인덕원 퍼스비엘 민간임대',
  '용인 푸르지오 클루센트',
  'SK원삼 센트레빌 퍼스트원',
  '평택고덕 수자인풍경채',
];

const strengths = [
  { title: '성과 측정 5가지 기본 설정', desc: '접수, 전화, 카카오톡, 30초 이상 머묾, 끝까지 읽음을 함께 잽니다.' },
  { title: '광고 문구 사전 검사', desc: '분양 광고에서 문제가 될 표현을 집행 전에 걸러 냅니다.' },
  { title: '확인 후 집행', desc: '캠페인은 꺼진 상태로 만들고, 광고주 확인을 받은 뒤에 켭니다.' },
  { title: '부정클릭 대응', desc: '반복 클릭이 의심되는 IP를 찾아 네이버 광고에서 차단합니다.' },
  { title: '매체를 한곳에서', desc: '메타·유튜브·네이버·구글을 따로 맡기지 않고 한 팀이 함께 봅니다.' },
  { title: '지어낸 숫자 없음', desc: '보고서에는 실제 집행·접수 자료만 씁니다.' },
];

const steps = [
  { title: '상담', desc: '현장 상황과 목표를 듣습니다' },
  { title: '제안', desc: '매체 구성과 예산안을 드립니다' },
  { title: '세팅', desc: '추적·캠페인을 준비하고 확인받습니다' },
  { title: '집행', desc: '매일 살피고 조정합니다' },
  { title: '보고', desc: '접수와 광고비를 정리해 드립니다' },
];

const proposal = [
  { title: '맡기실 수 있는 범위', desc: '네 가지 매체 가운데 필요한 것만 고르실 수 있습니다. 한 매체부터 시작해 늘려 가셔도 됩니다.' },
  { title: '준비하실 것', desc: '현장명, 상담 전화번호, 운영 중인 홈페이지 주소. 광고 계정이 없으면 개설부터 도와 드립니다.' },
  { title: '비용과 기간', desc: '현장 규모와 매체 구성에 따라 달라 상담 후 제안서로 안내드립니다.' },
];

const gradientText: React.CSSProperties = {
  background: 'linear-gradient(135deg, #60A5FA, #A78BFA)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
};

export function LandingPage() {
  const h2: React.CSSProperties = { fontSize: 'clamp(30px, 4vw, 44px)', fontWeight: 800, color: COLORS.white, marginBottom: 16 };
  const lead: React.CSSProperties = { color: COLORS.gray400, fontSize: 18 };
  const grid = (min: number): React.CSSProperties => ({
    display: 'grid',
    gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`,
    gap: 20,
  });
  const head: React.CSSProperties = { textAlign: 'center', marginBottom: 56 };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: COLORS.bgDark, color: COLORS.white, wordBreak: 'keep-all' }}>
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
              style={{
                fontSize: 14,
                backgroundColor: '#2563EB',
                color: COLORS.white,
                padding: '8px 16px',
                borderRadius: 8,
                fontWeight: 500,
                textDecoration: 'none',
              }}
            >
              상담 신청
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: 'radial-gradient(ellipse at center, rgba(37,99,235,0.18) 0%, transparent 70%), #0A0A0F',
        }}
      >
        <div style={{ ...containerStyle, maxWidth: 960, padding: '96px 24px', textAlign: 'center', position: 'relative' }}>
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
            <span style={{ fontSize: 12, color: '#93C5FD', fontWeight: 500 }}>분양 광고 대행 · 애드컨센트</span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(36px, 6vw, 68px)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              marginBottom: 24,
              lineHeight: 1.15,
              color: COLORS.white,
            }}
          >
            분양 현장 광고,
            <br />
            <span style={gradientText}>접수로 이어지게</span> 운영합니다
          </h1>

          <p style={{ fontSize: 'clamp(16px, 2vw, 20px)', color: COLORS.gray400, maxWidth: 640, margin: '0 auto 40px', lineHeight: 1.6 }}>
            메타·유튜브·네이버·구글 광고를 한 팀이 맡아 집행하고,
            <br />
            접수와 광고비를 현장별로 투명하게 보여 드립니다.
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
        </div>
      </section>

      {/* Services */}
      <section style={{ backgroundColor: COLORS.bgSlate, ...sectionPadding }}>
        <div style={containerStyle}>
          <div style={head}>
            <h2 style={h2}>
              애드컨센트가 <span style={gradientText}>하는 일</span>
            </h2>
            <p style={lead}>분양 현장에 맞는 매체를 골라 집행부터 관리까지 맡습니다</p>
          </div>
          <div style={grid(240)}>
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} style={{ ...cardStyle, padding: 28 }}>
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 16,
                      backgroundColor: s.bg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 20,
                    }}
                  >
                    <Icon style={{ width: 28, height: 28, color: s.color }} />
                  </div>
                  <h3 style={{ fontSize: 20, fontWeight: 600, color: COLORS.white, marginBottom: 20 }}>{s.title}</h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {s.items.map((item) => (
                      <li key={item} style={{ display: 'flex', gap: 8, fontSize: 14, color: COLORS.gray300, alignItems: 'flex-start' }}>
                        <Check style={{ width: 16, height: 16, color: s.color, flexShrink: 0, marginTop: 2 }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div style={{ ...grid(260), marginTop: 20 }}>
            {management.map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.title} style={{ ...cardStyle, padding: 28, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                  <Icon style={{ width: 24, height: 24, color: '#93C5FD', flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <h3 style={{ fontSize: 17, fontWeight: 600, color: COLORS.white, marginBottom: 6 }}>{m.title}</h3>
                    <p style={{ fontSize: 14, color: COLORS.gray400, lineHeight: 1.6 }}>{m.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sites */}
      <section style={{ backgroundColor: COLORS.bgDark, ...sectionPadding }}>
        <div style={containerStyle}>
          <div style={head}>
            <h2 style={h2}>
              함께한 <span style={gradientText}>현장</span>
            </h2>
            <p style={lead}>애드컨센트가 광고와 접수를 관리해 온 분양 현장입니다</p>
          </div>
        </div>
        <style>{`
          @keyframes adc-marquee-l { from { transform: translateX(0); } to { transform: translateX(-50%); } }
          @keyframes adc-marquee-r { from { transform: translateX(-50%); } to { transform: translateX(0); } }
          @media (prefers-reduced-motion: reduce) { .adc-marquee-track { animation-duration: 240s !important; } }
        `}</style>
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
                    style={{
                      ...cardStyle,
                      borderRadius: 999,
                      padding: '8px 18px',
                      marginRight: 12,
                      fontSize: 14,
                      color: COLORS.gray300,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {name}
                  </span>
                ))}
              </div>
            );
          })}
        </div>
      </section>

      {/* Numbers */}
      <section style={{ background: 'linear-gradient(to right, #1E3A8A, #581C87)', padding: '80px 0' }}>
        <div style={{ ...containerStyle, maxWidth: 720 }}>
          <div style={grid(220)}>
            {[
              { value: `${sites.length}곳`, label: '통합 관리 현장' },
              { value: '4개 매체', label: '메타 · 유튜브 · 네이버 · 구글' },
            ].map((s) => (
              <div
                key={s.label}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 16,
                  padding: 32,
                  textAlign: 'center',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <p style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800, ...gradientText, marginBottom: 8 }}>{s.value}</p>
                <p style={{ fontSize: 14, color: '#E0E7FF' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strengths */}
      <section style={{ backgroundColor: COLORS.bgSlate, ...sectionPadding }}>
        <div style={containerStyle}>
          <div style={head}>
            <h2 style={h2}>
              애드컨센트가 <span style={gradientText}>다른 점</span>
            </h2>
            <p style={lead}>광고비가 접수로 이어지는지 확인할 수 있게 이런 기준으로 일합니다</p>
          </div>
          <div style={grid(280)}>
            {strengths.map((s) => (
              <div key={s.title} style={{ ...cardStyle, padding: 28 }}>
                <h3 style={{ fontSize: 18, fontWeight: 600, color: COLORS.white, marginBottom: 8 }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: COLORS.gray400, lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section style={{ backgroundColor: COLORS.bgDark, ...sectionPadding }}>
        <div style={containerStyle}>
          <div style={head}>
            <h2 style={h2}>
              일하는 <span style={gradientText}>순서</span>
            </h2>
            <p style={lead}>단계마다 광고주 확인을 받고 다음으로 넘어갑니다</p>
          </div>
          <div style={grid(180)}>
            {steps.map((s, i) => (
              <div key={s.title} style={{ ...cardStyle, padding: 24 }}>
                <div
                  style={{
                    width: 32,
                    height: 32,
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
                <h3 style={{ fontSize: 17, fontWeight: 600, color: COLORS.white, marginBottom: 6 }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: COLORS.gray400, lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About + Proposal */}
      <section style={{ backgroundColor: COLORS.bgSlate, ...sectionPadding }}>
        <div style={containerStyle}>
          <div style={head}>
            <h2 style={h2}>
              회사 <span style={gradientText}>소개</span>
            </h2>
            <p style={{ ...lead, maxWidth: 720, margin: '0 auto', lineHeight: 1.7 }}>
              애드컨센트는 분양 현장의 온라인 광고를 맡는 광고 대행사입니다. 자체 개발한 통합 관리 화면으로 매체별 광고비와 접수를
              현장 단위로 정리해, 광고가 실제 문의로 이어지는지 광고주가 직접 확인할 수 있게 합니다.
            </p>
          </div>
          <div style={grid(280)}>
            {proposal.map((p) => (
              <div key={p.title} style={{ ...cardStyle, padding: 28 }}>
                <h3 style={{ fontSize: 18, fontWeight: 600, color: COLORS.white, marginBottom: 8 }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: COLORS.gray400, lineHeight: 1.7 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section id="contact" style={{ background: 'linear-gradient(to right, #2563EB, #9333EA)', padding: '96px 0', textAlign: 'center' }}>
        <div style={{ ...containerStyle, maxWidth: 720 }}>
          <h2 style={{ ...h2 }}>상담 신청</h2>
          <p style={{ fontSize: 'clamp(16px, 2vw, 20px)', color: '#DBEAFE', marginBottom: 40 }}>
            전화 주시면 현장 상황을 듣고 제안서를 보내 드립니다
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
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: COLORS.bgFooter,
          borderTop: `1px solid ${COLORS.cardBorder}`,
          padding: '48px 0',
        }}
      >
        <div style={containerStyle}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <img src="/logo.svg" alt="A" width={28} height={28} style={{ width: 28, height: 28, borderRadius: 8 }} />
              <p style={{ fontSize: 18, fontWeight: 600, color: COLORS.white, margin: 0 }}>애드컨센트</p>
            </div>
            <p style={{ fontSize: 14, color: COLORS.gray400, margin: 0 }}>분양 광고 대행</p>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              fontSize: 14,
              color: COLORS.gray500,
              marginBottom: 32,
            }}
          >
            <Link to="/terms" style={{ color: COLORS.gray500, textDecoration: 'none' }}>
              이용약관
            </Link>
            <span style={{ color: COLORS.gray600 }}>|</span>
            <Link to="/privacy" style={{ color: COLORS.gray500, textDecoration: 'none' }}>
              개인정보처리방침
            </Link>
          </div>

          <div
            style={{
              borderTop: `1px solid ${COLORS.cardBorder}`,
              paddingTop: 24,
              textAlign: 'center',
              fontSize: 12,
              color: COLORS.gray600,
              lineHeight: 1.7,
            }}
          >
            <p style={{ margin: '4px 0' }}>
              애드컨센트 | 대표 이광철 | 사업자등록번호 589-24-01721 | 통신판매업 제2025-인천부평-0992호
            </p>
            <p style={{ margin: '4px 0' }}>인천광역시 부평구 경원대로1344번길 34, 2층 256호 | 대표전화 1533-9077</p>
            <p style={{ marginTop: 8 }}>&copy; 2026 AdConcent. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
