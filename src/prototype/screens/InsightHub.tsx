import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { TabBar } from '../components/TabBar';
import { screenPath } from './paths';
import './InsightHub.css';

/** P3 · Insight รวม */
export default function InsightHub() {
  return (
    <Screen id="InsightHub" height={1060}>
      <header
        style={{
          padding: '20px 16px 10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ fontSize: '24px', fontWeight: '700' }}>Insight</div>
        <div
          style={{
            display: 'flex',
            background: '#fff',
            borderRadius: '22px',
            padding: '4px',
            boxShadow: '0 4px 14px rgba(30,30,20,.06)',
          }}
        >
          <button
            style={{
              height: '36px',
              padding: '0 14px',
              borderRadius: '18px',
              border: '0',
              background: 'var(--ink)',
              color: '#fff',
              font: '600 12px var(--font-sans)',
            }}
          >
            7 วัน
          </button>{' '}
          <button
            style={{
              height: '36px',
              padding: '0 14px',
              borderRadius: '18px',
              border: '0',
              background: 'transparent',
              font: '500 12px var(--font-sans)',
            }}
          >
            30 วัน
          </button>
        </div>
      </header>
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '8px' }}
        >
          <div className="kpi">
            <span className="lbl" style={{ fontSize: '9px' }}>
              วิว
            </span>
            <div className="kv">24.1K</div>
            <span className="kd" style={{ color: '#4F7A12' }}>
              ▲ 32%
            </span>
          </div>
          <div className="kpi">
            <span className="lbl" style={{ fontSize: '9px' }}>
              ฟอลใหม่
            </span>
            <div className="kv">+186</div>
            <span className="kd" style={{ color: '#4F7A12' }}>
              ▲ 12%
            </span>
          </div>
          <div className="kpi">
            <span className="lbl" style={{ fontSize: '9px' }}>
              ดูจบเฉลี่ย
            </span>
            <div className="kv">41%</div>
            <span className="kd" style={{ color: '#B4471A' }}>
              ▼ 4%
            </span>
          </div>
        </div>
        <Link
          to={screenPath('MonthlyReport')}
          style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            padding: '12px 14px',
            borderRadius: '20px',
            background: 'var(--ink)',
            color: '#fff',
            textDecoration: 'none',
          }}
        >
          <span
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '14px',
              background: 'var(--lime)',
              color: 'var(--ink)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
              lineHeight: '1',
            }}
          >
            <b style={{ fontSize: '16px' }}>ก.ย.</b>
            <span style={{ font: '500 8px var(--font-mono)' }}>REPORT</span>
          </span>{' '}
          <span style={{ flex: '1', minWidth: '0', lineHeight: '1.35' }}>
            <b style={{ fontSize: '14px' }}>รายงานเดือน ก.ย. พร้อมแล้ว</b>
            <br />
            <span style={{ fontSize: '11px', color: 'var(--stone-3)' }}>
              ออกทุกวันที่ 1 · สรุปเดือน + เป้าเดือนหน้า
            </span>
          </span>{' '}
          <span style={{ fontSize: '18px', color: 'var(--lime)' }}>›</span>
        </Link>
        <section className="card">
          <span className="lbl">ตัวเลขนี้แปลว่าอะไร</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '10px' }}>
            <div style={{ display: 'flex', gap: '10px' }}>
              <span
                style={{
                  width: '8px',
                  borderRadius: '4px',
                  background: 'var(--lime)',
                  flex: 'none',
                }}
              />
              <div style={{ fontSize: '13px', lineHeight: '1.45' }}>
                <b>วิว 80% มาจากหน้า For You</b>
                {' = คนใหม่เจอคุณเยอะ แต่กดติดตามแค่ 0.8% → ใส่ CTA ชวนติดตามท้ายคลิป'}
                <div style={{ marginTop: '6px' }}>
                  <Link
                    to={screenPath('HiPresetEdit')}
                    style={{ fontSize: '12px', fontWeight: '600' }}
                  >
                    เพิ่ม CTA ใน preset ›
                  </Link>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <span
                style={{
                  width: '8px',
                  borderRadius: '4px',
                  background: 'var(--stone)',
                  flex: 'none',
                }}
              />
              <div style={{ fontSize: '13px', lineHeight: '1.45' }}>
                <b>ดูจบลดลง</b>
                {' คนหลุดช่วงวินาทีที่ 10–15 บ่อย = ช่วงกลางคลิปยืด'}
                <div style={{ marginTop: '6px' }}>
                  <Link
                    to={screenPath('PostInsight')}
                    style={{ fontSize: '12px', fontWeight: '600' }}
                  >
                    ดูโพสต์ที่เป็นแบบนี้ ›
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="card" style={{ paddingBottom: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span className="lbl">โพสต์ที่ลงแล้ว</span>
            <span style={{ fontSize: '11px', color: 'var(--muted)' }}>เทียบกับค่าเฉลี่ยของคุณ</span>
          </div>
          <Link to={screenPath('PostInsight')} className="post" style={{ borderTop: '0' }}>
            <span className="th" style={{ background: 'var(--olive)' }} />
            <div style={{ flex: '1', minWidth: '0' }}>
              <div style={{ fontSize: '14px', fontWeight: '600' }}>คาเฟ่ลับหลังมอ</div>
              <div style={{ font: '500 11px var(--font-mono)', color: 'var(--muted)' }}>
                TikTok · 8 ต.ค.
              </div>
            </div>
            <span className="vd" style={{ background: 'var(--lime)' }}>
              ดีกว่าปกติ 1.8x
            </span>
          </Link>{' '}
          <Link to={screenPath('PostInsight')} className="post">
            <span className="th" style={{ background: 'var(--sand)' }} />
            <div style={{ flex: '1', minWidth: '0' }}>
              <div style={{ fontSize: '14px', fontWeight: '600' }}>โต๊ะทำงานมุมใหม่</div>
              <div style={{ font: '500 11px var(--font-mono)', color: 'var(--muted)' }}>
                IG Reels · 4 ต.ค.
              </div>
            </div>
            <span className="vd" style={{ background: 'var(--surface-2)' }}>
              ปกติ
            </span>
          </Link>{' '}
          <Link to={screenPath('PostInsight')} className="post">
            <span className="th" style={{ background: 'var(--sage)' }} />
            <div style={{ flex: '1', minWidth: '0' }}>
              <div style={{ fontSize: '14px', fontWeight: '600' }}>Day in my life</div>
              <div style={{ font: '500 11px var(--font-mono)', color: 'var(--muted)' }}>
                TikTok · 1 ต.ค.
              </div>
            </div>
            <span className="vd" style={{ background: '#FBE3D6', color: 'var(--hook-ink)' }}>
              ต่ำกว่าปกติ
            </span>
          </Link>
          <div className="post">
            <span
              className="th"
              style={{ background: 'var(--paper)', border: '1.5px dashed var(--stone)' }}
            />
            <div style={{ flex: '1', minWidth: '0' }}>
              <div style={{ fontSize: '14px', fontWeight: '600' }}>คาเฟ่ขอนแก่น</div>
              <div style={{ font: '500 11px var(--font-mono)', color: 'var(--muted)' }}>
                IG · ลงเมื่อ 5 ชม.
              </div>
            </div>
            <span
              className="vd"
              style={{
                background: '#fff',
                border: '1px dashed var(--stone-2)',
                color: 'var(--muted-2)',
              }}
            >
              รอครบ 24 ชม.
            </span>
          </div>
        </section>
      </div>
      <TabBar active="insight" />
    </Screen>
  );
}
