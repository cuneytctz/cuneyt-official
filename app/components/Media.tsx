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
          <video
           src="/kazakh-tv-2015%20(1).mp4"
            controls
            playsInline
            preload="metadata"
            style={{
              display: "block",
              width: "100%",
              aspectRatio: "16 / 9",
              objectFit: "contain",
              background: "#000000",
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
          KAZAKH TV · Modern Nomads #11 · 15.10.2015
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

        <div style={{ marginTop: "80px" }}>
          <h2 style={{ fontSize: "32px", marginBottom: "35px" }}>
            {{
              tr: "Yazılı Basın ve Arşiv",
              ru: "Печатные СМИ и архив",
              kz: "Баспасөз және мұрағат",
              en: "Press and Archives",
            }[language]}
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
              gap: "30px",
            }}
          >
            {[
              {
                image: "/images/turkel-alatau.jpg",
                source: "Türkel Gazetesi",
                title: "Alatau Restaurant",
                description: {
                  tr: "Almatı'daki restoran işletmeciliği dönemime ait gazete tanıtımı.",
                  ru: "Публикация о периоде моей работы в ресторанном бизнесе Алматы.",
                  kz: "Алматыдағы мейрамхана бизнесіндегі қызметім туралы жарияланым.",
                  en: "A newspaper feature from my years in the restaurant business in Almaty.",
                },
              },
              {
                image: "/images/ipekyolu-alatau.jpg",
                source: "İpekyolu Dergisi",
                title: {
                  tr: "Kazakistan Alatau'da Fasıl Keyfi",
                  ru: "Турецкая музыка в ресторане Alatau",
                  kz: "Alatau мейрамханасындағы түрік музыкасы",
                  en: "Turkish Music at Alatau Restaurant",
                }[language],
                description: {
                  tr: "Türk mutfağını, müziğini ve kültürünü Kazakistan'da tanıtmak amacıyla gerçekleştirdiğimiz çalışmalar.",
                  ru: "Наша деятельность по популяризации турецкой кухни, музыки и культуры в Казахстане.",
                  kz: "Қазақстанда түрік тағамдарын, музыкасын және мәдениетін таныстыру бағытындағы жұмыстарымыз.",
                  en: "Our efforts to promote Turkish cuisine, music and culture in Kazakhstan.",
                },
              },
            ].map((item) => (
              <article
                key={item.image}
                style={{
                  background: "#ffffff",
                  borderRadius: "20px",
                  overflow: "hidden",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                  textAlign: "left",
                }}
              >
                <a
                  href={item.image}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={item.image}
                    alt={item.source}
                    loading="lazy"
                    style={{
                      width: "100%",
                      height: "280px",
                      objectFit: "contain",
                      background: "#e9edf2",
                      cursor: "zoom-in",
                    }}
                  />
                </a>

                <div style={{ padding: "25px" }}>
                  <p style={{ color: "#ef3038", fontWeight: 600 }}>
                    {item.source}
                  </p>

                  <p style={{ color: "#64748b", fontSize: "13px" }}>
                    {{
                      tr: "Yaklaşık 2006–2007",
                      ru: "Примерно 2006–2007",
                      kz: "Шамамен 2006–2007",
                      en: "Circa 2006–2007",
                    }[language]}
                  </p>

                  <h3 style={{ fontSize: "22px", margin: "12px 0" }}>
                    {item.title}
                  </h3>

                  <p style={{ color: "#64748b", lineHeight: 1.7 }}>
                    {item.description[language]}
                  </p>

                  <a
                    href={item.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-block",
                      color: "#ef3038",
                      fontWeight: 600,
                      marginTop: "20px",
                    }}
                  >
                    {{
                      tr: "Orijinal Haberi Gör ↗",
                      ru: "Оригинал публикации ↗",
                      kz: "Түпнұсқаны көру ↗",
                      en: "View Original Article ↗",
                    }[language]}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
