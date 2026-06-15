import type { NotionLink } from "../lib/notion";
import { tagStyles } from "../lib/colors";

interface LinkCardProps {
  link: NotionLink;
}

function getDomain(url: string): string {
  try {
    return new URL(url).hostname.replace("www.", "");
  } catch {
    return "";
  }
}

function getFaviconUrl(url: string): string {
  try {
    const domain = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
  } catch {
    return "";
  }
}

export default function LinkCard({ link }: LinkCardProps) {
  const domain = getDomain(link.url);

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 hover:border-gray-300"
    >
      <div className="flex items-start gap-3">
        {/* Favicon */}
        <div className="shrink-0">
          <img
            src={getFaviconUrl(link.url)}
            alt=""
            width={32}
            height={32}
            className="rounded-md"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23999'><path d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z'/></svg>";
            }}
          />
        </div>

        {/* Content */}
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors truncate">
            {link.title}
          </h3>
          <p className="mt-0.5 text-xs text-gray-400 truncate">{domain}</p>

          {/* Tags */}
          {link.tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {link.tags.map((tag) => (
                <span
                  key={tag.name}
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${tagStyles(
                    tag.color
                  )}`}
                >
                  {tag.name}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* External link icon */}
        <svg
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-300 group-hover:text-gray-400 transition-colors"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
          />
        </svg>
      </div>
    </a>
  );
}
