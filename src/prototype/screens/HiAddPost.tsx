import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { PlaceholderLink } from '../components/PlaceholderLink';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './HiAddPost.css';

/** S4 · ตั้งเวลาโพสต์ */
export default function HiAddPost() {
  return (
    <Screen id="HiAddPost" height={844}>
      <div
        style={{
          position: 'absolute',
          left: '16px',
          right: '16px',
          top: '30px',
          height: '120px',
          borderRadius: '24px',
          background: '#fff',
          opacity: '.55',
        }}
      />
      <div className="dim" />
      <section className="sheet" style={{ top: '56px' }}>
        <div className="handle" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: '0', fontSize: '20px', fontWeight: '700' }}>ตั้งเวลาโพสต์</h1>
          <IconButton label="ปิด" to={screenPath('HiBrief')}>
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
        </div>
        <Link
          to={screenPath('HiBrief')}
          style={{
            marginTop: '12px',
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            padding: '10px',
            borderRadius: '18px',
            background: 'var(--surface-3)',
          }}
        >
          <span
            style={{ display: 'flex', gap: '2px', width: '72px', height: '48px', flex: 'none' }}
          >
            <i style={{ flex: '1', borderRadius: '6px', background: 'var(--ink)' }} />
            <i style={{ flex: '1', borderRadius: '6px', background: 'var(--olive)' }} />
            <i style={{ flex: '1', borderRadius: '6px', background: 'var(--sage)' }} />
            <i style={{ flex: '1', borderRadius: '6px', background: 'var(--sand)' }} />
          </span>{' '}
          <span style={{ flex: '1', lineHeight: '1.3' }}>
            <b style={{ fontSize: '14px' }}>คาเฟ่ขอนแก่น</b>
            <br />
            <span className="sm mut">บรีฟ EP.2 · ร่าง · must have 1/4</span>
          </span>{' '}
          <span className="sm" style={{ fontWeight: '600' }}>
            เปิด ›
          </span>
        </Link>
        <div style={{ marginTop: '8px' }}>
          <div className="r" style={{ borderTop: '0' }}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#55554F"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <rect x="4" y="5" width="16" height="15" rx="2" />
              <path d="M4 10h16M9 3v4M15 3v4" />
            </svg>
            <span style={{ flex: '1' }}>อา. 11 ต.ค. 2026</span>
            <b className="mono">19:00</b>
          </div>
          <div style={{ padding: '0 0 12px 32px' }}>
            <button className="mini lime" style={{ background: 'var(--lime)' }}>
              ✦ แนะนำ: ช่วงปัง อา. 19–21 น.
            </button>
          </div>
          <div className="r" style={{ alignItems: 'flex-start', paddingTop: '12px' }}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#55554F"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <rect x="3" y="4" width="18" height="16" rx="3" />
              <path d="M10 9l5 3-5 3z" />
            </svg>{' '}
            <span style={{ flex: '1' }}>
              <span className="sm mut">ลงที่ไหน</span>
              <span style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '8px' }}>
                <button className="pf on">
                  <span
                    className="fav"
                    style={{ background: '#111', width: '18px', height: '18px', fontSize: '8px' }}
                  >
                    T
                  </span>
                  TikTok
                </button>
                <button className="pf on">
                  <span
                    className="fav"
                    style={{
                      background: '#C13584',
                      width: '18px',
                      height: '18px',
                      fontSize: '8px',
                    }}
                  >
                    I
                  </span>
                  Reels
                </button>
                <button className="pf">
                  <span
                    className="fav"
                    style={{
                      background: '#E62117',
                      width: '18px',
                      height: '18px',
                      fontSize: '8px',
                    }}
                  >
                    Y
                  </span>
                  Shorts
                </button>
              </span>
            </span>
          </div>
          <div className="r" style={{ alignItems: 'flex-start', padding: '12px 0' }}>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#55554F"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4" />
            </svg>{' '}
            <span style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}
              >
                <span>
                  <span className="sm mut">งานก่อนโพสต์</span>{' '}
                  <span className="tg lime" style={{ color: 'var(--ink)' }}>
                    ตั้งให้อัตโนมัติ
                  </span>
                </span>
                <PlaceholderLink className="sm" style={{ fontWeight: '600' }}>
                  แก้
                </PlaceholderLink>
              </span>
              <span style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '-4px' }}>
                นับถอยหลังจากวันโพสต์ · จะขึ้นในปฏิทินด้วย
              </span>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>
                  <span
                    className="tg"
                    style={{ background: 'var(--surface-2)', color: 'var(--ink-2)' }}
                  >
                    ถ่าย
                  </span>
                  {' ตาม must have'}
                </span>
                <b style={{ fontWeight: '500' }} className="mut">
                  ศ. 9 ต.ค. 14:00
                </b>
              </span>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>
                  <span
                    className="tg"
                    style={{ background: 'var(--surface-2)', color: 'var(--ink-2)' }}
                  >
                    ตัดต่อ
                  </span>
                  {' เปิดบรีฟให้'}
                </span>
                <b style={{ fontWeight: '500' }} className="mut">
                  ส. 10 ต.ค. 14:00
                </b>
              </span>
              <span style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>
                  <span className="tg lime" style={{ color: 'var(--ink)' }}>
                    โพสต์
                  </span>
                  {' เตือนก่อน'}
                </span>
                <b style={{ fontWeight: '500' }} className="mut">
                  30 นาที
                </b>
              </span>
            </span>
          </div>
          <div className="r">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#55554F"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <circle cx="9" cy="8" r="3.5" />
              <circle cx="17" cy="9" r="2.5" />
              <path d="M2 20c.8-3.5 3.5-5 7-5s6.2 1.5 7 5" />
            </svg>
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              ให้เพื่อนช่วยตาม
              <br />
              <span className="sm mut">[เพื่อน A] จะได้แจ้งเตือนถ้าเลยเวลา</span>
            </span>
            <span className="sw" />
          </div>
        </div>
        <div style={{ marginTop: 'auto', display: 'flex', gap: '8px' }}>
          <Link to={screenPath('HiBrief')} className="btn bs" style={{ flex: '1' }}>
            ยกเลิก
          </Link>{' '}
          <Link to={screenPath('StudioCalendar')} className="btn bd" style={{ flex: '1.4' }}>
            ลงปฏิทิน
          </Link>
        </div>
      </section>
    </Screen>
  );
}
