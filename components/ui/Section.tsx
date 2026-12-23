import type { ReactNode } from "react";
import { TrackedLink } from "@/components/analytics/TrackedLink";
import { Icon } from "@/components/ui/Icon";
import { siteConfig } from "@/lib/site";

export const DISPLAY_PHONE = "010-4437-4540";
export const TEL_HREF = `tel:${DISPLAY_PHONE.replace(/-/g, "")}`;

export function Kicker({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`block text-xs md:text-[13px] font-bold tracking-[0.12em] uppercase ${
        light ? "text-cb-80" : "text-eb-50"
      }`}
    >
      {children}
    </span>
  );
}

export function SectionHeading({
  kicker,
  title,
  description,
  light = false,
  className = "",
}: {
  kicker?: string;
  title: ReactNode;
  description?: ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={`mb-10 md:mb-12 ${className}`}>
      {kicker && <Kicker light={light}>{kicker}</Kicker>}
      <h2
        className={`mt-3 text-3xl md:text-[44px] font-black leading-tight tracking-[-0.02em] break-keep ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base md:text-lg leading-relaxed max-w-3xl break-keep ${
            light ? "text-cb-90" : "text-muted"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export function IconTile({ name, className = "" }: { name: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-eb-95 text-eb-50 ${className}`}
    >
      <Icon name={name} className="w-6 h-6" />
    </span>
  );
}

export function BtnPrimary({
  href,
  children,
  location,
  icon = "mail",
  className = "",
}: {
  href: string;
  children: ReactNode;
  location: string;
  icon?: string;
  className?: string;
}) {
  return (
    <TrackedLink
      href={href}
      event="cta_click"
      eventData={{ location, target: href.startsWith("mailto:") ? "email" : href }}
      className={`inline-flex items-center justify-center gap-2.5 h-14 px-7 rounded-md bg-eb-50 text-white font-bold text-base hover:brightness-110 transition ${className}`}
    >
      <Icon name={icon} className="w-5 h-5" />
      {children}
    </TrackedLink>
  );
}

export function BtnSecondary({
  href,
  children,
  location,
  icon = "phone",
  className = "",
}: {
  href: string;
  children: ReactNode;
  location: string;
  icon?: string;
  className?: string;
}) {
  return (
    <TrackedLink
      href={href}
      event="cta_click"
      eventData={{ location, target: href.startsWith("tel:") ? "phone" : href }}
      className={`inline-flex items-center justify-center gap-2.5 h-14 px-7 rounded-md border-2 border-eb-50 text-ink bg-white font-bold text-base hover:bg-eb-95 transition ${className}`}
    >
      <Icon name={icon} className="w-5 h-5" />
      {children}
    </TrackedLink>
  );
}

export function ConsultCta({
  title = "분전반 제작, 편하게 상담하세요",
  description = (
    <>
      용도와 설치 장소를 알려주시면 맞는 사양을 함께 정리해드립니다.
      <br className="hidden md:block" />
      급하게 필요하시면 전화주세요. 서울 시내는 당일 배송이 가능합니다.
    </>
  ),
  location = "consult_cta",
}: {
  title?: ReactNode;
  description?: ReactNode;
  location?: string;
}) {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="rounded-[28px] bg-gradient-to-br from-eb-20 to-eb-50 text-white px-7 py-10 md:px-16 md:py-14 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 lg:gap-12 items-center">
          <div>
            <h2 className="text-2xl md:text-[38px] font-black tracking-[-0.02em] leading-tight break-keep">
              {title}
            </h2>
            <p className="mt-4 text-base md:text-lg text-cb-90 leading-relaxed break-keep">
              {description}
            </p>
          </div>
          <div className="grid gap-3">
            <TrackedLink
              href={TEL_HREF}
              event="cta_click"
              eventData={{ location, target: "phone" }}
              className="flex items-center gap-4 rounded-2xl bg-white/10 border border-white/20 px-5 py-4 hover:bg-white/20 transition"
            >
              <span className="inline-flex w-12 h-12 items-center justify-center rounded-xl bg-white text-eb-30">
                <Icon name="phone" className="w-6 h-6" />
              </span>
              <span>
                <small className="block text-sm text-cb-80">전화</small>
                <b className="text-xl md:text-[22px] whitespace-nowrap">{DISPLAY_PHONE}</b>
              </span>
            </TrackedLink>
            <TrackedLink
              href={`mailto:${siteConfig.email}`}
              event="cta_click"
              eventData={{ location, target: "email" }}
              className="flex items-center gap-4 rounded-2xl bg-white/10 border border-white/20 px-5 py-4 hover:bg-white/20 transition"
            >
              <span className="inline-flex w-12 h-12 items-center justify-center rounded-xl bg-white text-eb-30">
                <Icon name="mail" className="w-6 h-6" />
              </span>
              <span className="min-w-0">
                <small className="block text-sm text-cb-80">이메일</small>
                <b className="text-lg md:text-[22px] break-all">{siteConfig.email}</b>
              </span>
            </TrackedLink>
          </div>
        </div>
      </div>
    </section>
  );
}
