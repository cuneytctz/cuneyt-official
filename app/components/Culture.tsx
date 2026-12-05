
"use client";

import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";

const content = {
  tr: {
    label: "KÜLTÜR VE SOSYAL YAŞAM",
    title: "Türk Halkları Medeniyet Vakfı",
    description:
      "Türk Halkları Medeniyet Vakfı üyesi olarak Türk dünyasının ortak kültürel mirasının korunmasına, halklarımız arasındaki dostluk ve dayanışmanın güçlendirilmesine yönelik çalışmalara önem veriyorum.",
    subtitle: "Kültürel etkinliklerden ve buluşmalardan kareler",
  },
  ru: {
    label: "КУЛЬТУРА И ОБЩЕСТВЕННАЯ ЖИЗНЬ",
    title: "Фонд цивилизации тюркских народов",
    description:
      "Как член Фонда цивилизации тюркских народов, я придаю большое значение сохранению общего культурного наследия тюркского мира, укреплению дружбы и солидарности между нашими народами.",
    subtitle: "Культурные мероприятия и встречи",
  },
  kz: {
    label: "МӘДЕНИЕТ ЖӘНЕ ҚОҒАМДЫҚ ӨМІР",
    title: "Түркі халықтары өркениеті қоры",
    description:
      "Түркі халықтары өркениеті қорының мүшесі ретінде түркі әлемінің ортақ мәдени мұрасын сақтауға, халықтарымыз арасындағы достық пен ынтымақтастықты нығайтуға ерекше мән беремін.",
    subtitle: "Мәдени іс-шаралар мен кездесулерден көріністер",
  },
  en: {
    label: "CULTURE AND SOCIAL LIFE",
    title: "Foundation for the Civilization of Turkic Peoples",
    description:
      "As a member of the Foundation for the Civilization of Turkic Peoples, I value efforts to preserve the shared cultural heritage of the Turkic world and strengthen friendship and solidarity among our peoples.",
    subtitle: "Moments from cultural events and gatherings",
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
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "24px",
          }}
        >
          {photos.map((photo, index) => (
            <div
              key={photo}
              style={{
                position: "relative",
                aspectRatio: "4 / 3",
                overflow: "hidden",
                borderRadius: "18px",
                boxShadow: "0 12px 30px rgba(0,0,0,0.10)",
              }}
            >
              <Image
                src={photo}
                alt={`${text.title} - ${index + 1}`}
                fill
                sizes="(max-width: 768px) 90vw, 33vw"
                style={{ objectFit: "cover" }}
              />
            </div>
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
    </section>
  );
}
