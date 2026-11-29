import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { PlaceholderLink } from '../components/PlaceholderLink';
import { Screen } from '../components/Screen';
import { TabBar } from '../components/TabBar';
import { screenPath } from './paths';
import './HiProfile.css';

/** U1 · โปรไฟล์ (badge + แชร์) */
export default function HiProfile() {
  return (
    <Screen id="HiProfile" height={1240}>
      <header
        style={{ padding: '18px 16px 8px', display: 'flex', alignItems: 'center', gap: '8px' }}
      >
        <div style={{ flex: '1', fontSize: '24px', fontWeight: '700' }}>โปรไฟล์</div>
        <IconButton label="แชร์โปรไฟล์" to={screenPath('HiProfilePublic')}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1B1B18"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6" />
          </svg>
        </IconButton>{' '}
        <IconButton label="ตั้งค่า">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1B1B18"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" />
          </svg>
        </IconButton>
      </header>
      <div style={{ padding: '8px 16px 14px', display: 'flex', gap: '14px', alignItems: 'center' }}>
        <span
          style={{
            width: '76px',
            height: '76px',
            borderRadius: '38px',
            background: 'var(--lime)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '30px',
            fontWeight: '700',
            flex: 'none',
          }}
        >
          ม
        </span>
        <div style={{ flex: '1', minWidth: '0', lineHeight: '1.35' }}>
          <div style={{ fontSize: '22px', fontWeight: '700' }}>มิ้นท์</div>
          <div className="mono" style={{ fontSize: '12px', color: 'var(--muted-2)' }}>
            @mint.beautylife
          </div>
          <div style={{ fontSize: '13px' }}>Lifestyle + Beauty creator</div>
          <Link
            to={screenPath('HiProfilePublic')}
            className="mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              marginTop: '6px',
              fontSize: '10px',
              color: 'var(--muted-2)',
              background: '#fff',
              padding: '3px 8px',
              borderRadius: '10px',
            }}
          >
            <svg
              width="11"
              height="11"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
            </svg>
            ดูหน้าสาธารณะ ›
          </Link>
        </div>
        <PlaceholderLink
          style={{
            height: '40px',
            padding: '0 16px',
            borderRadius: '20px',
            border: '1.5px solid var(--ink)',
            fontSize: '14px',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            alignSelf: 'flex-start',
            marginTop: '10px',
          }}
        >
          แก้ไข
        </PlaceholderLink>
      </div>
      <div className="wrap">
        <div
          className="card dark"
          style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '14px 16px' }}
        >
          <span
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '22px',
              background: 'var(--ink-3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#DDF35B"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5zM12 6v14" />
            </svg>
          </span>{' '}
          <span style={{ flex: '1', minWidth: '0', lineHeight: '1.4' }}>
            <b style={{ fontSize: '15px' }}>นักบันทึกเรื่องราว</b>{' '}
            <span
              className="mono"
              style={{ fontSize: '10px', color: 'var(--lime)', fontWeight: '600' }}
            >
              · THE CHRONICLER
            </span>
            <br />
            <span style={{ fontSize: '12px', color: 'var(--stone-3)' }}>
              {'สังกัดบ้าน: เรือนบันทึก · '}
              <Link
                to={screenPath('HiOnboard')}
                style={{ color: '#fff', textDecoration: 'underline' }}
              >
                ทำแบบทดสอบใหม่
              </Link>
            </span>
          </span>
        </div>
        <div>
          <Link
            to={screenPath('HiBrandKit')}
            className="card"
            style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '14px 16px' }}
          >
            <span
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '22px',
                background: 'var(--surface-2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1B1B18"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z" />
                <circle cx="7.5" cy="11" r="1" />
                <circle cx="10" cy="7" r="1" />
                <circle cx="15" cy="7" r="1" />
              </svg>
            </span>{' '}
            <span style={{ flex: '1', minWidth: '0', lineHeight: '1.4' }}>
              <b style={{ fontSize: '16px' }}>Brand Kit</b>
              <br />
              <span className="sm mut">สี ฟอนต์ โทนเสียง ของประจำตัว และ preset</span>
            </span>
            <span className="mut" style={{ fontSize: '18px' }}>
              ›
            </span>
          </Link>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <div className="stt">
            <b>28</b>
            <span>Badge</span>
          </div>
          <div className="stt">
            <b>41</b>
            <span>Streak สูงสุด</span>
          </div>
          <div className="stt">
            <b>Silver</b>
            <span>Tier #18</span>
          </div>
        </div>
        <section className="card" style={{ padding: '14px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              padding: '0 2px',
            }}
          >
            <span className="lbl">คลัง Badge</span>
            <PlaceholderLink className="mono" style={{ fontSize: '11px', fontWeight: '600' }}>
              ดูทั้งหมด →
            </PlaceholderLink>
          </div>
          <div
            style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '8px 2px 12px' }}
          >
            <span className="pb" style={{ flex: '1' }}>
              <i style={{ width: '47%' }} />
            </span>
            <span className="mono" style={{ fontSize: '11px', fontWeight: '600' }}>
              28 / 60
            </span>
          </div>
          <div className="bset">
            <span className="bt">
              <span className="nw">NEW</span>
              <svg
                className="stk"
                width="54"
                height="54"
                viewBox="0 0 64 64"
                style={{ transform: 'rotate(-4deg)' }}
                aria-hidden="true"
              >
                <path
                  d="M43.5,4.3 L48.6,15.4 L59.7,20.5 L55.5,32.0 L59.7,43.5 L48.6,48.6 L43.5,59.7 L32.0,55.5 L20.5,59.7 L15.4,48.6 L4.3,43.5 L8.5,32.0 L4.3,20.5 L15.4,15.4 L20.5,4.3 L32.0,8.5Z"
                  fill="#1B1B18"
                  stroke="#fff"
                  strokeWidth="4.5"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                />
                <text
                  x="32"
                  y="36.5"
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontWeight="700"
                  fontSize="12"
                  fill="#DDF35B"
                >
                  10K
                </text>
              </svg>
              <b>10K</b>
              <i className="rt" style={{ background: 'var(--ink)', color: '#fff' }}>
                EPIC
              </i>
            </span>
            <span className="bt">
              <svg
                className="stk"
                width="54"
                height="54"
                viewBox="0 0 64 64"
                style={{ transform: 'rotate(3deg)' }}
                aria-hidden="true"
              >
                <path
                  d="M32.0,2.5 L57.5,17.2 L57.5,46.8 L32.0,61.5 L6.5,46.8 L6.5,17.2Z"
                  fill="#DDF35B"
                  stroke="#fff"
                  strokeWidth="4.5"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                />
                <path
                  d="M25 19h10l6 6v20H25z M35 19v6h6 M29 31h8 M29 35h8 M29 39h5"
                  fill="none"
                  stroke="#1B1B18"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <b>บรีฟแรก</b>
              <i className="rt" style={{ background: 'var(--lime)', color: 'var(--ink)' }}>
                RARE
              </i>
            </span>
            <span className="bt">
              <svg
                className="stk"
                width="54"
                height="54"
                viewBox="0 0 64 64"
                style={{ transform: 'rotate(-3deg)' }}
                aria-hidden="true"
              >
                <path
                  d="M32.0,2.0 L37.2,6.0 L43.5,4.3 L46.7,10.0 L53.2,10.8 L54.0,17.3 L59.7,20.5 L58.0,26.8 L62.0,32.0 L58.0,37.2 L59.7,43.5 L54.0,46.7 L53.2,53.2 L46.7,54.0 L43.5,59.7 L37.2,58.0 L32.0,62.0 L26.8,58.0 L20.5,59.7 L17.3,54.0 L10.8,53.2 L10.0,46.7 L4.3,43.5 L6.0,37.2 L2.0,32.0 L6.0,26.8 L4.3,20.5 L10.0,17.3 L10.8,10.8 L17.3,10.0 L20.5,4.3 L26.8,6.0Z"
                  fill="#E9DFC8"
                  stroke="#fff"
                  strokeWidth="4.5"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                />
                <path
                  d="M32 19c3 5 9 8 9 15.5a9 9 0 0 1-18 0c0-4 2-6.2 4-8 .2 2.8 1.3 4.6 3 4.6 0-5-1-8.3 2-12.1z"
                  fill="none"
                  stroke="#1B1B18"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
              </svg>
              <b>7 วันติด</b>
              <i className="rt" style={{ background: 'var(--surface-2)', color: 'var(--muted-2)' }}>
                COMMON
              </i>
            </span>
            <span className="bt">
              <svg
                className="stk"
                width="54"
                height="54"
                viewBox="0 0 64 64"
                style={{ transform: 'rotate(4deg)' }}
                aria-hidden="true"
              >
                <path
                  d="M32 3.5L55 11.5V30C55 45 45.5 55 32 60.5C18.5 55 9 45 9 30V11.5Z"
                  fill="#B9C9C6"
                  stroke="#fff"
                  strokeWidth="4.5"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                />
                <circle cx="32" cy="31" r="10.5" fill="none" stroke="#1B1B18" strokeWidth="2.2" />
                <path
                  d="M32 25.5v5.5l4 2.5"
                  fill="none"
                  stroke="#1B1B18"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <b>ตรงเวลา</b>
              <i className="rt" style={{ background: 'var(--lime)', color: 'var(--ink)' }}>
                RARE
              </i>
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              gap: '12px',
              alignItems: 'center',
              marginTop: '12px',
              paddingTop: '12px',
              borderTop: '1px solid var(--hairline)',
            }}
          >
            <svg width="44" height="44" viewBox="0 0 64 64" aria-hidden="true">
              <path
                d="M32.0,2.5 L57.5,17.2 L57.5,46.8 L32.0,61.5 L6.5,46.8 L6.5,17.2Z"
                fill="#ECECE8"
                stroke="#A9C02A"
                strokeWidth="2"
                strokeDasharray="4 3"
                strokeLinejoin="round"
              />
              <text
                x="32"
                y="39"
                textAnchor="middle"
                fontFamily="Anuphan, sans-serif"
                fontWeight="700"
                fontSize="19"
                fill="#9A9A94"
              >
                ?
              </text>
            </svg>{' '}
            <span style={{ flex: '1', minWidth: '0', lineHeight: '1.35' }}>
              <span className="lbl">ใกล้ปลดล็อก</span>
              <br />
              <b style={{ fontSize: '13px' }}>ซีรีส์ครบ 5 EP</b>
              <span className="pb" style={{ display: 'block', marginTop: '6px' }}>
                <i style={{ width: '60%' }} />
              </span>
            </span>{' '}
            <span className="mono" style={{ fontSize: '12px', fontWeight: '600' }}>
              3/5
            </span>
          </div>
        </section>
        <section className="card" style={{ padding: '4px 0' }}>
          <PlaceholderLink className="row">
            <span style={{ flex: '1' }}>บัญชี & Social ที่เชื่อมต่อ</span>
            <span className="sm mut">IG · TikTok</span>
            <span className="mut">›</span>
          </PlaceholderLink>{' '}
          <Link to={screenPath('HiOnboard')} className="row">
            <span style={{ flex: '1' }}>ความถี่โพสต์ · เป้าหมาย</span>
            <span className="sm mut">Steady</span>
            <span className="mut">›</span>
          </Link>{' '}
          <PlaceholderLink className="row">
            <span style={{ flex: '1' }}>การแจ้งเตือน</span>
            <span className="mut">›</span>
          </PlaceholderLink>{' '}
          <PlaceholderLink className="row">
            <span style={{ flex: '1' }}>ความเป็นส่วนตัว</span>
            <span className="sm mut">หน้าสาธารณะ: เปิด</span>
            <span className="mut">›</span>
          </PlaceholderLink>{' '}
          <PlaceholderLink className="row">
            <span style={{ flex: '1' }}>ช่วยเหลือ</span>
            <span className="mut">›</span>
          </PlaceholderLink>
        </section>
      </div>
      <TabBar active="profile" />
    </Screen>
  );
}
