import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { BtnPrimary, BtnSecondary, ConsultCta, Kicker, SectionHeading, TEL_HREF, DISPLAY_PHONE } from "@/components/ui/Section";
import { StackCards, type StackItem } from "@/components/home/StackCards";
import { siteConfig } from "@/lib/site";

const facts = [
  { icon: "shield", title: "KEC 기준 부합", desc: "국내 전기안전기준 구조" },
  { icon: "badge", title: "국내산 인증 차단기", desc: "LS · 현대 · 미러바 · 상도" },
  { icon: "user", title: "자격 보유 전문가", desc: "건축기사 · 전기기능사" },
  { icon: "pin", title: "서울 당일 배송", desc: "종로구 소재" },
];

const uses = [
  { icon: "screen", label: "LED 전광판" },
  { icon: "tent", label: "외부 축제" },
  { icon: "water", label: "저수조" },
  { icon: "store", label: "상가" },
  { icon: "bldg", label: "오피스텔" },
  { icon: "school", label: "학교" },
];

const steps = [
  { icon: "chat", title: "상담", desc: "용도, 설치 장소, 수량을 알려주세요" },
  { icon: "doc", title: "설계", desc: "회로 구성과 도면을 정리합니다" },
  { icon: "cog", title: "제작", desc: "함체 가공과 배선을 진행합니다" },
  { icon: "truck", title: "배송", desc: "서울 시내는 당일 배송이 가능합니다" },
];

const cases = [
  { icon: "bldg", sector: "오피스텔 · 상가", title: "목동 상가 오피스텔", desc: "노후 배수펌프 제어판넬 교체", href: "/portfolio/2026-09-02-mokdong-drainage-pump-control-panel" },
  { icon: "water", sector: "저수 시설", title: "송도 재이용시설", desc: "SUS304 배수펌프 제어반", href: "/portfolio/2026-09-24-songdo-sewage-pump-sus-panel" },
  { icon: "store", sector: "백화점", title: "잠실 롯데백화점 · 판교 현대백화점", desc: "입점 매장 분전반, 아크릴 차폐판", href: "/portfolio/2026-10-31-jamsil-lotte-meal-bakery-panel" },
  { icon: "gov", sector: "공공기관", title: "서울교통공사 관제센터", desc: "CCTV 제어함체 10대", href: "/portfolio/2026-09-25-seoul-metro-tps-case" },
  { icon: "screen", sector: "LED 전광판", title: "아울렛 크리스마스 행사", desc: "SMPS 분전반, 3일 제작", href: "/portfolio/2026-12-06-led-signboard-smps-panel" },
  { icon: "school", sector: "학교", title: "한양여자대학교 교내 카페", desc: "LS ELECTRIC 차단기 분전반", href: "/portfolio/2026-09-23-hanyang-univ-cafe-panel" },
];

const mu = "text-[color:var(--mu)]";

function Tick({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-3 font-bold text-base md:text-[17px]">
      <span className="inline-flex w-[22px] h-[22px] rounded-[5px] bg-eb-50 text-white items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={3.5} aria-hidden>
          <path d="M5 12l5 5 9-10" />
        </svg>
      </span>
      {children}
    </li>
  );
}

function BoxArt() {
  return (
    <svg viewBox="0 0 420 420" className="w-[260px] md:w-[330px]" aria-hidden>
      <rect x="110" y="60" width="220" height="300" rx="22" fill="#002775" />
      <rect x="130" y="80" width="180" height="260" rx="14" fill="none" stroke="#90D0FE" strokeWidth="3" strokeDasharray="8 8" />
      <rect x="282" y="190" width="10" height="44" rx="5" fill="#90D0FE" />
      <path d="M70 60v300M60 60h20M60 360h20" stroke="#00B3FF" strokeWidth="3" />
      <text x="52" y="215" fill="#00B3FF" fontSize="16" fontWeight="700" transform="rotate(-90 52 215)">H</text>
      <path d="M110 395h220M110 385v20M330 385v20" stroke="#00B3FF" strokeWidth="3" />
      <text x="214" y="388" fill="#00B3FF" fontSize="16" fontWeight="700">W</text>
    </svg>
  );
}

const stackItems: StackItem[] = [
  {
    title: "목적 맞춤 설계",
    label: "01 · PURPOSE",
    tone: "navy",
    body: (
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 h-full">
        <div className="lg:flex-[1.1]">
          <h3 className="text-[28px] md:text-[40px] font-black leading-[1.2] tracking-[-0.02em] mb-5 break-keep">쓰임새에 맞춰<br />회로를 설계합니다</h3>
          <p className={`text-base md:text-lg leading-[1.7] max-w-[470px] break-keep ${mu}`}>
            LED 전광판, 저수조 펌프, 매장 조명은 필요한 회로가 서로 다릅니다. 용도와 부하를 확인하고 그에 맞는 차단기 구성을 정합니다.
          </p>
        </div>
        <div className="lg:flex-[0.9] flex items-center">
          <div className="grid grid-cols-2 gap-3 w-full">
            {uses.map((u) => (
              <span key={u.label} className="flex items-center gap-2.5 md:gap-3 px-4 md:px-5 py-4 rounded-[14px] bg-white/10 font-bold text-[15px] md:text-[17px] whitespace-nowrap">
                <Icon name={u.icon} className="w-6 h-6 md:w-7 md:h-7 shrink-0 text-cb-68" />
                {u.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "현장 맞춤 사이즈",
    label: "02 · SIZE",
    tone: "blue",
    body: (
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 h-full">
        <div className="lg:flex-[1.1]">
          <h3 className="text-[28px] md:text-[40px] font-black leading-[1.2] tracking-[-0.02em] mb-5 break-keep">설치 공간에 맞춰<br />규격을 정합니다</h3>
          <p className={`text-base md:text-lg leading-[1.7] max-w-[470px] break-keep ${mu}`}>
            철제, 스테인리스, 방수형 외함을 현장 규격에 정확히 맞춰 제작합니다.
          </p>
          <ul className="mt-7 grid gap-3">
            <Tick>철제 / 스테인리스</Tick>
            <Tick>실내형 · 옥외 방수형</Tick>
            <Tick>현장 치수 맞춤 제작</Tick>
          </ul>
        </div>
        <div className="hidden lg:flex lg:flex-[0.9] items-center justify-center">
          <BoxArt />
        </div>
      </div>
    ),
  },
  {
    title: "KEC 기준 · 국내산 인증 차단기",
    label: "03 · SAFETY",
    tone: "white",
    body: (
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 h-full">
        <div className="lg:flex-[1.1]">
          <h3 className="text-[28px] md:text-[40px] font-black leading-[1.2] tracking-[-0.02em] mb-5 break-keep">안전 기준에 맞춘 구조,<br />국내산 인증 차단기</h3>
          <p className={`text-base md:text-lg leading-[1.7] max-w-[470px] break-keep ${mu}`}>
            한국전기설비규정(KEC) 등 국내 전기안전기준에 부합하는 구조로 제작합니다. 차단기는 LS ELECTRIC, HD현대일렉트릭, 미러바, 상도 등 국내산 인증 제품을 취급합니다.
          </p>
          <div className="flex flex-wrap gap-2.5 mt-7">
            {siteConfig.breakerBrands.map((b) => (
              <span key={b} className="px-4 py-2.5 rounded-lg border-[1.5px] border-cb-90 font-bold text-[15px]">{b}</span>
            ))}
          </div>
        </div>
        <div className="hidden lg:flex lg:flex-[0.9] items-center justify-center">
          <div className="h-[360px] w-[340px] rounded-[20px] bg-cb-95 flex items-center justify-center">
            <Image src="/images/home-panel-square.png" alt="국내산 인증 차단기와 동부스바, 투명 아크릴 차폐판을 적용한 분전반 내부" width={569} height={631} className="h-[320px] w-auto" sizes="300px" />
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "전문 인력",
    label: "04 · EXPERT",
    tone: "bright",
    body: (
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 h-full">
        <div className="lg:flex-[1.1]">
          <h3 className="text-[28px] md:text-[40px] font-black leading-[1.2] tracking-[-0.02em] mb-5 break-keep">자격을 갖춘 전문가가<br />직접 설계합니다</h3>
          <p className={`text-base md:text-lg leading-[1.7] max-w-[470px] break-keep ${mu}`}>
            건축기사와 전기기능사 국가기술자격을 보유한 전기설비 전문가가 현장 경험을 바탕으로 설계하고 제작합니다. 도면 설계부터 문서 작업까지 지원합니다.
          </p>
        </div>
        <div className="lg:flex-[0.9] flex items-center">
          <div className="grid grid-cols-2 gap-3.5 w-full">
            {["건축기사", "전기기능사"].map((c) => (
              <div key={c} className="grid gap-1.5 p-6 rounded-2xl bg-white/[0.12]">
                <Icon name="badge" className="w-10 h-10 mb-2" />
                <b className="text-xl md:text-[21px]">{c}</b>
                <span className={`text-sm ${mu}`}>국가기술자격</span>
              </div>
            ))}
            <div className="col-span-2 flex items-center gap-3.5 p-5 rounded-2xl bg-white/[0.12]">
              <Icon name="doc" className="w-7 h-7" />
              <b className="text-base md:text-[17px]">도면 설계 · 문서 작업 지원</b>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    title: "상담부터 배송까지",
    label: "05 · PROCESS",
    tone: "pale",
    body: (
      <div>
        <h3 className="text-[28px] md:text-[40px] font-black leading-[1.2] tracking-[-0.02em] mb-7 break-keep">상담부터 배송까지</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {steps.map((s, i) => (
            <div key={s.title} className="grid content-start gap-2.5 p-5 md:p-7 rounded-2xl bg-white md:min-h-[240px]">
              <em className={`not-italic font-black text-sm ${mu}`}>0{i + 1}</em>
              <Icon name={s.icon} className="w-10 h-10 md:w-11 md:h-11 text-eb-50 my-2" />
              <b className="text-lg md:text-[22px]">{s.title}</b>
              <span className={`text-sm md:text-[15px] leading-relaxed break-keep ${mu}`}>{s.desc}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-gradient-to-b from-white to-cb-95 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-8 pt-14 pb-20 md:pt-24 md:pb-28 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-10 items-center">
          <div>
            <h1 className="mb-6 text-[40px] leading-[1.12] md:text-[68px] lg:text-[72px] md:leading-[1.08] font-black tracking-[-0.03em] text-ink break-keep">
              <span className="block mb-5 text-xs md:text-[13px] font-bold tracking-[0.12em] text-eb-50 leading-normal">
                맞춤 분전반 · 철제/SUS 분전함 제작
              </span>
              용도에 맞춰 설계하고
              <br />
              <em className="not-italic text-eb-50">현장에 맞춰</em> 만듭니다
            </h1>
            <p className="text-base md:text-xl leading-[1.65] text-muted mb-10 break-keep">
              LED 전광판, 외부 축제, 저수조, 상가, 오피스텔, 학교까지.
              <br className="hidden md:block" /> 철제, 스테인리스, 방수형 분전반을 현장 규격에 맞춰 제작합니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <BtnPrimary href={`mailto:${siteConfig.email}`} location="hero_primary">이메일 상담</BtnPrimary>
              <BtnSecondary href={TEL_HREF} location="hero_secondary">{DISPLAY_PHONE}</BtnSecondary>
            </div>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-x-9 gap-y-5 max-w-[560px]">
              {facts.map((f) => (
                <div key={f.title} className="flex items-center gap-3 text-[15px] text-muted">
                  <Icon name={f.icon} className="w-7 h-7 text-eb-50" />
                  <span>
                    <b className="block text-ink text-[17px]">{f.title}</b>
                    {f.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-[440px] md:h-[560px] rounded-[32px] bg-gradient-to-br from-white to-cb-90 shadow-container flex items-end justify-center pt-10">
            <Image
              src="/images/home-panel-tall.png"
              alt="SG기전이 제작한 철제 분전반 내부, 메인 차단기와 분기 차단기, 동부스바 배치"
              width={420}
              height={678}
              priority
              className="h-[380px] md:h-[500px] w-auto drop-shadow-[0_20px_30px_rgba(0,30,91,0.25)]"
              sizes="(max-width: 768px) 240px, 320px"
            />
            {[
              { icon: "shield", text: "KEC 기준 구조", pos: "left-3 md:-left-7 top-16 md:top-[110px]" },
              { icon: "badge", text: "국내산 인증 차단기", pos: "right-3 md:-right-6 top-44 md:top-[250px]" },
              { icon: "ruler", text: "현장 맞춤 사이즈", pos: "left-3 md:-left-2.5 bottom-12 md:bottom-[70px]" },
            ].map((f) => (
              <div key={f.text} className={`absolute ${f.pos} flex items-center gap-2.5 bg-white rounded-xl px-4 py-3 font-bold text-sm md:text-[15px] text-ink shadow-container`}>
                <Icon name={f.icon} className="w-6 h-6 text-eb-50" />
                {f.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stacking cards */}
      <section className="pt-20 md:pt-28 pb-6">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <SectionHeading kicker="Why SG기전" title={<>목적에 맞춘 설계부터<br />안전 기준까지</>} className="md:mb-14" />
          <StackCards items={stackItems} />
        </div>
      </section>

      {/* Why expert */}
      <section className="bg-cb-95 py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-[72px] items-center">
          <div>
            <Kicker>Expert-made</Kicker>
            <h2 className="mt-3 mb-6 text-3xl md:text-[42px] font-black leading-[1.25] tracking-[-0.02em] text-ink break-keep">
              왜 전문가가 만든
              <br />
              분전반이어야 할까요?
            </h2>
            <p className="text-base md:text-lg leading-[1.8] text-muted mb-4 break-keep">
              분전반은 전기설비의 핵심입니다. 내부 배선 설계와 차단기 구성이 잘못되면 누전, 과부하, 화재로 이어질 수 있습니다.
            </p>
            <p className="text-base md:text-lg leading-[1.8] text-muted break-keep">
              SG기전은 자격을 갖춘 전문가가 국내 전기안전기준에 부합하는 구조로 직접 설계하고 제작합니다. 소재, 규격, 방수, 방진까지 확인해 설치 환경에서 안정적으로 동작하도록 만듭니다.
            </p>
          </div>
          <div className="grid gap-3.5">
            {[
              { icon: "bolt", title: "누전 · 과부하 예방", desc: "부하에 맞는 차단기 용량과 회로 구성" },
              { icon: "shield", title: "화재 위험 관리", desc: "국내 전기안전기준에 맞춘 내부 구조" },
              { icon: "check", title: "설치 환경 검증", desc: "소재, 규격, 방수, 방진 확인" },
            ].map((r) => (
              <div key={r.title} className="flex items-center gap-4 bg-white rounded-2xl px-6 py-5 shadow-[0_8px_24px_rgba(6,106,254,0.12)]">
                <span className="inline-flex w-11 h-11 rounded-xl bg-eb-95 text-eb-50 items-center justify-center">
                  <Icon name={r.icon} className="w-6 h-6" />
                </span>
                <span>
                  <b className="block text-[17px] md:text-lg text-ink">{r.title}</b>
                  <span className="text-sm md:text-[15px] text-muted">{r.desc}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cases */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <SectionHeading
            kicker="Cases"
            title={<>오피스텔, 저수 시설, 백화점, 공공기관까지<br className="hidden md:block" /> 다양한 현장에 납품했습니다</>}
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-[18px]">
            {cases.map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group relative grid content-start gap-1.5 p-7 md:p-[30px] rounded-[20px] border-[1.5px] border-cb-90 bg-white transition hover:border-eb-50 hover:shadow-container hover:-translate-y-[3px] min-h-[200px]"
              >
                <span className="inline-flex w-12 h-12 rounded-xl bg-eb-95 text-eb-50 items-center justify-center mb-3.5">
                  <Icon name={c.icon} className="w-6 h-6" />
                </span>
                <b className="text-xl md:text-[22px] text-ink">{c.sector}</b>
                <span className="text-base text-ink break-keep">{c.title}</span>
                <small className="text-sm text-muted">{c.desc}</small>
                <Icon name="arrow" className="absolute right-6 top-7 w-5 h-5 text-eb-50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={3} />
              </Link>
            ))}
          </div>
          <div className="mt-8 text-right">
            <Link href="/portfolio" className="inline-flex items-center gap-2 font-bold text-eb-50 hover:underline">
              납품 사례 전체 보기
              <Icon name="right" className="w-5 h-5" strokeWidth={3} />
            </Link>
          </div>
        </div>
      </section>

      <ConsultCta location="home_bottom" />
    </div>
  );
}
