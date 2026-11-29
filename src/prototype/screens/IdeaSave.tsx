import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './IdeaSave.css';

/** I3 · เพิ่มไอเดีย (ลิงก์ / จากเครื่อง / จดเอง) */
export default function IdeaSave() {
  return (
    <Screen id="IdeaSave" height={900}>
      <div
        style={{
          position: 'absolute',
          left: '16px',
          right: '16px',
          top: '24px',
          height: '100px',
          borderRadius: '24px',
          background: '#fff',
          opacity: '.6',
        }}
      />
      <div style={{ position: 'absolute', inset: '0', background: 'rgba(24,24,18,.38)' }} />
      <section
        style={{
          position: 'absolute',
          left: '0',
          right: '0',
          bottom: '0',
          top: '44px',
          background: '#fff',
          borderRadius: '28px 28px 0 0',
          padding: '10px 16px 22px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div
          style={{
            width: '40px',
            height: '4px',
            borderRadius: '2px',
            background: 'var(--line)',
            margin: '0 auto',
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: '0', fontSize: '22px', fontWeight: '700' }}>เพิ่มไอเดีย</h1>
          <Link
            to={screenPath('IdeaHome')}
            aria-label="ปิด"
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '22px',
              background: 'var(--surface-2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </Link>
        </div>
        <button
          style={{
            height: '48px',
            borderRadius: '16px',
            border: '1.5px solid var(--ink)',
            background: '#fff',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '0 12px',
            font: '500 13px var(--font-sans)',
            textAlign: 'left',
          }}
        >
          <span className="lbl" style={{ flex: 'none' }}>
            ลงที่
          </span>{' '}
          <span
            style={{
              flex: '1',
              minWidth: '0',
              fontWeight: '600',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            รีวิวคาเฟ่ › EP.2 คาเฟ่ขอนแก่น
          </span>{' '}
          <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--lime-ink)' }}>
            เปลี่ยน ▾
          </span>
        </button>
        <div className="sec">
          <div className="sh">
            <span className="si">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1B1B18"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
              </svg>
            </span>{' '}
            <span style={{ flex: '1' }}>
              <span className="st">จากลิงก์</span>
              <br />
              <span className="ss">TikTok · IG · YouTube · เว็บ</span>
            </span>{' '}
            <span
              className="lbl"
              style={{
                background: 'var(--lime)',
                color: 'var(--ink)',
                padding: '3px 8px',
                borderRadius: '8px',
              }}
            >
              วางแล้ว
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              gap: '10px',
              alignItems: 'center',
              padding: '8px',
              borderRadius: '16px',
              background: '#fff',
            }}
          >
            <span
              style={{
                width: '44px',
                height: '56px',
                borderRadius: '10px',
                background: 'var(--olive)',
                flex: 'none',
              }}
            />{' '}
            <span style={{ flex: '1', minWidth: '0', lineHeight: '1.35' }}>
              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  font: '500 11px var(--font-mono)',
                }}
              >
                <span
                  style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '9px',
                    background: '#111',
                    color: '#fff',
                    font: '700 8px var(--font-sans)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  T
                </span>
                tiktok.com/@[creator]
              </span>
              <span style={{ fontSize: '12px', fontWeight: '600' }}>เจอคลิป · 0:24</span>
            </span>{' '}
            <button
              aria-label="เอาลิงก์ออก"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '16px',
                border: '0',
                background: 'var(--surface-2)',
                fontSize: '14px',
              }}
            >
              ×
            </button>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
            <Link
              to={screenPath('CollectBoard')}
              className="b"
              style={{ flex: '1', background: '#fff' }}
            >
              แปะเป็นการ์ดลิงก์
            </Link>{' '}
            <Link
              to={screenPath('HiClipImport')}
              className="b"
              style={{ flex: '1.2', background: 'var(--ink)', color: '#fff' }}
            >
              นำคลิปเข้ามา ›
            </Link>
          </div>
        </div>
        <div className="sec">
          <div className="sh" style={{ marginBottom: '8px' }}>
            <span className="si">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1B1B18"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <rect x="6" y="2" width="12" height="20" rx="2.5" />
                <path d="M11 18h2" />
              </svg>
            </span>{' '}
            <span style={{ flex: '1' }}>
              <span className="st">จากเครื่อง</span>
              <br />
              <span className="ss">เลือกจากแกลเลอรี หรือถ่ายใหม่</span>
            </span>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '8px',
            }}
          >
            <Link to={screenPath('HiImagePick')} className="dev">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1B1B18"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 16l5-5 4 4 3-3 6 6" />
              </svg>
              <span>
                <b>รูป / แคปจอ</b>
                <br />
                <i>ถอดข้อความได้</i>
              </span>
            </Link>{' '}
            <Link to={screenPath('HiClipImport')} className="dev">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1B1B18"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M10 9l5 3-5 3z" />
              </svg>
              <span>
                <b>วิดีโอ</b>
                <br />
                <i>ฟุตที่ถ่ายไว้</i>
              </span>
            </Link>{' '}
            <button className="dev">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1B1B18"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <rect x="3" y="6" width="18" height="13" rx="2" />
                <circle cx="12" cy="12.5" r="3.5" />
                <path d="M8 6l1.5-2h5L16 6" />
              </svg>
              <span>
                <b>ถ่ายใหม่</b>
                <br />
                <i>รูป / วิดีโอ</i>
              </span>
            </button>
          </div>
        </div>
        <div className="sec">
          <div className="sh" style={{ marginBottom: '8px' }}>
            <span className="si">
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
                <path d="M4 20l4-1 11-11-3-3L5 16z" />
              </svg>
            </span>{' '}
            <span style={{ flex: '1' }}>
              <span className="st">จดเอง</span>
              <br />
              <span className="ss">พิมพ์ หรือพูดผ่านไมค์บนแป้นพิมพ์</span>
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              gap: '8px',
              alignItems: 'center',
              height: '48px',
              padding: '0 12px',
              borderRadius: '16px',
              background: '#fff',
            }}
          >
            <input
              aria-label="โน้ต"
              placeholder="ร้านนี้มีมุมกระจกสวย ถ่ายตอนบ่าย 3"
              style={{
                flex: '1',
                minWidth: '0',
                border: '0',
                background: 'transparent',
                font: '500 14px var(--font-sans)',
                outline: 'none',
              }}
            />
          </div>
          <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginTop: '8px' }}>
            <span className="lbl" style={{ marginRight: '2px' }}>
              สติกเกอร์
            </span>{' '}
            <button
              className="tg"
              style={{ background: 'var(--hook-bg)', color: 'var(--hook-ink)' }}
            >
              HOOK
            </button>{' '}
            <button
              className="tg"
              style={{
                background: 'var(--must-bg)',
                color: 'var(--must-ink)',
                boxShadow: 'inset 0 0 0 2px var(--must-ink)',
              }}
            >
              MUST ✓
            </button>{' '}
            <button
              className="tg"
              style={{ background: 'var(--highlight-bg)', color: 'var(--highlight-ink)' }}
            >
              HIGH
            </button>
          </div>
        </div>
        <div style={{ marginTop: 'auto', display: 'flex', gap: '8px' }}>
          <Link
            to={screenPath('IdeaHome')}
            style={{
              flex: '1',
              height: '52px',
              borderRadius: '26px',
              background: 'var(--surface-2)',
              fontSize: '14px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ไว้จัดทีหลัง
          </Link>{' '}
          <Link
            to={screenPath('CollectBoard')}
            style={{
              flex: '1.4',
              height: '52px',
              borderRadius: '26px',
              background: 'var(--ink)',
              color: '#fff',
              fontSize: '14px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            เก็บโน้ตลง EP.2
          </Link>
        </div>
      </section>
    </Screen>
  );
}
