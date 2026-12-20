import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './BoardGroupDrag.css';

/** H6a · ลากชิดการ์ดอื่น → ปล่อยเพื่อรวมกลุ่ม */
export default function BoardGroupDrag() {
  return (
    <Screen id="BoardGroupDrag" height={844} background="dots-strong">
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
      <div
        className="grp hot"
        style={{ left: '8px', top: '156px', width: '272px', height: '304px' }}
      />
      <span className="hint" style={{ left: '22px', top: '136px' }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="#DDF35B" aria-hidden="true">
          <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
        </svg>
        ปล่อยเพื่อรวมกลุ่ม · ทั้งกลุ่มเป็น HOOK
      </span>
      <div
        className="card"
        style={{
          left: '20px',
          top: '182px',
          width: '146px',
          transform: 'rotate(-3deg)',
          boxShadow: '0 0 0 3px var(--lime), 0 12px 28px rgba(30,30,20,.12)',
        }}
      >
        <div className="media" style={{ height: '232px', background: 'var(--olive)' }}>
          <span className="cap" style={{ color: 'rgba(255,255,255,.75)' }}>
            ฮุก · เดินเข้าซอย
          </span>{' '}
          <span className="tag" style={{ background: 'var(--hook-bg)', color: 'var(--hook-ink)' }}>
            HOOK
          </span>{' '}
          <span className="play">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#1B1B18" aria-hidden="true">
              <path d="M7 4l13 8-13 8z" />
            </svg>
          </span>{' '}
          <Link to={screenPath('CollectSource')} className="src">
            <span className="fav" style={{ background: '#111' }}>
              T
            </span>
            tiktok
          </Link>
        </div>
      </div>
      <div
        className="ghost"
        style={{
          left: '206px',
          top: '92px',
          width: '168px',
          height: '188px',
          transform: 'rotate(4deg)',
        }}
      />
      <span
        style={{
          position: 'absolute',
          left: '246px',
          top: '176px',
          font: '500 10px var(--font-mono)',
          color: 'var(--faint)',
        }}
      >
        ตำแหน่งเดิม
      </span>
      <div
        className="card lift"
        style={{
          left: '112px',
          top: '232px',
          width: '150px',
          transform: 'rotate(1deg)',
          scale: '1.05',
        }}
      >
        <div className="media" style={{ height: '156px', background: 'var(--sand)' }}>
          <span className="cap">มุมกล้อง · ประตูร้าน</span>{' '}
          <svg
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              margin: '-40px 0 0 -30px',
            }}
            width="60"
            height="76"
            viewBox="0 0 80 96"
            fill="none"
            stroke="#B7A27F"
            strokeWidth="2"
            aria-hidden="true"
          >
            <rect x="6" y="6" width="68" height="90" rx="34" />
            <path d="M40 6v90M6 50h68" />
          </svg>{' '}
          <Link to={screenPath('CollectSource')} className="src">
            <span className="fav" style={{ background: '#C13584' }}>
              I
            </span>
            instagram
          </Link>
        </div>
      </div>
      <span className="finger" style={{ left: '166px', top: '300px' }} />
      <div
        className="card"
        style={{
          left: '214px',
          top: '412px',
          width: '150px',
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
          style={{
            fontSize: '15px',
            fontWeight: '600',
            lineHeight: '1.4',
            margin: '8px 0 10px',
          }}
        >
          "คาเฟ่ที่ต้องเดินผ่านซอยถึงจะเจอ"
        </div>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            height: '28px',
            padding: '0 10px 0 4px',
            borderRadius: '14px',
            background: 'var(--surface-2)',
            font: '500 10px var(--font-mono)',
          }}
        >
          <span className="fav" style={{ background: '#111' }}>
            T
          </span>
          แคปชัน
        </span>
      </div>
      <div
        className="card"
        style={{
          left: '24px',
          top: '500px',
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
              aria-hidden="true"
            >
              <path d="M9 18V5l11-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="17" cy="16" r="3" />
            </svg>
          </div>
          <div style={{ minWidth: '0' }}>
            <div style={{ fontSize: '13px', fontWeight: '600' }}>[ชื่อเพลง]</div>
            <div
              style={{
                font: '500 10px var(--font-mono)',
                color: 'var(--muted)',
              }}
            >
              เสียงจากคลิป
            </div>
          </div>
        </div>
      </div>
      <div
        className="card"
        style={{
          left: '214px',
          top: '566px',
          width: '160px',
          transform: 'rotate(3deg)',
        }}
      >
        <div className="media" style={{ height: '100px', background: 'var(--moss)' }}>
          <span className="cap">โทนสี · โต๊ะไม้</span>{' '}
          <Link to={screenPath('CollectSource')} className="src">
            <span className="fav" style={{ background: '#CB1F27' }}>
              P
            </span>
            pinterest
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
          zIndex: '5',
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
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="8" height="8" rx="2" />
            <rect x="13" y="13" width="8" height="8" rx="2" />
            <path d="M11 7h4a2 2 0 0 1 2 2v4" />
          </svg>
        </div>
        <div style={{ flex: '1', minWidth: '0', lineHeight: '1.25' }}>
          <div style={{ fontSize: '14px', fontWeight: '600' }}>ลากชิดการ์ดอื่น = รวมเป็นกลุ่ม</div>
          <div style={{ fontSize: '11px', color: 'var(--muted)' }}>
            ปล่อยที่ว่าง = วางไว้เฉย ๆ · สั่นเบา ๆ เมื่อเข้าระยะ
          </div>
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
