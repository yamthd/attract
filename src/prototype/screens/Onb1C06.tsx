import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './Onb1C06.css';

/** 06 · คำถาม 2/4 แนวคอนเทนต์ */
export default function Onb1C06() {
  return (
    <Screen id="Onb1C06" height={844}>
      <div style={{ padding: '18px 20px 0', display: 'flex', alignItems: 'center', gap: '14px' }}>
        <IconButton label="กลับ" to={screenPath('Onb1C05')}>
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
          aria-valuenow={2}
          aria-valuemin={0}
          aria-valuemax={4}
        >
          <i className="on" />
          <i className="on" />
          <i />
          <i />
        </div>
        <Link
          to={screenPath('Onb1C07')}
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
        <h1 className="h1">ทำคอนเทนต์แนวไหน?</h1>
        <p className="sub">เลือกได้สูงสุด 3 แนว · ใช้แนะนำไอเดียและ preset ให้ตรงขึ้น</p>
      </div>
      <div style={{ padding: '20px 20px 0', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        <button className="ch on" aria-pressed="true">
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
          {' Lifestyle & Beauty'}
        </button>
        <button className="ch on" aria-pressed="true">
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
          {' อาหาร'}
        </button>
        <button className="ch" aria-pressed="false">
          ท่องเที่ยว
        </button>
        <button className="ch" aria-pressed="false">
          แฟชั่น
        </button>
        <button className="ch" aria-pressed="false">
          เทคโนโลยี
        </button>
        <button className="ch" aria-pressed="false">
          การเงิน
        </button>
        <button className="ch" aria-pressed="false">
          เกม
        </button>
        <button className="ch" aria-pressed="false">
          การศึกษา
        </button>
        <button className="ch" aria-pressed="false">
          สัตว์เลี้ยง
        </button>
        <button className="ch" aria-pressed="false">
          ฟิตเนส
        </button>
        <button className="ch" aria-pressed="false">
          อื่นๆ
        </button>
      </div>
      <div className="mono mut" style={{ padding: '14px 24px 0', fontSize: '12px' }}>
        เลือกแล้ว 2/3
      </div>
      <div className="foot">
        <Link to={screenPath('Onb1C07')} className="btn bd">
          ถัดไป
        </Link>
      </div>
    </Screen>
  );
}
