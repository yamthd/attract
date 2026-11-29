import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { PlaceholderLink } from '../components/PlaceholderLink';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './HiClipImport.css';

/** V1 · นำเข้าคลิป + กางของ (หลัง H4 / I3) */
export default function HiClipImport() {
  return (
    <Screen id="HiClipImport" height={1100}>
      <div className="hd">
        <IconButton label="ปิด" to={screenPath('CollectBoard')}>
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
          <b>นำเข้าคลิป</b>
          <span>ลง EP.2 คาเฟ่ขอนแก่น (เลือกไว้แล้ว)</span>
        </div>
      </div>
      <div className="wrap">
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div
            style={{
              position: 'relative',
              width: '196px',
              height: '330px',
              borderRadius: '22px',
              background: 'var(--olive)',
              boxShadow: '0 14px 30px rgba(30,30,20,.16)',
              border: '6px solid #fff',
            }}
          >
            <span
              className="mono"
              style={{
                position: 'absolute',
                left: '12px',
                top: '12px',
                fontSize: '10px',
                color: 'rgba(255,255,255,.75)',
              }}
            >
              0:05 / 0:24
            </span>{' '}
            <span
              style={{
                position: 'absolute',
                left: '50%',
                top: '46%',
                width: '52px',
                height: '52px',
                margin: '-26px 0 0 -26px',
                borderRadius: '26px',
                background: 'rgba(255,255,255,.9)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#1B1B18">
                <path d="M7 4l13 8-13 8z" />
              </svg>
            </span>{' '}
            <span
              style={{
                position: 'absolute',
                left: '8px',
                bottom: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                height: '30px',
                padding: '0 10px 0 4px',
                borderRadius: '15px',
                background: 'rgba(255,255,255,.94)',
                font: '500 10px var(--font-mono)',
              }}
            >
              <span className="fav" style={{ background: '#111' }}>
                T
              </span>
              tiktok.com
            </span>
          </div>
        </div>
        <div>
          <div
            className="mono"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '10px',
              color: 'var(--muted)',
            }}
          >
            <span>0:00</span>
            <span style={{ color: 'var(--ink)', fontWeight: '600' }}>เลือกช่วง 0:03 – 0:11</span>
            <span>0:24</span>
          </div>
          <div
            style={{
              marginTop: '6px',
              height: '52px',
              position: 'relative',
              display: 'grid',
              gridTemplateColumns: 'repeat(8, minmax(0, 1fr))',
              gap: '2px',
              borderRadius: '12px',
              overflow: 'hidden',
            }}
          >
            <span style={{ background: 'var(--olive)' }} />
            <span style={{ background: '#7C8A50' }} />
            <span style={{ background: '#A9B87A' }} />
            <span style={{ background: 'var(--moss)' }} />
            <span style={{ background: 'var(--tan)' }} />
            <span style={{ background: 'var(--sand)' }} />
            <span style={{ background: 'var(--sage)' }} />
            <span style={{ background: 'var(--olive)' }} />{' '}
            <span
              style={{
                position: 'absolute',
                left: '12%',
                width: '34%',
                top: '0',
                bottom: '0',
                border: '3px solid var(--lime)',
                borderRadius: '10px',
                boxShadow: '0 0 0 999px rgba(236,236,232,.55)',
              }}
            />
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="tl">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <circle cx="6" cy="6" r="3" />
              <circle cx="6" cy="18" r="3" />
              <path d="M8 8l12 10M8 16L20 6" />
            </svg>
            ตัดช่วงนี้
          </button>{' '}
          <button className="tl">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <rect x="3" y="6" width="18" height="13" rx="2" />
              <circle cx="12" cy="12.5" r="3.5" />
            </svg>
            แคปเฟรมนี้
          </button>{' '}
          <button className="tl">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="1.8"
              strokeLinecap="round"
            >
              <rect x="3" y="4" width="7" height="7" rx="1" />
              <rect x="14" y="4" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
            แตกเป็นเฟรม
          </button>
        </div>
        <section className="card" style={{ paddingBottom: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: '15px', fontWeight: '700' }}>กางของในคลิป</span>
            <PlaceholderLink className="sm" style={{ fontWeight: '600' }}>
              เลือกทั้งหมด
            </PlaceholderLink>
          </div>
          <div className="sm mut" style={{ marginTop: '2px' }}>
            ติ๊กเฉพาะที่อยากเก็บ ทุกชิ้นจำเวลาในคลิปต้นทาง
          </div>
          <label className="it" style={{ borderTop: '0', marginTop: '6px' }}>
            <input className="ck" type="checkbox" defaultChecked />
            <span style={{ flex: '1', minWidth: '0' }}>
              <span className="tg hook">HOOK</span>
              <br />
              <span style={{ fontSize: '13px' }}>"[ฮุกที่ถอดจากเสียง]"</span>
            </span>
            <span className="ts">0:03</span>
          </label>{' '}
          <label className="it">
            <input className="ck" type="checkbox" defaultChecked />
            <span style={{ flex: '1' }}>
              <span className="tg txt">TEXT</span>
              <br />
              <span style={{ fontSize: '13px' }}>ข้อความบนจอ 2 จุด</span>
            </span>
            <span className="ts">0:05</span>
          </label>{' '}
          <label className="it">
            <input className="ck" type="checkbox" />
            <span style={{ flex: '1' }}>
              <span className="tg txt">♪ เพลง</span>
              <br />
              <span style={{ fontSize: '13px' }}>[ชื่อเพลง]</span>
            </span>
            <span className="ts">ทั้งคลิป</span>
          </label>{' '}
          <label className="it">
            <input className="ck" type="checkbox" defaultChecked />
            <span style={{ flex: '1' }}>
              <span className="tg hl">FRAME</span>
              <span style={{ display: 'flex', gap: '4px', marginTop: '6px' }}>
                <span
                  style={{
                    width: '34px',
                    height: '44px',
                    borderRadius: '6px',
                    background: '#A9B87A',
                  }}
                />
                <span
                  style={{
                    width: '34px',
                    height: '44px',
                    borderRadius: '6px',
                    background: 'var(--sand)',
                  }}
                />
                <span
                  style={{
                    width: '34px',
                    height: '44px',
                    borderRadius: '6px',
                    background: 'var(--sage)',
                  }}
                />
              </span>
            </span>
            <span className="ts">0:09</span>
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
        <Link to={screenPath('CollectBoard')} className="btn bs" style={{ flex: '1' }}>
          เก็บ 3 ชิ้นเลย
        </Link>{' '}
        <Link to={screenPath('HiClipEdit')} className="btn bd" style={{ flex: '1.2' }}>
          แต่ง + สติกเกอร์
        </Link>
      </div>
    </Screen>
  );
}
