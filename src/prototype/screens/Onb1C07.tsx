import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './Onb1C07.css';

/** 07 · คำถาม 3/4 เป้าหมาย */
export default function Onb1C07() {
  return (
    <Screen id="Onb1C07" height={844}>
      <div style={{ padding: '18px 20px 0', display: 'flex', alignItems: 'center', gap: '14px' }}>
        <IconButton label="กลับ" to={screenPath('Onb1C06')}>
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
        <div
          className="qp"
          role="progressbar"
          aria-valuenow={3}
          aria-valuemin={0}
          aria-valuemax={4}
        >
          <i className="on" />
          <i className="on" />
          <i className="on" />
          <i />
        </div>
        <Link
          to={screenPath('Onb1C08')}
          style={{
            minHeight: '44px',
            display: 'flex',
            alignItems: 'center',
            fontSize: '13px',
            fontWeight: '600',
            color: 'var(--muted-2)',
          }}
        >
          ข้าม
        </Link>
      </div>
      <div style={{ padding: '22px 24px 0' }}>
        <h1 className="h1">อยากได้อะไรจากการทำคอนเทนต์?</h1>
        <p className="sub">เลือกได้หลายข้อ · ไม่มีคำตอบผิด</p>
      </div>
      <div
        style={{ padding: '20px 16px 0', display: 'flex', flexDirection: 'column', gap: '10px' }}
      >
        <label className="gc on">
          <span className="gi">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#1B1B18" aria-hidden="true">
              <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
            </svg>
          </span>
          <span style={{ flex: '1', lineHeight: '1.35' }}>
            <b style={{ fontSize: '15px' }}>ยอด Engagement</b>
            <br />
            <span className="mut" style={{ fontSize: '12px' }}>
              ไลก์ แชร์ ยอดดู คอมเมนต์
            </span>
          </span>
          <span className="bx">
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
        </label>{' '}
        <label className="gc on">
          <span className="gi">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c1-4 4-6 7-6s6 2 7 6M17 11a3 3 0 1 0 0-6M22 20c-.5-2.5-2-4-4-4.5" />
            </svg>
          </span>
          <span style={{ flex: '1', lineHeight: '1.35' }}>
            <b style={{ fontSize: '15px' }}>คนติดตามเพิ่มขึ้น</b>
            <br />
            <span className="mut" style={{ fontSize: '12px' }}>
              ขยายฐานผู้ติดตาม
            </span>
          </span>
          <span className="bx">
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
        </label>{' '}
        <label className="gc">
          <span className="gi">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 3c3 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-3-1-5 1-8z" />
            </svg>
          </span>
          <span style={{ flex: '1', lineHeight: '1.35' }}>
            <b style={{ fontSize: '15px' }}>ลงให้สม่ำเสมอ</b>
            <br />
            <span className="mut" style={{ fontSize: '12px' }}>
              สร้างนิสัยลงต่อเนื่อง
            </span>
          </span>
          <span className="bx" />
        </label>{' '}
        <label className="gc">
          <span className="gi">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 7h16v12H4zM9 7V5h6v2" />
            </svg>
          </span>
          <span style={{ flex: '1', lineHeight: '1.35' }}>
            <b style={{ fontSize: '15px' }}>รับงานรีวิว / สปอนเซอร์</b>
            <br />
            <span className="mut" style={{ fontSize: '12px' }}>
              ให้แบรนด์เห็นช่อง
            </span>
          </span>
          <span className="bx" />
        </label>
      </div>
      <div className="foot">
        <Link to={screenPath('Onb1C08')} className="btn bd">
          ถัดไป
        </Link>
      </div>
    </Screen>
  );
}
