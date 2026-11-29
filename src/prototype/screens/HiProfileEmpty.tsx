import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { PlaceholderLink } from '../components/PlaceholderLink';
import { Screen } from '../components/Screen';
import { TabBar } from '../components/TabBar';
import { screenPath } from './paths';
import './HiProfileEmpty.css';

/** U1e · โปรไฟล์ ตอนยังไม่มีอะไร */
export default function HiProfileEmpty() {
  return (
    <Screen id="HiProfileEmpty" height={1120}>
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
            background: '#E4E4DE',
            color: 'var(--faint)',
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
          <div style={{ fontSize: '13px' }}>
            <span className="mut">+ เพิ่มไบโอ</span>
          </div>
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
        <Link
          to={screenPath('HiOnboard')}
          className="card"
          style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            padding: '14px 16px',
            background: 'transparent',
            border: '1.5px dashed var(--stone-2)',
            boxShadow: 'none',
          }}
        >
          <span
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '22px',
              background: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
              fontSize: '18px',
            }}
          >
            ?
          </span>{' '}
          <span style={{ flex: '1', lineHeight: '1.4' }}>
            <b style={{ fontSize: '15px' }}>คุณเป็นครีเอเตอร์สายไหน</b>
            <br />
            <span className="sm mut">ทำแบบทดสอบ 1 นาที เพื่อรับบ้าน + badge แรก</span>
          </span>
          <span className="mut">›</span>
        </Link>
        <div>
          <Link
            to={screenPath('HiBrandKitEmpty')}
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
              <span className="sm mut">ยังไม่ได้ตั้ง · 0/4</span>
            </span>
            <span className="tg lime" style={{ color: 'var(--ink)' }}>
              เริ่มตั้ง
            </span>
          </Link>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <div className="stt">
            <b>0</b>
            <span>Badge</span>
          </div>
          <div className="stt">
            <b>0</b>
            <span>Streak สูงสุด</span>
          </div>
          <div className="stt">
            <b>–</b>
            <span>ยังไม่มี tier</span>
          </div>
        </div>
        <section className="card" style={{ padding: '14px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              padding: '0 2px 10px',
            }}
          >
            <span className="lbl">คลัง Badge</span>
            <span className="mono" style={{ fontSize: '11px', fontWeight: '600' }}>
              0 / 60
            </span>
          </div>
          <div className="bset">
            <span
              className="bt"
              style={{ background: '#fff', boxShadow: 'inset 0 0 0 1.5px var(--lime-deep)' }}
            >
              <svg width="54" height="54" viewBox="0 0 64 64" aria-hidden="true">
                <path
                  d="M32 3a29 29 0 1 0 0.01 0Z"
                  fill="#ECECE8"
                  stroke="#A9C02A"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  strokeLinejoin="round"
                />
                <rect
                  x="24"
                  y="24"
                  width="16"
                  height="16"
                  rx="3"
                  fill="none"
                  stroke="#6A6A64"
                  strokeWidth="2"
                />
                <path d="M29.5 28.5l6 3.5-6 3.5z" fill="#6A6A64" />
              </svg>
              <b>โพสต์แรก</b>
              <i
                className="rt"
                style={{ background: 'var(--lime-wash)', color: 'var(--lime-ink)' }}
              >
                ถัดไป
              </i>
            </span>
            <span className="bt">
              <svg width="54" height="54" viewBox="0 0 64 64" aria-hidden="true">
                <path
                  d="M32.0,2.5 L57.5,17.2 L57.5,46.8 L32.0,61.5 L6.5,46.8 L6.5,17.2Z"
                  fill="#ECECE8"
                  stroke="#C9C9C3"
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
              </svg>
              <b style={{ color: 'var(--muted)' }}>???</b>
              <i className="rt" style={{ background: 'var(--lime)', color: 'var(--ink)' }}>
                RARE
              </i>
            </span>
            <span className="bt">
              <svg width="54" height="54" viewBox="0 0 64 64" aria-hidden="true">
                <path
                  d="M32.0,2.0 L37.2,6.0 L43.5,4.3 L46.7,10.0 L53.2,10.8 L54.0,17.3 L59.7,20.5 L58.0,26.8 L62.0,32.0 L58.0,37.2 L59.7,43.5 L54.0,46.7 L53.2,53.2 L46.7,54.0 L43.5,59.7 L37.2,58.0 L32.0,62.0 L26.8,58.0 L20.5,59.7 L17.3,54.0 L10.8,53.2 L10.0,46.7 L4.3,43.5 L6.0,37.2 L2.0,32.0 L6.0,26.8 L4.3,20.5 L10.0,17.3 L10.8,10.8 L17.3,10.0 L20.5,4.3 L26.8,6.0Z"
                  fill="#ECECE8"
                  stroke="#C9C9C3"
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
              </svg>
              <b style={{ color: 'var(--muted)' }}>???</b>
              <i className="rt" style={{ background: 'var(--surface-2)', color: 'var(--muted-2)' }}>
                COMMON
              </i>
            </span>
            <span className="bt">
              <svg width="54" height="54" viewBox="0 0 64 64" aria-hidden="true">
                <path
                  d="M43.5,4.3 L48.6,15.4 L59.7,20.5 L55.5,32.0 L59.7,43.5 L48.6,48.6 L43.5,59.7 L32.0,55.5 L20.5,59.7 L15.4,48.6 L4.3,43.5 L8.5,32.0 L4.3,20.5 L15.4,15.4 L20.5,4.3 L32.0,8.5Z"
                  fill="#ECECE8"
                  stroke="#C9C9C3"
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
              </svg>
              <b style={{ color: 'var(--muted)' }}>???</b>
              <i className="rt" style={{ background: 'var(--ink)', color: '#fff' }}>
                EPIC
              </i>
            </span>
          </div>
          <div
            style={{
              fontSize: '12px',
              color: 'var(--muted-2)',
              marginTop: '10px',
              padding: '0 2px',
            }}
          >
            ลงโพสต์แรกเพื่อรับ badge แรก · ที่เหลือจะเผยชื่อเมื่อใกล้ปลดล็อก
          </div>
        </section>
        <section className="card" style={{ padding: '4px 0' }}>
          <PlaceholderLink className="row">
            <span style={{ flex: '1' }}>บัญชี & Social ที่เชื่อมต่อ</span>
            <span className="sm mut">IG</span>
            <span className="mut">›</span>
          </PlaceholderLink>{' '}
          <Link to={screenPath('HiOnboard')} className="row">
            <span style={{ flex: '1' }}>ความถี่โพสต์ · เป้าหมาย</span>
            <span className="sm mut">Starter</span>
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
