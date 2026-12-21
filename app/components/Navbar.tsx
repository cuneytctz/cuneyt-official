
"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";
import {
  localizedPath,
  type SiteLanguage,
} from "../lib/i18n";

export default function Navbar() {
  const { language, t } = useLanguage();

  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const home = localizedPath(language);

  const closeMenus = () => {
    setIsLanguageOpen(false);
    setIsMenuOpen(false);
  };

  const links = [
    { href: `${home}#about`, label: t.nav.about },
    { href: `${home}#journey`, label: t.nav.journey },
    { href: `${home}#values`, label: t.nav.values },
    { href: `${home}#life`, label: t.nav.life },
    { href: `${home}#gallery`, label: t.nav.gallery },
    { href: `${home}#articles`, label: t.nav.articles },
    { href: localizedPath(language, "/blog"), label: t.nav.blog },
    {
      href: `${home}#music`,
      label: {
        tr: "Müzik",
        ru: "Музыка",
        kz: "Музыка",
        en: "Music",
      }[language],
    },
    {
      href: `${home}#media`,
      label: {
        tr: "Basında Ben",
        ru: "СМИ",
        kz: "БАҚ",
        en: "Media",
      }[language],
    },
    { href: `${home}#contact`, label: t.nav.contact },
  ];

  const changeLanguage = (lang: SiteLanguage) => {
    window.localStorage.setItem("site-language", lang);
    closeMenus();
    window.location.href = localizedPath(lang);
  };

  return (
    <header className="navbar">
      <Link
        href={`${home}#home`}
        className="brand"
        onClick={closeMenus}
      >
        CÜNEYT <span>TANRIVERDİ</span>
      </Link>

      <nav className="navigation">
        {links
          .filter((link) => link.href !== `${home}#contact`)
          .map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
      </nav>

      <div className="language-switcher">
        <button
          type="button"
          onClick={() => {
            setIsLanguageOpen(!isLanguageOpen);
            setIsMenuOpen(false);
          }}
          aria-expanded={isLanguageOpen}
          aria-label="Language"
        >
          🌐 {language.toUpperCase()} ▾
        </button>

        {isLanguageOpen && (
          <div className="language-menu">
            <button
              type="button"
              onClick={() => changeLanguage("tr")}
            >
              🇹🇷 Türkçe
            </button>

            <button
              type="button"
              onClick={() => changeLanguage("ru")}
            >
              🇷🇺 Русский
            </button>

            <button
              type="button"
              onClick={() => changeLanguage("kz")}
            >
              🇰🇿 Қазақша
            </button>

            <button
              type="button"
              onClick={() => changeLanguage("en")}
            >
              🇬🇧 English
            </button>
          </div>
        )}
      </div>

      <Link
        href={`${home}#contact`}
        className="nav-button"
      >
        {t.nav.contact}
      </Link>

      <button
        type="button"
        className="mobile-menu-toggle"
        aria-label="Menu"
        aria-expanded={isMenuOpen}
        aria-controls="mobile-navigation"
        onClick={() => {
          setIsMenuOpen(!isMenuOpen);
          setIsLanguageOpen(false);
        }}
      >
        {isMenuOpen ? "✕" : "☰"}
      </button>

      {isMenuOpen && (
        <nav
          className="mobile-navigation"
          id="mobile-navigation"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenus}
            >
              {link.label}
              <span aria-hidden="true">›</span>
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
