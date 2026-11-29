import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { PlaceholderLink } from '../components/PlaceholderLink';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './CollectScatter.css';

/** H2 · มุมมองรวม */
export default function CollectScatter() {
  return (
    <Screen id="CollectScatter" height={844} background="dots-strong">
      <Link
        to={screenPath('CollectSource')}
        className="c"
        style={{
          left: '22px',
          top: '92px',
          width: '160px',
          height: '208px',
          transform: 'rotate(-2deg)',
        }}
      >
        <span className="os must" style={{ right: '-6px', top: '-8px', transform: 'rotate(6deg)' }}>
          MUST
        </span>
        <div className="m" style={{ background: 'var(--tan)' }}>
          <span className="s">
            <span className="f" style={{ background: '#C13584' }}>
              I
            </span>
            instagram
          </span>
        </div>
      </Link>{' '}
      <Link
        to={screenPath('CollectSource')}
        className="c"
        style={{
          left: '206px',
          top: '100px',
          width: '156px',
          height: '196px',
          transform: 'rotate(2deg)',
        }}
      >
        <span className="os must" style={{ right: '-6px', top: '-8px', transform: 'rotate(6deg)' }}>
          MUST
        </span>
        <div className="m" style={{ background: 'var(--sage)' }}>
          <span className="pl">
            <svg width="9" height="9" viewBox="0 0 24 24" fill="#1B1B18">
              <path d="M7 4l13 8-13 8z" />
            </svg>
          </span>
          <span className="s">
            <span className="f" style={{ background: '#E62117' }}>
              Y
            </span>
            youtube
          </span>
        </div>
      </Link>{' '}
      <Link
        to={screenPath('CollectSource')}
        className="c"
        style={{
          left: '28px',
          top: '326px',
          width: '152px',
          height: '194px',
          transform: 'rotate(1.5deg)',
        }}
      >
        <span className="os must" style={{ right: '-6px', top: '-8px', transform: 'rotate(6deg)' }}>
          MUST
        </span>
        <div className="m" style={{ background: 'var(--olive)' }}>
          <span className="s">
            <span className="f" style={{ background: '#CB1F27' }}>
              P
            </span>
            pinterest
          </span>
        </div>
      </Link>{' '}
      <Link
        to={screenPath('CollectSource')}
        className="c"
        style={{
          left: '204px',
          top: '320px',
          width: '160px',
          height: '204px',
          transform: 'rotate(-2deg)',
        }}
      >
        <span className="os must" style={{ right: '-6px', top: '-8px', transform: 'rotate(6deg)' }}>
          MUST
        </span>
        <div className="m" style={{ background: 'var(--sage)' }}>
          <span className="s">
            <span className="f" style={{ background: '#C13584' }}>
              I
            </span>
            instagram
          </span>
        </div>
      </Link>{' '}
      <PlaceholderLink
        style={{
          position: 'absolute',
          left: '0',
          right: '0',
          top: '548px',
          margin: '0 auto',
          width: 'max-content',
          height: '36px',
          padding: '0 14px',
          borderRadius: '18px',
          background: 'rgba(255,255,255,.9)',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '12px',
          fontWeight: '600',
          textDecoration: 'none',
          boxShadow: '0 2px 8px rgba(30,30,20,.06)',
        }}
      >
        ซ่อนอีก 10 ชิ้นที่ไม่มี MUST · ล้าง filter ×
      </PlaceholderLink>
      <header
        style={{
          position: 'absolute',
          left: '16px',
          right: '16px',
          top: '18px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          zIndex: '5',
        }}
      >
        <IconButton label="กลับไปบอร์ด" to={screenPath('CollectBoard')}>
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
        <div
          style={{
            flex: '1',
            height: '44px',
            borderRadius: '22px',
            background: 'rgba(255,255,255,.92)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 16px',
            fontSize: '15px',
            fontWeight: '700',
            boxShadow: '0 4px 14px rgba(30,30,20,.08)',
          }}
        >
          {'คาเฟ่ลับหลังมอ '}
          <span
            style={{
              fontWeight: '500',
              color: 'var(--muted)',
              fontSize: '12px',
              marginLeft: '6px',
            }}
          >
            · MUST 4 จาก 14
          </span>
        </div>
        <IconButton label="เพิ่มเติม">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#1B1B18">
            <circle cx="5" cy="12" r="1.8" />
            <circle cx="12" cy="12" r="1.8" />
            <circle cx="19" cy="12" r="1.8" />
          </svg>
        </IconButton>
      </header>
      <div className="fp">
        <div className="fr">
          <span className="fl">ประเภท</span>
          <button className="tc on">ทั้งหมด</button>
          <button className="tc">วิดีโอ 5</button>
          <button className="tc">รูป 6</button>
          <button className="tc">ข้อความ 3</button>
        </div>
        <div className="fr">
          <span className="fl">สติกเกอร์</span>
          <button className="sc must on" aria-pressed="true">
            {'MUST '}
            <b>4</b>
          </button>
          <button className="sc hook">
            {'HOOK '}
            <b>2</b>
          </button>
          <button className="sc hl">
            {'HIGHLIGHT '}
            <b>1</b>
          </button>
          <button className="sc txt" style={{ fontFamily: 'var(--font-sans)', fontSize: '11px' }}>
            {'มุมกล้อง '}
            <b>1</b>
          </button>
          <button className="sc txt" style={{ fontFamily: 'var(--font-sans)', fontSize: '11px' }}>
            {'CTA '}
            <b>1</b>
          </button>
          <button
            className="sc"
            style={{
              background: '#fff',
              border: '1.5px dashed var(--stone-2)',
              boxShadow: 'none',
              color: 'var(--muted-2)',
              fontFamily: 'var(--font-sans)',
              fontSize: '11px',
            }}
          >
            {'ยังไม่แปะ '}
            <b>6</b>
          </button>
        </div>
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
          zIndex: '5',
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
              }}
            >
              +1
            </span>
          </span>{' '}
          <span style={{ fontSize: '12px', fontWeight: '600' }}>3 บอร์ด</span>
        </Link>{' '}
        <Link
          to={screenPath('CollectBoard')}
          className="pill"
          aria-label="มุมมองบอร์ด"
          style={{
            width: '60px',
            justifyContent: 'center',
            boxShadow: '0 0 0 2px var(--ink), 0 6px 20px rgba(30,30,20,.12)',
          }}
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
        <span style={{ flex: '1' }} />{' '}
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
        </Link>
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
