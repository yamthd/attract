import { Link } from 'react-router-dom';
import { sections } from '../screens/catalog';
import { screenPath } from '../screens/paths';
import './Catalog.css';

/** Index of every screen, grouped by the design's sections. */
export function Catalog() {
  const total = sections.reduce((n, s) => n + s.screens.length, 0);
  return (
    <main className="catalog">
      <header className="catalog__header">
        <span className="catalog__eyebrow">Attract · หน้าจอจากดีไซน์ (ไม่ใช่แอปจริง)</span>
        <h1 className="catalog__title">ดีไซน์ต้นแบบ</h1>
        <p className="catalog__meta">
          {total} หน้าจอ · {sections.length} หมวด
        </p>
        <Link className="catalog__start" to={screenPath('Onb1C01')}>
          เริ่มจากหน้าแรกของแอป
        </Link>
      </header>

      {sections.map((section) => (
        <section key={section.title} className="catalog__section">
          <h2 className="catalog__section-title">{section.title}</h2>
          <ul className="catalog__grid">
            {section.screens.map((screen) => (
              <li key={screen.id}>
                <Link className="catalog__card" to={screenPath(screen.id)}>
                  <span className="catalog__code">{screen.code}</span>
                  <span className="catalog__name">{screen.name}</span>
                  <span className="catalog__size">
                    {screen.width}×{screen.height}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
