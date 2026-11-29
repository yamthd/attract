import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './Onb1C11.css';

/** 11 · กำลังสแกน */
export default function Onb1C11() {
  return (
    <Screen id="Onb1C11" height={844}>
      <div style={{ padding: '70px 24px 0', textAlign: 'center' }}>
        <svg
          width="160"
          height="160"
          viewBox="0 0 140 140"
          role="img"
          aria-label="สแกนแล้ว 68%"
          style={{ display: 'block', margin: '0 auto' }}
        >
          <circle cx="70" cy="70" r="58" fill="none" stroke="#DADAD4" strokeWidth="12" />
          <circle
            cx="70"
            cy="70"
            r="58"
            fill="none"
            stroke="#1B1B18"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="248 365"
            transform="rotate(-90 70 70)"
          />
          <text
            x="70"
            y="80"
            textAnchor="middle"
            fontFamily="Anuphan"
            fontWeight="700"
            fontSize="30"
            fill="#1B1B18"
          >
            68%
          </text>
        </svg>
        <h1 className="h1" style={{ marginTop: '18px' }}>
          กำลังดูช่องของคุณ…
        </h1>
        <p className="sub">ประมาณ 1 นาที · ออกจากหน้านี้ได้ เสร็จแล้วจะแจ้งเตือน</p>
      </div>
      <section className="card" style={{ margin: '20px 16px 0', padding: '4px 16px' }}>
        <div
          style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            minHeight: '44px',
            fontSize: '14px',
            borderTop: '0',
          }}
        >
          <span
            style={{
              width: '24px',
              height: '24px',
              borderRadius: '12px',
              background: 'var(--lime)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
            }}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12l5 5 9-10" />
            </svg>
          </span>
          <span style={{ flex: '1' }}>ดึง 30 โพสต์ล่าสุด</span>
        </div>
        <div
          style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            minHeight: '44px',
            fontSize: '14px',
            borderTop: '1px solid var(--hairline)',
          }}
        >
          <span
            style={{
              width: '24px',
              height: '24px',
              borderRadius: '12px',
              background: 'var(--lime)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
            }}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12l5 5 9-10" />
            </svg>
          </span>
          <span style={{ flex: '1' }}>ดูความสม่ำเสมอ</span>
        </div>
        <div
          style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            minHeight: '44px',
            fontSize: '14px',
            borderTop: '1px solid var(--hairline)',
          }}
        >
          <span
            style={{
              width: '24px',
              height: '24px',
              borderRadius: '12px',
              background: 'var(--ink)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '4px',
                background: 'var(--lime)',
              }}
            />
          </span>
          <span style={{ flex: '1' }}>
            <b>อ่านโทนฟีด + ฮุก</b>
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            minHeight: '44px',
            fontSize: '14px',
            borderTop: '1px solid var(--hairline)',
          }}
        >
          <span
            style={{
              width: '24px',
              height: '24px',
              borderRadius: '12px',
              border: '1.5px dashed var(--faint)',
              flex: 'none',
            }}
          />
          <span style={{ flex: '1' }}>
            <span className="mut">หาช่วงที่คนดูเยอะ</span>
          </span>
        </div>
      </section>
      <div className="foot">
        <Link to={screenPath('Onb1C12')} className="btn bd">
          ดูผล
        </Link>{' '}
        <Link to={screenPath('HomeMain')} className="txl">
          ไปหน้าแรกก่อน
        </Link>
      </div>
    </Screen>
  );
}
