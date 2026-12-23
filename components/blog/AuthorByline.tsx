import { siteConfig } from "@/lib/site";

export function AuthorByline({ reviewedDate }: { reviewedDate?: string }) {
  const { author } = siteConfig;
  return (
    <aside className="not-prose flex flex-col md:flex-row md:items-center gap-4 my-8 p-5 md:p-6 bg-cb-95 rounded-[20px]">
      <div className="w-14 h-14 rounded-full bg-eb-50 text-white flex items-center justify-center font-black text-xl flex-shrink-0">
        {author.name.charAt(0)}
      </div>
      <div className="flex-1">
        <p className="font-bold text-ink">
          {author.name} · {author.jobTitle}
        </p>
        <p className="text-sm text-muted mt-0.5">
          국가 자격증 보유 ({author.credentials.join(" · ")}) · 자체 공장 직접 설계·제작
        </p>
        {reviewedDate && (
          <p className="text-xs text-muted mt-1">
            최종 검토:{" "}
            <time dateTime={reviewedDate}>
              {new Date(reviewedDate).toLocaleDateString("ko-KR", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          </p>
        )}
      </div>
    </aside>
  );
}
