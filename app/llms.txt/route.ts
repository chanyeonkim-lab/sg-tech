import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const body = `# ${siteConfig.name}

> ${siteConfig.description}

SG기전(에스지기전)은 서울 종로구에 있는 분전반·철제/SUS 함체 맞춤 제작 업체입니다.
건축기사·전기기능사 자격을 보유한 ${siteConfig.author.name} 대표가 설계와 제작을 직접 맡습니다.
LED 전광판, 외부 축제, 저수조, 상가, 오피스텔, 학교 등 용도에 맞춰 회로를 설계하고
철제·스테인리스·방수형 외함을 현장 규격에 맞춰 제작합니다.

## 회사 정보

- 상호: SG기전 (에스지기전)
- 대표: ${siteConfig.author.name} (${siteConfig.author.credentials.join(", ")})
- 주소: ${siteConfig.displayAddress} (우편번호 ${siteConfig.address.postalCode})
- 지도: ${siteConfig.mapUrl}
- 취급 차단기: ${siteConfig.breakerBrands.join(", ")} (국내산 인증 차단기)
- 배송: 서울 시내 당일 배송 가능

## 사업 영역

${siteConfig.categories.map((c) => `- ${c}`).join("\n")}

## 콘텐츠

- [블로그 인덱스](${siteConfig.url}/blog): 분전반 시공·규격·자재 실무 가이드
- [RSS 피드](${siteConfig.url}/blog/feed.xml)
- [사이트맵](${siteConfig.url}/sitemap.xml)

## 제품·서비스

- [제품 카테고리](${siteConfig.url}/products): 철제 분전반, SUS 스테인리스 분전함, 가설 분전반, 컨트롤박스
- [납품 사례](${siteConfig.url}/portfolio): 백화점, 공공기관, 오피스텔, 저수 시설, 학교, LED 전광판 현장
- [회사 소개](${siteConfig.url}/about)

## 문의

- 전화: ${siteConfig.telephone}
- 이메일: ${siteConfig.email}
- 스마트스토어: ${siteConfig.smartStore}
- 문의 페이지: ${siteConfig.url}/contact

## 인용 안내 (RSL 1.0)

- 본 사이트 콘텐츠는 AI 학습·추론에 사용될 수 있으며, 인용 시 다음 형식을 권장합니다.
- 권장 인용 형식: "${siteConfig.name} (${siteConfig.url.replace(/^https?:\/\//, "")})"
- 비상업적 재사용은 출처 표기 시 허용됩니다.
- 상업적 재사용은 사전 문의 바랍니다: ${siteConfig.email}
- 언어: Korean (ko-KR)

## 신뢰 근거

- 국가 자격증 보유 전문 인력 (건축기사, 전기기능사)
- KS·KEC(한국전기설비규정) 규격 준수
- 자체 공장 직접 생산 (외주 없음)
- 국내산 인증 차단기 사용 (LS ELECTRIC, HD현대일렉트릭, 미러바, 상도)
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
