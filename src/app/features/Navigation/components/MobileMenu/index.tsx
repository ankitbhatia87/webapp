"use client";

import { FC, ReactElement, useEffect, useRef } from "react";
import Link from "next/link";
import ButtonLink from "@/app/components/ButtonLink";
import useMediaQuery from "@/app/hooks/useMediaQuery";
import { CLOSE_ICON, CV_LINK_ID, MENU_ICON, PHOTOGRAPHY_ITEM } from "../../data";
import { MobileMenuProps } from "./interface";

/** Shared by the dialog and the CSS that stops the page scrolling behind it. */
const MENU_ID = "mobile-menu";
const DESKTOP_QUERY = "(min-width: 1024px)";

const ROUND_BUTTON =
  "flex items-center justify-center rounded-full bg-white text-slate-700 shadow-md ring-1 ring-slate-200 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700";
const FOCUS_RING = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-700";

/**
 * Navigation below lg: a round menu button floating top right opens a
 * full-screen menu that slides in from the left.
 *
 * The menu is a native modal `<dialog>`, so the browser traps focus inside
 * it, closes it on Escape and returns focus to the menu button. Picking an
 * item closes it before the page scrolls to the section. If the window grows
 * to desktop width while it's open it closes, because the rail takes over.
 */
const MobileMenu: FC<MobileMenuProps> = ({ items, links, activeId }: MobileMenuProps): ReactElement => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const close = () => dialogRef.current?.close();
  const profiles = links.filter((link) => link.id !== CV_LINK_ID);
  const cv = links.find((link) => link.id === CV_LINK_ID);

  useEffect(() => {
    if (isDesktop) dialogRef.current?.close();
  }, [isDesktop]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-haspopup="dialog"
        aria-controls={MENU_ID}
        className={`fixed right-4 top-4 z-50 size-12 ${ROUND_BUTTON}`}
      >
        {MENU_ICON}
        <span className="sr-only">Open menu</span>
      </button>

      <dialog
        id={MENU_ID}
        ref={dialogRef}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none border-0 bg-white p-0 text-slate-900 transition-[translate] duration-300 open:flex open:flex-col starting:open:-translate-x-full motion-reduce:transition-none"
      >
        <div className="flex items-center justify-between px-6 py-4">
          <p className="font-display text-2xl font-semibold">Menu</p>
          <button type="button" onClick={close} className={`size-12 ${ROUND_BUTTON}`}>
            {CLOSE_ICON}
            <span className="sr-only">Close menu</span>
          </button>
        </div>

        <nav aria-label="Main" className="flex-1 overflow-y-auto px-4">
          <ul className="flex flex-col gap-1">
            {items.map((item) => {
              const active = item.id === activeId;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={active ? (item.id === PHOTOGRAPHY_ITEM.id ? "page" : "location") : undefined}
                    className={`flex items-center gap-4 rounded-2xl px-2 py-2 text-lg transition-colors hover:bg-slate-50 ${FOCUS_RING}`}
                  >
                    <span
                      aria-hidden
                      className={`flex size-11 items-center justify-center rounded-full ${active ? "bg-orange-400 text-slate-950" : "bg-slate-100 text-slate-600"}`}
                    >
                      {item.icon}
                    </span>
                    <span className={active ? "font-medium text-slate-900" : "text-slate-600"}>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-5">
          <ul aria-label="Profiles" className="flex gap-3">
            {profiles.map((link) => (
              <li key={link.id}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={`size-11 ${ROUND_BUTTON}`}>
                  <span aria-hidden>{link.icon}</span>
                  <span className="sr-only">
                    {link.label} (opens in a new tab)
                  </span>
                </a>
              </li>
            ))}
          </ul>
          {cv && (
            <ButtonLink href={cv.href} external className="ml-auto">
              {cv.label}
            </ButtonLink>
          )}
        </div>
      </dialog>
    </div>
  );
};

export default MobileMenu;
