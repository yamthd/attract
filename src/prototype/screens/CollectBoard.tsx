import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './CollectBoard.css';

/** H1 · บอร์ด EP */
export default function CollectBoard() {
  return (
    <Screen id="CollectBoard" height={844} background="dots-strong">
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
        <IconButton label="กลับ" to={screenPath('IdeaProject')}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </IconButton>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '17px', fontWeight: '700', lineHeight: '1.2' }}>คาเฟ่ลับหลังมอ</div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>รีวิวคาเฟ่ · 14 ชิ้น</div>
        </div>
        <IconButton label="เพิ่มเติม">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#1B1B18">
            <circle cx="5" cy="12" r="1.8" />
            <circle cx="12" cy="12" r="1.8" />
            <circle cx="19" cy="12" r="1.8" />
          </svg>
        </IconButton>
      </header>
      <svg
        style={{ position: 'absolute', left: '0', top: '0' }}
        width="390"
        height="844"
        viewBox="0 0 390 844"
        fill="none"
      >
        <path d="M206 196 C 150 200, 150 310, 196 334" stroke="#B9B9B2" strokeWidth="2" />
        <circle cx="206" cy="196" r="4" fill="#fff" stroke="#B9B9B2" strokeWidth="2" />
        <path
          d="M128 520 C 150 560, 200 560, 228 548"
          stroke="#B9B9B2"
          strokeWidth="2"
          strokeDasharray="4 5"
        />
      </svg>
      <div
        className="card"
        style={{ left: '206px', top: '92px', width: '168px', transform: 'rotate(4deg)' }}
      >
        <div className="media" style={{ height: '176px', background: 'var(--sand)' }}>
          <span className="cap">มุมกล้อง · ประตูร้าน</span>{' '}
          <svg
            style={{ position: 'absolute', left: '40px', top: '46px' }}
            width="80"
            height="96"
            viewBox="0 0 80 96"
            fill="none"
            stroke="#B7A27F"
            strokeWidth="2"
          >
            <rect x="6" y="6" width="68" height="90" rx="34" />
            <path d="M40 6v90M6 50h68" />
          </svg>{' '}
          <Link to={screenPath('CollectSource')} className="src">
            <span className="fav" style={{ background: '#C13584' }}>
              I
            </span>
            instagram.com
          </Link>
        </div>
      </div>
      <Link
        to={screenPath('CollectSource')}
        style={{
          position: 'absolute',
          left: '172px',
          top: '316px',
          height: '44px',
          padding: '0 14px 0 6px',
          borderRadius: '22px',
          background: '#fff',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          textDecoration: 'none',
          boxShadow: '0 6px 18px rgba(30,30,20,.10)',
        }}
      >
        <span
          style={{
            width: '32px',
            height: '32px',
            borderRadius: '16px',
            background: 'var(--lime)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            font: '700 12px var(--font-sans)',
          }}
        >
          ฟ
        </span>{' '}
        <span style={{ lineHeight: '1.2' }}>
          <span style={{ fontSize: '10px', color: 'var(--muted)', display: 'block' }}>
            โน้ตของฉัน
          </span>
          <span style={{ fontSize: '13px', fontWeight: '600' }}>ถ่ายมุมนี้ตอนเปิดประตู</span>
        </span>
      </Link>
      <div
        className="card"
        style={{ left: '16px', top: '176px', width: '146px', transform: 'rotate(-3deg)' }}
      >
        <div className="media" style={{ height: '232px', background: 'var(--olive)' }}>
          <span className="cap" style={{ color: 'rgba(255,255,255,.7)' }}>
            ฮุก · เดินเข้าซอย
          </span>{' '}
          <span className="tag" style={{ background: 'var(--hook-bg)', color: 'var(--hook-ink)' }}>
            HOOK
          </span>{' '}
          <span className="play">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#1B1B18">
              <path d="M7 4l13 8-13 8z" />
            </svg>
          </span>{' '}
          <span
            style={{
              position: 'absolute',
              right: '8px',
              bottom: '46px',
              font: '600 10px var(--font-mono)',
              color: '#fff',
            }}
          >
            0:03–0:11
          </span>{' '}
          <Link
            to={screenPath('CollectSource')}
            className="src"
            style={{ boxShadow: '0 0 0 2px var(--lime)' }}
          >
            <span className="fav" style={{ background: '#111' }}>
              T
            </span>
            tiktok.com
          </Link>
        </div>
      </div>
      <div
        className="card"
        style={{
          left: '214px',
          top: '392px',
          width: '156px',
          padding: '14px 14px 12px',
          transform: 'rotate(-2deg)',
        }}
      >
        <span
          className="tag"
          style={{
            position: 'static',
            display: 'inline-flex',
            background: 'var(--must-bg)',
            color: 'var(--must-ink)',
          }}
        >
          MUST
        </span>
        <div
          style={{ fontSize: '16px', fontWeight: '600', lineHeight: '1.4', margin: '8px 0 10px' }}
        >
          "คาเฟ่ที่ต้องเดินผ่านซอยถึงจะเจอ"
        </div>
        <Link
          to={screenPath('CollectSource')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            height: '30px',
            padding: '0 10px 0 4px',
            borderRadius: '15px',
            background: 'var(--surface-2)',
            font: '500 10px var(--font-mono)',
            textDecoration: 'none',
          }}
        >
          <span className="fav" style={{ background: '#111' }}>
            T
          </span>
          แคปชัน · tiktok
        </Link>
      </div>
      <div
        className="card"
        style={{
          left: '22px',
          top: '452px',
          width: '160px',
          padding: '10px',
          transform: 'rotate(2deg)',
        }}
      >
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '12px',
              background: 'var(--ink)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#DDF35B"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M9 18V5l11-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="17" cy="16" r="3" />
            </svg>
          </div>
          <div style={{ minWidth: '0' }}>
            <div style={{ fontSize: '13px', fontWeight: '600' }}>[ชื่อเพลง]</div>
            <div style={{ font: '500 10px var(--font-mono)', color: 'var(--muted)' }}>
              เสียงจากคลิป
            </div>
          </div>
        </div>
        <Link
          to={screenPath('HiQuickSticker')}
          style={{
            marginTop: '8px',
            height: '30px',
            borderRadius: '15px',
            border: '1.5px dashed var(--stone-2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '11px',
            fontWeight: '600',
            textDecoration: 'none',
          }}
        >
          + แปะสติกเกอร์
        </Link>
      </div>
      <div
        className="card"
        style={{ left: '228px', top: '548px', width: '176px', transform: 'rotate(3deg)' }}
      >
        <div className="media" style={{ height: '132px', background: 'var(--moss)' }}>
          <span className="cap">โทนสี · โต๊ะไม้</span>
          <div
            style={{ position: 'absolute', left: '12px', top: '34px', display: 'flex', gap: '4px' }}
          >
            <span
              style={{
                width: '18px',
                height: '18px',
                borderRadius: '9px',
                background: 'var(--olive)',
              }}
            />
            <span
              style={{
                width: '18px',
                height: '18px',
                borderRadius: '9px',
                background: 'var(--sand)',
              }}
            />
            <span
              style={{
                width: '18px',
                height: '18px',
                borderRadius: '9px',
                background: 'var(--tan)',
              }}
            />
          </div>
          <Link to={screenPath('CollectSource')} className="src">
            <span className="fav" style={{ background: '#CB1F27' }}>
              P
            </span>
            pinterest.com
          </Link>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: '28px',
          right: '28px',
          top: '682px',
          height: '60px',
          borderRadius: '22px',
          background: '#fff',
          boxShadow: '0 10px 28px rgba(30,30,20,.14)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '0 8px 0 10px',
        }}
      >
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            background: 'var(--surface-2)',
            flex: 'none',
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
            <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
          </svg>
        </div>
        <div style={{ flex: '1', minWidth: '0', lineHeight: '1.25' }}>
          <div style={{ fontSize: '14px', fontWeight: '600' }}>มีลิงก์ที่เพิ่งก๊อปมา</div>
          <div style={{ fontSize: '11px', color: 'var(--muted)' }}>กดวางเพื่อดูว่าเป็นอะไร</div>
        </div>
        <Link
          to={screenPath('CollectPaste')}
          style={{
            height: '44px',
            padding: '0 18px',
            borderRadius: '22px',
            background: 'var(--lime)',
            fontSize: '14px',
            fontWeight: '700',
            display: 'flex',
            alignItems: 'center',
            textDecoration: 'none',
          }}
        >
          วาง
        </Link>
      </div>
      <div
        style={{
          position: 'absolute',
          left: '16px',
          right: '16px',
          bottom: '22px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        <Link
          to={screenPath('IdeaProject')}
          className="pill"
          aria-label="สลับบอร์ดย่อย"
          style={{ padding: '0 14px 0 8px', gap: '8px' }}
        >
          <span style={{ display: 'flex' }}>
            <span
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '20px',
                background: 'var(--olive)',
                border: '3px solid #fff',
              }}
            />
            <span
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '20px',
                background: 'var(--sand)',
                border: '3px solid #fff',
                marginLeft: '-16px',
              }}
            />
            <span
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '20px',
                background: 'var(--lime)',
                border: '3px solid #fff',
                marginLeft: '-16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                font: '700 11px var(--font-sans)',
                color: 'var(--ink)',
              }}
            >
              +1
            </span>
          </span>{' '}
          <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--ink)' }}>3 บอร์ด</span>
        </Link>{' '}
        <Link
          to={screenPath('CollectScatter')}
          className="pill"
          aria-label="มุมมองรวม"
          style={{ width: '60px', justifyContent: 'center', padding: '0' }}
        >
          <span style={{ position: 'relative', width: '34px', height: '30px' }}>
            <span
              style={{
                position: 'absolute',
                left: '0',
                top: '4px',
                width: '20px',
                height: '24px',
                borderRadius: '5px',
                background: 'var(--moss)',
                transform: 'rotate(-8deg)',
                border: '2px solid #fff',
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: '12px',
                top: '0',
                width: '20px',
                height: '24px',
                borderRadius: '5px',
                background: 'var(--olive)',
                transform: 'rotate(8deg)',
                border: '2px solid #fff',
              }}
            />
          </span>
        </Link>{' '}
        <Link
          to={screenPath('HiQuickSticker')}
          className="pill"
          aria-label="ลิ้นชักสติกเกอร์"
          style={{ width: '60px', justifyContent: 'center', padding: '0' }}
        >
          <span style={{ position: 'relative', width: '34px', height: '30px' }}>
            <span
              style={{
                position: 'absolute',
                left: '0',
                top: '2px',
                height: '14px',
                width: '26px',
                borderRadius: '7px',
                background: 'var(--hook-bg)',
                transform: 'rotate(-8deg)',
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: '8px',
                top: '14px',
                height: '14px',
                width: '26px',
                borderRadius: '7px',
                background: 'var(--must-bg)',
                transform: 'rotate(6deg)',
              }}
            />
          </span>
        </Link>{' '}
        <span style={{ flex: '1' }} />{' '}
        <Link
          to={screenPath('IdeaSave')}
          aria-label="จดไอเดีย"
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '32px',
            background: 'var(--lime)',
            boxShadow: '0 8px 22px rgba(120,140,20,.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1B1B18"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </Link>
      </div>
    </Screen>
  );
}
