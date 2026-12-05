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
  },
  ru: {
    label: "ИСКУССТВО И МУЗЫКА",
    title: "Мои стихи и песни",
    subtitle: "Старые воспоминания, новые песни",
    description:
      "Стихи, написанные мной много лет назад, обрели новую жизнь в музыке. Воспоминания, чувства и размышления о жизни, которыми я хочу поделиться с вами.",
    button: "Мой YouTube-канал",
  },
  kz: {
    label: "ӨНЕР ЖӘНЕ МУЗЫКА",
    title: "Өлеңдерім мен әндерім",
    subtitle: "Ескі естеліктер, жаңа әндер",
    description:
      "Көп жыл бұрын жазған өлеңдерім музыкамен ұштасып, жаңа өмірге ие болды. Өмір туралы ойларымды, сезімдерімді және естеліктерімді сіздермен бөліскім келеді.",
    button: "Менің YouTube арнам",
  },
  en: {
    label: "ART AND MUSIC",
    title: "My Poems and Songs",
    subtitle: "Old Memories, New Songs",
    description:
      "Poems I wrote many years ago have found a new life through music. Memories, emotions and reflections on life that I would like to share with you.",
    button: "My YouTube Channel",
  },
};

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
