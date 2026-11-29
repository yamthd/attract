import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { PlaceholderLink } from '../components/PlaceholderLink';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './PostInsight.css';

/** P4 · Insight รายโพสต์ */
export default function PostInsight() {
  return (
    <Screen id="PostInsight" height={1220}>
      <header
        style={{ padding: '18px 16px 8px', display: 'flex', alignItems: 'center', gap: '12px' }}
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
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <section className="card" style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
          <div
            style={{
              width: '72px',
              height: '96px',
              borderRadius: '14px',
              background: 'var(--olive)',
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
                background: '#111',
                color: '#fff',
                font: '700 9px var(--font-sans)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              T
            </span>
          </div>
          <div style={{ flex: '1', minWidth: '0' }}>
            <div style={{ fontSize: '17px', fontWeight: '700' }}>คาเฟ่ลับหลังมอ</div>
            <div style={{ font: '500 11px var(--font-mono)', color: 'var(--muted)' }}>
              TikTok · 8 ต.ค. 19:00 · 7 วันแล้ว
            </div>
            <div style={{ display: 'flex', gap: '6px', marginTop: '8px', flexWrap: 'wrap' }}>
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
        <section className="card" style={{ background: 'var(--lime)' }}>
          <div style={{ fontSize: '18px', fontWeight: '700', lineHeight: '1.35' }}>
            ดีกว่าค่าเฉลี่ยของคุณ 1.8 เท่า
          </div>
          <div style={{ fontSize: '13px', marginTop: '4px' }}>เทียบกับ 12 โพสต์ล่าสุดใน TikTok</div>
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
              <div className="mv">12.4K</div>
              <div className="md">ปกติ 6.9K</div>
            </div>
            <div className="m">
              <div className="lbl" style={{ fontSize: '9px' }}>
                ดูจบ
              </div>
              <div className="mv">58%</div>
              <div className="md">ปกติ 31%</div>
            </div>
            <div className="m">
              <div className="lbl" style={{ fontSize: '9px' }}>
                เซฟ
              </div>
              <div className="mv">640</div>
              <div className="md">ปกติ 210</div>
            </div>
            <div className="m" style={{ borderTop: '1px solid var(--hairline)' }}>
              <div className="lbl" style={{ fontSize: '9px' }}>
                แชร์
              </div>
              <div className="mv">212</div>
              <div className="md">ปกติ 95</div>
            </div>
            <div className="m" style={{ borderTop: '1px solid var(--hairline)' }}>
              <div className="lbl" style={{ fontSize: '9px' }}>
                ฟอลใหม่
              </div>
              <div className="mv">+94</div>
              <div className="md">ปกติ +30</div>
            </div>
            <div className="m" style={{ borderTop: '1px solid var(--hairline)' }}>
              <div className="lbl" style={{ fontSize: '9px' }}>
                คอมเมนต์
              </div>
              <div className="mv">48</div>
              <div className="md">ปกติ 40</div>
            </div>
          </div>
        </section>
        <section className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span className="lbl">คนดูอยู่ถึงวินาทีไหน</span>
            <span style={{ fontSize: '11px', color: 'var(--muted)' }}>เทียบกับ storyboard</span>
          </div>
          <svg
            style={{ display: 'block', marginTop: '10px' }}
            width="326"
            height="120"
            viewBox="0 0 326 120"
            fill="none"
          >
            <path
              d="M0 8 C 30 12, 50 20, 70 26 S 110 30, 130 34 S 150 62, 170 70 S 230 76, 260 80 S 300 86, 326 90"
              stroke="#1B1B18"
              strokeWidth="2.5"
            />
            <rect x="128" y="0" width="52" height="96" fill="#D9632B" opacity=".10" />
            <line x1="0" y1="96" x2="326" y2="96" stroke="#DADAD4" />
            <text x="0" y="114" fontFamily="IBM Plex Mono" fontSize="10" fill="#6A6A64">
              0:00
            </text>
            <text x="138" y="114" fontFamily="IBM Plex Mono" fontSize="10" fill="#B4471A">
              0:14
            </text>
            <text x="294" y="114" fontFamily="IBM Plex Mono" fontSize="10" fill="#6A6A64">
              0:42
            </text>
          </svg>
          <div style={{ display: 'flex', gap: '2px', marginTop: '6px' }}>
            <span
              style={{
                flex: '2',
                height: '24px',
                borderRadius: '6px',
                background: 'var(--ink)',
                color: 'var(--lime)',
                font: '600 9px var(--font-mono)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              INTRO
            </span>{' '}
            <span
              style={{
                flex: '3',
                height: '24px',
                borderRadius: '6px',
                background: 'var(--hook-bg)',
                color: 'var(--hook-ink)',
                font: '600 9px var(--font-mono)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              HOOK
            </span>{' '}
            <span
              style={{
                flex: '4',
                height: '24px',
                borderRadius: '6px',
                background: 'var(--paper)',
                font: '600 9px var(--font-mono)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              ร้าน
            </span>{' '}
            <span
              style={{
                flex: '5',
                height: '24px',
                borderRadius: '6px',
                background: '#FBE3D6',
                boxShadow: 'inset 0 0 0 2px #D9632B',
                font: '600 9px var(--font-mono)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              เมนู 03
            </span>{' '}
            <span
              style={{
                flex: '6',
                height: '24px',
                borderRadius: '6px',
                background: 'var(--paper)',
                font: '600 9px var(--font-mono)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              CTA
            </span>
          </div>
          <div style={{ fontSize: '13px', lineHeight: '1.45', marginTop: '10px' }}>
            {'คนหลุดมากสุดที่ '}
            <b>ช็อต 03 เมนู close-up</b>
            {' (0:14–0:20) ช็อตนี้ยาวกว่าช็อตอื่น 2 เท่า'}
          </div>
        </section>
        <section className="card">
          <span className="lbl">ทำไมโพสต์นี้เวิร์ก</span>
          <div style={{ fontSize: '13px', lineHeight: '1.55', marginTop: '8px' }}>
            • เปิดด้วยคำถาม 2 วิแรก → คนอยู่ต่อเยอะกว่าปกติ
            <br />• เซฟสูง = คนอยากกลับมาหาร้าน → คอนเทนต์ "พิกัด" เวิร์กกับช่องคุณ
            <br />• ลงพฤ. 19:00 ตรงกับช่วงคนดูเยอะสุด
          </div>
        </section>
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span className="lbl" style={{ marginBottom: '2px' }}>
            ทำอะไรต่อ
          </span>{' '}
          <Link
            to={screenPath('CollectBoard')}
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
              <b style={{ fontSize: '14px' }}>ทำต่อแบบนี้</b>
              <br />
              <span style={{ fontSize: '12px', color: 'var(--stone-3)' }}>
                สร้างบอร์ด "คาเฟ่ลับ EP.2" ใส่ฮุก + โครงเดิมให้
              </span>
            </span>
          </Link>{' '}
          <Link to={screenPath('HiProfile')} className="act">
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
                <path d="M6 3h12v18l-6-4-6 4z" />
              </svg>
            </span>
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              <b style={{ fontSize: '14px' }}>เก็บฮุกนี้เข้า Brand kit</b>
              <br />
              <span style={{ fontSize: '12px', color: 'var(--muted)' }}>ใช้ซ้ำใน preset รีวิวร้าน</span>
            </span>
          </Link>{' '}
          <Link to={screenPath('HiBrief')} className="act">
            <span className="ai">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1B1B18"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <circle cx="6" cy="6" r="3" />
                <circle cx="6" cy="18" r="3" />
                <path d="M8 8l12 10M8 16L20 6" />
              </svg>
            </span>
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              <b style={{ fontSize: '14px' }}>ตั้งเตือน: ช็อตเมนูไม่เกิน 4 วิ</b>
              <br />
              <span style={{ fontSize: '12px', color: 'var(--muted)' }}>
                ใส่ใน must have ของบรีฟถัดไป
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
              <b style={{ fontSize: '14px' }}>ลงซ้ำใน IG Reels</b>
              <br />
              <span style={{ fontSize: '12px', color: 'var(--muted)' }}>
                ตั้งเวลาอา. 19:00 ตามช่วงปัง
              </span>
            </span>
          </Link>
        </section>
      </div>
    </Screen>
  );
}
