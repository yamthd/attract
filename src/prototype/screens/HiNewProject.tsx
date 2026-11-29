import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './HiNewProject.css';

/** I4 · โปรเจกต์ใหม่ */
export default function HiNewProject() {
  return (
    <Screen id="HiNewProject" height={844}>
      <div
        style={{
          position: 'absolute',
          left: '16px',
          right: '16px',
          top: '30px',
          height: '120px',
          borderRadius: '24px',
          background: '#fff',
          opacity: '.55',
        }}
      />
      <div className="dim" />
      <section className="sheet" style={{ top: '56px' }}>
        <div className="handle" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: '0', fontSize: '20px', fontWeight: '700' }}>โปรเจกต์ใหม่</h1>
          <IconButton label="ปิด" to={screenPath('IdeaHome')}>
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
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end', marginTop: '12px' }}>
          <button
            aria-label="เลือกปก"
            style={{
              width: '76px',
              height: '92px',
              borderRadius: '16px',
              border: '1.5px dashed #A8A8A1',
              background: '#F6F6F3',
              font: '500 12px var(--font-sans)',
              flex: 'none',
            }}
          >
            + ปก
          </button>{' '}
          <span style={{ flex: '1' }}>
            <label htmlFor="pn" className="lbl">
              ชื่อโปรเจกต์
            </label>
            <input
              id="pn"
              defaultValue="รีวิวคาเฟ่"
              style={{
                display: 'block',
                width: '100%',
                height: '52px',
                marginTop: '6px',
                border: '0',
                borderRadius: '16px',
                background: 'var(--surface-3)',
                padding: '0 14px',
                font: '600 16px var(--font-sans)',
                outline: 'none',
              }}
            />
          </span>
        </div>
        <div className="lbl" style={{ marginTop: '18px' }}>
          โปรเจกต์แบบไหน
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '10px',
            marginTop: '8px',
          }}
        >
          <label className="ty on">
            <span style={{ display: 'flex', gap: '3px' }}>
              <i
                style={{
                  width: '26px',
                  height: '34px',
                  borderRadius: '6px',
                  background: 'var(--olive)',
                }}
              />
              <i
                style={{
                  width: '26px',
                  height: '34px',
                  borderRadius: '6px',
                  background: 'var(--moss)',
                }}
              />
              <i
                style={{
                  width: '26px',
                  height: '34px',
                  borderRadius: '6px',
                  background: 'var(--sand)',
                }}
              />
            </span>
            <span style={{ lineHeight: '1.3' }}>
              <b style={{ fontSize: '15px' }}>ซีรีส์</b>
              <br />
              <span className="sm mut">หลาย EP รูปแบบเดิม · มีของประจำซีรีส์</span>
            </span>
          </label>{' '}
          <label className="ty">
            <span style={{ display: 'flex' }}>
              <i
                style={{
                  width: '26px',
                  height: '34px',
                  borderRadius: '6px',
                  background: '#D7E2B0',
                }}
              />
            </span>
            <span style={{ lineHeight: '1.3' }}>
              <b style={{ fontSize: '15px' }}>คลิปเดี่ยว</b>
              <br />
              <span className="sm mut">ไม่แยกบอร์ดย่อย · เพิ่มทีหลังได้</span>
            </span>
          </label>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginTop: '18px',
          }}
        >
          <span className="lbl">Preset ตั้งต้น</span>
          <Link to={screenPath('HiProfile')} className="sm" style={{ fontWeight: '600' }}>
            จัดการ
          </Link>
        </div>
        <div style={{ display: 'flex', gap: '8px', marginTop: '8px', overflow: 'hidden' }}>
          <label className="pr on">
            <span style={{ display: 'flex', gap: '3px' }}>
              <i
                style={{ flex: '1', height: '30px', borderRadius: '5px', background: 'var(--ink)' }}
              />
              <i
                style={{
                  flex: '1',
                  height: '30px',
                  borderRadius: '5px',
                  background: 'var(--sand)',
                }}
              />
              <i
                style={{ flex: '1', height: '30px', borderRadius: '5px', background: '#2E2A26' }}
              />
            </span>
            <b style={{ display: 'block', fontSize: '13px', marginTop: '6px' }}>รีวิวร้าน</b>
            <span className="sm mut">ใช้ล่าสุด</span>
          </label>{' '}
          <label className="pr">
            <span style={{ display: 'flex', gap: '3px' }}>
              <i
                style={{ flex: '1', height: '30px', borderRadius: '5px', background: 'var(--ink)' }}
              />
              <i
                style={{
                  flex: '1',
                  height: '30px',
                  borderRadius: '5px',
                  background: 'var(--sage)',
                }}
              />
            </span>
            <b style={{ display: 'block', fontSize: '13px', marginTop: '6px' }}>Vlog ชิล</b>
          </label>{' '}
          <label className="pr">
            <span
              style={{
                display: 'block',
                height: '30px',
                borderRadius: '5px',
                border: '1.5px dashed var(--stone-2)',
              }}
            />
            <b style={{ display: 'block', fontSize: '13px', marginTop: '6px' }}>ไม่ใช้</b>
          </label>
        </div>
        <div className="sm mut" style={{ marginTop: '8px' }}>
          ทุกบรีฟในโปรเจกต์นี้เริ่มจาก preset นี้ แก้รายบรีฟได้
        </div>
        <Link to={screenPath('IdeaProject')} className="btn bd" style={{ marginTop: 'auto' }}>
          สร้าง + เปิด EP.1
        </Link>
      </section>
    </Screen>
  );
}
