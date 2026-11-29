import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './CollectPaste.css';

/** H4 · วางลิงก์ (จาก toast "วาง" บน H1) */
export default function CollectPaste() {
  return (
    <Screen id="CollectPaste" height={844} background="dots-strong">
      <div
        style={{
          position: 'absolute',
          left: '16px',
          top: '176px',
          width: '146px',
          height: '244px',
          borderRadius: '18px',
          background: '#fff',
          transform: 'rotate(-3deg)',
          opacity: '.55',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '228px',
          top: '300px',
          width: '150px',
          height: '140px',
          borderRadius: '18px',
          background: '#fff',
          transform: 'rotate(-2deg)',
          opacity: '.55',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '0',
          right: '0',
          top: '22px',
          textAlign: 'center',
          fontSize: '13px',
          color: '#4A4A45',
        }}
      >
        {'วางลงบอร์ด '}
        <b>คาเฟ่ลับหลังมอ</b>
      </div>
      <div
        style={{
          position: 'absolute',
          left: '112px',
          top: '64px',
          width: '166px',
          background: '#fff',
          borderRadius: '20px',
          padding: '6px',
          transform: 'rotate(-2deg)',
          boxShadow: '0 0 0 3px var(--lime), 0 22px 44px rgba(30,30,20,.20)',
        }}
      >
        <div
          style={{
            position: 'relative',
            height: '228px',
            borderRadius: '15px',
            background: 'var(--sage)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: '12px',
              right: '12px',
              top: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
            }}
          >
            <span className="sk" style={{ width: '60%', background: 'rgba(255,255,255,.4)' }} />
            <span className="sk" style={{ width: '40%', background: 'rgba(255,255,255,.3)' }} />
          </div>
          <span
            style={{
              position: 'absolute',
              left: '50%',
              top: '46%',
              transform: 'translate(-50%, -50%)',
              font: '500 11px var(--font-mono)',
              color: '#fff',
            }}
          >
            กำลังดึงพรีวิว…
          </span>{' '}
          <span
            style={{
              position: 'absolute',
              left: '8px',
              bottom: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              height: '30px',
              padding: '0 10px 0 4px',
              borderRadius: '15px',
              background: 'rgba(255,255,255,.94)',
              font: '500 10px var(--font-mono)',
            }}
          >
            <span
              style={{
                width: '22px',
                height: '22px',
                borderRadius: '11px',
                background: '#E62117',
                color: '#fff',
                font: '700 10px var(--font-sans)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              Y
            </span>
            youtube.com
          </span>
        </div>
      </div>
      <section
        style={{
          position: 'absolute',
          left: '0',
          right: '0',
          bottom: '0',
          top: '330px',
          background: '#fff',
          borderRadius: '28px 28px 0 0',
          padding: '10px 20px 22px',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 -10px 30px rgba(30,30,20,.08)',
        }}
      >
        <div
          style={{
            width: '40px',
            height: '4px',
            borderRadius: '2px',
            background: 'var(--line)',
            margin: '0 auto 14px',
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ margin: '0', fontSize: '20px', fontWeight: '700' }}>เก็บลิงก์นี้แบบไหน?</h1>
            <div
              style={{ font: '500 11px var(--font-mono)', color: 'var(--muted)', marginTop: '2px' }}
            >
              YouTube Shorts · 0:32 · @[creator]
            </div>
          </div>
          <Link
            to={screenPath('CollectBoard')}
            aria-label="ยกเลิก"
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
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '14px' }}>
          <Link
            to={screenPath('CollectBoard')}
            className="opt"
            style={{ background: 'var(--ink)', color: '#fff' }}
          >
            <span className="ic" style={{ background: 'var(--lime)' }}>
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
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              <span style={{ fontSize: '14px', fontWeight: '600', display: 'block' }}>
                แปะเป็นการ์ดลิงก์
              </span>
              <span style={{ fontSize: '12px', color: 'var(--stone-3)' }}>
                เก็บไว้ก่อน กดชิปต้นทางย้อนไปดูได้
              </span>
            </span>
          </Link>{' '}
          <Link to={screenPath('HiClipImport')} className="opt">
            <span className="ic">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1B1B18"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M10 9l5 3-5 3z" />
              </svg>
            </span>{' '}
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              <span style={{ fontSize: '14px', fontWeight: '600', display: 'block' }}>
                นำคลิปเข้ามา
              </span>
              <span style={{ fontSize: '12px', color: 'var(--muted)' }}>
                ตัดช่วง + กางฮุก · text · เพลง · เฟรม ในหน้าถัดไป
              </span>
            </span>{' '}
            <span style={{ fontSize: '18px', color: 'var(--faint-2)' }}>›</span>
          </Link>
        </div>
        <div className="lbl" style={{ marginTop: '16px', marginBottom: '8px' }}>
          แปะสติกเกอร์เลยไหม
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            className="st"
            style={{
              background: 'var(--hook-bg)',
              color: 'var(--hook-ink)',
              boxShadow: 'inset 0 0 0 2px var(--hook-ink)',
            }}
          >
            HOOK ✓
          </button>{' '}
          <button
            className="st"
            style={{ background: 'var(--highlight-bg)', color: 'var(--highlight-ink)' }}
          >
            HIGHLIGHT
          </button>{' '}
          <button className="st" style={{ background: 'var(--must-bg)', color: 'var(--must-ink)' }}>
            MUST
          </button>
        </div>
      </section>
    </Screen>
  );
}
