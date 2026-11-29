import { Link } from 'react-router-dom';
import { PlaceholderLink } from '../components/PlaceholderLink';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './HiOnboard.css';

/** O1 · Onboarding (ความถี่) */
export default function HiOnboard() {
  return (
    <Screen id="HiOnboard" height={844}>
      <div style={{ padding: '22px 20px 0', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ flex: '1', display: 'flex', gap: '6px' }}>
          <span
            style={{ flex: '1', height: '6px', borderRadius: '3px', background: 'var(--ink)' }}
          />
          <span
            style={{ flex: '1', height: '6px', borderRadius: '3px', background: 'var(--ink)' }}
          />
          <span
            style={{ flex: '1', height: '6px', borderRadius: '3px', background: 'var(--stone)' }}
          />
        </div>
        <Link
          to={screenPath('HomeEmpty')}
          className="sm"
          style={{ fontWeight: '600', minHeight: '44px', display: 'flex', alignItems: 'center' }}
        >
          ข้าม
        </Link>
      </div>
      <div style={{ padding: '12px 20px 0' }}>
        <span className="lbl">2 / 3</span>
        <h1 style={{ margin: '6px 0 0', fontSize: '28px', fontWeight: '700', lineHeight: '1.25' }}>
          ปกติโพสต์บ่อย
          <br />
          แค่ไหนดี?
        </h1>
        <p style={{ margin: '8px 0 0', fontSize: '14px', color: 'var(--muted-2)' }}>
          เลือกจังหวะที่ทำได้จริง แอปจะจัดมิชชันให้ตามนี้ เปลี่ยนทีหลังได้เสมอ
        </p>
      </div>
      <div
        style={{ padding: '18px 16px 0', display: 'flex', flexDirection: 'column', gap: '10px' }}
      >
        <label className="op">
          <input type="radio" name="f" />
          <span className="bars">
            <i style={{ height: '100%' }} />
            <i style={{ height: '100%' }} />
            <i style={{ height: '100%' }} />
            <i style={{ height: '100%' }} />
            <i style={{ height: '100%' }} />
          </span>
          <span style={{ flex: '1', lineHeight: '1.35' }}>
            <b style={{ fontSize: '16px' }}>Sprint · ทุกวัน</b>
            <br />
            <span className="sm mut">มิชชันสั้น 3–4 ขั้น · มี streak รายวัน</span>
          </span>
        </label>{' '}
        <label
          className="op"
          style={{ boxShadow: '0 0 0 2px var(--ink), 0 8px 24px rgba(30,30,20,.06)' }}
        >
          <input type="radio" name="f" defaultChecked />
          <span className="bars">
            <i style={{ height: '100%', background: 'var(--ink)' }} />
            <i style={{ height: '30%' }} />
            <i style={{ height: '100%', background: 'var(--ink)' }} />
            <i style={{ height: '30%' }} />
            <i style={{ height: '100%', background: 'var(--ink)' }} />
          </span>
          <span style={{ flex: '1', lineHeight: '1.35' }}>
            <b style={{ fontSize: '16px' }}>Steady · 2–3 ครั้ง/สัปดาห์</b>
            <br />
            <span className="sm mut">เป้ารายสัปดาห์ยืดหยุ่น · เลื่อนได้ไม่เสีย streak</span>
          </span>
        </label>{' '}
        <label className="op">
          <input type="radio" name="f" />
          <span className="bars">
            <i style={{ height: '30%' }} />
            <i style={{ height: '30%' }} />
            <i style={{ height: '100%' }} />
            <i style={{ height: '30%' }} />
            <i style={{ height: '30%' }} />
          </span>
          <span style={{ flex: '1', lineHeight: '1.35' }}>
            <b style={{ fontSize: '16px' }}>Deep-dive · สัปดาห์ละครั้ง</b>
            <br />
            <span className="sm mut">วันเตรียม + วันโพสต์ · ไม่มี streak กดดัน</span>
          </span>
        </label>
      </div>
      <div
        className="card"
        style={{
          margin: '14px 16px 0',
          padding: '12px 14px',
          display: 'flex',
          gap: '10px',
          alignItems: 'center',
          background: '#F6F6F3',
          boxShadow: 'none',
        }}
      >
        <span className="lbl" style={{ flex: 'none' }}>
          เลือกไว้แล้ว
        </span>{' '}
        <span className="sm" style={{ flex: '1' }}>
          {'เป้า: '}
          <b>ยอดฟอล</b>
          {' · แนว: '}
          <b>รีวิวร้าน · ไลฟ์สไตล์</b>
        </span>{' '}
        <PlaceholderLink className="sm" style={{ fontWeight: '600' }}>
          แก้
        </PlaceholderLink>
      </div>
      <div
        style={{
          position: 'absolute',
          left: '16px',
          right: '16px',
          bottom: '28px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <Link to={screenPath('HiScan')} className="btn bd">
          ถัดไป: เชื่อมแอคเพื่อออดิท
        </Link>{' '}
        <Link
          to={screenPath('HomeEmpty')}
          className="btn bs"
          style={{ height: '48px', fontSize: '14px' }}
        >
          ไว้ก่อน เข้าแอปเลย
        </Link>
      </div>
    </Screen>
  );
}
