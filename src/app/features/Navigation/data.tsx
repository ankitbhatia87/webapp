import { ReactElement, ReactNode } from "react";
import { AdobeStockLogo, InstagramLogo, LinkedInLogo } from "@/app/components/Icons";
import { ThemeChoice } from "@/app/utils/theme";
import { NavItem, ThemeOption } from "./interface";

/** A 20px line icon drawn in the current text colour. Decorative. */
const lineIcon = (paths: ReactNode): ReactElement => (
  <svg
    aria-hidden
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-5"
  >
    {paths}
  </svg>
);

export const MENU_ICON = lineIcon(<path d="M4 7h16M4 12h16M4 17h16" />);
export const CLOSE_ICON = lineIcon(<path d="M6 6l12 12M18 6 6 18" />);
export const DOWNLOAD_ICON = lineIcon(<path d="M12 4v11M7 10l5 5 5-5M5 20h14" />);

/** How each theme choice is labelled and drawn in the theme toggle. */
export const THEME_OPTIONS: Record<ThemeChoice, ThemeOption> = {
  [ThemeChoice.System]: {
    label: "System",
    icon: lineIcon(<path d="M5 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8 20h8M12 16v4" />)
  },
  [ThemeChoice.Light]: {
    label: "Light",
    icon: lineIcon(
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    )
  },
  [ThemeChoice.Dark]: {
    label: "Dark",
    icon: lineIcon(<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />)
  }
};

/** The toggle steps System → Light → Dark → System. */
export const NEXT_THEME: Record<ThemeChoice, ThemeChoice> = {
  [ThemeChoice.System]: ThemeChoice.Light,
  [ThemeChoice.Light]: ThemeChoice.Dark,
  [ThemeChoice.Dark]: ThemeChoice.System
};

/** Paths that show the home page; section links on them stay on the page. */
export const HOME_PATHS = ["/", "/v1"];

/** Key of the CV link, which the mobile menu shows as a button. */
export const CV_LINK_ID = "cv";

/** Served when the Blob copy of the CV can't be found. */
export const RESUME_FALLBACK_URL = "/pdf/resume.pdf";

/** The home page's sections, in page order. Each `id` is the section's element id. */
export const SECTIONS: Omit<NavItem, "href">[] = [
  {
    id: "banner",
    label: "Home",
    icon: lineIcon(<path d="M3 10.5 12 3l9 7.5M5.5 8.5V21h4.5v-6h4v6h4.5V8.5" />)
  },
  {
    id: "purest",
    label: "PUREST",
    icon: lineIcon(
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m15.5 8.5-2 5-5 2 2-5z" />
      </>
    )
  },
  {
    id: "skills",
    label: "Skills",
    icon: lineIcon(<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />)
  },
  {
    id: "work",
    label: "Work",
    icon: lineIcon(
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
      </>
    )
  },
  {
    id: "milestones",
    label: "Journey",
    icon: lineIcon(<path d="M5 21V4M5 4h11l-2 4 2 4H5" />)
  }
];

export const SECTION_IDS = SECTIONS.map((section) => section.id);

export const PHOTOGRAPHY_ITEM: NavItem = {
  id: "photography",
  label: "Photography",
  href: "/photography",
  icon: lineIcon(
    <>
      <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
      <circle cx="12" cy="13.5" r="3.5" />
    </>
  )
};

/** Profiles linked from the developer pages. The CV link is added at runtime. */
export const DEVELOPER_LINKS: NavItem[] = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/bhatia87",
    icon: <LinkedInLogo width={18} height={18} />,
    external: true
  }
];

/** Profiles linked from the photography page. */
export const PHOTOGRAPHY_LINKS: NavItem[] = [
  {
    id: "instagram-photography",
    label: "Instagram: photography",
    href: "https://www.instagram.com/ankitbhatiaphotography",
    icon: <InstagramLogo width={18} height={18} />,
    external: true
  },
  {
    id: "instagram-stories",
    label: "Instagram: stories",
    href: "https://www.instagram.com/storiesbyankitbhatia",
    icon: <InstagramLogo width={18} height={18} />,
    external: true
  },
  {
    id: "adobe-stock",
    label: "Adobe Stock",
    href: "https://stock.adobe.com/in/contributor/210554590/Ankit",
    icon: <AdobeStockLogo width={20} height={20} />,
    external: true
  }
];
