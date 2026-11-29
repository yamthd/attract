import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { PlaceholderLink } from '../components/PlaceholderLink';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './HiBrandKit.css';

/** U1k · Brand Kit */
export default function HiBrandKit() {
  return (
    <Screen id="HiBrandKit" height={1000}>
      <div className="hd">
        <IconButton label="กลับ" to={screenPath('HiProfile')}>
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
          <b>Brand Kit</b>
          <span>ใช้กับทุกบรีฟ · 2 preset</span>
        </div>
      </div>
      <div className="wrap">
        <section className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <b style={{ fontSize: '15px' }}>สี · ฟอนต์ · โทนเสียง</b>
            <PlaceholderLink className="sm" style={{ fontWeight: '600' }}>
              แก้
            </PlaceholderLink>
          </div>
          <div style={{ display: 'flex', gap: '6px', marginTop: '12px' }}>
            <i
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '18px',
                background: 'var(--olive)',
              }}
            />
            <i
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '18px',
                background: 'var(--tan)',
              }}
            />
            <i
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '18px',
                background: 'var(--sand)',
              }}
            />
            <i
              style={{ width: '36px', height: '36px', borderRadius: '18px', background: '#2E2A26' }}
            />
            <i
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '18px',
                background: 'var(--lime)',
              }}
            />
          </div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'baseline', marginTop: '12px' }}>
            <span style={{ fontSize: '20px', fontWeight: '700' }}>[ฟอนต์หัวข้อ]</span>
            <span className="sm mut">[ฟอนต์ซับ]</span>
          </div>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '10px' }}>
            <span
              className="tg txt"
              style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', height: '26px' }}
            >
              เป็นกันเอง
            </span>
            <span
              className="tg txt"
              style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', height: '26px' }}
            >
              ขี้เล่น
            </span>
            <span
              className="tg txt"
              style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', height: '26px' }}
            >
              พูดเร็ว
            </span>
          </div>
          <div
            style={{
              marginTop: '12px',
              padding: '10px 12px',
              borderRadius: '14px',
              background: '#FBE3D6',
              fontSize: '12px',
              display: 'flex',
              gap: '8px',
              alignItems: 'center',
            }}
          >
            <span style={{ flex: '1' }}>ไบโอยังไม่บอกว่าช่องเกี่ยวกับอะไร (จากรายงาน)</span>
            <PlaceholderLink style={{ fontWeight: '600' }}>แก้ไบโอ</PlaceholderLink>
          </div>
        </section>
        <section>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              padding: '0 4px 8px',
            }}
          >
            <b style={{ fontSize: '15px' }}>ของประจำตัว</b>
            <PlaceholderLink className="sm" style={{ fontWeight: '600' }}>
              + เพิ่ม
            </PlaceholderLink>
          </div>
          <div style={{ display: 'flex', gap: '8px', overflow: 'hidden' }}>
            <div className="as">
              <div
                className="asm"
                style={{
                  background: 'var(--ink)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#DDF35B">
                  <path d="M7 4l13 8-13 8z" />
                </svg>
              </div>
              <div className="sm" style={{ marginTop: '4px' }}>
                Intro 2 วิ
              </div>
            </div>
            <div className="as">
              <div className="asm" style={{ background: '#2E2A26' }} />
              <div className="sm" style={{ marginTop: '4px' }}>
                Outro
              </div>
            </div>
            <div className="as">
              <div
                className="asm"
                style={{
                  background: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1B1B18"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M9 18V5l11-2v13" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="17" cy="16" r="3" />
                </svg>
              </div>
              <div className="sm" style={{ marginTop: '4px' }}>
                เพลงประจำ
              </div>
            </div>
            <div className="as">
              <div
                className="asm"
                style={{
                  background: '#fff',
                  padding: '8px',
                  fontSize: '11px',
                  fontWeight: '600',
                  lineHeight: '1.35',
                }}
              >
                "[CTA ประจำ]"
              </div>
              <div className="sm" style={{ marginTop: '4px' }}>
                CTA
              </div>
            </div>
          </div>
        </section>
        <section>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              padding: '0 4px 8px',
            }}
          >
            <b style={{ fontSize: '15px' }}>Preset ของฉัน</b>
            <Link to={screenPath('HiPresetNew')} className="sm" style={{ fontWeight: '600' }}>
              + สร้าง
            </Link>
          </div>
          <div style={{ display: 'flex', gap: '10px', overflow: 'hidden' }}>
            <Link
              to={screenPath('HiPresetEdit')}
              className="pr"
              style={{ boxShadow: '0 0 0 2px var(--ink), 0 8px 24px rgba(30,30,20,.06)' }}
            >
              <span style={{ display: 'flex', gap: '3px' }}>
                <i
                  style={{
                    flex: '1',
                    height: '36px',
                    borderRadius: '6px',
                    background: 'var(--ink)',
                  }}
                />
                <i
                  style={{
                    flex: '1',
                    height: '36px',
                    borderRadius: '6px',
                    background: 'var(--sand)',
                  }}
                />
                <i
                  style={{ flex: '1', height: '36px', borderRadius: '6px', background: '#2E2A26' }}
                />
              </span>
              <b style={{ display: 'block', fontSize: '14px', marginTop: '8px' }}>รีวิวร้าน</b>
              <span className="sm mut">6 ชิ้น · ใช้ 2 โปรเจกต์</span>
            </Link>
            <div className="pr">
              <span style={{ display: 'flex', gap: '3px' }}>
                <i
                  style={{
                    flex: '1',
                    height: '36px',
                    borderRadius: '6px',
                    background: 'var(--ink)',
                  }}
                />
                <i
                  style={{
                    flex: '1',
                    height: '36px',
                    borderRadius: '6px',
                    background: 'var(--sage)',
                  }}
                />
                <i
                  style={{
                    flex: '1',
                    height: '36px',
                    borderRadius: '6px',
                    background: 'var(--paper)',
                  }}
                />
              </span>
              <b style={{ display: 'block', fontSize: '14px', marginTop: '8px' }}>Vlog ชิล</b>
              <span className="sm mut">4 ชิ้น · ใช้ 1 โปรเจกต์</span>
            </div>
          </div>
        </section>
      </div>
    </Screen>
  );
}
