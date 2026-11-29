import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { TabBar } from '../components/TabBar';
import { screenPath } from './paths';
import './StudioCalendar.css';

/** S3 · ปฏิทินทั้งหมด (จาก “ดูปฏิทินทั้งหมด”) */
export default function StudioCalendar() {
  return (
    <Screen id="StudioCalendar" height={1060}>
      <header
        style={{
          padding: '18px 16px 14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <IconButton label="กลับไปสตูดิโอ" to={screenPath('IdeaHome')}>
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
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '17px', fontWeight: '700', lineHeight: '1.2' }}>ปฏิทิน</div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>ทุกโปรเจกต์ · ถัดไป พฤ. 19:00</div>
        </div>
        <IconButton label="ค้นหา">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1B1B18"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="6" />
            <path d="M20 20l-4.5-4.5" />
          </svg>
        </IconButton>
      </header>
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div className="seg">
          <span style={{ background: 'var(--ink)', color: '#fff', fontWeight: '600' }}>สัปดาห์</span>{' '}
          <Link to={screenPath('HiCalMonth')}>เดือน</Link>{' '}
          <Link to={screenPath('GridPlan')}>Feed preview</Link>
        </div>
        <section
          style={{
            background: '#fff',
            borderRadius: '24px',
            padding: '12px 10px',
            boxShadow: '0 8px 24px rgba(30,30,20,.06)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              padding: '0 6px 8px',
            }}
          >
            <span style={{ fontSize: '15px', fontWeight: '700' }}>5 – 11 ต.ค.</span>
            <span style={{ fontSize: '12px', color: 'var(--muted-2)' }}>
              {'เป้า '}
              <b>2/3</b>
              {' โพสต์'}
            </span>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
              gap: '2px',
            }}
          >
            <div className="d">
              จ<b>5</b>
              <span className="dot" />
            </div>
            <div className="d">
              อ<b>6</b>
              <span className="dot">
                <i style={{ background: 'var(--faint)' }} />
              </span>
            </div>
            <div className="d">
              พ<b>7</b>
              <span className="dot" />
            </div>
            <div className="d" style={{ background: 'var(--ink)', color: 'var(--lime)' }}>
              พฤ<b style={{ color: '#fff' }}>8</b>
              <span className="dot">
                <i style={{ background: 'var(--lime)' }} />
                <i style={{ background: '#fff' }} />
              </span>
            </div>
            <div className="d">
              ศ<b>9</b>
              <span className="dot" />
            </div>
            <div className="d">
              ส<b>10</b>
              <span className="dot">
                <i style={{ background: 'var(--lime-deep)' }} />
              </span>
            </div>
            <div className="d" style={{ boxShadow: 'inset 0 -3px 0 var(--lime)' }}>
              อา<b>11</b>
              <span className="dot" />
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              gap: '12px',
              padding: '8px 6px 0',
              fontSize: '10px',
              color: 'var(--muted-2)',
            }}
          >
            <span>
              <i
                style={{
                  display: 'inline-block',
                  width: '6px',
                  height: '6px',
                  borderRadius: '3px',
                  background: 'var(--faint)',
                }}
              />
              {' ถ่าย/ตัด'}
            </span>
            <span>
              <i
                style={{
                  display: 'inline-block',
                  width: '6px',
                  height: '6px',
                  borderRadius: '3px',
                  background: 'var(--lime-deep)',
                }}
              />
              {' โพสต์'}
            </span>
            <span style={{ marginLeft: 'auto' }}>ขีดเขียว = วันปัง</span>
          </div>
        </section>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            padding: '2px 4px 0',
          }}
        >
          <span style={{ fontSize: '15px', fontWeight: '700' }}>พฤ. 8 ต.ค. · วันนี้</span>
          <span style={{ fontSize: '12px', color: 'var(--lime-ink)', fontWeight: '600' }}>
            ช่วงปัง 19–21 น.
          </span>
        </div>
        <div
          style={{ fontSize: '11px', color: 'var(--muted)', padding: '0 4px', marginTop: '-6px' }}
        >
          2 งานนี้มาจากการกด "ลงปฏิทิน" ของบรีฟเดียวกัน แอปตั้งวันถ่าย/ตัดถอยหลังจากวันโพสต์ให้
        </div>
        <Link to={screenPath('HiBrief')} className="ev">
          <span className="tm">14:00</span>
          <span
            style={{
              width: '40px',
              height: '52px',
              borderRadius: '10px',
              background: 'var(--olive)',
              flex: 'none',
            }}
          />
          <span style={{ flex: '1', minWidth: '0' }}>
            <span className="ty" style={{ background: 'var(--surface-2)' }}>
              ตัดต่อ
            </span>
            <br />
            <b style={{ fontSize: '14px' }}>คาเฟ่ลับหลังมอ</b>
            <br />
            <span style={{ fontSize: '11px', color: 'var(--muted)' }}>
              เปิดบรีฟ · 6 ช็อต · ตั้งจากวันโพสต์
            </span>
          </span>
        </Link>{' '}
        <Link
          to={screenPath('HiCheckIn')}
          className="ev"
          style={{ boxShadow: '0 0 0 2px var(--ink), 0 6px 18px rgba(30,30,20,.05)' }}
        >
          <span className="tm">19:00</span>
          <span
            style={{
              width: '40px',
              height: '52px',
              borderRadius: '10px',
              background: 'var(--olive)',
              flex: 'none',
            }}
          />
          <span style={{ flex: '1', minWidth: '0' }}>
            <span className="ty" style={{ background: 'var(--lime)' }}>
              โพสต์
            </span>
            <br />
            <b style={{ fontSize: '14px' }}>คาเฟ่ลับหลังมอ</b>
            <br />
            <span style={{ fontSize: '11px', color: 'var(--muted)' }}>
              TikTok + IG Reels · เตือน 18:30
            </span>
          </span>
        </Link>
        <section
          style={{
            borderRadius: '24px',
            border: '1.5px dashed var(--stone-2)',
            padding: '12px 14px',
          }}
        >
          <div className="lbl">บรีฟที่ยังไม่มีวันโพสต์</div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginTop: '10px' }}>
            <span
              style={{
                width: '40px',
                height: '52px',
                borderRadius: '10px',
                background: '#E2C9B6',
                flex: 'none',
              }}
            />{' '}
            <span style={{ flex: '1', minWidth: '0' }}>
              <b style={{ fontSize: '14px' }}>โต๊ะทำงานมุมใหม่</b>
              <br />
              <span style={{ fontSize: '11px', color: 'var(--muted)' }}>
                แนะนำ: อา. 11 ต.ค. 19:00
              </span>
            </span>{' '}
            <Link
              to={screenPath('HiAddPost')}
              style={{
                height: '36px',
                padding: '0 14px',
                borderRadius: '18px',
                background: 'var(--ink)',
                color: '#fff',
                fontSize: '12px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'none',
              }}
            >
              ลงวันนี้
            </Link>
          </div>
          <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '8px' }}>
            หรือลากไปวางบนวันในแถบสัปดาห์
          </div>
        </section>
      </div>
      <Link
        to={screenPath('HiAddPost')}
        aria-label="เพิ่มโพสต์"
        style={{
          position: 'absolute',
          right: '20px',
          bottom: '104px',
          width: '60px',
          height: '60px',
          borderRadius: '30px',
          background: 'var(--lime)',
          boxShadow: '0 8px 22px rgba(120,140,20,.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#1B1B18"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </Link>
      <TabBar active="studio" />
    </Screen>
  );
}
