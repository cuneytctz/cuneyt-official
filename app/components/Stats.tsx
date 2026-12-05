"use client";

import { useLanguage } from "../context/LanguageContext";

export default function Stats() {
  const { t, language } = useLanguage();

  const sectors = {
    tr: "Farklı Sektörde Tecrübe",
    ru: "Отраслей профессионального опыта",
    kz: "Әртүрлі саладағы тәжірибе",
    en: "Industries of Experience",
  };

  return (
    <section className="stats-section">
      <div className="stats-grid">
        <div className="stat-card">
          <h3>23</h3>
          <p>{t.stats.kazakhstan}</p>
        </div>

        <div className="stat-card">
          <h3>20+</h3>
          <p>{t.stats.experience}</p>
        </div>

        <div className="stat-card">
          <h3>500+</h3>
          <p>{t.stats.projects}</p>
        </div>

        <div className="stat-card">
          <h3>5</h3>
          <p>{sectors[language] || sectors.tr}</p>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 780px) {
          .stats-grid {
            display: grid !important;
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
            gap: 12px !important;
          }

          .stat-card {
            padding: 24px 10px !important;
            min-height: 140px !important;
            height: auto !important;
            border-radius: 18px !important;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
          }

          .stat-card h3 {
            font-size: 36px !important;
            margin: 0 0 12px !important;
          }

          .stat-card p {
            font-size: 14px !important;
            line-height: 1.5 !important;
            text-align: center;
            margin: 0 !important;
          }
        }
      `}</style>
    </section>
  );
}
