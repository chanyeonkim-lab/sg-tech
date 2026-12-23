import Link from "next/link";
import type { ReactNode } from "react";

interface CalloutProps {
  variant?: "info" | "cta" | "warning";
  title?: string;
  children?: ReactNode;
}

const styles = {
  info: "bg-cb-95 border-l-4 border-eb-50",
  cta: "bg-gradient-to-br from-eb-20 to-eb-50 text-white",
  warning: "bg-eb-95 border-l-4 border-eb-30",
} as const;

export function Callout({ variant = "info", title, children }: CalloutProps) {
  return (
    <aside
      className={`not-prose my-8 rounded-[20px] p-6 md:p-8 ${styles[variant]}`}
    >
      {title && (
        <p
          className={`text-sm font-bold uppercase tracking-wider mb-3 ${
            variant === "cta" ? "text-cb-80" : "text-eb-50"
          }`}
        >
          {title}
        </p>
      )}
      <div className={variant === "cta" ? "text-white" : "text-ink"}>
        {children}
      </div>
    </aside>
  );
}

interface ContactCtaProps {
  phone?: string;
  email?: string;
  smartStore?: string;
  headline?: string;
  variant?: "cta" | "info";
}

export function ContactCta({
  phone = "010-4437-4540",
  email = "jaeyoung@sg-powertech.com",
  smartStore = "https://smartstore.naver.com/sg-powertech",
  headline = "지금 바로 상담하세요",
  variant = "cta",
}: ContactCtaProps) {
  const isDark = variant === "cta";
  return (
    <aside
      className={`not-prose my-10 rounded-2xl p-6 md:p-8 ${
        isDark ? "bg-gradient-to-br from-eb-20 to-eb-50" : "bg-cb-95 border-l-4 border-eb-50"
      }`}
    >
      <p
        className={`text-sm font-bold uppercase tracking-wider mb-4 ${
          isDark ? "text-cb-80" : "text-eb-50"
        }`}
      >
        {headline}
      </p>
      <ul className="space-y-2.5 text-base">
        <li>
          <a
            href={`tel:${phone.replace(/-/g, "")}`}
            className={`inline-flex items-baseline gap-3 font-medium hover:underline ${
              isDark ? "text-white hover:text-cb-90" : "text-ink"
            }`}
          >
            <span
              className={`text-xs font-bold w-14 ${
                isDark ? "text-cb-80" : "text-eb-50"
              }`}
            >
              TEL
            </span>
            <span>{phone}</span>
          </a>
        </li>
        <li>
          <a
            href={`mailto:${email}`}
            className={`inline-flex items-baseline gap-3 font-medium hover:underline break-all ${
              isDark ? "text-white hover:text-cb-90" : "text-ink"
            }`}
          >
            <span
              className={`text-xs font-bold w-14 ${
                isDark ? "text-cb-80" : "text-eb-50"
              }`}
            >
              EMAIL
            </span>
            <span>{email}</span>
          </a>
        </li>
        <li>
          <Link
            href={smartStore}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-baseline gap-3 font-medium hover:underline ${
              isDark ? "text-white hover:text-cb-90" : "text-ink"
            }`}
          >
            <span
              className={`text-xs font-bold w-14 ${
                isDark ? "text-cb-80" : "text-eb-50"
              }`}
            >
              STORE
            </span>
            <span>네이버 스마트스토어 바로가기</span>
          </Link>
        </li>
      </ul>
    </aside>
  );
}
