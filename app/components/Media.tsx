"use client";

import { useLanguage } from "../context/LanguageContext";

const content = {
  tr: {
    label: "BASIN VE MEDYA",
    title: "Basında Ben",
    subtitle: "Kazakh TV Röportajı",
    description: "Kazakh TV televizyon röportajımdan bir kesit.",
    button: "Yayının Tamamını İzle",
  },
  ru: {
    label: "ПРЕССА И МЕДИА",
    title: "Я в СМИ",
    subtitle: "Интервью на Kazakh TV",
    description: "Фрагмент моего интервью телеканалу Kazakh TV.",
    button: "Смотреть полный выпуск",
  },
  kz: {
    label: "БАСПАСӨЗ ЖӘНЕ МЕДИА",
    title: "БАҚ-та мен туралы",
    subtitle: "Kazakh TV сұхбаты",
    description: "Kazakh TV телеарнасына берген сұхбатымнан үзінді.",
    button: "Толық шығарылымды көру",
  },
  en: {
    label: "PRESS AND MEDIA",
    title: "In the Media",
    subtitle: "Kazakh TV Interview",
    description: "An excerpt from my interview on Kazakh TV.",
    button: "Watch the Full Broadcast",
  },
};

export default function Media() {
  const { language } = useLanguage();
  const text = content[language] || content.tr;

  return (
    <section
      id="media"
      style={{
        padding: "90px 24px",
        background: "#f3f5f8",
        color: "#101b30",
        textAlign: "center",
        scrollMarginTop: "90px",
      }}
    >
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <p className="section-label">{text.label}</p>

        <h2
          style={{
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 700,
            margin: "18px 0",
          }}
        >
          {text.title}
        </h2>

        <h3 style={{ fontSize: "24px", marginBottom: "16px" }}>
          {text.subtitle}
        </h3>

        <p style={{ color: "#64748b", marginBottom: "35px" }}>
          {text.description}
        </p>

        <div
          style={{
            maxWidth: "850px",
            margin: "0 auto",
            borderRadius: "20px",
            overflow: "hidden",
            background: "#0b1426",
            boxShadow: "0 15px 40px rgba(0,0,0,0.15)",
          }}
        >
          <iframe
            src="https://www.youtube-nocookie.com/embed/fhUyBDpigGM?start=222&end=252&rel=0"
            title={text.subtitle}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            style={{
              display: "block",
              width: "100%",
              aspectRatio: "16 / 9",
              border: "0",
            }}
          />
        </div>

        <p
          style={{
            color: "#64748b",
            fontSize: "14px",
            marginTop: "18px",
          }}
        >
          KAZAKH TV · 03:42 – 04:12
        </p>

        <a
          href="https://www.youtube.com/watch?v=fhUyBDpigGM"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            background: "#ef3038",
            color: "#ffffff",
            padding: "15px 28px",
            borderRadius: "30px",
            marginTop: "25px",
            fontWeight: 600,
          }}
        >
          ▶ {text.button}
        </a>
      </div>
    </section>
  );
}
