
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";

const content = {
  tr: {
    label: "KÜLTÜR VE SOSYAL YAŞAM",
    title: "Türk Halkları Medeniyet Vakfı",
    description:
      "Türk Halkları Medeniyet Vakfı üyesi olarak Türk dünyasının ortak kültürel mirasının korunmasına, halklarımız arasındaki dostluk ve dayanışmanın güçlendirilmesine yönelik çalışmalara önem veriyorum.",
    subtitle: "Kültürel etkinliklerden ve buluşmalardan kareler",
    close: "Kapat",
  },
  ru: {
    label: "КУЛЬТУРА И ОБЩЕСТВЕННАЯ ЖИЗНЬ",
    title: "Фонд цивилизации тюркских народов",
    description:
      "Как член Фонда цивилизации тюркских народов, я придаю большое значение сохранению общего культурного наследия тюркского мира, укреплению дружбы и солидарности между нашими народами.",
    subtitle: "Культурные мероприятия и встречи",
    close: "Закрыть",
  },
  kz: {
    label: "МӘДЕНИЕТ ЖӘНЕ ҚОҒАМДЫҚ ӨМІР",
    title: "Түркі халықтары өркениеті қоры",
    description:
      "Түркі халықтары өркениеті қорының мүшесі ретінде түркі әлемінің ортақ мәдени мұрасын сақтауға, халықтарымыз арасындағы достық пен ынтымақтастықты нығайтуға ерекше мән беремін.",
    subtitle: "Мәдени іс-шаралар мен кездесулерден көріністер",
    close: "Жабу",
  },
  en: {
    label: "CULTURE AND SOCIAL LIFE",
    title: "Foundation for the Civilization of Turkic Peoples",
    description:
      "As a member of the Foundation for the Civilization of Turkic Peoples, I value efforts to preserve the shared cultural heritage of the Turkic world and strengthen friendship and solidarity among our peoples.",
    subtitle: "Moments from cultural events and gatherings",
    close: "Close",
  },
};

const photos = [
  "/images/culture/IMG_5413.jpeg",
  "/images/culture/IMG_5414.jpeg",
  "/images/culture/IMG_5455.jpeg",
  "/images/gallery/20141127_114753_Original.jpeg",
  "/images/gallery/Screenshot_2019-11-07-23-47-30-288_com.instagram.android.png",
  "/images/gallery/FB_IMG_1574346894623.jpeg",
  "/images/gallery/A6691D8B-0A46-47D9-8F91-2379F4DCAAAB.jpeg",
];

export default function Culture() {
  const { language } = useLanguage();
  const text = content[language] || content.tr;

  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    if (selected === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
      }

      if (event.key === "ArrowRight") {
        setSelected((current) =>
          current === null ? null : (current + 1) % photos.length
        );
      }

      if (event.key === "ArrowLeft") {
        setSelected((current) =>
          current === null
            ? null
            : (current - 1 + photos.length) % photos.length
        );
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [selected]);

  return (
    <section id="culture" className="culture-section">
      <div className="culture-container">
        <p className="section-label">{text.label}</p>

        <h2 className="culture-title">{text.title}</h2>

        <p className="culture-description">
          {text.description}
        </p>

        <div className="culture-grid">
          {photos.map((photo, index) => (
            <button
              type="button"
              key={photo}
              onClick={() => setSelected(index)}
              className="culture-photo"
            >
              <Image
                src={photo}
                alt={`${text.title} - ${index + 1}`}
                fill
                sizes="(max-width: 768px) 45vw, 280px"
                style={{ objectFit: "cover" }}
              />
            </button>
          ))}
        </div>

        <p className="culture-subtitle">
          {text.subtitle}
        </p>
      </div>

      {selected !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={text.title}
          onClick={() => setSelected(null)}
          className="culture-lightbox"
        >
          <button
            type="button"
            autoFocus
            aria-label={text.close}
            onClick={() => setSelected(null)}
            className="culture-close"
          >
            ✕
          </button>

          <button
            type="button"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              setSelected(
                (selected - 1 + photos.length) % photos.length
              );
            }}
            className="culture-arrow culture-prev"
          >
            ‹
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="culture-large-photo"
          >
            <Image
              src={photos[selected]}
              alt={`${text.title} - ${selected + 1}`}
              fill
              sizes="95vw"
              style={{ objectFit: "contain" }}
            />
          </div>

          <button
            type="button"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setSelected((selected + 1) % photos.length);
            }}
            className="culture-arrow culture-next"
          >
            ›
          </button>

          <p className="culture-counter">
            {selected + 1} / {photos.length}
          </p>
        </div>
      )}

      <style jsx>{`
        .culture-section {
          background: #f3f5f8;
          color: #101827;
          padding: 90px 24px;
          scroll-margin-top: 100px;
        }

        .culture-container {
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
        }

        .culture-title {
          font-size: clamp(30px, 4vw, 48px);
          margin: 20px 0;
          font-weight: 600;
        }

        .culture-description {
          max-width: 850px;
          margin: 0 auto 40px;
          font-size: 17px;
          line-height: 1.9;
          color: #64748b;
        }

        .culture-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 24px;
        }

        .culture-photo {
          position: relative;
          flex: 0 0 calc((100% - 72px) / 4);
          max-width: 280px;
          min-width: 0;
          aspect-ratio: 4 / 3;
          overflow: hidden;
          border-radius: 18px;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.1);
          border: none;
          padding: 0;
          cursor: zoom-in;
          background: #e2e8f0;
        }

        .culture-subtitle {
          margin-top: 25px;
          font-size: 14px;
          color: #64748b;
        }

        .culture-lightbox {
          position: fixed;
          inset: 0;
          z-index: 99999;
          background: rgba(0, 0, 0, 0.95);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 60px 50px;
        }

        .culture-large-photo {
          position: relative;
          width: 100%;
          height: 80vh;
          max-width: 1200px;
        }

        .culture-close {
          position: absolute;
          top: 20px;
          right: 25px;
          background: transparent;
          border: none;
          color: white;
          font-size: 32px;
          cursor: pointer;
          z-index: 2;
        }

        .culture-arrow {
          position: absolute;
          background: rgba(255, 255, 255, 0.15);
          color: white;
          border: none;
          border-radius: 50%;
          width: 42px;
          height: 42px;
          font-size: 26px;
          cursor: pointer;
          z-index: 2;
        }

        .culture-prev {
          left: 12px;
        }

        .culture-next {
          right: 12px;
        }

        .culture-counter {
          position: absolute;
          bottom: 20px;
          color: white;
          font-size: 14px;
        }

        @media (max-width: 768px) {
          .culture-section {
            padding: 55px 18px;
          }

          .culture-title {
            font-size: 28px;
            line-height: 1.3;
            margin: 16px 0 20px;
          }

          .culture-description {
            font-size: 15px;
            line-height: 1.75;
            margin-bottom: 28px;
          }

          .culture-grid {
            gap: 12px;
          }

          .culture-photo {
            flex: 0 0 calc((100% - 12px) / 2);
            max-width: none;
            border-radius: 12px;
          }

          .culture-subtitle {
            font-size: 12px;
            margin-top: 20px;
          }

          .culture-lightbox {
            padding: 50px 12px;
          }

          .culture-large-photo {
            height: 75vh;
          }

          .culture-arrow {
            width: 36px;
            height: 36px;
          }

          .culture-prev {
            left: 5px;
          }

          .culture-next {
            right: 5px;
          }
        }
      `}</style>
    </section>
  );
}
