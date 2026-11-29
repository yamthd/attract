import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './Onb1CL1.css';

/** L1 · มีบัญชีแล้ว › เข้าสู่ระบบ */
export default function Onb1CL1() {
  return (
    <Screen id="Onb1CL1" height={844}>
      <div style={{ padding: '18px 20px 0' }}>
        <IconButton label="กลับ" to={screenPath('Onb1C01')}>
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
      <div style={{ padding: '26px 24px 0' }}>
        <h1 className="h1">ยินดีต้อนรับกลับมา</h1>
        <p className="sub">เข้าสู่ระบบด้วยวิธีเดิมที่ใช้สมัคร</p>
      </div>
      <div
        style={{ padding: '28px 24px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}
      >
        <Link to={screenPath('HomeMain')} className="btn bw">
          <span
            style={{
              width: '22px',
              height: '22px',
              borderRadius: '11px',
              background: 'var(--surface-2)',
              font: '700 11px var(--font-sans)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            G
          </span>
          เข้าด้วย Google
        </Link>{' '}
        <Link to={screenPath('HomeMain')} className="btn bd">
          <span
            style={{
              width: '22px',
              height: '22px',
              borderRadius: '11px',
              background: '#fff',
              color: 'var(--ink)',
              font: '700 11px var(--font-sans)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            A
          </span>
          เข้าด้วย Apple
        </Link>{' '}
        <Link to={screenPath('Onb1C03')} className="btn bw">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 7l9 6 9-6" />
          </svg>
          เข้าด้วยอีเมล (รับรหัส)
        </Link>
      </div>
      <div className="foot">
        <Link to={screenPath('Onb1C02')} className="txl">
          {'ยังไม่มีบัญชี? '}
          <b style={{ color: 'var(--ink)', marginLeft: '4px', textDecoration: 'underline' }}>
            สร้างบัญชี
          </b>
        </Link>
      </div>
    </Screen>
  );
}
