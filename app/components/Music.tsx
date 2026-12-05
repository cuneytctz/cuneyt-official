"use client";

import { useLanguage } from "../context/LanguageContext";

const content = {
  tr: {
    label: "SANAT VE MÜZİK",
    title: "Şiirlerim ve Şarkılarım",
    subtitle: "Eski Anılar, Yeni Şarkılar",
    description:
      "Yıllar önce kaleme aldığım şiirler, zamanla müzikle buluşarak yeniden hayat buldu. Bazen bir özlem, bazen bir hatıra, bazen de hayata dair duyguların kelimelere dökülmüş hali. Geçmişten bugüne taşıdığım bu duyguları sizlerle paylaşmak istedim.",
    button: "YouTube Kanalım",
    selected: "Seçili Şarkılar",
  },
  ru: {
    label: "ИСКУССТВО И МУЗЫКА",
    title: "Мои стихи и песни",
    subtitle: "Старые воспоминания, новые песни",
    description:
      "Стихи, написанные мной много лет назад, обрели новую жизнь в музыке. Воспоминания, чувства и размышления о жизни, которыми я хочу поделиться с вами.",
    button: "Мой YouTube-канал",
    selected: "Избранные песни",
  },
  kz: {
    label: "ӨНЕР ЖӘНЕ МУЗЫКА",
    title: "Өлеңдерім мен әндерім",
    subtitle: "Ескі естеліктер, жаңа әндер",
    description:
      "Көп жыл бұрын жазған өлеңдерім музыкамен ұштасып, жаңа өмірге ие болды. Өмір туралы ойларымды, сезімдерімді және естеліктерімді сіздермен бөліскім келеді.",
    button: "Менің YouTube арнам",
    selected: "Таңдаулы әндер",
  },
  en: {
    label: "ART AND MUSIC",
    title: "My Poems and Songs",
    subtitle: "Old Memories, New Songs",
    description:
      "Poems I wrote many years ago have found a new life through music. Memories, emotions and reflections on life that I would like to share with you.",
    button: "My YouTube Channel",
    selected: "Selected Songs",
  },
};

const videos = [
  "t9k2Yfd2MAA",
  "KHThKT1kvHQ",
  "lPrhaaSx8ko",
];

export default function Music() {
  const { language } = useLanguage();
  const text = content[language] || content.tr;

  return (
    <section id="music" className="music-section">
      <div className="container">
        <div className="music-heading">
          <p className="section-label">{text.label}</p>
          <h2>{text.title}</h2>
          <h3>{text.subtitle}</h3>
          <p className="music-description">
            {text.description}
          </p>
        </div>

        <h3
          style={{
            textAlign: "center",
            color: "#ffffff",
            fontSize: "24px",
            margin: "40px 0 25px",
          }}
        >
          {text.selected}
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "24px",
            marginBottom: "50px",
          }}
        >
          {videos.map((id, index) => (
            <div
              key={id}
              style={{
                borderRadius: "18px",
                overflow: "hidden",
                background: "#101b30",
                border: "1px solid rgba(255,255,255,0.12)",
                boxShadow: "0 12px 30px rgba(0,0,0,0.2)",
              }}
            >
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${id}`}
                title={`${text.selected} ${index + 1}`}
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
          ))}
        </div>

        <div className="music-channel">
          <div className="music-icon">♫</div>
          <h3>Eski Anılar Yeni Şarkılar</h3>
          <p>@EskiAnilarYeniSarkilar</p>

          <a
            href="https://www.youtube.com/@EskiAnilarYeniSarkilar"
            target="_blank"
            rel="noopener noreferrer"
            className="music-youtube-button"
          >
            ▶ {text.button}
          </a>
        </div>
      </div>
    </section>
  );
}
