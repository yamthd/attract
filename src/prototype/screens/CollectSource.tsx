import { Link } from 'react-router-dom';
import { PlaceholderLink } from '../components/PlaceholderLink';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './CollectSource.css';

/** H3 · ลิงก์ต้นทาง (แตะชิปโดเมนบนการ์ด) */
export default function CollectSource() {
  return (
    <Screen id="CollectSource" height={844} background="dots-strong">
      <div
        style={{
          position: 'absolute',
          left: '206px',
          top: '92px',
          width: '168px',
          height: '188px',
          borderRadius: '18px',
          background: '#fff',
          transform: 'rotate(4deg)',
          opacity: '.5',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '228px',
          top: '300px',
          width: '150px',
          height: '120px',
          borderRadius: '18px',
          background: '#fff',
          transform: 'rotate(-2deg)',
          opacity: '.5',
        }}
      />
      <div style={{ position: 'absolute', inset: '0', background: 'rgba(24,24,18,.38)' }} />
      <Link
        to={screenPath('CollectBoard')}
        aria-label="ปิด"
        style={{
          position: 'absolute',
          right: '16px',
          top: '18px',
          width: '44px',
          height: '44px',
          borderRadius: '22px',
          background: 'rgba(255,255,255,.92)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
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
      </Link>
      <div
        style={{
          position: 'absolute',
          left: '110px',
          top: '40px',
          width: '170px',
          background: '#fff',
          borderRadius: '20px',
          padding: '6px',
          boxShadow: '0 24px 48px rgba(0,0,0,.25)',
        }}
      >
        <div
          style={{
            position: 'relative',
            height: '270px',
            borderRadius: '15px',
            background: 'var(--olive)',
            overflow: 'hidden',
          }}
        >
          <span
            style={{
              position: 'absolute',
              left: '10px',
              top: '10px',
              font: '500 10px var(--font-mono)',
              color: 'rgba(255,255,255,.7)',
            }}
          >
            ฮุก · เดินเข้าซอย
          </span>{' '}
          <span
            style={{
              position: 'absolute',
              left: '50%',
              top: '45%',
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
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#1B1B18">
              <path d="M7 4l13 8-13 8z" />
            </svg>
          </span>
          <div
            style={{
              position: 'absolute',
              left: '10px',
              right: '10px',
              bottom: '12px',
              height: '4px',
              borderRadius: '2px',
              background: 'rgba(255,255,255,.35)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: '12%',
                width: '34%',
                top: '0',
                bottom: '0',
                borderRadius: '2px',
                background: 'var(--lime)',
              }}
            />
          </div>
        </div>
      </div>
      <section
        style={{
          position: 'absolute',
          left: '0',
          right: '0',
          bottom: '0',
          top: '340px',
          background: '#fff',
          borderRadius: '28px 28px 0 0',
          padding: '10px 20px 22px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            width: '40px',
            height: '4px',
            borderRadius: '2px',
            background: 'var(--line)',
            margin: '0 auto 14px',
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span
            className="fav"
            style={{ width: '40px', height: '40px', background: '#111', fontSize: '15px' }}
          >
            T
          </span>
          <div style={{ flex: '1', minWidth: '0', lineHeight: '1.3' }}>
            <div style={{ fontSize: '15px', fontWeight: '700' }}>tiktok.com · @[creator]</div>
            <div
              style={{
                font: '500 11px var(--font-mono)',
                color: 'var(--muted)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              tiktok.com/@[creator]/video/[…]
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
          <PlaceholderLink
            style={{
              flex: '1',
              height: '48px',
              borderRadius: '24px',
              background: 'var(--ink)',
              color: '#fff',
              fontSize: '14px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              textDecoration: 'none',
            }}
          >
            {'เปิดต้นทาง '}
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#DDF35B"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 17L17 7M9 7h8v8" />
            </svg>
          </PlaceholderLink>{' '}
          <button
            aria-label="คัดลอกลิงก์"
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '24px',
              border: '0',
              background: 'var(--surface-2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <rect x="8" y="8" width="12" height="12" rx="3" />
              <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
            </svg>
          </button>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            marginTop: '10px',
            fontSize: '12px',
            color: '#4A4A45',
          }}
        >
          <span
            style={{ width: '8px', height: '8px', borderRadius: '4px', background: '#3BA55C' }}
          />
          ต้นทางยังออนไลน์ · เก็บสำเนาช่วงที่ตัดไว้แล้ว · 12 ต.ค.
        </div>
        <div className="lbl" style={{ marginTop: '18px', marginBottom: '4px' }}>
          กางไว้จากลิงก์นี้ · กดเวลาเพื่อเปิดตรงจุดนั้น
        </div>
        <PlaceholderLink className="row">
          <span className="tg" style={{ background: 'var(--hook-bg)', color: 'var(--hook-ink)' }}>
            HOOK
          </span>
          <span
            style={{
              flex: '1',
              fontSize: '13px',
              minWidth: '0',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            "[ฮุกที่ถอดจากเสียง]"
          </span>
          <span className="ts">0:03 ↗</span>
        </PlaceholderLink>{' '}
        <PlaceholderLink className="row">
          <span className="tg" style={{ background: 'var(--surface-2)', color: 'var(--ink-2)' }}>
            TEXT
          </span>
          <span style={{ flex: '1', fontSize: '13px' }}>ข้อความบนจอ 2 จุด</span>
          <span className="ts">0:05 ↗</span>
        </PlaceholderLink>{' '}
        <PlaceholderLink className="row">
          <span
            className="tg"
            style={{ background: 'var(--highlight-bg)', color: 'var(--highlight-ink)' }}
          >
            FRAME
          </span>
          <span style={{ flex: '1', fontSize: '13px' }}>เฟรมเด่น 3 รูป</span>
          <span className="ts">0:09 ↗</span>
        </PlaceholderLink>
        <div className="lbl" style={{ marginTop: '14px', marginBottom: '8px' }}>
          อยู่ในบอร์ด
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <Link
            to={screenPath('CollectBoard')}
            className="bd"
            style={{ background: 'var(--lime)', fontWeight: '600', textDecoration: 'none' }}
          >
            คาเฟ่ลับหลังมอ
          </Link>{' '}
          <span className="bd">คาเฟ่ขอนแก่น · ใช้ซ้ำ</span>{' '}
          <span className="bd" style={{ background: '#fff', border: '1px dashed var(--stone-2)' }}>
            + บอร์ดอื่น
          </span>
        </div>
      </section>
    </Screen>
  );
}
