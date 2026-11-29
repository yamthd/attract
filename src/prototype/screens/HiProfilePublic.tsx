import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './HiProfilePublic.css';

/** U1p · โปรไฟล์สาธารณะ (คนอื่นเห็น) */
export default function HiProfilePublic() {
  return (
    <Screen id="HiProfilePublic" height={1180} style={{ backgroundColor: '#F6F6F2' }}>
      <div
        style={{
          height: '44px',
          background: 'var(--ink)',
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '0 16px',
          fontSize: '12px',
        }}
      >
        <span className="mono" style={{ color: 'var(--lime)', fontWeight: '600' }}>
          ATTRACT
        </span>
        <span style={{ color: 'var(--stone-3)' }}>ดูได้โดยไม่ต้องสมัคร</span>{' '}
        <span style={{ flex: '1' }} />
        <Link to={screenPath('HiProfile')} style={{ color: '#fff', fontWeight: '600' }}>
          ‹ กลับโปรไฟล์
        </Link>
      </div>
      <div
        style={{
          padding: '10px 16px',
          display: 'flex',
          gap: '8px',
          alignItems: 'center',
          background: 'var(--lime)',
          fontSize: '12px',
        }}
      >
        <span style={{ flex: '1' }}>คุณกำลังดูแบบที่คนอื่นเห็น</span>{' '}
        <button
          className="mini"
          style={{ background: 'var(--ink)', color: '#fff', height: '32px' }}
        >
          คัดลอกลิงก์
        </button>{' '}
        <button className="mini" style={{ background: '#fff', height: '32px' }}>
          แชร์ ›
        </button>
      </div>
      <div style={{ padding: '22px 16px 0', textAlign: 'center' }}>
        <span
          style={{
            width: '92px',
            height: '92px',
            borderRadius: '46px',
            background: 'var(--lime)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '36px',
            fontWeight: '700',
            border: '4px solid #fff',
            boxShadow: '0 8px 20px rgba(30,30,20,.12)',
          }}
        >
          ม
        </span>
        <div style={{ fontSize: '24px', fontWeight: '700', marginTop: '8px' }}>มิ้นท์</div>
        <div className="mono" style={{ fontSize: '12px', color: 'var(--muted-2)' }}>
          @mint.beautylife
        </div>
        <div style={{ fontSize: '14px', marginTop: '4px' }}>
          Lifestyle + Beauty creator · กรุงเทพฯ
        </div>
        <div
          style={{
            display: 'inline-flex',
            gap: '6px',
            alignItems: 'center',
            marginTop: '10px',
            height: '30px',
            padding: '0 12px 0 4px',
            borderRadius: '15px',
            background: 'var(--ink)',
            color: '#fff',
            fontSize: '12px',
          }}
        >
          <span
            style={{
              width: '22px',
              height: '22px',
              borderRadius: '11px',
              background: 'var(--ink-3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#DDF35B"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5zM12 6v14" />
            </svg>
          </span>
          {'นักบันทึกเรื่องราว '}
          <span className="mono" style={{ color: 'var(--lime)', fontSize: '9px' }}>
            SILVER
          </span>
        </div>
        <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginTop: '10px' }}>
          <span className="acc">
            <span className="fav" style={{ background: '#C13584' }}>
              I
            </span>
            12.4K
          </span>
          <span className="acc">
            <span className="fav" style={{ background: '#111' }}>
              T
            </span>
            38.1K
          </span>
        </div>
      </div>
      <div className="wrap" style={{ marginTop: '18px' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <div className="stt">
            <b>41</b>
            <span>วันลงติดกัน</span>
          </div>
          <div className="stt">
            <b>96%</b>
            <span>ลงตรงเวลา</span>
          </div>
          <div className="stt">
            <b>28</b>
            <span>Badge</span>
          </div>
        </div>
        <section className="card" style={{ padding: '14px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              padding: '0 2px 10px',
            }}
          >
            <span className="lbl">Badge เด่น</span>
            <span className="sm mut">สะสมแล้ว 28 / 60</span>
          </div>
          <div className="bset">
            <span className="bt">
              <svg
                className="stk"
                width="54"
                height="54"
                viewBox="0 0 64 64"
                style={{ transform: 'rotate(-4deg)' }}
                aria-hidden="true"
              >
                <path
                  d="M43.5,4.3 L48.6,15.4 L59.7,20.5 L55.5,32.0 L59.7,43.5 L48.6,48.6 L43.5,59.7 L32.0,55.5 L20.5,59.7 L15.4,48.6 L4.3,43.5 L8.5,32.0 L4.3,20.5 L15.4,15.4 L20.5,4.3 L32.0,8.5Z"
                  fill="#1B1B18"
                  stroke="#fff"
                  strokeWidth="4.5"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                />
                <text
                  x="32"
                  y="36.5"
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontWeight="700"
                  fontSize="12"
                  fill="#DDF35B"
                >
                  10K
                </text>
              </svg>
              <b>10K</b>
              <i className="rt" style={{ background: 'var(--ink)', color: '#fff' }}>
                EPIC
              </i>
            </span>
            <span className="bt">
              <svg
                className="stk"
                width="54"
                height="54"
                viewBox="0 0 64 64"
                style={{ transform: 'rotate(3deg)' }}
                aria-hidden="true"
              >
                <path
                  d="M32.0,2.5 L57.5,17.2 L57.5,46.8 L32.0,61.5 L6.5,46.8 L6.5,17.2Z"
                  fill="#DDF35B"
                  stroke="#fff"
                  strokeWidth="4.5"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                />
                <path
                  d="M25 19h10l6 6v20H25z M35 19v6h6 M29 31h8 M29 35h8 M29 39h5"
                  fill="none"
                  stroke="#1B1B18"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <b>บรีฟแรก</b>
              <i className="rt" style={{ background: 'var(--lime)', color: 'var(--ink)' }}>
                RARE
              </i>
            </span>
            <span className="bt">
              <svg
                className="stk"
                width="54"
                height="54"
                viewBox="0 0 64 64"
                style={{ transform: 'rotate(-3deg)' }}
                aria-hidden="true"
              >
                <path
                  d="M32.0,2.0 L37.2,6.0 L43.5,4.3 L46.7,10.0 L53.2,10.8 L54.0,17.3 L59.7,20.5 L58.0,26.8 L62.0,32.0 L58.0,37.2 L59.7,43.5 L54.0,46.7 L53.2,53.2 L46.7,54.0 L43.5,59.7 L37.2,58.0 L32.0,62.0 L26.8,58.0 L20.5,59.7 L17.3,54.0 L10.8,53.2 L10.0,46.7 L4.3,43.5 L6.0,37.2 L2.0,32.0 L6.0,26.8 L4.3,20.5 L10.0,17.3 L10.8,10.8 L17.3,10.0 L20.5,4.3 L26.8,6.0Z"
                  fill="#E9DFC8"
                  stroke="#fff"
                  strokeWidth="4.5"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                />
                <path
                  d="M32 19c3 5 9 8 9 15.5a9 9 0 0 1-18 0c0-4 2-6.2 4-8 .2 2.8 1.3 4.6 3 4.6 0-5-1-8.3 2-12.1z"
                  fill="none"
                  stroke="#1B1B18"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
              </svg>
              <b>7 วันติด</b>
              <i className="rt" style={{ background: 'var(--surface-2)', color: 'var(--muted-2)' }}>
                COMMON
              </i>
            </span>
            <span className="bt">
              <svg
                className="stk"
                width="54"
                height="54"
                viewBox="0 0 64 64"
                style={{ transform: 'rotate(4deg)' }}
                aria-hidden="true"
              >
                <path
                  d="M32 3.5L55 11.5V30C55 45 45.5 55 32 60.5C18.5 55 9 45 9 30V11.5Z"
                  fill="#B9C9C6"
                  stroke="#fff"
                  strokeWidth="4.5"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                />
                <circle cx="32" cy="31" r="10.5" fill="none" stroke="#1B1B18" strokeWidth="2.2" />
                <path
                  d="M32 25.5v5.5l4 2.5"
                  fill="none"
                  stroke="#1B1B18"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <b>ตรงเวลา</b>
              <i className="rt" style={{ background: 'var(--lime)', color: 'var(--ink)' }}>
                RARE
              </i>
            </span>
          </div>
        </section>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 4px 8px' }}>
            <span className="lbl">ผลงานล่าสุด</span>
            <span className="sm mut">จาก IG · TikTok</span>
          </div>
          <div
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0,1fr))', gap: '4px' }}
          >
            <span className="pg" style={{ background: 'var(--sand)' }} />
            <span className="pg" style={{ background: 'var(--tan)' }} />
            <span className="pg" style={{ background: 'var(--olive)' }} />
            <span className="pg" style={{ background: 'var(--sage)' }} />
            <span className="pg" style={{ background: '#E2C9B6' }} />
            <span className="pg" style={{ background: 'var(--moss)' }} />
          </div>
        </div>
        <div className="card" style={{ padding: '14px 16px', lineHeight: '1.5' }}>
          <span className="lbl">รับงาน</span>
          <div style={{ fontSize: '13px', marginTop: '4px' }}>
            รีวิวคาเฟ่ · บิวตี้ · ไลฟ์สไตล์ · ถ่ายเองตัดเอง
          </div>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: '16px',
          right: '16px',
          bottom: '24px',
          display: 'flex',
          gap: '8px',
        }}
      >
        <button className="btn bs" style={{ flex: '1' }}>
          ติดตามใน Attract
        </button>{' '}
        <button className="btn bd" style={{ flex: '1.2' }}>
          ติดต่อจ้างงาน
        </button>
      </div>
    </Screen>
  );
}
