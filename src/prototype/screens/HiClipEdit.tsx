import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './HiClipEdit.css';

/** V2 · แต่งคลิป + สติกเกอร์ */
export default function HiClipEdit() {
  return (
    <Screen id="HiClipEdit" height={844}>
      <div className="hd">
        <IconButton label="ปิด" to={screenPath('HiClipImport')}>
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
        </IconButton>
        <div className="ht" style={{ textAlign: 'center' }}>
          <b>แต่งคลิป</b>
        </div>
        <IconButton label="ย้อนกลับ">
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
            <path d="M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3" />
          </svg>
        </IconButton>{' '}
        <Link
          to={screenPath('CollectBoard')}
          className="mini bl"
          style={{ height: '44px', borderRadius: '22px', padding: '0 16px', fontSize: '14px' }}
        >
          เก็บ
        </Link>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '4px' }}>
        <div
          style={{
            position: 'relative',
            width: '210px',
            height: '360px',
            borderRadius: '22px',
            background: '#A9B87A',
            border: '6px solid #fff',
            boxShadow: '0 14px 30px rgba(30,30,20,.16)',
          }}
        >
          <span
            className="tg hook"
            style={{
              position: 'absolute',
              left: '10px',
              top: '10px',
              height: '26px',
              transform: 'rotate(-4deg)',
              boxShadow: '0 2px 6px rgba(0,0,0,.12)',
            }}
          >
            HOOK
          </span>
          <div
            style={{
              position: 'absolute',
              left: '14px',
              right: '14px',
              top: '52px',
              padding: '6px',
              border: '1.5px dashed var(--ink)',
              background: 'rgba(255,255,255,.9)',
              borderRadius: '8px',
              textAlign: 'center',
              fontSize: '15px',
              fontWeight: '700',
            }}
          >
            ร้านนี้ต้องเดินเข้าซอย!
          </div>
          <svg
            style={{ position: 'absolute', left: '50px', top: '170px' }}
            width="120"
            height="70"
            viewBox="0 0 120 70"
            fill="none"
            stroke="#DDF35B"
            strokeWidth="4"
            strokeLinecap="round"
          >
            <path d="M10 40c8-26 76-34 96-12 12 16-22 34-54 30C24 55 4 46 18 30" />
          </svg>{' '}
          <span
            className="tg must"
            style={{
              position: 'absolute',
              right: '10px',
              bottom: '96px',
              height: '26px',
              transform: 'rotate(5deg)',
              boxShadow: '0 2px 6px rgba(0,0,0,.12)',
            }}
          >
            MUST HAVE
          </span>{' '}
          <span
            className="tg hl"
            style={{
              position: 'absolute',
              left: '12px',
              bottom: '30px',
              height: '26px',
              transform: 'rotate(-3deg)',
              boxShadow: '0 2px 6px rgba(0,0,0,.12)',
            }}
          >
            HIGHLIGHT
          </span>
        </div>
      </div>
      <div style={{ padding: '14px 16px 0' }}>
        <div className="trk">
          <span>วิดีโอ</span>
          <div
            style={{
              height: '24px',
              borderRadius: '6px',
              background: 'repeating-linear-gradient(90deg,var(--moss) 0 24px,#A9B87A 24px 26px)',
            }}
          />
          <span>ข้อความ</span>
          <div style={{ height: '14px', position: 'relative' }}>
            <span
              style={{
                position: 'absolute',
                left: '8%',
                width: '40%',
                top: '0',
                bottom: '0',
                borderRadius: '4px',
                background: '#fff',
                border: '1.5px solid var(--ink)',
              }}
            />
          </div>
          <span>สติกเกอร์</span>
          <div style={{ height: '14px', position: 'relative' }}>
            <span
              style={{
                position: 'absolute',
                left: '0',
                width: '18%',
                top: '0',
                bottom: '0',
                borderRadius: '4px',
                background: 'var(--hook-bg)',
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: '30%',
                width: '22%',
                top: '0',
                bottom: '0',
                borderRadius: '4px',
                background: 'var(--must-bg)',
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: '62%',
                width: '20%',
                top: '0',
                bottom: '0',
                borderRadius: '4px',
                background: 'var(--highlight-bg)',
              }}
            />
          </div>
        </div>
      </div>
      <section
        className="sheet"
        style={{ top: '548px', boxShadow: '0 -10px 30px rgba(30,30,20,.08)' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <b style={{ fontSize: '15px' }}>สติกเกอร์</b>
          <span className="sm mut">แปะแล้วไปรวมในบรีฟตามหมวด</span>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '8px',
            marginTop: '10px',
          }}
        >
          <button className="big hook" style={{ boxShadow: 'inset 0 0 0 2px var(--hook-ink)' }}>
            HOOK
          </button>
          <button className="big hl">HIGHLIGHT</button>
          <button className="big must">MUST HAVE</button>
        </div>
        <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
          <button
            className="big txt"
            style={{ flex: '1', fontFamily: 'var(--font-sans)', fontSize: '12px' }}
          >
            มุมกล้อง
          </button>
          <button
            className="big txt"
            style={{ flex: '1', fontFamily: 'var(--font-sans)', fontSize: '12px' }}
          >
            CTA
          </button>
          <button
            className="big"
            style={{
              flex: '1',
              background: 'transparent',
              border: '1.5px dashed var(--stone-2)',
              fontFamily: 'var(--font-sans)',
              fontSize: '12px',
            }}
          >
            + สติกเกอร์ของฉัน
          </button>
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
            marginTop: '10px',
            borderTop: '1px solid var(--hairline)',
            paddingTop: '4px',
          }}
        >
          <button className="tool">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <circle cx="6" cy="6" r="3" />
              <circle cx="6" cy="18" r="3" />
              <path d="M8 8l12 10M8 16L20 6" />
            </svg>
            ตัด
          </button>{' '}
          <button className="tool">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M5 6h14M12 6v13M9 19h6" />
            </svg>
            ข้อความ
          </button>{' '}
          <button className="tool">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 20l4-1 11-11-3-3L5 16z" />
            </svg>
            พู่กัน
          </button>{' '}
          <button className="tool" style={{ color: 'var(--ink)', fontWeight: '700' }}>
            <span
              style={{
                width: '36px',
                height: '28px',
                borderRadius: '14px',
                background: 'var(--lime)',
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
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 4h16v10l-6 6H4zM14 20v-6h6" />
              </svg>
            </span>
            สติกเกอร์
          </button>{' '}
          <button className="tool">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <rect x="3" y="6" width="18" height="13" rx="2" />
              <circle cx="12" cy="12.5" r="3.5" />
            </svg>
            แคปเฟรม
          </button>
        </div>
      </section>
    </Screen>
  );
}
