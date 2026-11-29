import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './MonthlyReport.css';

/** P2b · รายงานรายเดือน */
export default function MonthlyReport() {
  return (
    <Screen id="MonthlyReport" height={1500}>
      <header
        style={{ padding: '18px 16px 8px', display: 'flex', alignItems: 'center', gap: '12px' }}
      >
        <IconButton label="กลับ" to={screenPath('HomeMain')}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1B1B18"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </IconButton>
        <div style={{ flex: '1' }}>
          <div style={{ fontSize: '17px', fontWeight: '700' }}>รายงานเดือนตุลาคม</div>
          <div style={{ font: '500 11px var(--font-mono)', color: 'var(--muted)' }}>
            1–31 ต.ค. · IG + TikTok · เทียบ ก.ย.
          </div>
        </div>
        <IconButton label="แชร์รายงาน">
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
            <path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6" />
          </svg>
        </IconButton>
      </header>
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', gap: '6px', overflow: 'hidden' }}>
          <span
            style={{
              height: '34px',
              padding: '0 14px',
              borderRadius: '17px',
              background: 'var(--ink)',
              color: '#fff',
              fontSize: '12px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              whiteSpace: 'nowrap',
            }}
          >
            ต.ค. 2026
          </span>{' '}
          <span
            style={{
              height: '34px',
              padding: '0 14px',
              borderRadius: '17px',
              background: '#fff',
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              whiteSpace: 'nowrap',
            }}
          >
            ก.ย.
          </span>{' '}
          <Link
            to={screenPath('AuditReport')}
            style={{
              height: '34px',
              padding: '0 14px',
              borderRadius: '17px',
              background: '#fff',
              fontSize: '12px',
              display: 'flex',
              alignItems: 'center',
              whiteSpace: 'nowrap',
              textDecoration: 'none',
            }}
          >
            ออดิทแรก (ส.ค.)
          </Link>
        </div>
        <section className="card" style={{ background: 'var(--ink)', color: '#fff' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '14px' }}>
            <div>
              <span className="lbl" style={{ color: '#A9A9A2' }}>
                คะแนนแอค
              </span>
              <div style={{ fontSize: '44px', fontWeight: '700', lineHeight: '1.1' }}>
                {'78 '}
                <span style={{ font: '600 14px var(--font-mono)', color: 'var(--lime)' }}>+6</span>
              </div>
            </div>
            <svg style={{ flex: '1' }} width="160" height="60" viewBox="0 0 160 60" fill="none">
              <path
                d="M4 46 L 56 40 L 108 34 L 156 18"
                stroke="#DDF35B"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="4" cy="46" r="3" fill="#6A6A64" />
              <circle cx="56" cy="40" r="3" fill="#6A6A64" />
              <circle cx="108" cy="34" r="3" fill="#6A6A64" />
              <circle cx="156" cy="18" r="4.5" fill="#DDF35B" />
              <text x="0" y="60" fontFamily="IBM Plex Mono" fontSize="9" fill="#8A8A84">
                ก.ค.
              </text>
              <text x="48" y="60" fontFamily="IBM Plex Mono" fontSize="9" fill="#8A8A84">
                ส.ค.
              </text>
              <text x="100" y="60" fontFamily="IBM Plex Mono" fontSize="9" fill="#8A8A84">
                ก.ย.
              </text>
              <text x="138" y="60" fontFamily="IBM Plex Mono" fontSize="9" fill="#DDF35B">
                ต.ค.
              </text>
            </svg>
          </div>
          <div style={{ fontSize: '15px', lineHeight: '1.45', marginTop: '12px' }}>
            {'เดือนนี้ลงสม่ำเสมอขึ้นชัด ๆ คนดูใหม่เพิ่ม แต่ '}
            <span style={{ color: 'var(--lime)' }}>ยอดกดติดตามยังตามไม่ทัน</span>
          </div>
        </section>
        <section className="card" style={{ padding: '8px 16px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              columnGap: '16px',
            }}
          >
            <div className="kpi">
              <div className="lbl" style={{ fontSize: '9px' }}>
                โพสต์
              </div>
              <div className="kv">
                {'7 '}
                <span className="up">▲ จาก 3</span>
              </div>
            </div>
            <div className="kpi">
              <div className="lbl" style={{ fontSize: '9px' }}>
                วิวรวม
              </div>
              <div className="kv">
                {'61K '}
                <span className="up">▲ 48%</span>
              </div>
            </div>
            <div className="kpi" style={{ borderTop: '1px solid var(--hairline)' }}>
              <div className="lbl" style={{ fontSize: '9px' }}>
                ฟอลใหม่
              </div>
              <div className="kv">
                {'+412 '}
                <span className="up">▲ 9%</span>
              </div>
            </div>
            <div className="kpi" style={{ borderTop: '1px solid var(--hairline)' }}>
              <div className="lbl" style={{ fontSize: '9px' }}>
                ดูจบเฉลี่ย
              </div>
              <div className="kv">
                {'43% '}
                <span className="dn">▼ 2%</span>
              </div>
            </div>
          </div>
        </section>
        <section className="card" style={{ paddingBottom: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span className="lbl">เป้าจากเดือนที่แล้ว</span>
            <span style={{ font: '600 12px var(--font-mono)' }}>2/3</span>
          </div>
          <div className="goal" style={{ borderTop: '0' }}>
            <span className="ok" style={{ background: 'var(--lime)' }}>
              <svg
                width="14"
                height="14"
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
            <div style={{ flex: '1' }}>
              <div style={{ fontSize: '14px', fontWeight: '600' }}>โพสต์ 2 ชิ้น/สัปดาห์</div>
              <div style={{ fontSize: '12px', color: 'var(--muted-2)' }}>
                ทำได้ 7 จาก 8 · ความสม่ำเสมอ 48 → 71
              </div>
            </div>
          </div>
          <div className="goal">
            <span className="ok" style={{ background: 'var(--lime)' }}>
              <svg
                width="14"
                height="14"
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
            <div style={{ flex: '1' }}>
              <div style={{ fontSize: '14px', fontWeight: '600' }}>จัดโทนฟีดให้ไปทางเดียว</div>
              <div style={{ fontSize: '12px', color: 'var(--muted-2)' }}>
                หลุดโทนเหลือ 1 ช่อง จาก 4
              </div>
            </div>
          </div>
          <div className="goal">
            <span
              className="ok"
              style={{ background: 'var(--surface-2)', border: '1.5px dashed var(--stone-2)' }}
            />
            <div style={{ flex: '1' }}>
              <div style={{ fontSize: '14px', fontWeight: '600' }}>แก้ไบโอให้บอกว่าช่องเกี่ยวกับอะไร</div>
              <div style={{ fontSize: '12px', color: 'var(--muted-2)' }}>
                ยังไม่ได้ทำ · น่าจะเป็นเหตุที่ฟอลตามไม่ทัน
              </div>
            </div>
            <Link to={screenPath('HiProfile')} className="go">
              ทำเลย
            </Link>
          </div>
        </section>
        <section className="card">
          <span className="lbl">5 ด้าน · เทียบเดือนก่อน</span>
          <div style={{ marginTop: '8px' }}>
            <div className="dim">
              <span>ความสม่ำเสมอ</span>
              <span className="bar">
                <i style={{ width: '71%' }} />
                <b style={{ left: '54%' }} />
              </span>
              <span style={{ font: '600 12px var(--font-mono)' }}>71</span>
              <span className="up">+17</span>
            </div>
            <div className="dim">
              <span>ภาพรวมฟีด</span>
              <span className="bar">
                <i style={{ width: '74%' }} />
                <b style={{ left: '62%' }} />
              </span>
              <span style={{ font: '600 12px var(--font-mono)' }}>74</span>
              <span className="up">+12</span>
            </div>
            <div className="dim">
              <span>ฮุก / ดูจบ</span>
              <span className="bar">
                <i style={{ width: '68%' }} />
                <b style={{ left: '70%' }} />
              </span>
              <span style={{ font: '600 12px var(--font-mono)' }}>68</span>
              <span className="dn">−2</span>
            </div>
            <div className="dim">
              <span>Engagement</span>
              <span className="bar">
                <i style={{ width: '79%' }} />
                <b style={{ left: '76%' }} />
              </span>
              <span style={{ font: '600 12px var(--font-mono)' }}>79</span>
              <span className="up">+3</span>
            </div>
            <div className="dim">
              <span>โปรไฟล์ชัดเจน</span>
              <span className="bar">
                <i style={{ width: '85%' }} />
                <b style={{ left: '85%' }} />
              </span>
              <span style={{ font: '600 12px var(--font-mono)' }}>85</span>
              <span style={{ font: '600 11px var(--font-mono)', color: 'var(--muted)' }}>0</span>
            </div>
          </div>
          <div style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '6px' }}>
            ขีดเทา = คะแนนเดือนก่อน
          </div>
        </section>
        <section className="card">
          <span className="lbl">โพสต์เด่นของเดือน</span>
          <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
            <Link to={screenPath('PostInsight')} className="pc">
              <div style={{ height: '92px', borderRadius: '12px', background: 'var(--olive)' }} />
              <div style={{ fontSize: '12px', fontWeight: '600', marginTop: '6px' }}>
                ดีสุด · คาเฟ่ลับหลังมอ
              </div>
              <div className="up">1.8x ค่าเฉลี่ย</div>
            </Link>{' '}
            <Link to={screenPath('PostInsight')} className="pc">
              <div style={{ height: '92px', borderRadius: '12px', background: 'var(--sage)' }} />
              <div style={{ fontSize: '12px', fontWeight: '600', marginTop: '6px' }}>
                ต่ำสุด · Day in my life
              </div>
              <div className="dn">0.6x ค่าเฉลี่ย</div>
            </Link>
          </div>
          <div style={{ fontSize: '13px', lineHeight: '1.45', marginTop: '10px' }}>
            {'โพสต์แนว '}
            <b>พิกัด/รีวิวร้าน</b>
            {' ทำได้ดีกว่าแนว vlog ทุกครั้งในเดือนนี้'}
          </div>
        </section>
        <section className="card" style={{ background: 'var(--lime)' }}>
          <span className="lbl" style={{ color: 'var(--lime-ink)' }}>
            โฟกัสเดือน พ.ย.
          </span>
          <div style={{ fontSize: '14px', lineHeight: '1.6', marginTop: '8px' }}>
            1. แก้ไบโอ + ใส่ CTA ชวนติดตามท้ายคลิป
            <br />
            2. รีวิวร้านเป็นแกนหลัก 2 ชิ้น/สัปดาห์
            <br />
            3. ตัดช็อตกลางคลิปให้สั้นลง ไม่เกิน 4 วิ
          </div>
          <Link
            to={screenPath('HiCalMonth')}
            style={{
              marginTop: '12px',
              height: '48px',
              borderRadius: '24px',
              background: 'var(--ink)',
              color: '#fff',
              fontSize: '14px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textDecoration: 'none',
            }}
          >
            ตั้งเป็นเป้าเดือนหน้า
          </Link>
        </section>
        <button
          style={{
            height: '52px',
            borderRadius: '26px',
            border: '1.5px solid var(--ink)',
            background: 'transparent',
            font: '600 14px var(--font-sans)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          ส่งออกเป็นรายงาน (PDF / รูป)
        </button>
        <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--muted)' }}>
          รายงานใหม่ออกทุกวันที่ 1 · ตัวเลขเป็นตัวอย่าง
        </div>
      </div>
    </Screen>
  );
}
