import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './Onb1C03.css';

/** 03 · กรอกอีเมล */
export default function Onb1C03() {
  return (
    <Screen id="Onb1C03" height={844}>
      <div style={{ padding: '18px 20px 0' }}>
        <IconButton label="กลับ" to={screenPath('Onb1C02')}>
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
        <h1 className="h1">อีเมลของคุณ</h1>
        <p className="sub">เราจะส่งรหัส 6 หลักไปยืนยัน</p>
      </div>
      <div style={{ padding: '24px 24px 0' }}>
        <label style={{ display: 'block' }}>
          <span className="fld">อีเมล</span>
          <input
            className="inp"
            type="email"
            defaultValue="mint.beautylife@gmail.com"
            autoComplete="email"
            style={{ borderColor: 'var(--ink)' }}
          />
        </label>
      </div>
      <div className="foot">
        <Link to={screenPath('Onb1C04')} className="btn bd">
          ส่งรหัสยืนยัน
        </Link>
      </div>
    </Screen>
  );
}
