import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './HiQuickSticker.css';

/** H1s · ลากสติกเกอร์จากลิ้นชักบนบอร์ด */
export default function HiQuickSticker() {
  return (
    <Screen id="HiQuickSticker" height={844}>
      <header
        style={{
          position: 'absolute',
          left: '16px',
          right: '16px',
          top: '18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: '5',
        }}
      >
        <IconButton label="กลับ" to={screenPath('CollectBoard')}>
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
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '17px', fontWeight: '700', lineHeight: '1.2' }}>คาเฟ่ลับหลังมอ</div>
          <div className="sm mut">ลากสติกเกอร์ไปแปะได้เลย</div>
        </div>
        <Link
          to={screenPath('CollectBoard')}
          className="mini bd"
          style={{ height: '44px', borderRadius: '22px', padding: '0 16px', fontSize: '14px' }}
        >
          เสร็จ
        </Link>
      </header>
      <div
        className="it"
        style={{ left: '206px', top: '86px', width: '168px', transform: 'rotate(4deg)' }}
      >
        <div className="m" style={{ height: '150px', background: 'var(--sand)' }}>
          <span className="src">
            <span className="fav" style={{ background: '#C13584' }}>
              I
            </span>
            instagram.com
          </span>
        </div>
        <span
          className="on-card must"
          style={{ right: '-10px', top: '-12px', transform: 'rotate(9deg)' }}
        >
          MUST
        </span>
      </div>
      <div
        className="it"
        style={{
          left: '214px',
          top: '290px',
          width: '156px',
          padding: '14px',
          transform: 'rotate(-2deg)',
        }}
      >
        <div style={{ fontSize: '15px', fontWeight: '600', lineHeight: '1.4' }}>
          "คาเฟ่ที่ต้องเดินผ่านซอยถึงจะเจอ"
        </div>
        <span
          className="on-card must"
          style={{ left: '-10px', top: '-12px', transform: 'rotate(-7deg)' }}
        >
          MUST
        </span>
      </div>
      <div
        className="it"
        style={{ left: '228px', top: '440px', width: '150px', transform: 'rotate(3deg)' }}
      >
        <div className="m" style={{ height: '110px', background: 'var(--moss)' }}>
          <span className="src">
            <span className="fav" style={{ background: '#CB1F27' }}>
              P
            </span>
            pinterest
          </span>
        </div>
      </div>
      <div
        className="it"
        style={{
          left: '16px',
          top: '150px',
          width: '160px',
          transform: 'rotate(-3deg)',
          boxShadow:
            '0 0 0 3px var(--lime), 0 0 0 9px rgba(221,243,91,.35), 0 20px 40px rgba(30,30,20,.2)',
        }}
      >
        <div className="m" style={{ height: '232px', background: 'var(--olive)' }}>
          <span
            style={{
              position: 'absolute',
              left: '50%',
              top: '44%',
              width: '40px',
              height: '40px',
              margin: '-20px 0 0 -20px',
              borderRadius: '20px',
              background: 'rgba(255,255,255,.85)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#1B1B18">
              <path d="M7 4l13 8-13 8z" />
            </svg>
          </span>{' '}
          <span className="src">
            <span className="fav" style={{ background: '#111' }}>
              T
            </span>
            tiktok.com
          </span>
        </div>
        <span
          className="on-card hook"
          style={{ right: '-12px', top: '-12px', transform: 'rotate(8deg)' }}
        >
          HOOK
        </span>
      </div>
      <div
        style={{
          position: 'absolute',
          left: '30px',
          top: '400px',
          width: '170px',
          height: '120px',
          borderRadius: '20px',
          border: '2px dashed #A9A9A2',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          paddingBottom: '12px',
          fontSize: '11px',
          color: 'var(--muted)',
          textAlign: 'center',
          lineHeight: '1.35',
        }}
      >
        ปล่อยที่ว่าง
        <br />= สร้างกลุ่มใหม่
      </div>
      <span
        className="stk hl"
        style={{
          position: 'absolute',
          left: '92px',
          top: '260px',
          height: '44px',
          padding: '0 20px',
          fontSize: '13px',
          transform: 'rotate(-12deg) scale(1.1)',
          boxShadow: '0 18px 30px rgba(0,0,0,.28)',
          zIndex: '4',
        }}
      >
        HIGHLIGHT
      </span>{' '}
      <span
        style={{
          position: 'absolute',
          left: '150px',
          top: '296px',
          width: '36px',
          height: '36px',
          borderRadius: '18px',
          background: 'rgba(27,27,24,.18)',
          border: '2px solid rgba(255,255,255,.9)',
          zIndex: '4',
        }}
      />{' '}
      <span
        className="sm"
        style={{
          position: 'absolute',
          left: '24px',
          top: '116px',
          background: 'var(--ink)',
          color: '#fff',
          padding: '6px 10px',
          borderRadius: '10px',
          zIndex: '4',
        }}
      >
        ปล่อยบนการ์ด = แปะชิ้นนี้
      </span>
      <section
        className="sheet"
        style={{ top: '592px', boxShadow: '0 -12px 30px rgba(30,30,20,.1)' }}
      >
        <div className="handle" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <b style={{ fontSize: '15px' }}>ลิ้นชักสติกเกอร์</b>
          <span className="sm mut">ลากออกไปแปะ</span>
        </div>
        <div
          style={{
            marginTop: '10px',
            position: 'relative',
            height: '112px',
            borderRadius: '20px',
            backgroundColor: '#F6F6F3',
            backgroundImage: 'radial-gradient(var(--border) 1px, transparent 1px)',
            backgroundSize: '10px 10px',
          }}
        >
          <span
            className="stk hook"
            style={{ position: 'absolute', left: '12px', top: '12px', transform: 'rotate(-6deg)' }}
          >
            HOOK
          </span>{' '}
          <span
            className="stk"
            style={{
              position: 'absolute',
              left: '112px',
              top: '10px',
              transform: 'rotate(4deg)',
              background: 'transparent',
              border: '2px dashed var(--stone)',
              boxShadow: 'none',
              color: 'var(--stone-2)',
            }}
          >
            HIGHLIGHT
          </span>{' '}
          <span
            className="stk must"
            style={{ position: 'absolute', left: '238px', top: '14px', transform: 'rotate(-3deg)' }}
          >
            MUST HAVE
          </span>{' '}
          <span
            className="stk txt"
            style={{
              position: 'absolute',
              left: '26px',
              top: '62px',
              transform: 'rotate(3deg)',
              fontFamily: 'var(--font-sans)',
              fontSize: '12px',
            }}
          >
            มุมกล้อง
          </span>{' '}
          <span
            className="stk txt"
            style={{
              position: 'absolute',
              left: '134px',
              top: '64px',
              transform: 'rotate(-5deg)',
              fontFamily: 'var(--font-sans)',
              fontSize: '12px',
            }}
          >
            CTA
          </span>{' '}
          <span
            className="stk"
            style={{
              position: 'absolute',
              left: '214px',
              top: '62px',
              transform: 'rotate(2deg)',
              background: '#fff',
              border: '2px dashed #A8A8A1',
              boxShadow: 'none',
              fontFamily: 'var(--font-sans)',
              fontSize: '12px',
              color: 'var(--ink)',
            }}
          >
            + ของฉัน
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px' }}>
          <span className="sm mut" style={{ flex: '1' }}>
            {'ในบอร์ดนี้ · '}
            <b style={{ color: 'var(--hook-ink)' }}>HOOK 1</b>
            {' · '}
            <b style={{ color: 'var(--must-ink)' }}>MUST 2</b>
            {' · '}
            <b style={{ color: 'var(--highlight-ink)' }}>HIGH 0</b>
          </span>{' '}
          <Link
            to={screenPath('HiStickers')}
            className="mini bs"
            style={{ height: '40px', borderRadius: '20px' }}
          >
            จัดหลายชิ้น ›
          </Link>
        </div>
      </section>
    </Screen>
  );
}
