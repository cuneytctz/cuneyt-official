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
    <section
      id="culture"
      style={{
        background: "#f3f5f8",
        color: "#101827",
        padding: "90px 24px",
        scrollMarginTop: "100px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <p className="section-label">{text.label}</p>

        <h2
          style={{
            fontSize: "clamp(30px, 4vw, 48px)",
            margin: "20px 0",
            fontWeight: 600,
          }}
        >
          {text.title}
        </h2>

        <p
          style={{
            maxWidth: "850px",
            margin: "0 auto 40px",
            fontSize: "17px",
            lineHeight: 1.9,
            color: "#64748b",
          }}
        >
          {text.description}
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "24px",
          }}
        >
          {photos.map((photo, index) => (
            <button
              type="button"
              key={photo}
              onClick={() => setSelected(index)}
              style={{
                position: "relative",
                flex: "0 1 280px",
                width: "100%",
                maxWidth: "100%",
                aspectRatio: "4 / 3",
                overflow: "hidden",
                borderRadius: "18px",
                boxShadow: "0 12px 30px rgba(0,0,0,0.10)",
                border: "none",
                padding: 0,
                cursor: "zoom-in",
                background: "#e2e8f0",
              }}
            >
              <Image
                src={photo}
                alt={`${text.title} - ${index + 1}`}
                fill
                sizes="(max-width: 768px) 90vw, 280px"
                style={{ objectFit: "cover" }}
              />
            </button>
          ))}
        </div>

        <p
          style={{
            marginTop: "25px",
            fontSize: "14px",
            color: "#64748b",
          }}
        >
          {text.subtitle}
        </p>
      </div>

      {selected !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={text.title}
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            background: "rgba(0,0,0,0.95)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "60px 50px",
          }}
        >
          <button
            type="button"
            autoFocus
            aria-label={text.close}
            onClick={() => setSelected(null)}
            style={{
              position: "absolute",
              top: "20px",
              right: "25px",
              background: "transparent",
              border: "none",
              color: "white",
              fontSize: "32px",
              cursor: "pointer",
              zIndex: 2,
            }}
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
            style={{
              position: "absolute",
              left: "12px",
              background: "rgba(255,255,255,0.12)",
              color: "white",
              border: "none",
              borderRadius: "50%",
              width: "42px",
              height: "42px",
              fontSize: "26px",
              cursor: "pointer",
              zIndex: 2,
            }}
          >
            ‹
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              width: "100%",
              height: "80vh",
              maxWidth: "1200px",
            }}
          >
            <Image
              src={photos[selected]}
              alt={`${text.title} - ${selected + 1}`}
              fill
              sizes="90vw"
              style={{
                objectFit: "contain",
              }}
            />
          </div>

          <button
            type="button"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setSelected((selected + 1) % photos.length);
            }}
            style={{
              position: "absolute",
              right: "12px",
              background: "rgba(255,255,255,0.12)",
              color: "white",
              border: "none",
              borderRadius: "50%",
              width: "42px",
              height: "42px",
              fontSize: "26px",
              cursor: "pointer",
              zIndex: 2,
            }}
          >
            ›
          </button>

          <p
            style={{
              position: "absolute",
              bottom: "20px",
              color: "white",
              fontSize: "14px",
            }}
          >
            {selected + 1} / {photos.length}
          </p>
        </div>
      )}
    </section>
  );
}
