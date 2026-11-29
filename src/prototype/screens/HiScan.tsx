import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './HiScan.css';

/** O2 · สแกนแอค */
export default function HiScan() {
  return (
    <Screen id="HiScan" height={844}>
      <div className="hd">
        <IconButton label="ปิด" to={screenPath('HomeEmpty')}>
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
        <div className="ht">
          <b>ออดิทแอค</b>
          <span>@[ชื่อช่อง] · Instagram</span>
        </div>
      </div>
      <div className="wrap">
        <section className="card dark" style={{ padding: '22px', textAlign: 'center' }}>
          <svg
            width="140"
            height="140"
            viewBox="0 0 140 140"
            style={{ display: 'block', margin: '0 auto' }}
          >
            <circle cx="70" cy="70" r="60" fill="none" stroke="#2E2E2A" strokeWidth="12" />
            <circle
              cx="70"
              cy="70"
              r="60"
              fill="none"
              stroke="#DDF35B"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="256 377"
              transform="rotate(-90 70 70)"
            />
            <text
              x="70"
              y="78"
              textAnchor="middle"
              fontFamily="Anuphan"
              fontWeight="700"
              fontSize="30"
              fill="#FFFFFF"
            >
              68%
            </text>
          </svg>
          <div style={{ fontSize: '18px', fontWeight: '700', marginTop: '12px' }}>
            กำลังดูช่องของคุณ…
          </div>
          <div className="sm" style={{ color: 'var(--stone-3)', marginTop: '4px' }}>
            ใช้เวลาประมาณ 1 นาที ปิดแอปได้ เดี๋ยวแจ้งเตือนเมื่อเสร็จ
          </div>
        </section>
        <section className="card" style={{ padding: '8px 16px' }}>
          <div className="stp">
            <span className="dn" style={{ background: 'var(--lime)' }}>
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
            <span style={{ flex: '1' }}>ดึง 30 โพสต์ล่าสุด + 90 วัน</span>
          </div>
          <div className="stp">
            <span className="dn" style={{ background: 'var(--lime)' }}>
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
            <span style={{ flex: '1' }}>ดูความสม่ำเสมอ</span>
          </div>
          <div className="stp">
            <span className="dn" style={{ background: 'var(--ink)' }}>
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '4px',
                  background: 'var(--lime)',
                }}
              />
            </span>
            <span style={{ flex: '1', fontWeight: '600' }}>อ่านโทนฟีด + ฮุก</span>
            <span className="mono sm mut">กำลังทำ</span>
          </div>
          <div className="stp" style={{ color: 'var(--faint)' }}>
            <span className="dn" style={{ border: '1.5px dashed var(--stone)' }} />
            <span style={{ flex: '1' }}>หาช่วงเวลาที่คนดูเยอะ</span>
          </div>
        </section>
        <section className="card">
          <span className="lbl">โพสต์ที่กำลังอ่าน</span>
          <div className="g" style={{ marginTop: '10px' }}>
            <span style={{ background: 'var(--olive)' }} />
            <span style={{ background: 'var(--sand)' }} />
            <span style={{ background: 'var(--tan)' }} />
            <span style={{ background: 'var(--sage)' }} />
            <span style={{ background: 'var(--moss)' }} />
            <span style={{ background: '#E2C9B6' }} /> <span style={{ background: '#A9B87A' }} />
            <span style={{ background: '#3E5E8C', boxShadow: 'inset 0 0 0 3px #D9632B' }} />
            <span style={{ background: '#D7E2B0' }} />
            <span style={{ background: 'var(--paper)' }} />
            <span style={{ background: 'var(--paper)' }} />
            <span style={{ background: 'var(--paper)' }} />
          </div>
        </section>
        <div className="sm mut" style={{ textAlign: 'center' }}>
          อ่านอย่างเดียว · Attract ไม่โพสต์หรือแก้อะไรแทนคุณ
        </div>
      </div>
      <div style={{ position: 'absolute', left: '16px', right: '16px', bottom: '28px' }}>
        <Link to={screenPath('AuditReport')} className="btn bl">
          ดูผลออดิท
        </Link>
      </div>
    </Screen>
  );
}
