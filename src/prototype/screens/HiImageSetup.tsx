import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { PlaceholderLink } from '../components/PlaceholderLink';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './HiImageSetup.css';

/** M2 · ตั้งค่ารูป */
export default function HiImageSetup() {
  return (
    <Screen id="HiImageSetup" height={1080}>
      <div className="hd">
        <IconButton label="กลับ" to={screenPath('HiImagePick')}>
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
        <div className="ht">
          <b>
            {'ตั้งค่ารูป '}
            <span style={{ font: '600 14px var(--font-sans)', color: 'var(--muted)' }}>1 / 4</span>
          </b>
          <span>ลง EP.2 คาเฟ่ขอนแก่น</span>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '10px', padding: '0 16px', alignItems: 'center' }}>
        <div
          style={{
            position: 'relative',
            width: '236px',
            height: '300px',
            borderRadius: '22px',
            background: 'var(--tan)',
            border: '6px solid #fff',
            boxShadow: '0 14px 30px rgba(30,30,20,.16)',
            flex: 'none',
          }}
        >
          <span
            className="mono"
            style={{
              position: 'absolute',
              left: '12px',
              top: '12px',
              fontSize: '10px',
              color: 'rgba(27,27,24,.6)',
            }}
          >
            แคปโพสต์ IG
          </span>{' '}
          <span
            style={{
              position: 'absolute',
              left: '14px',
              right: '14px',
              top: '176px',
              height: '54px',
              border: '2.5px solid var(--lime)',
              borderRadius: '8px',
              background: 'rgba(221,243,91,.18)',
            }}
          />{' '}
          <span
            className="tg"
            style={{
              position: 'absolute',
              left: '14px',
              top: '154px',
              background: 'var(--lime)',
              color: 'var(--ink)',
            }}
          >
            TEXT
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span
            style={{
              width: '60px',
              height: '76px',
              borderRadius: '12px',
              background: 'var(--sand)',
              border: '3px solid #fff',
            }}
          />{' '}
          <span
            style={{
              width: '60px',
              height: '76px',
              borderRadius: '12px',
              background: 'var(--olive)',
              border: '3px solid #fff',
            }}
          />{' '}
          <span
            style={{
              width: '60px',
              height: '76px',
              borderRadius: '12px',
              background: 'var(--sand)',
              border: '3px solid #fff',
            }}
          />
        </div>
      </div>
      <div className="wrap" style={{ marginTop: '14px' }}>
        <section className="card" style={{ padding: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span className="lbl">ข้อความที่อ่านได้</span>
            <PlaceholderLink className="sm" style={{ fontWeight: '600' }}>
              แก้
            </PlaceholderLink>
          </div>
          <div style={{ fontSize: '15px', fontWeight: '600', lineHeight: '1.4', marginTop: '6px' }}>
            "[แคปชันที่ถอดจากรูป]"
          </div>
        </section>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            padding: '4px 4px 0',
          }}
        >
          <b style={{ fontSize: '15px' }}>เก็บรูปนี้ไว้ใช้เป็น…</b>
          <span className="sm mut">เลือกได้หลายอัน</span>
        </div>
        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px' }}
        >
          <label className="use on">
            <span style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span className="uc" style={{ background: 'var(--lime)' }}>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1B1B18"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
              </span>
            </span>
            <span style={{ lineHeight: '1.3' }}>
              <b style={{ fontSize: '14px' }}>Quote / แคปชัน</b>
              <br />
              <span className="sm mut">ข้อความเข้าโน้ต</span>
            </span>
          </label>{' '}
          <label className="use">
            <span className="uc" style={{ border: '1.5px solid var(--stone)' }} />
            <span style={{ lineHeight: '1.3' }}>
              <b style={{ fontSize: '14px' }}>มุมกล้อง</b>
              <br />
              <span className="sm mut">เข้าช็อตลิสต์ในบรีฟ</span>
            </span>
          </label>{' '}
          <label className="use on">
            <span className="uc" style={{ background: 'var(--lime)' }}>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1B1B18"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12l5 5 9-10" />
              </svg>
            </span>
            <span style={{ lineHeight: '1.3' }}>
              <b style={{ fontSize: '14px' }}>Mood & tone</b>
              <br />
              <span style={{ display: 'flex', gap: '3px', marginTop: '4px' }}>
                <i
                  style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '8px',
                    background: 'var(--tan)',
                  }}
                />
                <i
                  style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '8px',
                    background: '#8C7B66',
                  }}
                />
                <i
                  style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '8px',
                    background: '#E9E1D6',
                  }}
                />
              </span>
            </span>
          </label>{' '}
          <label className="use">
            <span className="uc" style={{ border: '1.5px solid var(--stone)' }} />
            <span style={{ lineHeight: '1.3' }}>
              <b style={{ fontSize: '14px' }}>ไอเดียปก</b>
              <br />
              <span className="sm mut">ใช้ตอนเลือกปกใน Feed</span>
            </span>
          </label>
        </div>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <span className="lbl" style={{ marginRight: '4px' }}>
            สติกเกอร์
          </span>
          <button
            className="mini hook"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '10px' }}
          >
            HOOK
          </button>
          <button
            className="mini must"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              boxShadow: 'inset 0 0 0 2px var(--must-ink)',
            }}
          >
            MUST ✓
          </button>
          <button className="mini hl" style={{ fontFamily: 'var(--font-mono)', fontSize: '10px' }}>
            HIGHLIGHT
          </button>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: '16px',
          right: '16px',
          bottom: '24px',
          display: 'flex',
          gap: '10px',
          alignItems: 'center',
        }}
      >
        <Link to={screenPath('CollectBoard')} className="btn bd" style={{ flex: '1.3' }}>
          ถัดไป: รูป 2
        </Link>
        <label
          className="sm"
          style={{ display: 'flex', gap: '8px', alignItems: 'center', flex: '1' }}
        >
          <input className="ck" type="checkbox" />
          ใช้กับทั้ง 4 รูป
        </label>
      </div>
    </Screen>
  );
}
