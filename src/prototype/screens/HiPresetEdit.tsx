import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './HiPresetEdit.css';

/** U2 · แก้ preset */
export default function HiPresetEdit() {
  return (
    <Screen id="HiPresetEdit" height={1100}>
      <div className="hd">
        <IconButton label="กลับ" to={screenPath('HiBrandKit')}>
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
        <div className="ht">
          <span>Brand Kit › Preset</span>
          <input
            aria-label="ชื่อ preset"
            defaultValue="รีวิวร้าน"
            style={{
              display: 'block',
              border: '0',
              background: 'transparent',
              font: '700 22px var(--font-sans)',
              padding: '0',
              width: '100%',
              outline: 'none',
            }}
          />
        </div>
      </div>
      <div className="wrap">
        <div className="sm mut" style={{ padding: '0 4px' }}>
          เลือกของจาก Brand kit ที่จะใส่ทุกบรีฟ และบอกว่าไปอยู่ตรงไหน
        </div>
        <section className="card" style={{ padding: '12px 16px 4px' }}>
          <span className="lbl">เข้า Storyboard</span>
          <div className="pi" style={{ borderTop: '0' }}>
            <span className="th" style={{ background: 'var(--ink)' }} />
            <span style={{ flex: '1' }}>Intro 2 วิ</span>
            <span className="wh">ช็อตแรก</span>
            <span className="sw on" />
          </div>
          <div className="pi">
            <span className="th" style={{ background: '#2E2A26' }} />
            <span style={{ flex: '1' }}>Outro กดติดตาม</span>
            <span className="wh">ช็อตสุดท้าย</span>
            <span className="sw on" />
          </div>
          <div className="pi">
            <span className="th" style={{ background: '#fff', border: '1px solid var(--line)' }} />
            <span style={{ flex: '1', color: 'var(--faint)' }}>คำทักทายประจำ</span>
            <span className="wh" style={{ color: 'var(--faint)' }}>
              ต่อจากฮุก
            </span>
            <span className="sw off" />
          </div>
        </section>
        <section className="card" style={{ padding: '12px 16px 4px' }}>
          <span className="lbl">เข้า Playlist & แคปชัน</span>
          <div className="pi" style={{ borderTop: '0' }}>
            <span style={{ flex: '1' }}>เพลงประจำช่อง</span>
            <span className="wh">Playlist</span>
            <span className="sw on" />
          </div>
          <div className="pi">
            <span style={{ flex: '1' }}>CTA + #ชุด</span>
            <span className="wh">ท้ายแคปชัน</span>
            <span className="sw on" />
          </div>
        </section>
        <section className="card" style={{ padding: '12px 16px 4px' }}>
          <span className="lbl">ภาพ & Must have</span>
          <div className="pi" style={{ borderTop: '0' }}>
            <span style={{ display: 'flex', gap: '3px' }}>
              <i
                style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '9px',
                  background: 'var(--olive)',
                }}
              />
              <i
                style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '9px',
                  background: 'var(--tan)',
                }}
              />
              <i
                style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: '9px',
                  background: 'var(--sand)',
                }}
              />
            </span>
            <span style={{ flex: '1' }}>สี + ฟอนต์ text บนจอ</span>
            <span className="wh">หัวบรีฟ</span>
            <span className="sw on" />
          </div>
          <div className="pi">
            <span style={{ flex: '1' }}>ป้ายร้าน · ราคาเมนู</span>
            <span className="wh">Checklist</span>
            <span className="sw on" />
          </div>
        </section>
        <section className="card">
          <span className="lbl">ตัวอย่างในบรีฟ</span>
          <div style={{ display: 'flex', gap: '4px', marginTop: '10px' }}>
            <span className="sb kit">INTRO</span>
            <span
              className="sb"
              style={{
                background: 'var(--surface-2)',
                color: 'var(--faint)',
                border: '1.5px dashed var(--stone)',
              }}
            >
              จากบอร์ด
            </span>
            <span
              className="sb"
              style={{
                background: 'var(--surface-2)',
                color: 'var(--faint)',
                border: '1.5px dashed var(--stone)',
              }}
            >
              จากบอร์ด
            </span>
            <span
              className="sb"
              style={{
                background: 'var(--surface-2)',
                color: 'var(--faint)',
                border: '1.5px dashed var(--stone)',
              }}
            >
              จากบอร์ด
            </span>
            <span className="sb kit">OUTRO</span>
          </div>
        </section>
      </div>
      <div
        style={{
          position: 'absolute',
          left: '16px',
          right: '16px',
          bottom: '24px',
          display: 'flex',
          gap: '10px',
          alignItems: 'center',
        }}
      >
        <span className="sm mut" style={{ flex: '1' }}>
          ใช้อยู่ใน 2 โปรเจกต์ · มีผลกับบรีฟใหม่
        </span>{' '}
        <Link to={screenPath('HiBrandKit')} className="btn bd">
          บันทึก
        </Link>
      </div>
    </Screen>
  );
}
