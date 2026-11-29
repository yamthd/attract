import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { PlaceholderLink } from '../components/PlaceholderLink';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './HiPresetNew0.css';

/** U2n-0 · สร้าง preset แรก (kit ยังว่าง) */
export default function HiPresetNew0() {
  return (
    <Screen id="HiPresetNew0" height={1240}>
      <div className="hd">
        <IconButton label="ปิด" to={screenPath('HiBrandKitEmpty')}>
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
          <span>Brand kit › Preset แรก</span>
          <input
            aria-label="ชื่อ preset"
            placeholder="ตั้งชื่อ เช่น รีวิวร้าน"
            style={{
              display: 'block',
              border: '0',
              borderBottom: '1.5px dashed var(--stone-2)',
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
        <div
          style={{
            padding: '12px 14px',
            borderRadius: '18px',
            background: '#fff',
            fontSize: '13px',
            lineHeight: '1.5',
            boxShadow: '0 6px 18px rgba(30,30,20,.05)',
          }}
        >
          <b>Preset = ของที่ใส่ให้ทุกบรีฟอัตโนมัติ</b>
          <br />
          <span className="mut">
            ใส่ครั้งเดียว ไม่ต้องหา intro/outro/เพลงใหม่ทุกคลิป · ทุกอย่างที่ใส่ตรงนี้จะเก็บเข้า Brand kit ด้วย
          </span>
        </div>
        <div>
          <span className="lbl" style={{ padding: '0 4px' }}>
            1 · เริ่มจาก
          </span>
          <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
            <label className="src on">
              <span className="lbl" style={{ fontSize: '9px' }}>
                ว่าง
              </span>
              <b style={{ fontSize: '13px', lineHeight: '1.3' }}>เริ่มใหม่หมด</b>
            </label>{' '}
            <label className="src off">
              <span className="lbl" style={{ fontSize: '9px' }}>
                คัดลอก
              </span>
              <b style={{ fontSize: '13px', lineHeight: '1.3' }}>ยังไม่มี preset</b>
            </label>{' '}
            <label className="src off">
              <span className="lbl" style={{ fontSize: '9px' }}>
                จากบรีฟ
              </span>
              <b style={{ fontSize: '13px', lineHeight: '1.3' }}>ยังไม่มีบรีฟ</b>
            </label>
          </div>
        </div>
        <PlaceholderLink
          style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            padding: '12px 14px',
            borderRadius: '18px',
            background: 'var(--ink)',
            color: '#fff',
          }}
        >
          <span
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '18px',
              background: 'var(--lime)',
              color: 'var(--ink)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '700',
              flex: 'none',
            }}
          >
            ✦
          </span>{' '}
          <span style={{ flex: '1', lineHeight: '1.35' }}>
            <b style={{ fontSize: '14px' }}>ให้แอปร่างจากฟีดของคุณ</b>
            <br />
            <span style={{ fontSize: '11px', color: 'var(--stone-3)' }}>
              ดึงสี · ฟอนต์ · CTA ที่ใช้บ่อย · เพลงที่ใช้ซ้ำ จาก IG / TikTok ที่เชื่อมไว้
            </span>
          </span>{' '}
          <span style={{ color: 'var(--lime)', fontSize: '18px' }}>›</span>
        </PlaceholderLink>
        <div className="sm mut" style={{ textAlign: 'center', margin: '-2px 0' }}>
          หรือใส่เองทีละอย่าง
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            padding: '0 4px',
          }}
        >
          <span className="lbl">2 · ใส่ของประจำช่อง</span>
          <span className="sm mut">0 ชิ้น</span>
        </div>
        <section className="card" style={{ padding: '12px 16px 4px' }}>
          <span className="lbl" style={{ fontSize: '9px' }}>
            เข้า Storyboard
          </span>
          <div className="slot" style={{ borderTop: '0' }}>
            <span className="ds">▶</span>
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              Intro
              <br />
              <span className="sm mut">ช็อตแรกทุกคลิป</span>
            </span>
            <button className="ab">อัปคลิป</button>
          </div>
          <div className="slot">
            <span className="ds">■</span>
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              Outro
              <br />
              <span className="sm mut">ช็อตสุดท้าย · ชวนติดตาม</span>
            </span>
            <button className="ab">อัปคลิป</button>
          </div>
        </section>
        <section className="card" style={{ padding: '12px 16px 4px' }}>
          <span className="lbl" style={{ fontSize: '9px' }}>
            Playlist · แคปชัน · ภาพ
          </span>
          <div className="slot" style={{ borderTop: '0' }}>
            <span className="ds">♪</span>
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              เพลงประจำช่อง
              <br />
              <span className="sm mut">ใส่ใน Playlist</span>
            </span>
            <button className="ab">เลือกเพลง</button>
          </div>
          <div className="slot">
            <span className="ds">Aa</span>
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              CTA + #ชุด
              <br />
              <span className="sm mut">ต่อท้ายแคปชัน</span>
            </span>
            <button className="ab">พิมพ์</button>
          </div>
          <div className="slot">
            <span className="ds">●</span>
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              สี + ฟอนต์ text บนจอ
              <br />
              <span className="sm mut">ขึ้นหัวบรีฟ</span>
            </span>
            <button className="ab">เลือก</button>
          </div>
          <div className="slot">
            <span className="ds">✓</span>
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              Must have ประจำ
              <br />
              <span className="sm mut">เข้า checklist เช่น ขออนุญาตร้าน</span>
            </span>
            <button className="ab">พิมพ์</button>
          </div>
        </section>
        <section className="card">
          <span className="lbl">3 · หน้าตาในบรีฟ</span>
          <div style={{ display: 'flex', gap: '4px', marginTop: '10px' }}>
            <span
              className="sb"
              style={{
                background: 'var(--surface-2)',
                color: 'var(--faint)',
                border: '1.5px dashed var(--stone)',
              }}
            >
              INTRO?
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
              OUTRO?
            </span>
          </div>
          <div className="sm mut" style={{ marginTop: '8px' }}>
            ยังไม่มีของ · บรีฟจะใช้แค่ของจากบอร์ด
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
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        <div className="sm mut" style={{ textAlign: 'center' }}>
          ใส่อย่างน้อย 1 อย่างเพื่อสร้าง
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Link to={screenPath('HiBrandKitEmpty')} className="btn bs" style={{ flex: '1' }}>
            ไว้ทีหลัง
          </Link>{' '}
          <span
            className="btn"
            style={{ flex: '1.4', background: 'var(--line)', color: 'var(--faint-2)' }}
          >
            สร้าง preset
          </span>
        </div>
      </div>
    </Screen>
  );
}
