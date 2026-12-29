"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation, siteConfig } from "@/data/site";
import { localizedPath } from "@/i18n/config";
import { useI18n } from "@/i18n/client-context";
import { LanguageSwitcher } from "./language-switcher";

export function SiteHeader() {
  const { locale, dictionary } = useI18n();
  const pathname = usePathname();
  const labels = dictionary.navigation;
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  if (openPath !== null && openPath !== pathname) {
    setOpenPath(null);
  }
  const menuOpen = openPath === pathname;

  const localePrefix = `/${locale}`;
  const activePath = pathname.startsWith(localePrefix)
    ? pathname.slice(localePrefix.length) || "/"
    : pathname;

  const navItems = navigation
    .filter((item) => item.href !== "/")
    .map((item) => ({
      ...item,
      label: labels[item.dictionaryKey] ?? item.label,
    }));

  function isActive(href: string) {
    if (href === "/") return activePath === "/";
    return activePath === href || activePath.startsWith(`${href}/`);
  }

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPath(null);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link
          className="wordmark"
          href={localizedPath(locale)}
          aria-label={`${siteConfig.name}, ${labels.home}`}
          onClick={() => setOpenPath(null)}
        >
          <span className="wordmark-mark" aria-hidden="true">
            AT
          </span>
          <span>{siteConfig.name}</span>
        </Link>
        <button
          type="button"
          className="menu-toggle"
          ref={menuButtonRef}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          aria-label={labels.menuLabel}
          onClick={() => setOpenPath(menuOpen ? null : pathname)}
        >
          <span className="menu-toggle-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
        <nav
          id="site-nav"
          className="site-nav"
          data-open={menuOpen ? "true" : "false"}
          aria-label={labels.ariaLabel}
        >
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={localizedPath(locale, item.href)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={() => setOpenPath(null)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <LanguageSwitcher />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
