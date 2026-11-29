import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './StudioBrief.css';

/** S2 · โปรเจกต์ › บรีฟ */
export default function StudioBrief() {
  return (
    <Screen id="StudioBrief" height={844}>
      <header
        style={{
          padding: '18px 16px 8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <IconButton label="กลับไปสตูดิโอ" to={screenPath('IdeaHome')}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1B1B18"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </IconButton>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '17px', fontWeight: '700', lineHeight: '1.2' }}>รีวิวคาเฟ่</div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>ซีรีส์ · 3 บอร์ดย่อย</div>
        </div>
        <IconButton label="ตั้งค่าโปรเจกต์">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#1B1B18" aria-hidden="true">
            <circle cx="5" cy="12" r="1.8" />
            <circle cx="12" cy="12" r="1.8" />
            <circle cx="19" cy="12" r="1.8" />
          </svg>
        </IconButton>
      </header>
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <nav className="seg" aria-label="ส่วนของโปรเจกต์">
          <Link to={screenPath('IdeaProject')}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 8h16l-1.5 12h-13zM3 8l2-4h14l2 4" />
            </svg>
            {'ไอเดีย '}
            <em>24</em>
          </Link>
          <span className="on" aria-current="page">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 3h7l4 4v14H7zM14 3v4h4" />
            </svg>
            {'บรีฟ '}
            <em>1</em>
          </span>
        </nav>
        <Link
          to={screenPath('HiPresetPick')}
          className="card"
          style={{ display: 'flex', gap: '12px', alignItems: 'center', background: 'var(--lime)' }}
        >
          <span style={{ position: 'relative', width: '52px', height: '52px', flex: 'none' }}>
            <span
              style={{
                position: 'absolute',
                left: '0',
                top: '4px',
                width: '34px',
                height: '44px',
                borderRadius: '8px',
                background: 'var(--sage)',
                transform: 'rotate(-8deg)',
                border: '2px solid #fff',
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: '18px',
                top: '2px',
                width: '34px',
                height: '44px',
                borderRadius: '8px',
                background: 'var(--tan)',
                transform: 'rotate(6deg)',
                border: '2px solid #fff',
              }}
            />
          </span>{' '}
          <span style={{ flex: '1', lineHeight: '1.3' }}>
            <span className="lbl" style={{ color: 'var(--lime-ink)' }}>
              พร้อมทำบรีฟ
            </span>
            <br />
            <b style={{ fontSize: '15px' }}>EP.2 คาเฟ่ขอนแก่น</b>
            <br />
            <span style={{ fontSize: '12px', color: 'var(--lime-ink)' }}>
              มีของ 5 ชิ้น · HOOK 1 · MUST 2
            </span>
          </span>{' '}
          <span
            style={{
              height: '40px',
              padding: '0 14px',
              borderRadius: '20px',
              background: 'var(--ink)',
              color: '#fff',
              fontSize: '13px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            ทำบรีฟ
          </span>
        </Link>
        <div style={{ display: 'flex', gap: '6px', overflow: 'hidden' }}>
          <button className="chip" style={{ background: 'var(--ink)', color: '#fff' }}>
            ทั้งหมด 1
          </button>
          <button className="chip">ร่าง 0</button>
          <button className="chip">ตั้งเวลาแล้ว 1</button>
          <button className="chip">โพสต์แล้ว 0</button>
        </div>
        <Link to={screenPath('HiBrief')} className="card">
          <div className="strip">
            <span style={{ background: 'var(--ink)' }} />
            <span style={{ background: 'var(--olive)' }} />
            <span style={{ background: 'var(--sand)' }} />
            <span style={{ background: 'var(--tan)' }} />
            <span style={{ background: 'var(--paper)' }} />
            <span style={{ background: 'var(--ink)' }} />
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginTop: '10px',
              gap: '8px',
            }}
          >
            <div style={{ minWidth: '0' }}>
              <div style={{ fontSize: '16px', fontWeight: '700' }}>คาเฟ่ลับหลังมอ</div>
              <div style={{ font: '500 11px var(--font-mono)', color: 'var(--muted)' }}>
                EP.1 · 6 ช็อต · preset รีวิวร้าน
              </div>
            </div>
            <span className="st" style={{ background: 'var(--lime)' }}>
              พฤ. 8 ต.ค. 19:00
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginTop: '10px',
              fontSize: '12px',
            }}
          >
            <span
              style={{
                flex: '1',
                height: '6px',
                borderRadius: '3px',
                background: 'var(--paper)',
                position: 'relative',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  left: '0',
                  top: '0',
                  bottom: '0',
                  width: '100%',
                  borderRadius: '3px',
                  background: 'var(--ink)',
                }}
              />
            </span>
            <span>Must have 4/4 ✓</span>
          </div>
        </Link>{' '}
        <Link
          to={screenPath('IdeaProject')}
          className="card"
          style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            background: 'transparent',
            border: '1.5px dashed var(--stone-2)',
            boxShadow: 'none',
          }}
        >
          <span
            style={{
              width: '44px',
              height: '56px',
              borderRadius: '10px',
              background: '#D7E2B0',
              flex: 'none',
            }}
          />{' '}
          <span style={{ flex: '1', minWidth: '0', lineHeight: '1.3' }}>
            <span style={{ font: '600 10px var(--font-mono)', color: 'var(--muted)' }}>EP.3</span>
            <br />
            <b style={{ fontSize: '14px' }}>คาเฟ่นั่งทำงาน</b>
            <br />
            <span style={{ fontSize: '12px', color: 'var(--muted)' }}>
              ยังไม่มีบรีฟ · เก็บไอเดียเพิ่มก่อน
            </span>
          </span>{' '}
          <span style={{ fontSize: '12px', fontWeight: '600', whiteSpace: 'nowrap' }}>
            ไปที่ไอเดีย ›
          </span>
        </Link>
      </div>
      <div
        style={{
          position: 'absolute',
          left: '16px',
          right: '16px',
          bottom: '22px',
          display: 'flex',
          gap: '10px',
        }}
      >
        <Link
          to={screenPath('StudioCalendar')}
          style={{
            flex: '1',
            height: '60px',
            borderRadius: '30px',
            background: '#fff',
            boxShadow: '0 10px 30px rgba(30,30,20,.14)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            fontSize: '14px',
            fontWeight: '600',
            textDecoration: 'none',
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
            aria-hidden="true"
          >
            <rect x="4" y="5" width="16" height="15" rx="2" />
            <path d="M4 10h16M9 3v4M15 3v4" />
          </svg>
          ปฏิทิน
        </Link>{' '}
        <Link
          to={screenPath('HiPresetPick')}
          style={{
            flex: '1.2',
            height: '60px',
            borderRadius: '30px',
            background: 'var(--lime)',
            boxShadow: '0 8px 22px rgba(120,140,20,.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            fontSize: '14px',
            fontWeight: '700',
            textDecoration: 'none',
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
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          บรีฟใหม่
        </Link>
      </div>
    </Screen>
  );
}
