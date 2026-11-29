import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { TabBar } from '../components/TabBar';
import { screenPath } from './paths';
import './HomeMain.css';

/** P1 · Home */
export default function HomeMain() {
  return (
    <Screen id="HomeMain" height={1060}>
      <header
        style={{ padding: '20px 16px 8px', display: 'flex', alignItems: 'center', gap: '12px' }}
      >
        <Link
          to={screenPath('HiProfile')}
          aria-label="โปรไฟล์"
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '22px',
            background: 'var(--olive)',
            border: '3px solid #fff',
            flex: 'none',
          }}
        ></Link>
        <div style={{ flex: '1' }}>
          <div style={{ fontSize: '13px', color: 'var(--muted)' }}>สวัสดี [ชื่อ]</div>
          <div style={{ fontSize: '20px', fontWeight: '700', lineHeight: '1.2' }}>
            วันนี้มีโพสต์ 1 ชิ้น
          </div>
        </div>
        <IconButton label="แจ้งเตือน">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1B1B18"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4" />
          </svg>
        </IconButton>
      </header>
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <section className="card" style={{ background: 'var(--ink)', color: '#fff' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="lbl" style={{ color: '#A9A9A2' }}>
              งานวันนี้ · 19:00
            </span>{' '}
            <span
              style={{
                height: '28px',
                padding: '0 10px',
                borderRadius: '14px',
                background: 'rgba(221,243,91,.16)',
                color: 'var(--lime)',
                fontSize: '12px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              streak 6 สัปดาห์
            </span>
          </div>
          <div style={{ fontSize: '19px', fontWeight: '700', marginTop: '6px' }}>คาเฟ่ลับหลังมอ</div>
          <div style={{ fontSize: '12px', color: 'var(--stone-3)' }}>
            TikTok + IG Reels · ใช้ preset รีวิวร้าน
          </div>
          <div style={{ display: 'flex', gap: '4px', marginTop: '12px' }}>
            <span style={{ flex: '1' }}>
              <span
                style={{
                  display: 'block',
                  height: '6px',
                  borderRadius: '3px',
                  background: 'var(--lime)',
                }}
              />
              <span style={{ fontSize: '10px', color: 'var(--stone-3)' }}>บรีฟ</span>
            </span>{' '}
            <span style={{ flex: '1' }}>
              <span
                style={{
                  display: 'block',
                  height: '6px',
                  borderRadius: '3px',
                  background: 'var(--lime)',
                }}
              />
              <span style={{ fontSize: '10px', color: 'var(--stone-3)' }}>ถ่าย</span>
            </span>{' '}
            <span style={{ flex: '1' }}>
              <span
                style={{
                  display: 'block',
                  height: '6px',
                  borderRadius: '3px',
                  background: '#4A4A44',
                }}
              />
              <span style={{ fontSize: '10px', color: '#fff', fontWeight: '600' }}>ตัดต่อ</span>
            </span>{' '}
            <span style={{ flex: '1' }}>
              <span
                style={{
                  display: 'block',
                  height: '6px',
                  borderRadius: '3px',
                  background: '#4A4A44',
                }}
              />
              <span style={{ fontSize: '10px', color: 'var(--stone-3)' }}>โพสต์</span>
            </span>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
            <Link
              to={screenPath('HiBrief')}
              className="btn"
              style={{ flex: '1', background: 'var(--lime)', color: 'var(--ink)' }}
            >
              เปิดบรีฟไปตัดต่อ
            </Link>{' '}
            <Link
              to={screenPath('HiCheckIn')}
              className="btn"
              style={{ background: 'var(--ink-3)', color: '#fff' }}
            >
              ลงแล้ว
            </Link>
          </div>
        </section>
        <Link
          to={screenPath('PostInsight')}
          className="card"
          style={{ display: 'block', textDecoration: 'none' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="lbl">Insight สัปดาห์นี้</span>
            <span style={{ fontSize: '12px', color: 'var(--muted)' }}>จาก 3 โพสต์ล่าสุด</span>
          </div>
          <div style={{ fontSize: '17px', fontWeight: '700', lineHeight: '1.4', marginTop: '8px' }}>
            คลิปที่เปิดด้วย
            <span style={{ background: 'var(--lime)', padding: '0 4px', borderRadius: '4px' }}>
              คำถาม
            </span>
            {' มีคนดูจบมากกว่าคลิปอื่นเกือบ 2 เท่า'}
          </div>
          <svg
            style={{ marginTop: '12px', display: 'block' }}
            width="326"
            height="56"
            viewBox="0 0 326 56"
            fill="none"
          >
            <rect x="0" y="6" width="248" height="18" rx="9" fill="#1B1B18" />
            <text x="256" y="20" fontFamily="IBM Plex Mono" fontSize="11" fill="#1B1B18">
              58%
            </text>
            <rect x="0" y="32" width="130" height="18" rx="9" fill="#CFCFC9" />
            <text x="138" y="46" fontFamily="IBM Plex Mono" fontSize="11" fill="#6A6A64">
              31%
            </text>
          </svg>
          <div
            style={{
              display: 'flex',
              gap: '12px',
              fontSize: '11px',
              color: 'var(--muted)',
              marginTop: '2px',
            }}
          >
            <span>■ เปิดด้วยคำถาม</span>
            <span style={{ color: 'var(--faint)' }}>■ เปิดแบบอื่น</span>
            <span style={{ marginLeft: 'auto' }}>% ดูจบ</span>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
            <span className="btn" style={{ flex: '1', background: 'var(--ink)', color: '#fff' }}>
              ทำคลิปต่อแบบนี้
            </span>{' '}
            <span className="btn" style={{ background: 'var(--surface-2)' }}>
              ดูเหตุผล
            </span>
          </div>
        </Link>
        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px' }}
        >
          <Link
            to={screenPath('MonthlyReport')}
            className="card"
            style={{ textDecoration: 'none', padding: '14px' }}
          >
            <span className="lbl">สุขภาพแอค</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '8px' }}>
              <svg width="56" height="56" viewBox="0 0 56 56">
                <circle cx="28" cy="28" r="23" fill="none" stroke="#ECECE8" strokeWidth="7" />
                <circle
                  cx="28"
                  cy="28"
                  r="23"
                  fill="none"
                  stroke="#1B1B18"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray="104 145"
                  transform="rotate(-90 28 28)"
                />
                <text
                  x="28"
                  y="33"
                  textAnchor="middle"
                  fontFamily="Anuphan"
                  fontWeight="700"
                  fontSize="16"
                  fill="#1B1B18"
                >
                  72
                </text>
              </svg>
              <div style={{ fontSize: '12px', lineHeight: '1.35' }}>
                ความสม่ำเสมอ
                <br />
                <b>ต่ำสุด</b>
              </div>
            </div>
            <div
              style={{
                fontSize: '11px',
                marginTop: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '4px',
                  background: 'var(--lime-deep)',
                }}
              />
              <b>รายงาน ต.ค. พร้อมแล้ว</b>
            </div>
          </Link>{' '}
          <Link
            to={screenPath('GridPlan')}
            className="card"
            style={{ textDecoration: 'none', padding: '14px' }}
          >
            <span className="lbl">Feed preview</span>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '3px',
                marginTop: '8px',
              }}
            >
              <span
                style={{
                  height: '22px',
                  borderRadius: '4px',
                  border: '1.5px dashed var(--lime-deep)',
                  background: 'var(--lime-wash)',
                }}
              />
              <span
                style={{
                  height: '22px',
                  borderRadius: '4px',
                  border: '1.5px dashed var(--lime-deep)',
                  background: 'var(--lime-wash)',
                }}
              />
              <span style={{ height: '22px', borderRadius: '4px', background: 'var(--olive)' }} />{' '}
              <span style={{ height: '22px', borderRadius: '4px', background: 'var(--sand)' }} />
              <span style={{ height: '22px', borderRadius: '4px', background: 'var(--tan)' }} />
              <span style={{ height: '22px', borderRadius: '4px', background: 'var(--moss)' }} />
            </div>
            <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '8px' }}>
              2 ร่างรอลง · ลากเรียงได้
            </div>
          </Link>
        </div>
        <Link
          to={screenPath('HiCommunity')}
          className="card"
          style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            textDecoration: 'none',
            padding: '14px 16px',
          }}
        >
          <span
            className="ic"
            style={{
              background: 'var(--lime-wash)',
              width: '44px',
              height: '44px',
              borderRadius: '22px',
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
            </svg>
          </span>
          <div style={{ flex: '1', minWidth: '0' }}>
            <div style={{ fontSize: '14px', fontWeight: '600' }}>ลงต่อเนื่อง 8 สัปดาห์</div>
            <div
              style={{
                height: '6px',
                borderRadius: '3px',
                background: 'var(--paper)',
                marginTop: '6px',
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
          </div>
          <span style={{ font: '600 12px var(--font-mono)' }}>6/8</span>
        </Link>
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              padding: '4px 4px 8px',
            }}
          >
            <span style={{ fontSize: '15px', fontWeight: '700' }}>ไอเดียรอทำ</span>
            <Link to={screenPath('IdeaHome')} style={{ fontSize: '12px' }}>
              ดูถัง
            </Link>
          </div>
          <div style={{ display: 'flex', gap: '10px', overflow: 'hidden' }}>
            <Link
              to={screenPath('IdeaHome')}
              style={{
                flex: 'none',
                width: '112px',
                background: '#fff',
                borderRadius: '16px',
                padding: '5px',
                textDecoration: 'none',
                transform: 'rotate(-2deg)',
                boxShadow: '0 6px 16px rgba(30,30,20,.08)',
              }}
            >
              <div style={{ height: '120px', borderRadius: '12px', background: 'var(--olive)' }} />
              <div style={{ fontSize: '12px', fontWeight: '600', padding: '6px 4px 2px' }}>
                คาเฟ่ขอนแก่น
              </div>
            </Link>{' '}
            <Link
              to={screenPath('IdeaHome')}
              style={{
                flex: 'none',
                width: '112px',
                background: '#fff',
                borderRadius: '16px',
                padding: '5px',
                textDecoration: 'none',
                transform: 'rotate(2deg)',
                boxShadow: '0 6px 16px rgba(30,30,20,.08)',
              }}
            >
              <div style={{ height: '120px', borderRadius: '12px', background: 'var(--sand)' }} />
              <div style={{ fontSize: '12px', fontWeight: '600', padding: '6px 4px 2px' }}>
                โต๊ะทำงาน
              </div>
            </Link>{' '}
            <Link
              to={screenPath('IdeaHome')}
              style={{
                flex: 'none',
                width: '112px',
                background: '#fff',
                borderRadius: '16px',
                padding: '5px',
                textDecoration: 'none',
                transform: 'rotate(-1deg)',
                boxShadow: '0 6px 16px rgba(30,30,20,.08)',
              }}
            >
              <div style={{ height: '120px', borderRadius: '12px', background: 'var(--sage)' }} />
              <div style={{ fontSize: '12px', fontWeight: '600', padding: '6px 4px 2px' }}>
                Day in my life
              </div>
            </Link>
          </div>
        </div>
      </div>
      <TabBar active="home" />
    </Screen>
  );
}
