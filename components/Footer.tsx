import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site";
import { Icon } from "@/components/ui/Icon";

const displayPhone = "010-4437-4540";

const navLinks = [
  { label: "홈", href: "/" },
  { label: "회사소개", href: "/about" },
  { label: "제품", href: "/products" },
  { label: "기관 납품", href: "/institutional-supply" },
  { label: "납품 사례", href: "/portfolio" },
  { label: "블로그", href: "/blog" },
  { label: "상담 문의", href: "/contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-eb-15 text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <span className="inline-flex bg-white rounded-md px-3 py-2">
              <Image src="/logo.png" alt="SG기전(에스지기전)" width={840} height={412} className="h-8 w-auto" sizes="90px" />
            </span>
            <p className="mt-4 text-sm text-cb-90 leading-relaxed">
              분전반 · 분전함 · 컨트롤박스
              <br />
              목적 맞춤 설계 · 현장 맞춤 제작
            </p>
            <ul className="mt-4 space-y-1 text-xs text-cb-80">
              {siteConfig.categories.map((c) => (
                <li key={c}>· {c}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-cb-68 font-bold text-xs uppercase tracking-[0.12em] mb-4">연락처</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={`tel:${displayPhone.replace(/-/g, "")}`} className="inline-flex items-center gap-3 hover:text-cb-68 transition">
                  <Icon name="phone" className="w-5 h-5 text-cb-80" />
                  <span className="font-bold whitespace-nowrap">{displayPhone}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-3 hover:text-cb-68 transition break-all">
                  <Icon name="mail" className="w-5 h-5 text-cb-80" />
                  <span className="font-bold">{siteConfig.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-cb-90">
                <Icon name="pin" className="w-5 h-5 text-cb-80" />
                <span>
                  {siteConfig.displayAddress}
                  <br />
                  서울 시내 당일 배송 가능
                  <br />
                  <a href={siteConfig.mapUrl} target="_blank" rel="noopener noreferrer" className="text-cb-68 hover:underline font-bold">
                    구글 지도에서 보기
                  </a>
                </span>
              </li>
            </ul>
            <p className="mt-4 text-xs text-cb-80">평일 09:00–18:00</p>
          </div>

          <div>
            <h3 className="text-cb-68 font-bold text-xs uppercase tracking-[0.12em] mb-4">바로가기</h3>
            <ul className="space-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-cb-90 hover:text-white transition">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-cb-68 font-bold text-xs uppercase tracking-[0.12em] mb-4">판매 · 미디어</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={siteConfig.smartStore} target="_blank" rel="noopener noreferrer" className="text-cb-90 hover:text-white transition">
                  네이버 스마트스토어
                </a>
              </li>
              <li>
                <a href={siteConfig.naverBlog} target="_blank" rel="noopener noreferrer" className="text-cb-90 hover:text-white transition">
                  네이버 블로그
                </a>
              </li>
              <li>
                <Link href="/blog/feed.xml" className="text-cb-90 hover:text-white transition">
                  RSS 피드
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-cb-80">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <a href={`tel:${displayPhone.replace(/-/g, "")}`} className="text-cb-68 hover:underline font-bold whitespace-nowrap">
            상담 문의 {displayPhone}
          </a>
        </div>
      </div>
    </footer>
  );
}
