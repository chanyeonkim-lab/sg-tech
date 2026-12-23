'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Icon } from '@/components/ui/Icon'

const navItems = [
  { label: '회사소개', href: '/about' },
  { label: '제품', href: '/products' },
  { label: '기관 납품', href: '/institutional-supply' },
  { label: '납품 사례', href: '/portfolio' },
  { label: '블로그', href: '/blog' },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-cb-90">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-[76px]">
          <Link href="/" aria-label="SG기전(에스지기전) 홈으로 이동" className="flex items-center">
            <Image
              src="/logo.png"
              alt="SG기전(에스지기전)"
              width={840}
              height={412}
              priority
              className="h-8 md:h-9 w-auto"
              sizes="(max-width: 768px) 80px, 100px"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8 lg:gap-9">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[15px] font-bold transition-colors ${
                  isActive(item.href) ? 'text-eb-50' : 'text-ink hover:text-eb-50'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 h-11 px-5 rounded-md bg-eb-50 text-white font-bold text-[15px] hover:brightness-110 transition"
            >
              <Icon name="mail" className="w-5 h-5" />
              상담 문의
            </Link>
            <button
              className="md:hidden p-2 text-ink"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
              aria-expanded={isMenuOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 6l12 12M18 6 6 18" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden border-t border-cb-90 py-3 space-y-1">
            {[{ label: '홈', href: '/' }, ...navItems, { label: '상담 문의', href: '/contact' }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block px-4 py-3 text-ink hover:text-eb-50 hover:bg-cb-95 rounded-lg font-bold"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
