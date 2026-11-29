import { cn } from "@qingye_lab/ui/utils";
import { useDocsLocale } from "@/lib/docs-locale";
import { SITE } from "@/lib/site";

function ArrowUpRightIcon() {
  return (
    <svg
      aria-hidden="true"
      className="qy-seal-arrow"
      fill="none"
      height="11"
      viewBox="0 0 12 12"
      width="11"
    >
      <path
        d="M3.5 8.5L8.5 3.5M4.25 3.5H8.5V7.75"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
      />
    </svg>
  );
}

/**
 * Carved vermilion name seal (落款印章) linking to yanqing.li.
 * Uses a native anchor so navigation preserves its link role and passes library control checks.
 */
export function AuthorSealLink({
  variant,
  className,
}: {
  variant: "header" | "footer";
  className?: string;
}) {
  const locale = useDocsLocale();
  const en = locale === "en";
  const ariaLabel = en
    ? "Visit Yanqing Li's personal site (yanqing.li)"
    : "访问李彦卿个人网站（yanqing.li）";

  if (variant === "header") {
    return (
      <a
        aria-label={ariaLabel}
        className={cn("qy-author-chip", className)}
        href={SITE.authorUrl}
        rel="noopener noreferrer"
        target="_blank"
      >
        <span aria-hidden="true" className="qy-seal-mark" lang="zh-CN">
          卿
        </span>
        <span className="qy-author-label">{SITE.authorDomain}</span>
        <ArrowUpRightIcon />
      </a>
    );
  }

  return (
    <a
      aria-label={ariaLabel}
      className={cn("qy-author-colophon", className)}
      href={SITE.authorUrl}
      rel="noopener noreferrer"
      target="_blank"
    >
      <span aria-hidden="true" className="qy-seal-mark" lang="zh-CN">
        卿
      </span>
      <span className="qy-author-colophon-text">
        <span className="qy-author-name">{en ? "Yanqing Li" : "李彦卿"}</span>
        <span aria-hidden="true" className="qy-author-sep">·</span>
        <span className="qy-author-domain">{SITE.authorDomain}</span>
      </span>
      <ArrowUpRightIcon />
    </a>
  );
}
