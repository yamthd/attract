import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './AuditReport.css';

/** P2 · ออดิทครั้งแรก */
export default function AuditReport() {
  return (
    <Screen id="AuditReport" height={1180}>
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
          <div style={{ fontSize: '17px', fontWeight: '700' }}>ออดิทครั้งแรก · ภาพรวมแอค</div>
          <div style={{ font: '500 11px var(--font-mono)', color: 'var(--muted)' }}>
            @[ชื่อช่อง] · IG · 30 โพสต์ล่าสุด + 90 วัน
          </div>
        </div>
      </header>
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <section className="card" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <svg width="104" height="104" viewBox="0 0 104 104">
            <circle cx="52" cy="52" r="44" fill="none" stroke="#ECECE8" strokeWidth="12" />
            <circle
              cx="52"
              cy="52"
              r="44"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray="199 277"
              transform="rotate(-90 52 52)"
            />
            <text
              x="52"
              y="58"
              textAnchor="middle"
              fontFamily="Anuphan"
              fontWeight="700"
              fontSize="28"
              fill="#1B1B18"
            >
              72
            </text>
          </svg>
          <div style={{ flex: '1' }}>
            <span
              style={{
                height: '26px',
                padding: '0 10px',
                borderRadius: '13px',
                background: 'var(--lime)',
                fontSize: '12px',
                fontWeight: '600',
                display: 'inline-flex',
                alignItems: 'center',
              }}
            >
              กำลังโต
            </span>
            <div
              style={{ fontSize: '15px', fontWeight: '600', lineHeight: '1.4', marginTop: '8px' }}
            >
              คอนเทนต์ดี แต่ลงไม่สม่ำเสมอ คนเลยลืมช่องเร็ว
            </div>
          </div>
        </section>
        <section className="card">
          <span className="lbl">5 ด้าน · กดดูรายละเอียด</span>
          <div style={{ marginTop: '8px' }}>
            <div className="dim">
              <span style={{ fontWeight: '600' }}>ความสม่ำเสมอ</span>
              <span className="bar">
                <i style={{ width: '48%', background: '#D9632B' }} />
              </span>
              <span style={{ font: '600 12px var(--font-mono)' }}>48</span>
            </div>
            <div className="dim">
              <span>ภาพรวมฟีด</span>
              <span className="bar">
                <i style={{ width: '62%' }} />
              </span>
              <span style={{ font: '600 12px var(--font-mono)' }}>62</span>
            </div>
            <div className="dim">
              <span>ฮุก / ดูจบ</span>
              <span className="bar">
                <i style={{ width: '70%' }} />
              </span>
              <span style={{ font: '600 12px var(--font-mono)' }}>70</span>
            </div>
            <div className="dim">
              <span>Engagement</span>
              <span className="bar">
                <i style={{ width: '76%' }} />
              </span>
              <span style={{ font: '600 12px var(--font-mono)' }}>76</span>
            </div>
            <div className="dim">
              <span>โปรไฟล์ชัดเจน</span>
              <span className="bar">
                <i style={{ width: '85%' }} />
              </span>
              <span style={{ font: '600 12px var(--font-mono)' }}>85</span>
            </div>
          </div>
        </section>
        <section className="card" style={{ paddingBottom: '6px' }}>
          <span className="lbl">3 อย่างที่ควรทำก่อน</span>
          <div className="todo" style={{ borderTop: '0' }}>
            <span className="n">1</span>
            <div style={{ flex: '1' }}>
              <div style={{ fontSize: '14px', fontWeight: '600' }}>โพสต์ห่างกันเฉลี่ย 9 วัน</div>
              <div style={{ fontSize: '12px', color: 'var(--muted-2)' }}>
                ตั้งเป้า 2 โพสต์/สัปดาห์ก่อน ไม่ต้องรีบทุกวัน
              </div>
              <Link to={screenPath('HiCommunity')} className="go">
                ตั้งเป็นมิชชัน
              </Link>
            </div>
          </div>
          <div className="todo">
            <span className="n">2</span>
            <div style={{ flex: '1' }}>
              <div style={{ fontSize: '14px', fontWeight: '600' }}>โทนฟีดแตกเป็น 2 ทาง</div>
              <div style={{ fontSize: '12px', color: 'var(--muted-2)' }}>
                โพสต์ 4 จาก 12 ช่องล่าสุดหลุดโทน
              </div>
              <Link to={screenPath('GridPlan')} className="go">
                จัด Feed preview
              </Link>
            </div>
          </div>
          <div className="todo">
            <span className="n">3</span>
            <div style={{ flex: '1' }}>
              <div style={{ fontSize: '14px', fontWeight: '600' }}>ไบโอยังไม่บอกว่าช่องเกี่ยวกับอะไร</div>
              <div style={{ fontSize: '12px', color: 'var(--muted-2)' }}>
                คนใหม่ไม่รู้ว่าทำไมต้องกดติดตาม
              </div>
              <Link to={screenPath('HiProfile')} className="go">
                แก้ใน Brand kit
              </Link>
            </div>
          </div>
        </section>
        <section className="card">
          <span className="lbl">คนดูคุณตอนไหน</span>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '24px repeat(7, minmax(0, 1fr))',
              gap: '3px',
              marginTop: '10px',
              font: '500 10px var(--font-mono)',
              color: 'var(--muted)',
              textAlign: 'center',
            }}
          >
            <span />
            <span>จ</span>
            <span>อ</span>
            <span>พ</span>
            <span style={{ color: 'var(--ink)', fontWeight: '700' }}>พฤ</span>
            <span>ศ</span>
            <span>ส</span>
            <span style={{ color: 'var(--ink)', fontWeight: '700' }}>อา</span>{' '}
            <span style={{ textAlign: 'left' }}>เช้า</span>
            <span style={{ height: '18px', borderRadius: '4px', background: 'var(--paper)' }} />
            <span style={{ height: '18px', borderRadius: '4px', background: 'var(--paper)' }} />
            <span style={{ height: '18px', borderRadius: '4px', background: 'var(--paper)' }} />
            <span style={{ height: '18px', borderRadius: '4px', background: '#E3EDB0' }} />
            <span style={{ height: '18px', borderRadius: '4px', background: 'var(--paper)' }} />
            <span style={{ height: '18px', borderRadius: '4px', background: '#E3EDB0' }} />
            <span style={{ height: '18px', borderRadius: '4px', background: '#E3EDB0' }} />{' '}
            <span style={{ textAlign: 'left' }}>บ่าย</span>
            <span style={{ height: '18px', borderRadius: '4px', background: '#E3EDB0' }} />
            <span style={{ height: '18px', borderRadius: '4px', background: 'var(--paper)' }} />
            <span style={{ height: '18px', borderRadius: '4px', background: '#E3EDB0' }} />
            <span style={{ height: '18px', borderRadius: '4px', background: '#C9DD5E' }} />
            <span style={{ height: '18px', borderRadius: '4px', background: '#E3EDB0' }} />
            <span style={{ height: '18px', borderRadius: '4px', background: '#C9DD5E' }} />
            <span style={{ height: '18px', borderRadius: '4px', background: '#C9DD5E' }} />{' '}
            <span style={{ textAlign: 'left' }}>ค่ำ</span>
            <span style={{ height: '18px', borderRadius: '4px', background: '#C9DD5E' }} />
            <span style={{ height: '18px', borderRadius: '4px', background: '#E3EDB0' }} />
            <span style={{ height: '18px', borderRadius: '4px', background: '#C9DD5E' }} />
            <span style={{ height: '18px', borderRadius: '4px', background: '#6F8418' }} />
            <span style={{ height: '18px', borderRadius: '4px', background: '#C9DD5E' }} />
            <span style={{ height: '18px', borderRadius: '4px', background: '#C9DD5E' }} />
            <span style={{ height: '18px', borderRadius: '4px', background: '#6F8418' }} />
          </div>
          <div style={{ fontSize: '13px', marginTop: '10px' }}>
            {'ช่วงปังสุด: '}
            <b>พฤ. และ อา. 19–21 น.</b>
          </div>
        </section>
        <Link
          to={screenPath('HiCalMonth')}
          style={{
            height: '56px',
            borderRadius: '28px',
            background: 'var(--ink)',
            color: '#fff',
            fontSize: '15px',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            textDecoration: 'none',
          }}
        >
          {'ใช้ผลนี้วางแผน 4 สัปดาห์ '}
          <span style={{ color: 'var(--lime)' }}>→</span>
        </Link>
        <div style={{ textAlign: 'center', fontSize: '11px', color: 'var(--muted)' }}>
          ผลนี้เป็นจุดตั้งต้น · รายงานรายเดือนฉบับแรกออก 1 พ.ย. เทียบกับผลนี้ · ตัวเลขเป็นตัวอย่าง
        </div>
      </div>
    </Screen>
  );
}
