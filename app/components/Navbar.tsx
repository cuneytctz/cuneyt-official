
"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "../context/LanguageContext";

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();

  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const changeLanguage = (lang: "tr" | "ru" | "kz" | "en") => {
    setLanguage(lang);
    setIsLanguageOpen(false);
    setIsMenuOpen(false);
  };

    const links = [
    { href: "/#about", label: t.nav.about },
    { href: "/#journey", label: t.nav.journey },
    { href: "/#values", label: t.nav.values },
    { href: "/#life", label: t.nav.life },
    { href: "/#gallery", label: t.nav.gallery },
    { href: "/#articles", label: t.nav.articles },
    { href: "/blog", label: t.nav.blog },
    {
      href: "/#music",
      label: {
        tr: "Müzik",
        ru: "Музыка",
        kz: "Музыка",
        en: "Music",
      }[language],
    },
      { href: "/#media", label: {tr:"Basında Ben",ru:"СМИ",kz:"БАҚ",en:"Media"}[language] },
    { href: "/#contact", label: t.nav.contact },
  ];

  return (
    <header className="navbar">
      <Link href="/#home" className="brand"
        onClick={() => setIsMenuOpen(false)}>
        CÜNEYT <span>TANRIVERDİ</span>
      </Link>

     <nav className="navigation">
  {links
    .filter((link) => link.href !== "/#contact")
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
            <button type="button" onClick={() => changeLanguage("tr")}>
              🇹🇷 Türkçe
            </button>
            <button type="button" onClick={() => changeLanguage("ru")}>
              🇷🇺 Русский
            </button>
            <button type="button" onClick={() => changeLanguage("kz")}>
              🇰🇿 Қазақша
            </button>
            <button type="button" onClick={() => changeLanguage("en")}>
              🇬🇧 English
            </button>
          </div>
        )}
      </div>

      <Link href="/#contact" className="nav-button">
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
        <nav className="mobile-navigation" id="mobile-navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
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
