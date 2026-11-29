import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './OnbB13.css';

/** B13 · ผลลัพธ์ → O2 สแกนแอค */
export default function OnbB13() {
  return (
    <Screen id="OnbB13" height={844}>
      <div style={{ padding: '56px 24px 0', textAlign: 'center' }}>
        <span
          className="mono"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            height: '26px',
            padding: '0 12px',
            borderRadius: '13px',
            background: 'var(--lime)',
            fontSize: '10px',
            fontWeight: '600',
          }}
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="#1B1B18" aria-hidden="true">
            <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
          </svg>
          {'ผลลัพธ์ของคุณ '}
        </span>
        <div
          style={{
            margin: '22px auto 0',
            width: '92px',
            height: '92px',
            borderRadius: '46px',
            background: 'var(--ink)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 14px 30px rgba(30,30,20,.22)',
          }}
        >
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#DDF35B"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5zM12 6v14" />
          </svg>
        </div>
        <div style={{ fontSize: '12px', color: 'var(--muted-2)', marginTop: '18px' }}>
          คุณคือครีเอเตอร์สาย
        </div>
        <div style={{ fontSize: '28px', fontWeight: '700', lineHeight: '1.25', marginTop: '2px' }}>
          นักบันทึกเรื่องราว
        </div>
        <div
          className="mono"
          style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '.12em', marginTop: '2px' }}
        >
          THE CHRONICLER
        </div>
        <p style={{ fontSize: '13px', lineHeight: '1.55', color: '#3A3A35', margin: '14px 8px 0' }}>
          [คำอธิบายบุคลิก — รอข้อความจาก Figma] ชอบเล่าเรื่องจากประสบการณ์จริง เก็บรายละเอียดเก่ง
          เหมาะกับคอนเทนต์รีวิวและ vlog
        </p>
      </div>
      <section
        style={{
          margin: '22px 20px 0',
          background: '#fff',
          borderRadius: '24px',
          boxShadow: '0 8px 24px rgba(30,30,20,.06)',
          padding: '4px 0',
        }}
      >
        <div className="row">
          <span className="ri">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 12h4l3-7 4 14 3-7h4" />
            </svg>
          </span>
          <span style={{ flex: '1', lineHeight: '1.35' }}>
            <span className="rl">จังหวะ</span>
            <br />
            <b style={{ fontSize: '14px' }}>2–3 วันต่อสัปดาห์</b>
          </span>
        </div>
        <div className="row">
          <span className="ri">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#1B1B18" aria-hidden="true">
              <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
            </svg>
          </span>
          <span style={{ flex: '1', lineHeight: '1.35' }}>
            <span className="rl">ปณิธาน</span>
            <br />
            <b style={{ fontSize: '14px' }}>Engagement + ฐานผู้ติดตาม</b>
          </span>
        </div>
        <div className="row">
          <span className="ri">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 11l8-7 8 7v9H4z" />
            </svg>
          </span>
          <span style={{ flex: '1', lineHeight: '1.35' }}>
            <span className="rl">สังกัดบ้าน</span>
            <br />
            <b style={{ fontSize: '14px' }}>เรือนบันทึก</b>
          </span>
        </div>
      </section>
      <div style={{ position: 'absolute', left: '20px', right: '20px', bottom: '28px' }}>
        <Link
          to={screenPath('HiScan')}
          style={{
            height: '52px',
            borderRadius: '26px',
            background: 'var(--lime)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            fontSize: '15px',
            fontWeight: '700',
          }}
        >
          {'เริ่มต้นใช้งาน '}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1B1B18"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </Screen>
  );
}
