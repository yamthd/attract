import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { TabBar } from '../components/TabBar';
import { screenPath } from './paths';
import './Onb1C14.css';

/** 14 · Home ครั้งแรก */
export default function Onb1C14() {
  return (
    <Screen id="Onb1C14" height={844}>
      <header
        style={{ padding: '20px 16px 8px', display: 'flex', alignItems: 'center', gap: '12px' }}
      >
        <span
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '22px',
            background: 'var(--lime)',
            border: '3px solid #fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '700',
            flex: 'none',
          }}
        >
          ม
        </span>
        <div style={{ flex: '1' }}>
          <div className="mut" style={{ fontSize: '13px' }}>
            สวัสดี มิ้นท์
          </div>
          <div style={{ fontSize: '20px', fontWeight: '700', lineHeight: '1.2' }}>
            สัปดาห์แรกของคุณ
          </div>
        </div>
        <IconButton label="แจ้งเตือน">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1B1B18"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4" />
          </svg>
        </IconButton>
      </header>
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <section
          className="card"
          style={{ background: 'var(--ink)', color: '#fff', padding: '16px 16px 6px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="lbl" style={{ color: '#A9A9A2' }}>
              เริ่มต้น 4 ขั้น
            </span>
            <span
              className="mono"
              style={{ fontSize: '12px', color: 'var(--lime)', fontWeight: '600' }}
            >
              1/4
            </span>
          </div>
          <div
            style={{
              height: '6px',
              borderRadius: '3px',
              background: 'var(--ink-3)',
              margin: '10px 0 8px',
            }}
          >
            <div
              style={{
                width: '25%',
                height: '6px',
                borderRadius: '3px',
                background: 'var(--lime)',
              }}
            />
          </div>
          <div
            style={{
              display: 'flex',
              gap: '12px',
              alignItems: 'center',
              minHeight: '52px',
              borderTop: '1px solid var(--ink-3)',
            }}
          >
            <span
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '12px',
                background: 'var(--lime)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1B1B18"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12l5 5 9-10" />
              </svg>
            </span>
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              <span style={{ fontSize: '14px', fontWeight: '600' }}>เชื่อมแอค + สแกนช่อง</span>
              <br />
              <span style={{ fontSize: '11px', color: 'var(--stone-3)' }}>คะแนนตั้งต้น 72</span>
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              gap: '12px',
              alignItems: 'center',
              minHeight: '52px',
              borderTop: '1px solid var(--ink-3)',
            }}
          >
            <span
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '12px',
                border: '1.5px dashed var(--faint-2)',
                flex: 'none',
              }}
            />
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              <span style={{ fontSize: '14px', fontWeight: '600' }}>เก็บไอเดียแรก</span>
              <br />
              <span style={{ fontSize: '11px', color: 'var(--stone-3)' }}>
                วางลิงก์ TikTok / IG หรือจดเอง
              </span>
            </span>
            <Link
              to={screenPath('IdeaHome')}
              style={{
                height: '34px',
                padding: '0 12px',
                borderRadius: '17px',
                background: 'var(--lime)',
                fontSize: '12px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              เริ่ม
            </Link>
          </div>
          <div
            style={{
              display: 'flex',
              gap: '12px',
              alignItems: 'center',
              minHeight: '52px',
              borderTop: '1px solid var(--ink-3)',
            }}
          >
            <span
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '12px',
                border: '1.5px dashed var(--faint-2)',
                flex: 'none',
              }}
            />
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              <span style={{ fontSize: '14px', fontWeight: '600' }}>ทำบรีฟแรก</span>
              <br />
              <span style={{ fontSize: '11px', color: 'var(--stone-3)' }}>จากไอเดียที่เก็บไว้</span>
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              gap: '12px',
              alignItems: 'center',
              minHeight: '52px',
              borderTop: '1px solid var(--ink-3)',
            }}
          >
            <span
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '12px',
                border: '1.5px dashed var(--faint-2)',
                flex: 'none',
              }}
            />
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              <span style={{ fontSize: '14px', fontWeight: '600' }}>ลงโพสต์แรก</span>
              <br />
              <span style={{ fontSize: '11px', color: 'var(--stone-3)' }}>เป้าสัปดาห์นี้ 2 โพสต์</span>
            </span>
          </div>
        </section>
        <div style={{ display: 'flex', gap: '12px' }}>
          <Link
            to={screenPath('AuditReport')}
            className="card"
            style={{ flex: '1', padding: '14px' }}
          >
            <span className="lbl">สุขภาพแอค</span>
            <div style={{ fontSize: '26px', fontWeight: '700', marginTop: '4px' }}>72</div>
            <div className="mut" style={{ fontSize: '11px' }}>
              ความสม่ำเสมอต่ำสุด
            </div>
          </Link>
          <div className="card" style={{ flex: '1', padding: '14px' }}>
            <span className="lbl">ช่วงปัง</span>
            <div
              style={{ fontSize: '16px', fontWeight: '700', marginTop: '6px', lineHeight: '1.3' }}
            >
              พฤ. · อา.
              <br />
              19–21 น.
            </div>
          </div>
        </div>
      </div>
      <div
        role="dialog"
        aria-label="แนะนำสตูดิโอ"
        style={{
          position: 'absolute',
          left: '32px',
          right: '64px',
          bottom: '112px',
          background: 'var(--ink)',
          color: '#fff',
          borderRadius: '20px',
          padding: '14px 16px',
          boxShadow: '0 14px 30px rgba(30,30,20,.28)',
          zIndex: '2',
        }}
      >
        <div style={{ fontSize: '15px', fontWeight: '700' }}>เริ่มที่สตูดิโอ</div>
        <div
          style={{
            fontSize: '12px',
            color: 'var(--stone-3)',
            lineHeight: '1.45',
            marginTop: '2px',
          }}
        >
          เก็บไอเดีย จัดเป็นโปรเจกต์ แล้วทำบรีฟได้ในที่เดียว
        </div>
        <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
          <Link
            to={screenPath('IdeaHome')}
            style={{
              height: '36px',
              padding: '0 14px',
              borderRadius: '18px',
              background: 'var(--lime)',
              color: 'var(--ink)',
              fontSize: '12px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            ไปสตูดิโอ
          </Link>
          <Link
            to={screenPath('HomeMain')}
            style={{
              height: '36px',
              padding: '0 14px',
              borderRadius: '18px',
              background: 'var(--ink-3)',
              color: '#fff',
              fontSize: '12px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            ไว้ทีหลัง
          </Link>
        </div>
        <span
          style={{
            position: 'absolute',
            left: '120px',
            bottom: '-8px',
            width: '16px',
            height: '16px',
            background: 'var(--ink)',
            transform: 'rotate(45deg)',
            borderRadius: '3px',
          }}
        />
      </div>
      <TabBar active="home" homeScreen="Onb1C14" highlight="studio" />
    </Screen>
  );
}
