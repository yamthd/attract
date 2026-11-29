import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { TabBar } from '../components/TabBar';
import { screenPath } from './paths';
import './IdeaHome.css';

/** S1 · สตูดิโอ (โปรเจกต์ → ไอเดีย / บรีฟ) */
export default function IdeaHome() {
  return (
    <Screen id="IdeaHome" height={1180}>
      <header
        style={{ padding: '20px 16px 12px', display: 'flex', alignItems: 'center', gap: '10px' }}
      >
        <div style={{ flex: '1', fontSize: '24px', fontWeight: '700' }}>สตูดิโอ</div>
      </header>
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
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
              alignItems: 'center',
              padding: '0 6px 6px',
            }}
          >
            <span style={{ fontSize: '15px', fontWeight: '700' }}>
              {'5 – 11 ต.ค. '}
              <span style={{ fontSize: '12px', fontWeight: '400', color: 'var(--muted-2)' }}>
                {'· เป้า '}
                <b>2/3</b>
                {' โพสต์'}
              </span>
            </span>
            <Link
              to={screenPath('StudioCalendar')}
              style={{
                height: '32px',
                padding: '0 0 0 10px',
                display: 'flex',
                alignItems: 'center',
                gap: '2px',
                fontSize: '12px',
                fontWeight: '600',
                textDecoration: 'none',
              }}
            >
              {'ดูทั้งหมด '}
              <span style={{ fontSize: '16px' }}>›</span>
            </Link>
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
              <span className="dl no">-</span>
            </div>
            <div className="d">
              อ<b>6</b>
              <span
                className="dl"
                style={{ background: 'var(--surface-2)', color: 'var(--muted-2)' }}
              >
                ถ่าย
              </span>
            </div>
            <div className="d">
              พ<b>7</b>
              <span className="dl no">-</span>
            </div>
            <div className="d" style={{ background: 'var(--ink)', color: 'var(--lime)' }}>
              พฤ<b style={{ color: '#fff' }}>8</b>
              <span className="dl" style={{ background: 'var(--lime)', color: 'var(--ink)' }}>
                2 งาน
              </span>
            </div>
            <div className="d">
              ศ<b>9</b>
              <span className="dl no">-</span>
            </div>
            <div className="d">
              ส<b>10</b>
              <span
                className="dl"
                style={{ background: 'var(--lime-wash)', color: 'var(--lime-ink)' }}
              >
                โพสต์
              </span>
            </div>
            <div className="d">
              อา<b>11</b>
              <span
                className="dl"
                style={{
                  background: '#fff',
                  border: '1px dashed var(--lime-deep)',
                  color: 'var(--lime-ink)',
                }}
              >
                ว่าง
              </span>
            </div>
          </div>
          <div style={{ padding: '10px 4px 0' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'baseline',
                padding: '0 2px 6px',
              }}
            >
              <span style={{ fontSize: '12px', fontWeight: '700' }}>วันนี้ · พฤ. 8 ต.ค.</span>
              <span style={{ fontSize: '11px', color: 'var(--lime-ink)', fontWeight: '600' }}>
                ช่วงปัง 19–21 น.
              </span>
            </div>
            <div style={{ display: 'flex', gap: '6px' }}>
              <Link to={screenPath('HiCheckIn')} className="tc">
                <span className="tr">
                  19:00
                  <span className="tt" style={{ background: '#E8F59A', color: '#3A430C' }}>
                    ลงคอนเทนต์
                  </span>
                </span>
                <span className="tn">คาเฟ่ลับหลังมอ · TikTok + IG</span>
              </Link>
            </div>
          </div>
        </section>
        <Link
          to={screenPath('IdeaSave')}
          className="card"
          style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            textDecoration: 'none',
            background: '#fff',
            border: '1.5px dashed var(--stone)',
            boxShadow: 'none',
          }}
        >
          <span style={{ position: 'relative', width: '52px', height: '44px', flex: 'none' }}>
            <span
              style={{
                position: 'absolute',
                left: '0',
                top: '4px',
                width: '32px',
                height: '40px',
                borderRadius: '8px',
                background: 'var(--sage)',
                transform: 'rotate(-8deg)',
                border: '2px solid #fff',
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: '18px',
                top: '0',
                width: '32px',
                height: '40px',
                borderRadius: '8px',
                background: 'var(--sand)',
                transform: 'rotate(6deg)',
                border: '2px solid #fff',
              }}
            />
          </span>
          <div style={{ flex: '1', lineHeight: '1.3' }}>
            <div style={{ fontSize: '14px', fontWeight: '600' }}>ยังไม่จัดเข้าโปรเจกต์ · 4</div>
            <div style={{ fontSize: '12px', color: 'var(--muted)' }}>ของที่จดแบบรีบ ๆ รอเลือกที่เก็บ</div>
          </div>
          <span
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
            }}
          >
            จัดเลย
          </span>
        </Link>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            padding: '6px 4px 0',
          }}
        >
          <span style={{ fontSize: '15px', fontWeight: '700' }}>โปรเจกต์</span>
          <span style={{ fontSize: '12px', color: 'var(--muted)' }}>ล่าสุด</span>
        </div>
        <div className="card">
          <Link to={screenPath('IdeaProject')} className="head">
            <div className="fan">
              <span
                style={{
                  left: '0',
                  top: '5px',
                  background: 'var(--sand)',
                  transform: 'rotate(-9deg)',
                }}
              />
              <span
                style={{
                  left: '12px',
                  top: '1px',
                  background: 'var(--moss)',
                  transform: 'rotate(-1deg)',
                }}
              />
              <span
                style={{
                  left: '24px',
                  top: '6px',
                  background: 'var(--olive)',
                  transform: 'rotate(8deg)',
                }}
              />
            </div>
            <div style={{ flex: '1', minWidth: '0' }}>
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                <span className="tag" style={{ background: 'var(--lime)', color: 'var(--ink)' }}>
                  ซีรีส์
                </span>
                <span className="tag" style={{ background: 'var(--ink)', color: '#fff' }}>
                  KIT
                </span>
              </div>
              <div style={{ fontSize: '18px', fontWeight: '700', marginTop: '4px' }}>รีวิวคาเฟ่</div>
              <div style={{ fontSize: '12px', color: 'var(--muted)' }}>3 บอร์ดย่อย · EP.1 – EP.3</div>
            </div>
            <span style={{ fontSize: '20px', color: 'var(--faint-2)' }}>›</span>
          </Link>
          <div className="split">
            <Link to={screenPath('IdeaProject')} className="go">
              <span className="gl">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 8h16l-1.5 12h-13zM3 8l2-4h14l2 4" />
                </svg>
                ไอเดีย<i>›</i>
              </span>{' '}
              <span className="gn">
                <b>24</b>
                <span>3 ยังไม่เข้าบอร์ด</span>
              </span>
            </Link>{' '}
            <Link to={screenPath('StudioBrief')} className="go dk">
              <span className="gl">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 3h7l4 4v14H7zM14 3v4h4" />
                </svg>
                บรีฟ<i>›</i>
              </span>{' '}
              <span className="gn">
                <b>1</b>
                <span>โพสต์ พฤ. 19:00</span>
              </span>
            </Link>
          </div>
        </div>
        <div className="card">
          <Link to={screenPath('IdeaProject')} className="head">
            <div className="fan">
              <span
                style={{
                  left: '2px',
                  top: '5px',
                  background: 'var(--sage)',
                  transform: 'rotate(-7deg)',
                }}
              />
              <span
                style={{
                  left: '20px',
                  top: '2px',
                  background: '#E2C9B6',
                  transform: 'rotate(6deg)',
                }}
              />
            </div>
            <div style={{ flex: '1', minWidth: '0' }}>
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                <span className="tag" style={{ background: 'var(--lime)', color: 'var(--ink)' }}>
                  ซีรีส์
                </span>
              </div>
              <div style={{ fontSize: '18px', fontWeight: '700', marginTop: '4px' }}>
                Vlog วันทำงาน
              </div>
              <div style={{ fontSize: '12px', color: 'var(--muted)' }}>
                2 บอร์ดย่อย · Day in my life, โต๊ะทำงาน
              </div>
            </div>
            <span style={{ fontSize: '20px', color: 'var(--faint-2)' }}>›</span>
          </Link>
          <div className="split">
            <Link to={screenPath('IdeaProject')} className="go">
              <span className="gl">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 8h16l-1.5 12h-13zM3 8l2-4h14l2 4" />
                </svg>
                ไอเดีย<i>›</i>
              </span>{' '}
              <span className="gn">
                <b>9</b>
                <span>1 ยังไม่เข้าบอร์ด</span>
              </span>
            </Link>{' '}
            <Link to={screenPath('StudioBrief')} className="go dk">
              <span className="gl">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 3h7l4 4v14H7zM14 3v4h4" />
                </svg>
                บรีฟ<i>›</i>
              </span>{' '}
              <span className="gn">
                <b>2</b>
                <span>1 ร่าง · ขาดฟุต 2</span>
              </span>
            </Link>
          </div>
        </div>
        <div className="card">
          <Link to={screenPath('IdeaProject')} className="head">
            <div className="fan">
              <span
                style={{
                  left: '12px',
                  top: '4px',
                  background: '#D7E2B0',
                  transform: 'rotate(-3deg)',
                }}
              />
            </div>
            <div style={{ flex: '1', minWidth: '0' }}>
              <span
                className="tag"
                style={{ background: 'var(--surface-2)', color: 'var(--muted-2)' }}
              >
                คลิปเดี่ยว
              </span>
              <div style={{ fontSize: '18px', fontWeight: '700', marginTop: '4px' }}>Skincare</div>
              <div style={{ fontSize: '12px', color: 'var(--muted)' }}>ไม่แยกบอร์ดย่อย</div>
            </div>
            <span style={{ fontSize: '20px', color: 'var(--faint-2)' }}>›</span>
          </Link>
          <div className="split">
            <Link to={screenPath('IdeaProject')} className="go">
              <span className="gl">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 8h16l-1.5 12h-13zM3 8l2-4h14l2 4" />
                </svg>
                ไอเดีย<i>›</i>
              </span>{' '}
              <span className="gn">
                <b>5</b>
                <span>พร้อมทำบรีฟ</span>
              </span>
            </Link>{' '}
            <Link
              to={screenPath('HiPresetPick')}
              className="go"
              style={{ background: '#fff', border: '1.5px dashed var(--stone-2)' }}
            >
              <span className="gl">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 3h7l4 4v14H7zM14 3v4h4" />
                </svg>
                บรีฟ<i>+</i>
              </span>{' '}
              <span className="gn">
                <b style={{ color: 'var(--faint)' }}>0</b>
                <span>เริ่มทำบรีฟแรก</span>
              </span>
            </Link>
          </div>
        </div>
        <Link
          to={screenPath('HiNewProject')}
          style={{
            height: '56px',
            borderRadius: '24px',
            border: '1.5px dashed var(--stone-2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            fontSize: '14px',
            fontWeight: '600',
            textDecoration: 'none',
          }}
        >
          + โปรเจกต์ใหม่
        </Link>
      </div>
      <Link
        to={screenPath('IdeaSave')}
        aria-label="จดไอเดีย"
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
          aria-hidden="true"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </Link>
      <TabBar active="studio" />
    </Screen>
  );
}
