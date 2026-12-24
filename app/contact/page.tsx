import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { contactPageSchema } from "@/components/seo/schemas";
import { siteConfig } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";


export const metadata: Metadata = {
  title: "문의",
  description:
    "SG기전 견적·기술 문의. 전화 010-4437-4540, 이메일 jaeyoung@sg-powertech.com, 스마트스토어 즉시 구매.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "문의 | SG기전",
    description:
      "맞춤 견적, 도면 검토, 기술 문의. 24시간 안에 답변드립니다.",
    url: `${siteConfig.url}/contact`,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "SG기전 맞춤 분전반 제작" }],
  },
};

const displayPhone = "010-4437-4540";

const channels = [
  {
    label: "전화",
    value: displayPhone,
    href: `tel:${displayPhone.replace(/-/g, "")}`,
    note: "평일 09:00–18:00 · 견적 문의는 즉시 답변",
    icon: "phone",
    accent: "bg-eb-50 text-white",
  },
  {
    label: "이메일",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    note: "도면·사양서 첨부 가능 · 24시간 내 회신",
    icon: "mail",
    accent: "bg-eb-15 text-white",
  },
  {
    label: "스마트스토어",
    value: "smartstore.naver.com/sg-powertech",
    href: siteConfig.smartStore,
    note: "표준 사양 즉시 구매",
    icon: "cart",
    accent: "bg-eb-95 text-eb-50",
    external: true,
  },
  {
    label: "주소",
    value: siteConfig.displayAddress,
    href: "https://map.naver.com/p/search/" + encodeURIComponent("서울 종로구 종로31길 26-8"),
    note: "서울 시내 당일 배송 가능",
    icon: "pin",
    accent: "bg-cb-95 text-eb-50",
    external: true,
  },
];

export default function ContactPage() {
  return (
    <div>
      <JsonLd data={contactPageSchema()} />
      <PageHero
        kicker="Contact"
        title="분전반 제작, 편하게 상담하세요"
        subtitle="용도와 설치 장소를 알려주시면 맞는 사양을 함께 정리해드립니다. 급하게 필요하시면 전화주세요. 서울 시내는 당일 배송이 가능합니다."
        breadcrumb={[
          { name: "홈", url: "/" },
          { name: "문의", url: "/contact" },
        ]}
      />

      <section className="max-w-4xl mx-auto px-6 md:px-8 py-16">
        <div className="grid grid-cols-1 gap-4">
          {channels.map((c) => (
            <a
              key={c.label}
              href={c.href}
              {...(c.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="group flex flex-col md:flex-row md:items-center gap-5 p-6 md:p-7 rounded-[20px] bg-white border-[1.5px] border-cb-90 hover:border-eb-50 hover:shadow-container transition"
            >
              <div
                className={`inline-flex items-center justify-center gap-2 w-28 h-16 rounded-2xl font-bold ${c.accent}`}
              >
                <Icon name={c.icon} className="w-5 h-5" />
                {c.label}
              </div>
              <div className="flex-1">
                <p className="text-xl font-bold text-ink group-hover:text-eb-50 transition break-words">
                  {c.value}
                </p>
                <p className="text-sm text-muted mt-1">{c.note}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="bg-cb-95">
        <div className="max-w-4xl mx-auto px-6 md:px-8 py-12">
          <h2 className="text-2xl md:text-3xl font-black text-ink mb-6">사업 영역</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {siteConfig.categories.map((c) => (
              <li
                key={c}
                className="flex items-center gap-3 bg-white rounded-2xl px-5 py-4 text-ink font-bold"
              >
                <Icon name="panel" className="w-6 h-6 text-eb-50" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
