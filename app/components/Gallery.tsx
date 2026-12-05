"use client";

import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import { useLanguage } from "../context/LanguageContext";

export default function Gallery() {
  const { t, language } = useLanguage();

  const [photos, setPhotos] = useState<string[]>([]);
  const [active, setActive] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const sliderRef = useRef<HTMLDivElement>(null);

  const labels = {
    tr: {
      hint: "Fotoğrafları kaydırın veya büyütmek için tıklayın.",
      count: "Fotoğraf",
      pause: "Duraklat",
      play: "Devam et",
      prev: "Önceki",
      next: "Sonraki",
      close: "Kapat",
    },
    ru: {
      hint: "Листайте фотографии или нажмите для увеличения.",
      count: "Фото",
      pause: "Пауза",
      play: "Продолжить",
      prev: "Назад",
      next: "Далее",
      close: "Закрыть",
    },
    kz: {
      hint: "Суреттерді сырғытыңыз немесе үлкейту үшін басыңыз.",
      count: "Сурет",
      pause: "Кідірту",
      play: "Жалғастыру",
      prev: "Алдыңғы",
      next: "Келесі",
      close: "Жабу",
    },
    en: {
      hint: "Swipe through photos or click to enlarge.",
      count: "Photos",
      pause: "Pause",
      play: "Resume",
      prev: "Previous",
      next: "Next",
      close: "Close",
    },
  };

  const text = labels[language] || labels.tr;

  useEffect(() => {
    fetch("/api/gallery")
      .then((res) => {
        if (!res.ok) throw new Error("Gallery error");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) setPhotos(data);
      })
      .catch(console.error);
  }, []);

  function moveSlider(direction: number) {
    const slider = sliderRef.current;
    if (!slider) return;

    const card = slider.firstElementChild as HTMLElement | null;
    if (!card) return;

    const gap = parseFloat(getComputedStyle(slider).columnGap) || 14;
    const distance = card.offsetWidth + gap;
    const maxScroll = slider.scrollWidth - slider.clientWidth;

    if (maxScroll <= 0) return;

    if (direction > 0 && slider.scrollLeft >= maxScroll - 5) {
      slider.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction < 0 && slider.scrollLeft <= 5) {
      slider.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      slider.scrollBy({
        left: direction * distance,
        behavior: "smooth",
      });
    }
  }

  useEffect(() => {
    if (paused || hovered || active !== null || photos.length < 2)
      return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    const timer = window.setInterval(() => {
      moveSlider(1);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [paused, hovered, active, photos.length]);

  useEffect(() => {
    if (active === null || !photos.length) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);

      if (e.key === "ArrowRight")
        setActive((i) =>
          i === null ? null : (i + 1) % photos.length
        );

      if (e.key === "ArrowLeft")
        setActive((i) =>
          i === null ? null : (i - 1 + photos.length) % photos.length
        );
    };

    window.addEventListener("keydown", handleKey);

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previous;
    };
  }, [active, photos.length]);

  return (
    <section className="life-gallery" id="gallery">
      <div className="life-gallery-heading">
        <div>
          <p className="section-label">{t.gallery.label}</p>
          <h2>{t.gallery.title}</h2>
        </div>
        <p>{t.gallery.description}</p>
      </div>

      <div
        className="slider-wrapper"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <button
          type="button"
          className="slider-arrow slider-left"
          onClick={() => moveSlider(-1)}
          aria-label={text.prev}
        >
          ‹
        </button>

        <div className="photo-slider" ref={sliderRef}>
          {photos.map((photo, index) => (
            <button
              type="button"
              className="slide-card"
              key={photo}
              onClick={() => setActive(index)}
            >
              <Image
                src={photo}
                alt={`${text.count} ${index + 1}`}
                fill
                sizes="(max-width: 780px) 50vw, 25vw"
               style={{ objectFit: "contain", objectPosition: "center" }}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          className="slider-arrow slider-right"
          onClick={() => moveSlider(1)}
          aria-label={text.next}
        >
          ›
        </button>
      </div>

      <div className="slider-info">
        <span>{photos.length} {text.count}</span>

        <button
          type="button"
          className="pause-button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? text.play : text.pause}
        >
          {paused ? "▶" : "Ⅱ"} {paused ? text.play : text.pause}
        </button>
      </div>

      <p className="gallery-hint">{text.hint}</p>

      {active !== null && photos[active] && (
        <div
          className="photo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={text.count}
          onClick={() => setActive(null)}
        >
          <button
            className="photo-close"
            aria-label={text.close}
            onClick={() => setActive(null)}
          >
            ×
          </button>

          <button
            className="photo-prev"
            aria-label={text.prev}
            onClick={(e) => {
              e.stopPropagation();
              setActive(
                (active - 1 + photos.length) % photos.length
              );
            }}
          >
            ‹
          </button>

          <div
            className="photo-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={photos[active]}
              alt={`${text.count} ${active + 1}`}
              fill
              sizes="100vw"
              style={{ objectFit: "contain" }}
            />
          </div>

          <button
            className="photo-next"
            aria-label={text.next}
            onClick={(e) => {
              e.stopPropagation();
              setActive((active + 1) % photos.length);
            }}
          >
            ›
          </button>

          <div className="photo-counter">
            {active + 1} / {photos.length}
          </div>
        </div>
      )}

      <style jsx>{`
        #gallery {
          scroll-margin-top: 110px;
        }

        .slider-wrapper {
          position: relative;
          margin-top: 35px;
          padding: 0 48px;
        }

        .photo-slider {
          display: flex;
          gap: 14px;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          scrollbar-width: none;
          overscroll-behavior-x: contain;
        }

        .photo-slider::-webkit-scrollbar {
          display: none;
        }

        .slide-card {
          position: relative;
          flex: 0 0 calc((100% - 42px) / 4);
          height: 240px;
          padding: 0;
          border: none;
          border-radius: 14px;
          overflow: hidden;
          background: #172033;
          cursor: zoom-in;
          scroll-snap-align: start;
          transition: opacity 0.25s ease;
        }

        .slide-card:hover {
          opacity: 0.85;
        }

        .slider-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 38px;
          height: 38px;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 50%;
          background: #172033;
          color: white;
          font-size: 30px;
          display: grid;
          place-items: center;
          cursor: pointer;
          z-index: 2;
        }

        .slider-arrow:hover {
          background: #e63946;
        }

        .slider-left {
          left: 0;
        }

        .slider-right {
          right: 0;
        }

        .slider-info {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 24px;
          margin-top: 22px;
          color: #a0aec0;
          font-size: 14px;
        }

        .pause-button {
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 20px;
          padding: 7px 16px;
          color: white;
          background: transparent;
          cursor: pointer;
          font-size: 13px;
        }

        .gallery-hint {
          color: #94a3b8;
          font-size: 13px;
          text-align: center;
          margin-top: 15px;
        }

        .photo-lightbox {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: rgba(0,0,0,0.96);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .photo-full {
          position: relative;
          width: 85vw;
          height: 85vh;
        }

        .photo-close,
        .photo-prev,
        .photo-next {
          position: absolute;
          z-index: 2;
          color: white;
          background: rgba(0,0,0,0.5);
          border: none;
          border-radius: 50%;
          width: 48px;
          height: 48px;
          font-size: 36px;
          cursor: pointer;
          display: grid;
          place-items: center;
        }

        .photo-close {
          top: 20px;
          right: 20px;
        }

        .photo-prev {
          left: 15px;
        }

        .photo-next {
          right: 15px;
        }

        .photo-counter {
          position: absolute;
          bottom: 20px;
          color: white;
          font-size: 15px;
        }

        @media (max-width: 1000px) {
          .slide-card {
            flex-basis: calc((100% - 28px) / 3);
            height: 220px;
          }
        }

        @media (max-width: 780px) {
          .slider-wrapper {
            padding: 0 30px;
          }

          .photo-slider {
            gap: 10px;
          }

          .slide-card {
            flex-basis: calc((100% - 10px) / 2);
            height: 180px;
            border-radius: 10px;
          }

          .slider-arrow {
            width: 26px;
            height: 32px;
            font-size: 24px;
          }

          .photo-full {
            width: 100vw;
            height: 80vh;
          }
        }
      `}</style>
    </section>
  );
}
