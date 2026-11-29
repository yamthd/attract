import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { TabBar } from '../components/TabBar';
import { screenPath } from './paths';
import './HiCalMonth.css';

/** S3m · ปฏิทินเดือน */
export default function HiCalMonth() {
  return (
    <Screen id="HiCalMonth" height={1000}>
      <header
        style={{ padding: '20px 16px 12px', display: 'flex', alignItems: 'center', gap: '10px' }}
      >
        <div className="h1" style={{ flex: '1' }}>
          สตูดิโอ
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
          >
            <circle cx="11" cy="11" r="6" />
            <path d="M20 20l-4.5-4.5" />
          </svg>
        </IconButton>
      </header>
      <div style={{ padding: '0 16px 16px', display: 'flex', alignItems: 'center', gap: '4px' }}>
        <Link to={screenPath('IdeaHome')} className="pp">
          <span className="pl">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 8h16l-1.5 12h-13zM3 8l2-4h14l2 4" />
            </svg>
            ไอเดีย
          </span>
          <span className="pn">38</span>
          <span className="ps">4 ยังไม่จัด</span>
        </Link>{' '}
        <span className="ar">›</span>{' '}
        <Link to={screenPath('StudioBrief')} className="pp">
          <span className="pl">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 3h7l4 4v14H7zM14 3v4h4" />
            </svg>
            บรีฟ
          </span>
          <span className="pn">3</span>
          <span className="ps">1 รอไฟนอล</span>
        </Link>{' '}
        <span className="ar">›</span>{' '}
        <Link to={screenPath('StudioCalendar')} className="pp on">
          <span className="pl">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="4" y="5" width="16" height="15" rx="2" />
              <path d="M4 10h16M9 3v4M15 3v4" />
            </svg>
            ปฏิทิน
          </span>
          <span className="pn">2</span>
          <span className="ps">ถัดไป พฤ. 19:00</span>
        </Link>
      </div>
      <div className="wrap">
        <div className="seg">
          <Link to={screenPath('StudioCalendar')}>สัปดาห์</Link>
          <span style={{ background: 'var(--ink)', color: '#fff', fontWeight: '600' }}>เดือน</span>
          <Link to={screenPath('GridPlan')}>Feed preview</Link>
        </div>
        <section className="card" style={{ padding: '14px 10px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0 6px 10px',
            }}
          >
            <b style={{ fontSize: '17px' }}>ตุลาคม 2026</b>{' '}
            <span className="sm">
              {'โพสต์ '}
              <b>7</b>
              {' / เป้า 8'}
            </span>
          </div>
          <div className="mg">
            <span className="dh">จ</span>
            <span className="dh">อ</span>
            <span className="dh">พ</span>
            <span className="dh" style={{ color: 'var(--lime-ink)', fontWeight: '700' }}>
              พฤ
            </span>
            <span className="dh">ศ</span>
            <span className="dh">ส</span>
            <span className="dh" style={{ color: 'var(--lime-ink)', fontWeight: '700' }}>
              อา
            </span>{' '}
            <span className="dc o">28</span>
            <span className="dc o">29</span>
            <span className="dc o">30</span>
            <span className="dc b">
              1
              <i className="ch po" style={{ fontStyle: 'normal' }}>
                ✓
              </i>
            </span>
            <span className="dc">2</span>
            <span className="dc">3</span>
            <span className="dc b">
              4
              <i className="ch po" style={{ fontStyle: 'normal' }}>
                ✓
              </i>
            </span>{' '}
            <span className="dc">5</span>
            <span className="dc">
              6
              <i className="ch sh" style={{ fontStyle: 'normal' }}>
                ถ่าย
              </i>
            </span>
            <span className="dc">7</span>
            <span className="dc b" style={{ boxShadow: 'inset 0 0 0 2px var(--ink)' }}>
              8
              <i className="ch po" style={{ fontStyle: 'normal' }}>
                โพสต์
              </i>
            </span>
            <span className="dc">9</span>
            <span className="dc">10</span>
            <span className="dc b">
              11
              <i className="ch plan" style={{ fontStyle: 'normal' }}>
                ร่าง
              </i>
            </span>{' '}
            <span className="dc">12</span>
            <span className="dc">13</span>
            <span className="dc">14</span>
            <span className="dc b">
              15
              <i className="ch plan" style={{ fontStyle: 'normal' }}>
                แผน
              </i>
            </span>
            <span className="dc">16</span>
            <span className="dc">17</span>
            <span className="dc b">18</span> <span className="dc">19</span>
            <span className="dc">20</span>
            <span className="dc">21</span>
            <span className="dc b">
              22
              <i className="ch plan" style={{ fontStyle: 'normal' }}>
                แผน
              </i>
            </span>
            <span className="dc">23</span>
            <span className="dc">24</span>
            <span className="dc b">25</span> <span className="dc">26</span>
            <span className="dc">27</span>
            <span className="dc">28</span>
            <span className="dc b">29</span>
            <span className="dc">30</span>
            <span className="dc">31</span>
            <span className="dc o">1</span>
          </div>
          <div
            style={{
              display: 'flex',
              gap: '12px',
              padding: '10px 6px 0',
              fontSize: '10px',
              color: 'var(--muted-2)',
              flexWrap: 'wrap',
            }}
          >
            <span style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
              <i className="ch po" style={{ width: '16px' }} />
              โพสต์
            </span>{' '}
            <span style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
              <i className="ch sh" style={{ width: '16px' }} />
              ถ่าย/ตัด
            </span>{' '}
            <span style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
              <i className="ch plan" style={{ width: '16px' }} />
              แผน/ร่าง
            </span>{' '}
            <span style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
              <i
                style={{
                  width: '16px',
                  height: '12px',
                  borderRadius: '4px',
                  background: 'var(--lime-wash)',
                }}
              />
              วันปัง
            </span>
          </div>
        </section>
        <Link
          to={screenPath('MonthlyReport')}
          className="card"
          style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '14px 16px' }}
        >
          <span
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '20px',
              background: 'var(--lime-wash)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
            </svg>
          </span>{' '}
          <span style={{ flex: '1', lineHeight: '1.3' }}>
            <b style={{ fontSize: '14px' }}>เป้าเดือนนี้มาจากรายงาน ก.ย.</b>
            <br />
            <span className="sm mut">2 ชิ้น/สัปดาห์ · เน้นรีวิวร้าน</span>
          </span>{' '}
          <span style={{ fontSize: '18px', color: 'var(--faint-2)' }}>›</span>
        </Link>
      </div>
      <Link
        to={screenPath('HiAddPost')}
        className="fab"
        aria-label="เพิ่มโพสต์"
        style={{ bottom: '104px' }}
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
