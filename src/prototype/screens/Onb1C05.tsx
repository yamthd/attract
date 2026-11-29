import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './Onb1C05.css';

/** 05 · คำถาม 1/4 ชื่อ */
export default function Onb1C05() {
  return (
    <Screen id="Onb1C05" height={844}>
      <div style={{ padding: '18px 20px 0', display: 'flex', alignItems: 'center', gap: '14px' }}>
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
        <div
          className="qp"
          role="progressbar"
          aria-valuenow={1}
          aria-valuemin={0}
          aria-valuemax={4}
        >
          <i className="on" />
          <i />
          <i />
          <i />
        </div>
        <span className="mono mut" style={{ fontSize: '12px', width: '30px', textAlign: 'right' }}>
          1/4
        </span>
      </div>
      <div style={{ padding: '26px 24px 0' }}>
        <h1 className="h1">ให้เราเรียกคุณว่าอะไรดี?</h1>
        <p className="sub">ชื่อนี้แสดงในโปรไฟล์ เปลี่ยนได้ทุกเมื่อ</p>
      </div>
      <div style={{ padding: '24px 24px 0' }}>
        <label style={{ display: 'block' }}>
          <span className="fld">ชื่อที่แสดง</span>
          <input
            className="inp"
            type="text"
            defaultValue="มิ้นท์"
            style={{ borderColor: 'var(--ink)' }}
          />
        </label>
      </div>
      <div className="foot">
        <Link to={screenPath('Onb1C06')} className="btn bd">
          ถัดไป
        </Link>
      </div>
    </Screen>
  );
}
