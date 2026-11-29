import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { PlaceholderLink } from '../components/PlaceholderLink';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './Onb1C02.css';

/** 02 · สร้างบัญชี (Google / Apple / อีเมล) */
export default function Onb1C02() {
  return (
    <Screen id="Onb1C02" height={844}>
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
        <h1 className="h1">สร้างบัญชี</h1>
        <p className="sub">เลือกวิธีที่สะดวก ไม่ต้องตั้งรหัสผ่าน</p>
      </div>
      <div
        style={{ padding: '28px 24px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}
      >
        <Link to={screenPath('Onb1C05')} className="btn bw">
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
          ดำเนินต่อด้วย Google
        </Link>{' '}
        <Link to={screenPath('Onb1C05')} className="btn bd">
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
          ดำเนินต่อด้วย Apple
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
          ดำเนินต่อด้วยอีเมล
        </Link>
        <div className="mut" style={{ fontSize: '12px', textAlign: 'center', marginTop: '4px' }}>
          Google / Apple ข้ามขั้นยืนยันอีเมลได้เลย
        </div>
      </div>
      <div className="foot">
        <div className="mut" style={{ fontSize: '11px', textAlign: 'center', lineHeight: '1.5' }}>
          {'การดำเนินต่อถือว่ายอมรับ '}
          <PlaceholderLink style={{ textDecoration: 'underline' }}>ข้อตกลงการใช้งาน</PlaceholderLink>
          {' และ '}
          <PlaceholderLink style={{ textDecoration: 'underline' }}>
            นโยบายความเป็นส่วนตัว
          </PlaceholderLink>
        </div>
      </div>
    </Screen>
  );
}
