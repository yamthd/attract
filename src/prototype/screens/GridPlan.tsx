import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './GridPlan.css';

/** P5 · Feed preview */
export default function GridPlan() {
  return (
    <Screen id="GridPlan" height={1000} background="none" style={{ background: '#FFFFFF' }}>
      <header
        style={{
          padding: '18px 16px 10px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          background: 'var(--paper)',
        }}
      >
        <IconButton label="กลับ" to={screenPath('HomeMain')}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1B1B18"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </IconButton>
        <div style={{ flex: '1', fontSize: '17px', fontWeight: '700' }}>Feed preview</div>
        <div style={{ display: 'flex', background: '#fff', borderRadius: '22px', padding: '4px' }}>
          <button
            style={{
              height: '36px',
              padding: '0 14px',
              borderRadius: '18px',
              border: '0',
              background: 'var(--ink)',
              color: '#fff',
              font: '600 12px var(--font-sans)',
            }}
          >
            IG
          </button>{' '}
          <button
            style={{
              height: '36px',
              padding: '0 14px',
              borderRadius: '18px',
              border: '0',
              background: 'transparent',
              font: '500 12px var(--font-sans)',
            }}
          >
            TikTok
          </button>
        </div>
      </header>
      <div
        style={{ padding: '14px 16px 10px', display: 'flex', gap: '14px', alignItems: 'center' }}
      >
        <span
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '32px',
            background: 'var(--olive)',
            flex: 'none',
          }}
        />
        <div style={{ flex: '1', minWidth: '0' }}>
          <div style={{ fontSize: '15px', fontWeight: '700' }}>@[ชื่อช่อง]</div>
          <div style={{ fontSize: '12px', color: 'var(--muted-2)', lineHeight: '1.4' }}>
            [ไบโอช่อง] · รีวิวคาเฟ่ลับ ๆ ทุกพฤ.
          </div>
        </div>
      </div>
      <div
        style={{
          margin: '0 16px 10px',
          padding: '8px 12px',
          borderRadius: '14px',
          background: 'var(--surface-3)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '12px',
        }}
      >
        <span style={{ display: 'flex', gap: '3px' }}>
          <span
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '7px',
              background: 'var(--olive)',
            }}
          />
          <span
            style={{
              width: '14px',
              height: '14px',
              borderRadius: '7px',
              background: 'var(--sand)',
            }}
          />
          <span
            style={{ width: '14px', height: '14px', borderRadius: '7px', background: 'var(--tan)' }}
          />
        </span>{' '}
        <span style={{ flex: '1' }}>
          {'โทนหลักของฟีด · '}
          <b style={{ color: '#B4471A' }}>1 ช่องหลุดโทน</b>
        </span>{' '}
        <Link to={screenPath('HiProfile')} style={{ fontWeight: '600' }}>
          พาเลต ›
        </Link>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: '2px',
          position: 'relative',
        }}
      >
        <div
          className="t dr"
          style={{
            background: 'var(--lime-wash)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            fontSize: '11px',
            color: 'var(--lime-ink)',
            padding: '8px',
          }}
        >
          <span className="dt">10 ต.ค.</span>ยังไม่มีปก
          <br />
          เลือกเฟรมจากบรีฟ
        </div>
        <div className="t dr" style={{ background: 'var(--moss)', opacity: '.35' }} />
        <div className="t dr" style={{ background: 'var(--sage)' }}>
          <span className="dt">15 ต.ค.</span>
        </div>
        <div className="t" style={{ background: 'var(--olive)' }}>
          <span className="lk">
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
          </span>
        </div>
        <div className="t" style={{ background: 'var(--sand)' }}>
          <span className="lk">
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
          </span>
        </div>
        <div className="t off" style={{ background: '#3E5E8C' }}>
          <span className="lk">
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
          </span>
        </div>
        <div className="t" style={{ background: 'var(--tan)' }}>
          <span className="lk">
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
          </span>
        </div>
        <div className="t" style={{ background: '#A9B87A' }}>
          <span className="lk">
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
          </span>
        </div>
        <div className="t" style={{ background: '#E2C9B6' }}>
          <span className="lk">
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
          </span>
        </div>
        <div
          style={{
            position: 'absolute',
            left: '150px',
            top: '24px',
            width: '116px',
            height: '150px',
            borderRadius: '8px',
            background: 'var(--moss)',
            transform: 'rotate(4deg)',
            boxShadow: '0 18px 36px rgba(0,0,0,.28)',
          }}
        >
          <span className="dt" style={{ background: 'var(--ink)', color: 'var(--lime)' }}>
            คาเฟ่ลับ · 8→12 ต.ค.
          </span>
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          gap: '14px',
          padding: '10px 16px 0',
          fontSize: '11px',
          color: 'var(--muted-2)',
          flexWrap: 'wrap',
        }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span
            style={{
              width: '14px',
              height: '14px',
              border: '2px dashed var(--lime-deep)',
              borderRadius: '3px',
            }}
          />
          ร่างรอลง · ลากได้
        </span>{' '}
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#55554F"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
          ลงแล้ว · ล็อก
        </span>{' '}
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span
            style={{
              width: '14px',
              height: '14px',
              boxShadow: 'inset 0 0 0 2px #D9632B',
              borderRadius: '3px',
            }}
          />
          หลุดโทน
        </span>
      </div>
      <section
        style={{
          position: 'absolute',
          left: '12px',
          right: '12px',
          bottom: '16px',
          background: 'var(--ink)',
          color: '#fff',
          borderRadius: '24px',
          padding: '16px',
          boxShadow: '0 16px 36px rgba(0,0,0,.24)',
        }}
      >
        <div style={{ fontSize: '15px', fontWeight: '700' }}>สลับลำดับ = เปลี่ยนวันโพสต์</div>
        <div
          style={{ fontSize: '13px', color: 'var(--stone)', lineHeight: '1.5', marginTop: '4px' }}
        >
          {'"คาเฟ่ลับหลังมอ" 8 ต.ค. → '}
          <b style={{ color: 'var(--lime)' }}>12 ต.ค.</b>
          <br />
          {'"โต๊ะทำงาน" 12 ต.ค. → '}
          <b style={{ color: 'var(--lime)' }}>8 ต.ค.</b>
          {' · ยังอยู่ในวันปัง'}
        </div>
        <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
          <Link
            to={screenPath('GridPlan')}
            style={{
              flex: '1',
              height: '44px',
              borderRadius: '22px',
              background: 'var(--ink-3)',
              color: '#fff',
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textDecoration: 'none',
            }}
          >
            ยกเลิก
          </Link>{' '}
          <Link
            to={screenPath('HiCalMonth')}
            style={{
              flex: '1.4',
              height: '44px',
              borderRadius: '22px',
              background: 'var(--lime)',
              color: 'var(--ink)',
              fontSize: '14px',
              fontWeight: '700',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              textDecoration: 'none',
            }}
          >
            อัปเดตปฏิทิน
          </Link>
        </div>
      </section>
    </Screen>
  );
}
