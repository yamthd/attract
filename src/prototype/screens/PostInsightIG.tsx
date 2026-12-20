import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { PlaceholderLink } from '../components/PlaceholderLink';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './PostInsightIG.css';

/** P4i · Insight รายโพสต์ (IG Reels) — ข้อมูลน้อยกว่า */
export default function PostInsightIG() {
  return (
    <Screen id="PostInsightIG" height={1100}>
      <header
        style={{
          padding: '18px 16px 8px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <IconButton label="กลับ" to={screenPath('InsightHub')}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1B1B18"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </IconButton>
        <div style={{ fontSize: '17px', fontWeight: '700' }}>Insight รายโพสต์</div>
      </header>
      <div
        style={{
          padding: '0 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <section className="card" style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
          <div
            style={{
              width: '72px',
              height: '96px',
              borderRadius: '14px',
              background: 'var(--sand)',
              flex: 'none',
              position: 'relative',
            }}
          >
            <span
              style={{
                position: 'absolute',
                left: '4px',
                bottom: '4px',
                width: '20px',
                height: '20px',
                borderRadius: '10px',
                background: '#C13584',
                color: '#fff',
                font: '700 9px var(--font-sans)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              I
            </span>
          </div>
          <div style={{ flex: '1', minWidth: '0' }}>
            <div style={{ fontSize: '17px', fontWeight: '700' }}>โต๊ะทำงานมุมใหม่</div>
            <div
              style={{
                font: '500 11px var(--font-mono)',
                color: 'var(--muted)',
              }}
            >
              IG Reels · 4 ต.ค. 19:00 · 9 วันแล้ว
            </div>
            <div
              style={{
                font: '500 10px var(--font-mono)',
                color: 'var(--muted-2)',
              }}
            >
              ข้อมูลถึง 12 ต.ค. · ช้าสุด 2 วัน
            </div>
            <div
              style={{
                display: 'flex',
                gap: '6px',
                marginTop: '8px',
                flexWrap: 'wrap',
              }}
            >
              <Link
                to={screenPath('HiBrief')}
                style={{
                  height: '30px',
                  padding: '0 10px',
                  borderRadius: '15px',
                  background: 'var(--surface-2)',
                  fontSize: '11px',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  textDecoration: 'none',
                }}
              >
                บรีฟที่ใช้ ›
              </Link>{' '}
              <PlaceholderLink
                style={{
                  height: '30px',
                  padding: '0 10px',
                  borderRadius: '15px',
                  background: 'var(--surface-2)',
                  fontSize: '11px',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  textDecoration: 'none',
                }}
              >
                เปิดโพสต์ ↗
              </PlaceholderLink>
            </div>
          </div>
        </section>
        <section className="card" style={{ background: 'var(--surface-2)', boxShadow: 'none' }}>
          <div style={{ fontSize: '18px', fontWeight: '700', lineHeight: '1.35' }}>
            ใกล้เคียงค่าเฉลี่ยของคุณ
          </div>
          <div style={{ fontSize: '13px', marginTop: '4px' }}>เทียบกับ 12 Reels ล่าสุดใน IG</div>
        </section>
        <section className="card" style={{ padding: '8px 16px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              columnGap: '8px',
            }}
          >
            <div className="m">
              <div className="lbl" style={{ fontSize: '9px' }}>
                วิว
              </div>
              <div className="mv">5.2K</div>
              <div className="md">ปกติ 5.0K</div>
            </div>
            <div className="m">
              <div className="lbl" style={{ fontSize: '9px' }}>
                Reach
              </div>
              <div className="mv">3.9K</div>
              <div className="md">ปกติ 3.7K</div>
            </div>
            <div className="m">
              <div className="lbl" style={{ fontSize: '9px' }}>
                ดูเฉลี่ย
              </div>
              <div className="mv">9 วิ</div>
              <div className="md">ปกติ 8 วิ</div>
            </div>
            <div className="m" style={{ borderTop: '1px solid var(--hairline)' }}>
              <div className="lbl" style={{ fontSize: '9px' }}>
                เซฟ
              </div>
              <div className="mv">88</div>
              <div className="md">ปกติ 90</div>
            </div>
            <div className="m" style={{ borderTop: '1px solid var(--hairline)' }}>
              <div className="lbl" style={{ fontSize: '9px' }}>
                แชร์
              </div>
              <div className="mv">41</div>
              <div className="md">ปกติ 38</div>
            </div>
            <div className="m" style={{ borderTop: '1px solid var(--hairline)' }}>
              <div className="lbl" style={{ fontSize: '9px' }}>
                คอมเมนต์
              </div>
              <div className="mv">22</div>
              <div className="md">ปกติ 25</div>
            </div>
          </div>
        </section>
        <section className="card">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
            }}
          >
            <span className="lbl">ปัดทิ้งใน 3 วิแรก</span>
            <span style={{ fontSize: '11px', color: 'var(--muted)' }}>ยิ่งต่ำยิ่งดี</span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '8px',
              marginTop: '6px',
            }}
          >
            <span style={{ fontSize: '28px', fontWeight: '700' }}>46%</span>
            <span style={{ font: '600 11px var(--font-mono)', color: '#B4471A' }}>ปกติ 40%</span>
          </div>
          <div
            style={{
              position: 'relative',
              height: '10px',
              borderRadius: '5px',
              background: 'var(--paper)',
              marginTop: '8px',
            }}
          >
            <span
              style={{
                position: 'absolute',
                left: '0',
                top: '0',
                bottom: '0',
                width: '46%',
                borderRadius: '5px',
                background: '#D9632B',
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: '40%',
                top: '-4px',
                width: '2px',
                height: '18px',
                background: 'var(--ink)',
              }}
            />
          </div>
          <div style={{ fontSize: '13px', lineHeight: '1.45', marginTop: '10px' }}>
            คนเลื่อนผ่านเร็วกว่าปกติ = 2 วิแรกยังไม่ดึงพอ
          </div>
        </section>
        <section
          className="card"
          style={{
            background: '#F6F6F3',
            boxShadow: 'none',
            display: 'flex',
            gap: '10px',
            alignItems: 'flex-start',
            padding: '14px 16px',
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#55554F"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
            style={{ flex: 'none', marginTop: '2px' }}
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v5M12 16h.01" />
          </svg>
          <div style={{ fontSize: '12px', lineHeight: '1.5', color: '#3A3A35' }}>
            <b>IG ไม่ให้ข้อมูลเหล่านี้</b>
            {' กราฟคนหลุดรายวินาที · อัตราดูจบ · ที่มาของวิว · ผู้ติดตามใหม่จาก Reel · ข้อมูลคนดูคลิปนี้'}
            <br />
            <Link
              to={screenPath('PostInsight')}
              style={{ fontWeight: '600', textDecoration: 'underline' }}
            >
              ลงคลิปเดียวกันใน TikTok เพื่อดูเชิงลึก ›
            </Link>
          </div>
        </section>
        <section className="card">
          <span className="lbl">อ่านผลโพสต์นี้</span>
          <div style={{ fontSize: '13px', lineHeight: '1.55', marginTop: '8px' }}>
            • ปัดทิ้ง 3 วิแรกสูงกว่าปกติ → เปิดด้วยภาพนิ่งนานไป
            <br />• คนที่อยู่ต่อดูเฉลี่ยนานกว่าปกติ → เนื้อหากลางคลิปโอเค
            <br />• เซฟ/แชร์ใกล้เคียงปกติ
          </div>
        </section>
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span className="lbl" style={{ marginBottom: '2px' }}>
            ทำอะไรต่อ
          </span>{' '}
          <Link
            to={screenPath('HiBrief')}
            className="act"
            style={{ background: 'var(--ink)', color: '#fff' }}
          >
            <span className="ai" style={{ background: 'var(--lime)' }}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1B1B18"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              <b style={{ fontSize: '14px' }}>ปรับฮุก 2 วิแรกในบรีฟถัดไป</b>
              <br />
              <span style={{ fontSize: '12px', color: 'var(--stone-3)' }}>
                เปิดด้วยคำถามแบบคลิปที่เวิร์กใน TikTok
              </span>
            </span>
          </Link>{' '}
          <Link to={screenPath('HiAddPost')} className="act">
            <span className="ai">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1B1B18"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 12a8 8 0 0 1 14-5M20 12a8 8 0 0 1-14 5M18 3v4h-4M6 21v-4h4" />
              </svg>
            </span>
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              <b style={{ fontSize: '14px' }}>ลงซ้ำใน TikTok</b>
              <br />
              <span style={{ fontSize: '12px', color: 'var(--muted)' }}>
                ได้กราฟคนหลุด + ที่มาของวิว
              </span>
            </span>
          </Link>
        </section>
      </div>
    </Screen>
  );
}
