import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './HiCheckIn.css';

/** S5 · ลงยัง? */
export default function HiCheckIn() {
  return (
    <Screen id="HiCheckIn" height={844}>
      <div className="hd">
        <IconButton label="ปิด" to={screenPath('StudioCalendar')}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1B1B18"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </IconButton>
        <div className="ht" />
        <span className="mono sm mut">พฤ. 8 ต.ค. · 19:00</span>
      </div>
      <div className="wrap">
        <section className="card dark" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
            <span
              style={{
                width: '64px',
                height: '84px',
                borderRadius: '14px',
                background: 'var(--olive)',
                border: '3px solid var(--ink-3)',
                flex: 'none',
              }}
            />
            <div style={{ flex: '1' }}>
              <div style={{ fontSize: '24px', fontWeight: '700', lineHeight: '1.2' }}>
                ถึงเวลาแล้ว
                <br />
                ลงยัง?
              </div>
              <div className="sm" style={{ color: 'var(--stone-3)', marginTop: '4px' }}>
                คาเฟ่ลับหลังมอ · TikTok + Reels
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', marginTop: '18px', position: 'relative' }}>
            <span
              style={{
                position: 'absolute',
                left: '12%',
                right: '12%',
                top: '13px',
                height: '2px',
                background: '#3A3A35',
              }}
            />{' '}
            <span
              style={{
                position: 'absolute',
                left: '12%',
                width: '50%',
                top: '13px',
                height: '2px',
                background: 'var(--lime)',
              }}
            />{' '}
            <span className="stp">
              <span className="dt" style={{ background: 'var(--lime)' }}>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1B1B18"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
              </span>
              บรีฟ
            </span>{' '}
            <span className="stp">
              <span className="dt" style={{ background: 'var(--lime)' }}>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1B1B18"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
              </span>
              ถ่าย
            </span>{' '}
            <span className="stp" style={{ color: '#fff', fontWeight: '600' }}>
              <span className="dt" style={{ background: 'var(--lime)' }}>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1B1B18"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12l5 5 9-10" />
                </svg>
              </span>
              ตัดต่อ
            </span>{' '}
            <span className="stp" style={{ color: '#fff', fontWeight: '600' }}>
              <span
                className="dt"
                style={{ background: 'var(--ink)', border: '2px solid var(--lime)' }}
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
              โพสต์
            </span>
          </div>
        </section>
        <section className="card">
          <label htmlFor="lk" className="lbl">
            ลงแล้ว? แปะลิงก์โพสต์
          </label>
          <div
            style={{
              marginTop: '8px',
              height: '52px',
              borderRadius: '16px',
              background: 'var(--surface-3)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '0 8px 0 12px',
            }}
          >
            <span className="fav" style={{ background: '#111' }}>
              T
            </span>{' '}
            <input
              id="lk"
              defaultValue="tiktok.com/@[ชื่อช่อง]/video/[…]"
              style={{
                flex: '1',
                minWidth: '0',
                border: '0',
                background: 'transparent',
                font: '500 13px var(--font-mono)',
                outline: 'none',
              }}
            />{' '}
            <span className="tg" style={{ background: 'var(--lime)', color: 'var(--ink)' }}>
              เจอแล้ว
            </span>
          </div>
          <div className="sm mut" style={{ marginTop: '8px', lineHeight: '1.45' }}>
            {'แปะลิงก์ = นับว่า '}
            <b style={{ color: 'var(--ink)' }}>โพสต์จริง</b>
            {' และผูกกับบรีฟ ผลจะมาใน 24 ชม. · ลงหลายที่แปะเพิ่มได้'}
          </div>
          <Link to={screenPath('HomeMain')} className="btn bl" style={{ marginTop: '12px' }}>
            ลงแล้ว · นับ streak
          </Link>
        </section>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn bs" style={{ flex: '1', height: '48px', fontSize: '14px' }}>
            ขอเลื่อน
          </button>{' '}
          <button className="btn bs" style={{ flex: '1', height: '48px', fontSize: '14px' }}>
            ข้ามครั้งนี้
          </button>
        </div>
        <div className="sm mut" style={{ textAlign: 'center' }}>
          เลื่อนได้ 1 ครั้ง/สัปดาห์ ไม่เสีย streak · เหลือ 1 ครั้ง
        </div>
        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '10px' }}
        >
          <div className="card" style={{ padding: '14px' }}>
            <span className="lbl">Streak</span>
            <div style={{ fontSize: '22px', fontWeight: '700' }}>
              {'6 '}
              <span className="sm" style={{ fontWeight: '500' }}>
                สัปดาห์
              </span>
            </div>
            <div style={{ display: 'flex', gap: '3px', marginTop: '6px' }}>
              <i
                style={{ flex: '1', height: '6px', borderRadius: '3px', background: 'var(--ink)' }}
              />
              <i
                style={{ flex: '1', height: '6px', borderRadius: '3px', background: 'var(--ink)' }}
              />
              <i
                style={{ flex: '1', height: '6px', borderRadius: '3px', background: 'var(--line)' }}
              />
            </div>
            <div className="sm mut" style={{ marginTop: '4px' }}>
              สัปดาห์นี้ 2/3
            </div>
          </div>
          <Link to={screenPath('HiCommunity')} className="card" style={{ padding: '14px' }}>
            <span className="lbl">มิชชัน</span>
            <div
              style={{ fontSize: '13px', fontWeight: '600', lineHeight: '1.35', marginTop: '4px' }}
            >
              ลงต่อเนื่อง 8 สัปดาห์ ปลดล็อก consult
            </div>
            <div
              style={{
                height: '6px',
                borderRadius: '3px',
                background: 'var(--paper)',
                marginTop: '8px',
              }}
            >
              <div
                style={{
                  width: '75%',
                  height: '6px',
                  borderRadius: '3px',
                  background: 'var(--ink)',
                }}
              />
            </div>
          </Link>
        </div>
      </div>
    </Screen>
  );
}
