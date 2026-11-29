import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './Onb1C08.css';

/** 08 · คำถาม 4/4 จังหวะ */
export default function Onb1C08() {
  return (
    <Screen id="Onb1C08" height={844}>
      <div style={{ padding: '18px 20px 0', display: 'flex', alignItems: 'center', gap: '14px' }}>
        <IconButton label="กลับ" to={screenPath('Onb1C07')}>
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
          aria-valuenow={4}
          aria-valuemin={0}
          aria-valuemax={4}
        >
          <i className="on" />
          <i className="on" />
          <i className="on" />
          <i className="on" />
        </div>
        <span className="mono mut" style={{ fontSize: '12px', width: '30px', textAlign: 'right' }}>
          4/4
        </span>
      </div>
      <div style={{ padding: '22px 24px 0' }}>
        <h1 className="h1">อยากลงบ่อยแค่ไหน?</h1>
        <p className="sub">เลือกจังหวะที่ทำได้จริง แอปจะตั้งเป้าและเตือนตามนี้</p>
      </div>
      <div
        style={{ padding: '20px 16px 0', display: 'flex', flexDirection: 'column', gap: '10px' }}
      >
        <label className="gc">
          <span className="gi" style={{ gap: '3px', alignItems: 'flex-end', padding: '10px 8px' }}>
            <i
              style={{
                display: 'block',
                width: '6px',
                height: '100%',
                borderRadius: '3px',
                background: 'var(--ink)',
              }}
            />
            <i
              style={{
                display: 'block',
                width: '6px',
                height: '100%',
                borderRadius: '3px',
                background: 'var(--ink)',
              }}
            />
            <i
              style={{
                display: 'block',
                width: '6px',
                height: '100%',
                borderRadius: '3px',
                background: 'var(--ink)',
              }}
            />
            <i
              style={{
                display: 'block',
                width: '6px',
                height: '100%',
                borderRadius: '3px',
                background: 'var(--ink)',
              }}
            />
            <i
              style={{
                display: 'block',
                width: '6px',
                height: '100%',
                borderRadius: '3px',
                background: 'var(--ink)',
              }}
            />
          </span>
          <span style={{ flex: '1', lineHeight: '1.35' }}>
            <b style={{ fontSize: '15px' }}>ทุกวัน</b>
            <br />
            <span className="mut" style={{ fontSize: '12px' }}>
              มี streak รายวัน · เหมาะกับคนมีเวลา
            </span>
          </span>
          <input
            type="radio"
            name="r"
            style={{ width: '22px', height: '22px', margin: '0', accentColor: 'var(--ink)' }}
          />
        </label>{' '}
        <label className="gc on">
          <span className="gi" style={{ gap: '3px', alignItems: 'flex-end', padding: '10px 8px' }}>
            <i
              style={{
                display: 'block',
                width: '6px',
                height: '100%',
                borderRadius: '3px',
                background: 'var(--ink)',
              }}
            />
            <i
              style={{
                display: 'block',
                width: '6px',
                height: '30%',
                borderRadius: '3px',
                background: 'var(--stone)',
              }}
            />
            <i
              style={{
                display: 'block',
                width: '6px',
                height: '100%',
                borderRadius: '3px',
                background: 'var(--ink)',
              }}
            />
            <i
              style={{
                display: 'block',
                width: '6px',
                height: '30%',
                borderRadius: '3px',
                background: 'var(--stone)',
              }}
            />
            <i
              style={{
                display: 'block',
                width: '6px',
                height: '100%',
                borderRadius: '3px',
                background: 'var(--ink)',
              }}
            />
          </span>
          <span style={{ flex: '1', lineHeight: '1.35' }}>
            <b style={{ fontSize: '15px' }}>2–3 ครั้ง/สัปดาห์</b>
            <br />
            <span className="mut" style={{ fontSize: '12px' }}>
              เป้ารายสัปดาห์ · เลื่อนวันได้ไม่เสีย streak
            </span>
          </span>
          <input
            type="radio"
            name="r"
            defaultChecked
            style={{ width: '22px', height: '22px', margin: '0', accentColor: 'var(--ink)' }}
          />
        </label>{' '}
        <label className="gc">
          <span className="gi" style={{ gap: '3px', alignItems: 'flex-end', padding: '10px 8px' }}>
            <i
              style={{
                display: 'block',
                width: '6px',
                height: '30%',
                borderRadius: '3px',
                background: 'var(--stone)',
              }}
            />
            <i
              style={{
                display: 'block',
                width: '6px',
                height: '30%',
                borderRadius: '3px',
                background: 'var(--stone)',
              }}
            />
            <i
              style={{
                display: 'block',
                width: '6px',
                height: '100%',
                borderRadius: '3px',
                background: 'var(--ink)',
              }}
            />
            <i
              style={{
                display: 'block',
                width: '6px',
                height: '30%',
                borderRadius: '3px',
                background: 'var(--stone)',
              }}
            />
            <i
              style={{
                display: 'block',
                width: '6px',
                height: '30%',
                borderRadius: '3px',
                background: 'var(--stone)',
              }}
            />
          </span>
          <span style={{ flex: '1', lineHeight: '1.35' }}>
            <b style={{ fontSize: '15px' }}>สัปดาห์ละครั้ง</b>
            <br />
            <span className="mut" style={{ fontSize: '12px' }}>
              มีวันเตรียม + วันโพสต์ · ไม่กดดัน
            </span>
          </span>
          <input
            type="radio"
            name="r"
            style={{ width: '22px', height: '22px', margin: '0', accentColor: 'var(--ink)' }}
          />
        </label>
      </div>
      <div className="mut" style={{ padding: '14px 24px 0', fontSize: '12px' }}>
        แนะนำสำหรับคนเริ่มใหม่: 2–3 ครั้ง/สัปดาห์ · เปลี่ยนได้ทุกเมื่อ
      </div>
      <div className="foot">
        <Link to={screenPath('Onb1C09')} className="btn bd">
          ถัดไป
        </Link>
      </div>
    </Screen>
  );
}
