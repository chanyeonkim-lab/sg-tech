import type { ReactNode } from "react";
import { Breadcrumb } from "@/components/blog/Breadcrumb";
import type { BreadcrumbItem } from "@/components/seo/schemas";
import { Kicker } from "@/components/ui/Section";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  kicker?: string;
  breadcrumb: BreadcrumbItem[];
  children?: ReactNode;
}

const GRID = [
  "bg-eb-50", "bg-cb-68", "bg-cb-90", "", "bg-cb-80",
  "bg-cb-90", "", "bg-eb-50", "bg-cb-68", "bg-eb-95",
  "", "bg-cb-80", "bg-eb-30", "bg-cb-90", "bg-cb-68",
];

export function PageHero({ title, subtitle, kicker, breadcrumb, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white to-cb-95 border-b border-cb-90">
      <div
        aria-hidden
        className="hidden lg:grid absolute right-[max(2rem,calc((100vw-80rem)/2+2rem))] top-1/2 -translate-y-1/2 grid-cols-5 gap-2.5 opacity-90"
      >
        {GRID.map((c, i) => (
          <span key={i} className={`w-11 h-11 rounded-lg ${c}`} />
        ))}
      </div>
      <div className="relative max-w-7xl mx-auto px-6 md:px-8 pt-10 pb-14 md:pt-14 md:pb-20">
        <Breadcrumb items={breadcrumb} />
        <div className="mt-8 lg:max-w-[62%]">
          {kicker && <Kicker>{kicker}</Kicker>}
          <h1 className="mt-3 text-4xl md:text-[56px] font-black text-ink leading-[1.12] tracking-[-0.03em] break-keep">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-base md:text-lg text-muted leading-relaxed max-w-3xl break-keep">
              {subtitle}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
