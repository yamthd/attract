import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './Onb1C12.css';

/** 12 · ผลลัพธ์ตัวตน */
export default function Onb1C12() {
  return (
    <Screen id="Onb1C12" height={844}>
      <div style={{ padding: '54px 24px 0', textAlign: 'center', position: 'relative' }}>
        <span
          className="mono"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            height: '26px',
            padding: '0 12px',
            borderRadius: '13px',
            background: 'var(--lime)',
            fontSize: '10px',
            fontWeight: '600',
          }}
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="#1B1B18" aria-hidden="true">
            <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
          </svg>
          ผลลัพธ์ของคุณ
        </span>
        <div
          style={{
            margin: '24px auto 0',
            width: '112px',
            height: '112px',
            borderRadius: '56px',
            background: 'var(--ink)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 16px 34px rgba(30,30,20,.24)',
          }}
        >
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#DDF35B"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 6c-2-1.5-5-2-8-1.5v14c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-14c-3-.5-6 0-8 1.5zM12 6v14" />
          </svg>
        </div>
        <div className="mut" style={{ fontSize: '13px', marginTop: '20px' }}>
          มิ้นท์ คุณคือครีเอเตอร์สาย
        </div>
        <div style={{ fontSize: '30px', fontWeight: '700', lineHeight: '1.25' }}>นักบันทึกเรื่องราว</div>
        <div
          className="mono"
          style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '.12em' }}
        >
          THE CHRONICLER
        </div>
        <p className="sub" style={{ margin: '12px 8px 0' }}>
          [คำอธิบายบุคลิก] เล่าเรื่องจากประสบการณ์จริง เก็บรายละเอียดเก่ง เหมาะกับรีวิวและ vlog
        </p>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '6px',
            justifyContent: 'center',
            marginTop: '16px',
          }}
        >
          <span
            style={{
              height: '32px',
              padding: '0 12px',
              borderRadius: '16px',
              background: '#fff',
              fontSize: '12px',
              fontWeight: '600',
              display: 'inline-flex',
              alignItems: 'center',
              boxShadow: '0 2px 8px rgba(30,30,20,.06)',
            }}
          >
            บ้านเรือนบันทึก
          </span>
          <span
            style={{
              height: '32px',
              padding: '0 12px',
              borderRadius: '16px',
              background: '#fff',
              fontSize: '12px',
              fontWeight: '600',
              display: 'inline-flex',
              alignItems: 'center',
              boxShadow: '0 2px 8px rgba(30,30,20,.06)',
            }}
          >
            2–3 ครั้ง/สัปดาห์
          </span>
          <span
            style={{
              height: '32px',
              padding: '0 12px',
              borderRadius: '16px',
              background: '#fff',
              fontSize: '12px',
              fontWeight: '600',
              display: 'inline-flex',
              alignItems: 'center',
              boxShadow: '0 2px 8px rgba(30,30,20,.06)',
            }}
          >
            Lifestyle · อาหาร
          </span>
        </div>
      </div>
      <div
        className="card"
        style={{
          margin: '22px 16px 0',
          display: 'flex',
          gap: '12px',
          alignItems: 'center',
          padding: '12px 16px',
          background: 'var(--lime-wash)',
          boxShadow: 'none',
        }}
      >
        <svg
          width="44"
          height="44"
          viewBox="0 0 64 64"
          aria-hidden="true"
          style={{
            flex: 'none',
            transform: 'rotate(-4deg)',
            filter: 'drop-shadow(0 3px 5px rgba(30,30,20,.14))',
          }}
        >
          <path
            d="M32 3a29 29 0 1 0 0.01 0Z"
            fill="#DDF35B"
            stroke="#fff"
            strokeWidth="4.5"
            paintOrder="stroke"
          />
          <path
            d="M22 33l7 7 13-15"
            fill="none"
            stroke="#1B1B18"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>{' '}
        <span style={{ flex: '1', lineHeight: '1.35' }}>
          <b style={{ fontSize: '14px' }}>ได้ badge แรก: ก้าวแรก</b>
          <br />
          <span style={{ fontSize: '12px', color: 'var(--lime-ink)' }}>เก็บไว้ในโปรไฟล์แล้ว</span>
        </span>
      </div>
      <div className="foot">
        <Link to={screenPath('Onb1C13')} className="btn bd">
          {'ดูผลสแกนช่อง '}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </Screen>
  );
}
