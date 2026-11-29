import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { PlaceholderLink } from '../components/PlaceholderLink';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './HiBrandKitEmpty.css';

/** U1k-0 · Brand Kit ยังว่าง */
export default function HiBrandKitEmpty() {
  return (
    <Screen id="HiBrandKitEmpty" height={1000}>
      <div className="hd">
        <IconButton label="กลับ" to={screenPath('HiProfileEmpty')}>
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
          <span>ยังไม่ได้ตั้ง</span>
        </div>
      </div>
      <div className="wrap">
        <section className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <b style={{ fontSize: '15px' }}>สี · ฟอนต์ · โทนเสียง</b>
            <span className="sm mut">0 / 4</span>
          </div>
          <div style={{ display: 'flex', gap: '6px', marginTop: '12px' }}>
            <i
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '18px',
                border: '1.5px dashed var(--stone-2)',
              }}
            />
            <i
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '18px',
                border: '1.5px dashed var(--stone-2)',
              }}
            />
            <i
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '18px',
                border: '1.5px dashed var(--stone-2)',
              }}
            />
            <span className="sm mut" style={{ alignSelf: 'center', marginLeft: '4px' }}>
              สี · ฟอนต์ · โทนเสียง
            </span>
          </div>
          <div className="sm mut" style={{ marginTop: '10px', lineHeight: '1.5' }}>
            Brand kit ทำให้ทุกคลิปดูเป็นช่องเดียวกัน และใช้ทำ preset ใส่บรีฟ
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
            <PlaceholderLink
              className="btn bl"
              style={{ flex: '1.3', height: '44px', fontSize: '13px' }}
            >
              ✦ ดึงจากฟีดให้
            </PlaceholderLink>{' '}
            <PlaceholderLink
              className="btn bs"
              style={{ flex: '1', height: '44px', fontSize: '13px' }}
            >
              ตั้งเอง
            </PlaceholderLink>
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
                  border: '1.5px dashed var(--stone-2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--faint)',
                  fontSize: '20px',
                }}
              >
                +
              </div>
              <div className="sm mut" style={{ marginTop: '4px' }}>
                Intro
              </div>
            </div>
            <div className="as">
              <div
                className="asm"
                style={{
                  border: '1.5px dashed var(--stone-2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--faint)',
                  fontSize: '20px',
                }}
              >
                +
              </div>
              <div className="sm mut" style={{ marginTop: '4px' }}>
                Outro
              </div>
            </div>
            <div className="as">
              <div
                className="asm"
                style={{
                  border: '1.5px dashed var(--stone-2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--faint)',
                  fontSize: '20px',
                }}
              >
                +
              </div>
              <div className="sm mut" style={{ marginTop: '4px' }}>
                เพลงประจำ
              </div>
            </div>
            <div className="as">
              <div
                className="asm"
                style={{
                  border: '1.5px dashed var(--stone-2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--faint)',
                  fontSize: '20px',
                }}
              >
                +
              </div>
              <div className="sm mut" style={{ marginTop: '4px' }}>
                CTA
              </div>
            </div>
          </div>
        </section>
        <section>
          <div style={{ padding: '0 4px 8px' }}>
            <b style={{ fontSize: '15px' }}>Preset ของฉัน</b>
          </div>
          <Link
            to={screenPath('HiPresetNew0')}
            style={{
              display: 'flex',
              gap: '12px',
              alignItems: 'center',
              padding: '14px',
              borderRadius: '20px',
              background: '#fff',
              boxShadow: '0 8px 24px rgba(30,30,20,.06)',
            }}
          >
            <span style={{ display: 'flex', gap: '3px', width: '72px', flex: 'none' }}>
              <i
                style={{
                  flex: '1',
                  height: '44px',
                  borderRadius: '6px',
                  border: '1.5px dashed var(--stone-2)',
                }}
              />
              <i
                style={{
                  flex: '1',
                  height: '44px',
                  borderRadius: '6px',
                  border: '1.5px dashed var(--stone-2)',
                }}
              />
              <i
                style={{
                  flex: '1',
                  height: '44px',
                  borderRadius: '6px',
                  border: '1.5px dashed var(--stone-2)',
                }}
              />
            </span>{' '}
            <span style={{ flex: '1', lineHeight: '1.35' }}>
              <b style={{ fontSize: '14px' }}>ยังไม่มี preset</b>
              <br />
              <span className="sm mut">สร้างอันแรก แล้วบรีฟจะใส่ intro/outro/เพลงให้เอง</span>
            </span>{' '}
            <span
              className="btn bd"
              style={{ height: '36px', padding: '0 14px', fontSize: '12px' }}
            >
              สร้าง
            </span>
          </Link>
        </section>
      </div>
    </Screen>
  );
}
