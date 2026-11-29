import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './Onb1C01.css';

/** 01 · ยินดีต้อนรับ */
export default function Onb1C01() {
  return (
    <Screen id="Onb1C01" height={844}>
      <div style={{ position: 'relative', height: '420px' }}>
        <span
          style={{
            position: 'absolute',
            left: '95px',
            top: '110px',
            width: '200px',
            height: '200px',
            borderRadius: '40px',
            background: '#fff',
            boxShadow: '0 18px 40px rgba(30,30,20,.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '21px',
              background: 'var(--ink)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 24px rgba(30,30,20,.18)',
            }}
          >
            <svg width="30" height="30" viewBox="0 0 24 24" fill="#DDF35B" aria-hidden="true">
              <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
            </svg>
          </span>
        </span>{' '}
        <span
          style={{
            position: 'absolute',
            left: '50px',
            top: '90px',
            width: '64px',
            height: '64px',
            borderRadius: '18px',
            background: 'var(--lime-wash)',
            border: '3px solid #fff',
            boxShadow: '0 8px 18px rgba(30,30,20,.14)',
            transform: 'rotate(-8deg)',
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
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 5h16v14H4zM4 15l4-4 4 4 3-3 5 5" />
          </svg>
        </span>{' '}
        <span
          style={{
            position: 'absolute',
            left: '282px',
            top: '70px',
            width: '58px',
            height: '58px',
            borderRadius: '16px',
            background: 'var(--ink)',
            border: '3px solid #fff',
            boxShadow: '0 8px 18px rgba(30,30,20,.14)',
            transform: 'rotate(8deg)',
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
            stroke="#DDF35B"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 7h11v10H4zM15 10l5-3v10l-5-3" />
          </svg>
        </span>{' '}
        <span
          style={{
            position: 'absolute',
            left: '270px',
            top: '290px',
            width: '60px',
            height: '60px',
            borderRadius: '17px',
            background: '#fff',
            border: '3px solid #fff',
            boxShadow: '0 8px 18px rgba(30,30,20,.14)',
            transform: 'rotate(6deg)',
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
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 18V6l10-2v12M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM19 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3" />
          </svg>
        </span>{' '}
        <span
          style={{
            position: 'absolute',
            left: '56px',
            top: '300px',
            width: '56px',
            height: '56px',
            borderRadius: '16px',
            background: 'var(--sand)',
            border: '3px solid #fff',
            boxShadow: '0 8px 18px rgba(30,30,20,.14)',
            transform: 'rotate(-5deg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{ font: '700 22px Anuphan, sans-serif' }}>“</span>
        </span>
      </div>
      <div style={{ padding: '0 28px', textAlign: 'center' }}>
        <div className="mono mut" style={{ fontSize: '11px', letterSpacing: '.08em' }}>
          ATTRACT
        </div>
        <h1 className="h1" style={{ marginTop: '6px', fontSize: '28px' }}>
          จากไอเดีย ถึงโพสต์
          <br />
          ในแอปเดียว
        </h1>
        <p className="sub">เก็บไอเดีย ทำบรีฟ ตั้งเวลาโพสต์ แล้วดูว่าอะไรเวิร์ก — ลงได้สม่ำเสมอโดยไม่ต้องจำเอง</p>
      </div>
      <div className="foot">
        <Link to={screenPath('Onb1C02')} className="btn bl">
          {'เริ่มใช้งานฟรี '}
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
        </Link>{' '}
        <Link to={screenPath('Onb1CL1')} className="txl">
          {'มีบัญชีแล้ว? '}
          <b style={{ color: 'var(--ink)', marginLeft: '4px', textDecoration: 'underline' }}>
            เข้าสู่ระบบ
          </b>
        </Link>
      </div>
    </Screen>
  );
}
