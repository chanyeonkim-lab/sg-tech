import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { aboutPageSchema, breadcrumbSchema } from "@/components/seo/schemas";
import { siteConfig } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";
import { ConsultCta, SectionHeading } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "회사소개",
  description:
    "에스지기전(SG기전) - 대형 LED 전광판·쇼핑몰 매장·야외 팝업스토어·대학교 등 기관·대형 상가 건물·수조 펌프 제어반, 소방자재 보관함·초대형 박스까지 다목적 분전반·철제/SUS 박스 맞춤 제작. 국가 자격증 보유 전문 인력, KS·KEC 규격 준수.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "회사소개 | SG기전",
    description:
      "다목적 분전반·철제/SUS 박스 맞춤 제작 경력. LED 전광판·쇼핑몰·팝업스토어·기관·상가·수조 펌프·소방자재 보관함·초대형 박스 납품.",
    url: `${siteConfig.url}/about`,
  },
};

const areaIcons = ["screen", "store", "tent", "school", "bldg", "pump", "fire", "box"];
const highlightIcons = ["badge", "shield", "layers", "doc", "user", "cog"];

const experienceAreas = [
  { title: "대형 LED 전광판", body: "고전력 LED 스크린 전용 분전반·컨트롤 판넬 납품" },
  { title: "쇼핑몰 · 매장", body: "매장별 부하 배분 세대분전반, 매장 인테리어 맞춤 사이즈" },
  { title: "야외 팝업스토어", body: "이동식 · 방수(IP) 등급 대응 팝업 전력 판넬" },
  { title: "대학교 · 기관", body: "경기대학교 등 기관 시방서·KEC 규격 대응 납품" },
  { title: "대형 상가 · 오피스텔", body: "지하 기계실·세대분전반·계량기함 통합 납품" },
  { title: "수조 펌프 제어반", body: "2-Pump 교대 구동, EOCR·F/S 결선 SUS304 스텐함" },
  { title: "소방자재 보관함", body: "소방 관련 자재 안전 보관용 맞춤 철제/SUS 박스" },
  { title: "초대형 박스", body: "규격 외 대형 사이즈 철제/SUS 박스 자체 공장 가공" },
];

const highlights = [
  {
    title: "100% KS 정품 자재 적용",
    body: "LS일렉트릭 등 100% KS 인증 정품 차단기와 정규격 동(구리) 부스바만을 사용하여 발열 및 차단기 오작동을 근본적으로 차단합니다.",
  },
  {
    title: "검사 대비 완벽 세팅",
    body: "전기안전공사 정기검사 지적 1순위인 투명 난연 아크릴 보호판(차폐판)을 기본 포함하여 재검사 리스크 없이 한 번에 통과를 지원합니다.",
  },
  {
    title: "벽체 파손 없는 1:1 맞춤 속체 교체",
    body: "기존 외함 구조는 그대로 유지한 채 내부 속판(속체)만 1:1로 맞춤 제작·교체하여 공사 비용과 시간을 최대 80% 절감해 드립니다.",
  },
  {
    title: "도면 없이도 빠른 견적",
    body: "현장 사진 + 가로/세로/깊이 치수만 문자로 전송해 주시면 CAD 설계 및 상세 견적을 신속하게 안내해 드립니다.",
  },
  {
    title: "국가 자격증 보유 전문 인력",
    body: "건축기사·전기기능사 자격을 보유한 인력이 도면 검토부터 제작·검수까지 직접 담당합니다.",
  },
  {
    title: "자체 공장 직접 생산 · KS·KEC 규격 준수",
    body: "외주 없이 자체 공장에서 직접 생산하며, 한국산업표준(KS)과 한국전기설비규정(KEC)에 부합하는 재료·부품·시공 절차를 유지합니다.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <JsonLd
        data={[
          aboutPageSchema(),
          breadcrumbSchema([
            { name: "홈", url: "/" },
            { name: "회사소개", url: "/about" },
          ]),
        ]}
      />
      <PageHero
        kicker="About SG기전"
        title="분전반 전문 제조업체, SG기전(에스지기전)"
        subtitle="철제 분전반, SUS 스테인리스 분전함, 가설 분전반, 컨트롤박스를 자체 공장에서 직접 맞춤 제작합니다."
        breadcrumb={[
          { name: "홈", url: "/" },
          { name: "회사소개", url: "/about" },
        ]}
      />

      <section className="max-w-7xl mx-auto px-6 md:px-8 py-20 md:py-24">
        <SectionHeading kicker="Strengths" title="SG기전이 지키는 제작 기준" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {highlights.map((h, i) => (
            <div key={h.title} className="flex gap-5 p-7 rounded-[20px] bg-white border-[1.5px] border-cb-90 hover:border-eb-50 hover:shadow-container transition">
              <span className="inline-flex flex-none w-14 h-14 rounded-2xl bg-eb-95 text-eb-50 items-center justify-center">
                <Icon name={highlightIcons[i] ?? "check"} className="w-7 h-7" />
              </span>
              <div>
                <span className="text-xs font-black tracking-[0.12em] text-eb-50">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-1 text-xl font-bold text-ink mb-2 break-keep">{h.title}</h3>
                <p className="text-muted leading-relaxed break-keep">{h.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-cb-95">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-20 md:py-24">
          <SectionHeading
            kicker="Experience"
            title="다양한 산업·환경에서 검증된 납품 경력"
            description="단순 분전반 제작을 넘어, 산업별 특수 요구조건을 반영한 다목적 분전반과 철제/SUS 박스 납품 경험을 축적해 왔습니다."
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {experienceAreas.map((a, i) => (
              <div key={a.title} className="bg-white rounded-[20px] p-5 md:p-6 shadow-[0_8px_24px_rgba(6,106,254,0.10)]">
                <span className="inline-flex w-11 h-11 rounded-xl bg-eb-95 text-eb-50 items-center justify-center mb-4">
                  <Icon name={areaIcons[i] ?? "panel"} className="w-6 h-6" />
                </span>
                <p className="font-bold text-ink mb-1 break-keep">{a.title}</p>
                <p className="text-sm text-muted break-keep leading-relaxed">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-8 pt-20 md:pt-24">
        <div className="rounded-[28px] bg-eb-15 px-7 py-10 md:px-14 md:py-14">
          <SectionHeading kicker="Business" title="사업 영역" light className="!mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {siteConfig.categories.map((c, i) => (
              <div key={c} className="flex items-center gap-3 rounded-2xl bg-white/10 px-5 py-5 text-white font-bold break-keep">
                <Icon name={["panel", "ruler", "crane", "box"][i] ?? "panel"} className="w-7 h-7 text-cb-68" />
                {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      <ConsultCta location="about_bottom" />
    </div>
  );
}
