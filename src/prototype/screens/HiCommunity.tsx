import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { TabBar } from '../components/TabBar';
import { screenPath } from './paths';
import './HiCommunity.css';

/** C1 · Community */
export default function HiCommunity() {
  return (
    <Screen id="HiCommunity" height={1120}>
      <header
        style={{ padding: '20px 16px 12px', display: 'flex', alignItems: 'center', gap: '10px' }}
      >
        <div className="h1" style={{ flex: '1' }}>
          Community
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
      <div style={{ display: 'flex', gap: '6px', padding: '0 16px 14px' }}>
        <button className="chip on">บัดดี้</button>
        <button className="chip">มิชชัน</button>
        <button className="chip">ครีเอเตอร์ใกล้ตัว</button>
      </div>
      <div className="wrap">
        <section className="card dark">
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <span
              className="av"
              style={{ background: 'var(--tan)', borderColor: 'var(--ink-3)' }}
            />
            <span style={{ flex: '1' }}>
              <span className="sm" style={{ color: 'var(--stone-3)' }}>
                [เพื่อน A] สะกิดคุณ · 5 นาทีก่อน
              </span>
              <br />
              <b style={{ fontSize: '15px' }}>"คลิปคาเฟ่ลงยังงง ใกล้ 1 ทุ่มแล้วนะ"</b>
            </span>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '14px' }}>
            <Link
              to={screenPath('HiCheckIn')}
              className="btn bl"
              style={{ flex: '1', height: '44px', fontSize: '14px' }}
            >
              อัปเดตสถานะ
            </Link>
            <button
              className="btn"
              style={{
                height: '44px',
                fontSize: '14px',
                background: 'var(--ink-3)',
                color: '#fff',
              }}
            >
              ตอบกลับ
            </button>
          </div>
        </section>
        <section className="card" style={{ paddingBottom: '4px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <b style={{ fontSize: '15px' }}>วันนี้บัดดี้เป็นไงบ้าง</b>
            <span className="sm mut">3 คน</span>
          </div>
          <div className="fr" style={{ borderTop: '0' }}>
            <span className="av" style={{ background: 'var(--tan)' }} />
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              <b style={{ fontSize: '14px' }}>[เพื่อน A]</b>
              <br />
              <span className="sm mut">นัดโพสต์ 20:00 · ยังอยู่ขั้นตัดต่อ</span>
            </span>
            <button className="mini bd">สะกิด</button>
          </div>
          <div className="fr">
            <span className="av" style={{ background: 'var(--sage)' }} />
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              <b style={{ fontSize: '14px' }}>[เพื่อน B]</b>
              <br />
              <span className="sm mut">โพสต์แล้ววันนี้ · streak 4</span>
            </span>
            <button className="mini bs">ส่งใจ</button>
          </div>
          <div className="fr">
            <span className="av" style={{ background: '#E2C9B6' }} />
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              <b style={{ fontSize: '14px' }}>[เพื่อน C]</b>
              <br />
              <span className="sm mut">ไม่มีนัดวันนี้</span>
            </span>
            <button className="mini bs">ทักทาย</button>
          </div>
        </section>
        <section className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <b style={{ fontSize: '15px' }}>สัปดาห์นี้ใครลงสม่ำเสมอ</b>
            <span className="sm mut">เทียบกับเป้าตัวเอง</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '10px' }}>
            <div className="lb">
              <span>[เพื่อน B]</span>
              <span className="bar">
                <i style={{ width: '100%', background: 'var(--lime-deep)' }} />
              </span>
              <span className="mono sm">3/3</span>
            </div>
            <div className="lb" style={{ fontWeight: '700' }}>
              <span>คุณ</span>
              <span className="bar">
                <i style={{ width: '66%', background: 'var(--ink)' }} />
              </span>
              <span className="mono sm">2/3</span>
            </div>
            <div className="lb">
              <span>[เพื่อน A]</span>
              <span className="bar">
                <i style={{ width: '33%', background: 'var(--faint)' }} />
              </span>
              <span className="mono sm">1/3</span>
            </div>
          </div>
        </section>
        <section className="card lime">
          <span className="lbl" style={{ color: 'var(--lime-ink)' }}>
            มิชชันใหญ่
          </span>
          <div style={{ fontSize: '17px', fontWeight: '700', marginTop: '4px' }}>
            ลงต่อเนื่อง 8 สัปดาห์
          </div>
          <div className="sm" style={{ color: 'var(--lime-ink)' }}>
            ปลดล็อก consult 1:1 กับเมนเทอร์จาก Nuxdge
          </div>
          <div
            style={{
              height: '8px',
              borderRadius: '4px',
              background: 'rgba(27,27,24,.12)',
              marginTop: '10px',
            }}
          >
            <div
              style={{ width: '75%', height: '8px', borderRadius: '4px', background: 'var(--ink)' }}
            />
          </div>
          <div className="mono sm" style={{ marginTop: '6px' }}>
            6 / 8 สัปดาห์
          </div>
        </section>
        <button
          className="btn"
          style={{ background: 'transparent', border: '1.5px dashed #A8A8A1', fontSize: '14px' }}
        >
          + ชวนเพื่อนมาเป็นบัดดี้ (ส่งลิงก์)
        </button>
      </div>
      <TabBar />
    </Screen>
  );
}
