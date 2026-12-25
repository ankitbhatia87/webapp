"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import useActiveSection from "@/app/hooks/useActiveSection";
import {
  CV_LINK_ID,
  DEVELOPER_LINKS,
  DOWNLOAD_ICON,
  HOME_PATHS,
  PHOTOGRAPHY_ITEM,
  PHOTOGRAPHY_LINKS,
  RESUME_FALLBACK_URL,
  SECTION_IDS,
  SECTIONS
} from "./data";
import { NavigationState } from "./interface";

const NO_SECTIONS: string[] = [];

/**
 * What the rail and the mobile menu show, shared so the two never disagree.
 *
 * On the home page section links are bare hashes, so they scroll in place;
 * from any other page they lead back to the home page's section. The CV link
 * points at the Blob copy once /api/resume answers, and the local PDF until then.
 */
const useNavigation = (): NavigationState => {
  const pathname = usePathname();
  const isHome = HOME_PATHS.includes(pathname);
  const isPhotography = pathname === PHOTOGRAPHY_ITEM.href;
  const sectionId = useActiveSection(isHome ? SECTION_IDS : NO_SECTIONS);
  const [resumeUrl, setResumeUrl] = useState(RESUME_FALLBACK_URL);

  useEffect(() => {
    fetch("/api/resume")
      .then((response) => response.json())
      .then((data: { url?: string }) => {
        if (data.url) setResumeUrl(data.url);
      })
      .catch(() => {
        // Keep the local PDF when Blob is unavailable.
      });
  }, []);

  const items = [
    ...SECTIONS.map((section) => ({ ...section, href: `${isHome ? "" : "/"}#${section.id}` })),
    PHOTOGRAPHY_ITEM
  ];

  const links = isPhotography
    ? PHOTOGRAPHY_LINKS
    : [...DEVELOPER_LINKS, { id: CV_LINK_ID, label: "Download CV", href: resumeUrl, icon: DOWNLOAD_ICON, external: true }];

  const activeId = isPhotography ? PHOTOGRAPHY_ITEM.id : isHome ? sectionId : null;

  return { items, links, activeId };
};

export default useNavigation;
