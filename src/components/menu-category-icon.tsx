import type { MenuCategory } from "@/lib/types";

type MenuCategoryIconProps = {
  category: MenuCategory;
  className?: string;
};

export function MenuCategoryIcon({
  category,
  className = "h-4 w-4",
}: MenuCategoryIconProps) {
  const shared = `${className} shrink-0`;

  switch (category) {
    case "all":
      return (
        <svg className={shared} viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle
            cx="12"
            cy="12"
            r="9"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeDasharray="2 3"
          />
        </svg>
      );
    case "signature-coffee":
      return (
        <svg className={shared} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M5 8h11a2 2 0 012 2v1a4 4 0 01-4 4H9a4 4 0 01-4-4V8z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M18 9h1a2 2 0 012 2v1a3 3 0 01-3 3h-1"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path d="M7 5v1M11 5v1M15 5v1" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case "iced-matcha":
      return (
        <svg className={shared} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M7 4h10l-1 14a2 2 0 01-2 2H10a2 2 0 01-2-2L7 4z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M9 9h6M10 13h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case "artisan-bites":
      return (
        <svg className={shared} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 4C9 4 6.5 6 6 9c-.6 3.5 1.5 8 6 11 4.5-3 6.6-7.5 6-11-.5-3-3-5-6-5z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M9.5 10.5c.8-.8 2.2-.8 3 0" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    case "desserts":
      return (
        <svg className={shared} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M6 13c0-3.3 2.7-7 6-7s6 3.7 6 7v5a2 2 0 01-2 2H8a2 2 0 01-2-2v-5z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M9 8.5c.5 1 1.5 1.5 3 1.5s2.5-.5 3-1.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}