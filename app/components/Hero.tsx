"use client";

import JourneyMap from "./JourneyMap";
import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="hero" id="home">
      <div className="hero-light hero-light-one" />
      <div className="hero-light hero-light-two" />

      <div className="hero-copy">
        <p className="hero-label">{t.hero.label}</p>

        <h1 className="hero-subtitle">{t.hero.subtitle}</h1>

        <p className="hero-description">{t.hero.description}</p>

        <div className="hero-actions">
          <a href="#about" className="primary-button">
            {t.hero.primaryButton}
          </a>

          <a href="#journey" className="secondary-button">
            {t.hero.secondaryButton}
          </a>
        </div>

        <JourneyMap />

        <div className="hero-details">
          <div>
            <strong>1978</strong>
            <span>{t.hero.birthplace}</span>
          </div>

          <div>
            <strong>2003</strong>
            <span>{t.hero.almaty}</span>
          </div>

          <div>
            <strong>20+</strong>
            <span>{t.hero.experience}</span>
          </div>
        </div>
      </div>

      <div
        className="hero-photo"
        style={{
          width: "100%",
          maxWidth: "720px",
          alignSelf: "center",
          justifySelf: "center",
        }}
      >
        <div
          className="photo-frame"
          style={{
            position: "relative",
            width: "100%",
            height: "auto",
            minHeight: "0",
            maxHeight: "none",
            aspectRatio: "16 / 9",
            overflow: "hidden",
            borderRadius: "24px",
          }}
        >
          <Image
            src="/images/profile-new.jpeg"
            alt="Cüneyt Tanrıverdi"
            fill
            priority
            sizes="(max-width: 900px) 90vw, 45vw"
            className="profile-image"
            style={{
              objectFit: "contain",
              objectPosition: "center",
            }}
          />

          <div
            className="photo-overlay"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.65), transparent 35%)",
            }}
          />

          <div className="photo-caption">
            <strong>Cüneyt Tanrıverdi</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
