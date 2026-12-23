import { TrackedLink } from "@/components/analytics/TrackedLink";
import { Icon } from "@/components/ui/Icon";
import { DISPLAY_PHONE, TEL_HREF } from "@/components/ui/Section";
import { siteConfig } from "@/lib/site";

export function ConsultCtaInline() {
  return (
    <aside className="not-prose mt-14 rounded-[24px] bg-gradient-to-br from-eb-20 to-eb-50 text-white p-7 md:p-9">
      <p className="text-xl md:text-2xl font-black tracking-[-0.02em] break-keep">분전반 제작, 편하게 상담하세요</p>
      <p className="mt-2 text-cb-90 break-keep">용도와 설치 장소를 알려주시면 맞는 사양을 함께 정리해드립니다.</p>
      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <TrackedLink href={TEL_HREF} event="cta_click" eventData={{ location: "post_bottom", target: "phone" }} className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-md bg-white text-eb-30 font-bold">
          <Icon name="phone" className="w-5 h-5" />
          {DISPLAY_PHONE}
        </TrackedLink>
        <TrackedLink href={`mailto:${siteConfig.email}`} event="cta_click" eventData={{ location: "post_bottom", target: "email" }} className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-md border border-white/40 font-bold hover:bg-white/10 break-all">
          <Icon name="mail" className="w-5 h-5" />
          {siteConfig.email}
        </TrackedLink>
      </div>
    </aside>
  );
}
