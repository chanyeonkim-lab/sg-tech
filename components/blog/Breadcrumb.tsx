import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, type BreadcrumbItem } from "@/components/seo/schemas";

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema(items)} />
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-2">
          {items.map((item, index) => (
            <li key={item.url} className="flex items-center gap-2">
              {index < items.length - 1 ? (
                <>
                  <Link
                    href={item.url}
                    className="hover:text-eb-50 transition"
                  >
                    {item.name}
                  </Link>
                  <span aria-hidden className="text-cb-80">/</span>
                </>
              ) : (
                <span aria-current="page" className="text-ink font-bold">
                  {item.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
