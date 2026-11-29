import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './HiPresetPick.css';

/** R1 · ทำบรีฟ › preset */
export default function HiPresetPick() {
  return (
    <Screen id="HiPresetPick" height={844}>
      <div
        style={{
          position: 'absolute',
          left: '16px',
          right: '16px',
          top: '40px',
          height: '160px',
          borderRadius: '24px',
          background: '#fff',
          opacity: '.55',
        }}
      />
      <div className="dim" />
      <section className="sheet" style={{ top: '60px' }}>
        <div className="handle" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span className="lbl">ทำบรีฟ</span>
            <div style={{ fontSize: '20px', fontWeight: '700' }}>EP.2 คาเฟ่ขอนแก่น</div>
          </div>
          <IconButton label="ปิด" to={screenPath('HiStickers')}>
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
        <div
          className="card"
          style={{
            marginTop: '12px',
            padding: '6px 14px',
            background: '#F6F6F3',
            boxShadow: 'none',
          }}
        >
          <label className="pull">
            <input className="ck" type="checkbox" defaultChecked />
            <span className="tg hook">HOOK</span>
            <span style={{ flex: '1' }}>ตัวเลือกฮุก</span>
            <span className="mono sm">1</span>
          </label>{' '}
          <label className="pull" style={{ borderTop: '1px solid #E6E6E0' }}>
            <input className="ck" type="checkbox" defaultChecked />
            <span className="tg must">MUST</span>
            <span style={{ flex: '1' }}>ต้องมีในคลิป</span>
            <span className="mono sm">3</span>
          </label>{' '}
          <label className="pull" style={{ borderTop: '1px solid #E6E6E0' }}>
            <input className="ck" type="checkbox" defaultChecked />
            <span className="tg hl">HIGHLIGHT</span>
            <span style={{ flex: '1' }}>ฟุต / เฟรมเด่น</span>
            <span className="mono sm">2</span>
          </label>{' '}
          <label className="pull" style={{ borderTop: '1px solid #E6E6E0' }}>
            <input className="ck" type="checkbox" />
            <span className="tg txt">ไม่มีแท็ก</span>
            <span style={{ flex: '1' }}>เลือกทีละชิ้น</span>
            <span className="mono sm">1</span>
          </label>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            marginTop: '16px',
          }}
        >
          <span className="lbl">ใช้ preset ไหน</span>
          <Link to={screenPath('HiPresetNew')} className="sm" style={{ fontWeight: '600' }}>
            + สร้างใหม่
          </Link>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
          <label className="ps on">
            <input type="radio" name="p" defaultChecked />
            <span style={{ flex: '1' }}>
              <span style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                <b style={{ fontSize: '15px' }}>รีวิวร้าน</b>
                <span className="tg kit">ตั้งต้นของโปรเจกต์</span>
              </span>
              <span className="sm mut">Intro · Outro · เพลง · CTA · #ชุด · สี/ฟอนต์</span>
            </span>
          </label>{' '}
          <label className="ps">
            <input type="radio" name="p" />
            <span style={{ flex: '1' }}>
              <b style={{ fontSize: '15px' }}>Vlog ชิล</b>
              <br />
              <span className="sm mut">Intro · เพลง · สี/ฟอนต์</span>
            </span>
          </label>{' '}
          <label className="ps">
            <input type="radio" name="p" />
            <span style={{ flex: '1' }}>
              <b style={{ fontSize: '15px' }}>ไม่ใช้ preset</b>
              <br />
              <span className="sm mut">เริ่มจากของในบอร์ดอย่างเดียว</span>
            </span>
          </label>
        </div>
        <div className="lbl" style={{ marginTop: '16px' }}>
          หน้าตา storyboard
        </div>
        <div style={{ display: 'flex', gap: '4px', marginTop: '8px' }}>
          <span className="sb kit">INTRO</span>
          <span className="sb hook">HOOK</span>
          <span className="sb must">MUST</span>
          <span className="sb hl">HIGH</span>
          <span className="sb must">MUST</span>
          <span className="sb kit">OUTRO</span>
        </div>
        <Link to={screenPath('HiBrief')} className="btn bd" style={{ marginTop: 'auto' }}>
          สร้างบรีฟ
        </Link>
      </section>
    </Screen>
  );
}
