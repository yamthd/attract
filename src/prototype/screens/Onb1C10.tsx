import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './Onb1C10.css';

/** 10 · เชื่อมแอค */
export default function Onb1C10() {
  return (
    <Screen id="Onb1C10" height={844}>
      <div style={{ padding: '18px 20px 0' }}>
        <IconButton label="กลับ" to={screenPath('Onb1C09')}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1B1B18"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </IconButton>
      </div>
      <div style={{ padding: '20px 24px 0' }}>
        <h1 className="h1">เชื่อมแอคเพื่อดูจุดเริ่มต้น</h1>
        <p className="sub">เราจะอ่านโพสต์ล่าสุดเพื่อบอกว่าช่องคุณอยู่ตรงไหน</p>
      </div>
      <div style={{ padding: '14px 24px 0' }}>
        <div
          style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            minHeight: '40px',
            fontSize: '14px',
          }}
        >
          <span className="gi" style={{ width: '32px', height: '32px' }}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 6v6l4 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z" />
            </svg>
          </span>
          หาช่วงเวลาที่คนดูคุณเยอะ
        </div>
        <div
          style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            minHeight: '40px',
            fontSize: '14px',
          }}
        >
          <span className="gi" style={{ width: '32px', height: '32px' }}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
            </svg>
          </span>
          ดูว่าคลิปแบบไหนเวิร์ก
        </div>
        <div
          style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            minHeight: '40px',
            fontSize: '14px',
          }}
        >
          <span className="gi" style={{ width: '32px', height: '32px' }}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
            </svg>
          </span>
          ตั้งเป้าเริ่มต้นให้เหมาะกับช่อง
        </div>
      </div>
      <section className="card" style={{ margin: '16px 16px 0', padding: '4px 0' }}>
        <div className="row" style={{ padding: '0 16px' }}>
          <span
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '18px',
              background: '#111',
              color: '#fff',
              font: '700 13px var(--font-sans)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
            }}
          >
            T
          </span>
          <b style={{ flex: '1', fontSize: '15px' }}>TikTok</b>
          <span
            style={{
              height: '30px',
              padding: '0 10px',
              borderRadius: '15px',
              background: 'var(--lime-wash)',
              color: 'var(--lime-ink)',
              fontSize: '12px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#4A5410"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12l5 5 9-10" />
            </svg>
            เชื่อมแล้ว
          </span>
        </div>
        <div className="row" style={{ padding: '0 16px' }}>
          <span
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '18px',
              background: '#C13584',
              color: '#fff',
              font: '700 13px var(--font-sans)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
            }}
          >
            I
          </span>
          <b style={{ flex: '1', fontSize: '15px' }}>Instagram</b>
          <button
            style={{
              height: '36px',
              padding: '0 16px',
              borderRadius: '18px',
              border: '0',
              background: 'var(--ink)',
              color: '#fff',
              font: '600 12px var(--font-sans)',
            }}
          >
            เชื่อม
          </button>
        </div>
        <div className="row" style={{ padding: '0 16px' }}>
          <span
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '18px',
              background: '#E62117',
              color: '#fff',
              font: '700 13px var(--font-sans)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flex: 'none',
            }}
          >
            Y
          </span>
          <b style={{ flex: '1', fontSize: '15px' }}>YouTube Shorts</b>
          <button
            style={{
              height: '36px',
              padding: '0 16px',
              borderRadius: '18px',
              border: '0',
              background: 'var(--ink)',
              color: '#fff',
              font: '600 12px var(--font-sans)',
            }}
          >
            เชื่อม
          </button>
        </div>
      </section>
      <div
        className="mut"
        style={{
          padding: '12px 24px 0',
          fontSize: '12px',
          display: 'flex',
          gap: '8px',
          alignItems: 'center',
        }}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#55554F"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 11V8a6 6 0 0 1 12 0v3M5 11h14v10H5z" />
        </svg>
        อ่านอย่างเดียว · ไม่โพสต์แทน · ยกเลิกได้ทุกเมื่อ
      </div>
      <div className="foot">
        <Link to={screenPath('Onb1C11')} className="btn bl">
          สแกนช่อง (1 แอค)
        </Link>{' '}
        <Link to={screenPath('HomeEmpty')} className="txl">
          ข้ามไปก่อน
        </Link>
      </div>
    </Screen>
  );
}
