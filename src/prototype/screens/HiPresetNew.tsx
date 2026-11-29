import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { PlaceholderLink } from '../components/PlaceholderLink';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './HiPresetNew.css';

/** U2n · สร้าง preset ใหม่ */
export default function HiPresetNew() {
  return (
    <Screen id="HiPresetNew" height={1180}>
      <div className="hd">
        <IconButton label="ปิด" to={screenPath('HiBrandKit')}>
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
          <span>Brand kit › Preset ใหม่</span>
          <input
            aria-label="ชื่อ preset"
            placeholder="ตั้งชื่อ เช่น รีวิวอาหาร"
            defaultValue="รีวิวอาหาร"
            style={{
              display: 'block',
              border: '0',
              borderBottom: '1.5px solid var(--ink)',
              background: 'transparent',
              font: '700 22px var(--font-sans)',
              padding: '0 0 2px',
              width: '100%',
              outline: 'none',
            }}
          />
        </div>
      </div>
      <div className="wrap">
        <div>
          <span className="lbl" style={{ padding: '0 4px' }}>
            1 · เริ่มจาก
          </span>
          <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
            <label className="src">
              <span className="lbl" style={{ fontSize: '9px' }}>
                ว่าง
              </span>
              <b style={{ fontSize: '13px', lineHeight: '1.3' }}>เริ่มใหม่หมด</b>
            </label>{' '}
            <label className="src on">
              <span className="lbl" style={{ fontSize: '9px' }}>
                คัดลอก
              </span>
              <b style={{ fontSize: '13px', lineHeight: '1.3' }}>จาก "รีวิวร้าน"</b>
              <span className="sm mut" style={{ fontSize: '10px' }}>
                แล้วแก้ต่อ
              </span>
            </label>{' '}
            <label className="src">
              <span className="lbl" style={{ fontSize: '9px' }}>
                จากบรีฟ
              </span>
              <b style={{ fontSize: '13px', lineHeight: '1.3' }}>EP ที่เคยทำ</b>
              <span className="sm mut" style={{ fontSize: '10px' }}>
                ดึง intro/outro/CTA
              </span>
            </label>
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            padding: '4px 4px 0',
          }}
        >
          <span className="lbl">2 · เลือกของจาก Brand kit</span>
          <span className="sm mut">5 ชิ้น</span>
        </div>
        <section className="card" style={{ padding: '12px 16px 4px' }}>
          <span className="lbl" style={{ fontSize: '9px' }}>
            เข้า Storyboard
          </span>
          <div className="pi" style={{ borderTop: '0' }}>
            <span className="th" style={{ background: 'var(--ink)' }} />
            <span style={{ flex: '1' }}>Intro 2 วิ</span>
            <span className="wh">ช็อตแรก</span>
            <span className="add on">✓</span>
          </div>
          <div className="pi">
            <span className="th" style={{ background: '#2E2A26' }} />
            <span style={{ flex: '1' }}>Outro กดติดตาม</span>
            <span className="wh">ช็อตสุดท้าย</span>
            <span className="add on">✓</span>
          </div>
          <div className="pi">
            <span className="sl" />
            <span style={{ flex: '1' }}>ช็อตจานโคลสอัพ</span>
            <span className="wh" style={{ color: 'var(--faint)' }}>
              + ตั้งตำแหน่ง
            </span>
            <span className="add">+</span>
          </div>
        </section>
        <section className="card" style={{ padding: '12px 16px 4px' }}>
          <span className="lbl" style={{ fontSize: '9px' }}>
            Playlist · แคปชัน · ภาพ
          </span>
          <div className="pi" style={{ borderTop: '0' }}>
            <span style={{ flex: '1' }}>เพลงประจำช่อง</span>
            <span className="wh">Playlist</span>
            <span className="add on">✓</span>
          </div>
          <div className="pi">
            <span style={{ flex: '1' }}>CTA + #ชุด</span>
            <span className="wh">ท้ายแคปชัน</span>
            <span className="add on">✓</span>
          </div>
          <div className="pi">
            <span style={{ display: 'flex', gap: '3px' }}>
              <i
                style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '8px',
                  background: 'var(--olive)',
                }}
              />
              <i
                style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '8px',
                  background: 'var(--tan)',
                }}
              />
            </span>
            <span style={{ flex: '1' }}>สี + ฟอนต์ text บนจอ</span>
            <span className="wh">หัวบรีฟ</span>
            <span className="add on">✓</span>
          </div>
          <div className="pi">
            <span style={{ flex: '1' }}>Must have: ชื่อร้าน · ราคา</span>
            <span className="wh" style={{ color: 'var(--faint)' }}>
              Checklist
            </span>
            <span className="add">+</span>
          </div>
        </section>
        <PlaceholderLink
          style={{
            display: 'flex',
            gap: '10px',
            alignItems: 'center',
            padding: '12px 14px',
            borderRadius: '18px',
            border: '1.5px dashed var(--stone-2)',
            fontSize: '13px',
          }}
        >
          <span style={{ fontSize: '18px' }}>+</span>
          <span style={{ flex: '1' }}>
            <b>ของใหม่ที่ยังไม่อยู่ใน Brand kit</b>
            <br />
            <span className="sm mut">อัปคลิป / พิมพ์ CTA แล้วเก็บเข้า kit ด้วย</span>
          </span>
        </PlaceholderLink>
        <section className="card">
          <span className="lbl">3 · หน้าตาในบรีฟ</span>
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
          <label className="pi" style={{ marginTop: '8px' }}>
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              ตั้งเป็นค่าเริ่มของโปรเจกต์
              <br />
              <span className="sm mut">เลือกโปรเจกต์ได้ตอนบันทึก</span>
            </span>
            <span className="sw off" />
          </label>
        </section>
      </div>
      <div
        style={{
          position: 'absolute',
          left: '16px',
          right: '16px',
          bottom: '24px',
          display: 'flex',
          gap: '8px',
        }}
      >
        <Link to={screenPath('HiBrandKit')} className="btn bs" style={{ flex: '1' }}>
          ยกเลิก
        </Link>{' '}
        <Link to={screenPath('HiBrandKit')} className="btn bd" style={{ flex: '1.4' }}>
          สร้าง preset
        </Link>
      </div>
    </Screen>
  );
}
