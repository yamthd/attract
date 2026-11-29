import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './Onb1C04.css';

/** 04 · ใส่รหัสยืนยัน 6 หลัก */
export default function Onb1C04() {
  return (
    <Screen id="Onb1C04" height={844}>
      <div style={{ padding: '18px 20px 0' }}>
        <IconButton label="กลับ" to={screenPath('Onb1C03')}>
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
      </div>
      <div style={{ padding: '26px 24px 0' }}>
        <h1 className="h1">ใส่รหัสยืนยัน</h1>
        <p className="sub">
          {'ส่งไปที่ '}
          <b style={{ color: 'var(--ink)' }}>mint.beautylife@gmail.com</b>
          {' · '}
          <Link
            to={screenPath('Onb1C03')}
            style={{ textDecoration: 'underline', fontWeight: '600' }}
          >
            เปลี่ยนอีเมล
          </Link>
        </p>
      </div>
      <div style={{ padding: '26px 24px 0' }}>
        <div className="otp" aria-label="รหัส 6 หลัก">
          <span>4</span>
          <span>8</span>
          <span>2</span>
          <span>9</span>
          <span className="cur" />
          <span />
        </div>
        <div className="mut" style={{ fontSize: '13px', marginTop: '14px' }}>
          {'ไม่ได้รับรหัส? '}
          <span className="mono">ส่งใหม่ได้ใน 0:42</span>
        </div>
        <div
          className="card"
          style={{
            marginTop: '22px',
            padding: '12px 14px',
            background: '#F6F6F3',
            boxShadow: 'none',
            display: 'flex',
            gap: '10px',
            alignItems: 'center',
            fontSize: '12px',
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#55554F"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 8v5M12 16h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z" />
          </svg>
          <span className="mut">ใส่ครบ 6 หลักแล้วไปต่อให้อัตโนมัติ · เช็กในโฟลเดอร์สแปมด้วย</span>
        </div>
      </div>
      <div className="foot">
        <Link to={screenPath('Onb1C05')} className="btn bd">
          ยืนยัน
        </Link>
      </div>
    </Screen>
  );
}
