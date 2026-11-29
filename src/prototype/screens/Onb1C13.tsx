import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './Onb1C13.css';

/** 13 · ผลสแกนช่อง */
export default function Onb1C13() {
  return (
    <Screen id="Onb1C13" height={1160}>
      <div style={{ padding: '18px 20px 0' }}>
        <IconButton label="กลับ" to={screenPath('Onb1C12')}>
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
      <div style={{ padding: '14px 24px 0' }}>
        <span className="lbl">ผลสแกน · TikTok</span>
        <h1 className="h1" style={{ marginTop: '4px' }}>
          จุดเริ่มต้นของช่องคุณ
        </h1>
      </div>
      <div
        style={{ padding: '16px 16px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}
      >
        <section className="card">
          <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
            <svg width="84" height="84" viewBox="0 0 104 104" role="img" aria-label="คะแนน 72">
              <circle cx="52" cy="52" r="44" fill="none" stroke="#ECECE8" strokeWidth="12" />
              <circle
                cx="52"
                cy="52"
                r="44"
                fill="none"
                stroke="#1B1B18"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray="199 277"
                transform="rotate(-90 52 52)"
              />
              <text
                x="52"
                y="60"
                textAnchor="middle"
                fontFamily="Anuphan"
                fontWeight="700"
                fontSize="28"
                fill="#1B1B18"
              >
                72
              </text>
            </svg>
            <div style={{ flex: '1' }}>
              <span
                style={{
                  height: '24px',
                  padding: '0 10px',
                  borderRadius: '12px',
                  background: 'var(--lime)',
                  fontSize: '11px',
                  fontWeight: '600',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                กำลังโต
              </span>
              <div
                style={{ fontSize: '15px', fontWeight: '600', lineHeight: '1.4', marginTop: '6px' }}
              >
                คอนเทนต์ดี แต่ลงไม่สม่ำเสมอ คนเลยลืมช่องเร็ว
              </div>
            </div>
          </div>
          <div style={{ marginTop: '12px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                minHeight: '28px',
                fontSize: '12px',
              }}
            >
              <span style={{ width: '96px' }}>ความสม่ำเสมอ</span>
              <span
                style={{
                  flex: '1',
                  height: '8px',
                  borderRadius: '4px',
                  background: 'var(--paper)',
                }}
              >
                <span
                  style={{
                    display: 'block',
                    width: '48%',
                    height: '8px',
                    borderRadius: '4px',
                    background: '#D9632B',
                  }}
                />
              </span>
              <span
                className="mono"
                style={{ width: '22px', fontSize: '11px', fontWeight: '600', textAlign: 'right' }}
              >
                48
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                minHeight: '28px',
                fontSize: '12px',
              }}
            >
              <span style={{ width: '96px' }}>ภาพรวมฟีด</span>
              <span
                style={{
                  flex: '1',
                  height: '8px',
                  borderRadius: '4px',
                  background: 'var(--paper)',
                }}
              >
                <span
                  style={{
                    display: 'block',
                    width: '62%',
                    height: '8px',
                    borderRadius: '4px',
                    background: 'var(--ink)',
                  }}
                />
              </span>
              <span
                className="mono"
                style={{ width: '22px', fontSize: '11px', fontWeight: '600', textAlign: 'right' }}
              >
                62
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                minHeight: '28px',
                fontSize: '12px',
              }}
            >
              <span style={{ width: '96px' }}>ฮุก / ดูจบ</span>
              <span
                style={{
                  flex: '1',
                  height: '8px',
                  borderRadius: '4px',
                  background: 'var(--paper)',
                }}
              >
                <span
                  style={{
                    display: 'block',
                    width: '70%',
                    height: '8px',
                    borderRadius: '4px',
                    background: 'var(--ink)',
                  }}
                />
              </span>
              <span
                className="mono"
                style={{ width: '22px', fontSize: '11px', fontWeight: '600', textAlign: 'right' }}
              >
                70
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                minHeight: '28px',
                fontSize: '12px',
              }}
            >
              <span style={{ width: '96px' }}>Engagement</span>
              <span
                style={{
                  flex: '1',
                  height: '8px',
                  borderRadius: '4px',
                  background: 'var(--paper)',
                }}
              >
                <span
                  style={{
                    display: 'block',
                    width: '76%',
                    height: '8px',
                    borderRadius: '4px',
                    background: 'var(--ink)',
                  }}
                />
              </span>
              <span
                className="mono"
                style={{ width: '22px', fontSize: '11px', fontWeight: '600', textAlign: 'right' }}
              >
                76
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                minHeight: '28px',
                fontSize: '12px',
              }}
            >
              <span style={{ width: '96px' }}>โปรไฟล์ชัดเจน</span>
              <span
                style={{
                  flex: '1',
                  height: '8px',
                  borderRadius: '4px',
                  background: 'var(--paper)',
                }}
              >
                <span
                  style={{
                    display: 'block',
                    width: '85%',
                    height: '8px',
                    borderRadius: '4px',
                    background: 'var(--ink)',
                  }}
                />
              </span>
              <span
                className="mono"
                style={{ width: '22px', fontSize: '11px', fontWeight: '600', textAlign: 'right' }}
              >
                85
              </span>
            </div>
          </div>
        </section>
        <section
          className="card"
          style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '14px 16px' }}
        >
          <span className="gi">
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
              <path d="M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z" />
            </svg>
          </span>{' '}
          <span style={{ flex: '1', lineHeight: '1.35' }}>
            <span className="lbl">ช่วงที่คนดูเยอะ</span>
            <br />
            <b style={{ fontSize: '15px' }}>พฤ. และ อา. 19–21 น.</b>
          </span>
        </section>
        <section className="card" style={{ padding: '6px 16px' }}>
          <div className="lbl" style={{ paddingTop: '10px' }}>
            3 อย่างที่เราจะช่วยทำก่อน
          </div>
          <div className="row" style={{ alignItems: 'flex-start', padding: '12px 0' }}>
            <span
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '12px',
                background: 'var(--ink)',
                color: 'var(--lime)',
                font: '700 12px var(--font-mono)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              1
            </span>
            <span style={{ flex: '1', lineHeight: '1.4' }}>
              <b style={{ fontSize: '14px' }}>ลง 2–3 โพสต์/สัปดาห์</b>
              <br />
              <span className="mut" style={{ fontSize: '12px' }}>
                ตอนนี้ห่างกันเฉลี่ย 9 วัน · ตั้งเป็นเป้าให้แล้ว
              </span>
            </span>
          </div>
          <div className="row" style={{ alignItems: 'flex-start', padding: '12px 0' }}>
            <span
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '12px',
                background: 'var(--ink)',
                color: 'var(--lime)',
                font: '700 12px var(--font-mono)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              2
            </span>
            <span style={{ flex: '1', lineHeight: '1.4' }}>
              <b style={{ fontSize: '14px' }}>จัดโทนฟีดให้เป็นทางเดียว</b>
              <br />
              <span className="mut" style={{ fontSize: '12px' }}>
                4 จาก 12 โพสต์ล่าสุดหลุดโทน
              </span>
            </span>
          </div>
          <div className="row" style={{ alignItems: 'flex-start', padding: '12px 0' }}>
            <span
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '12px',
                background: 'var(--ink)',
                color: 'var(--lime)',
                font: '700 12px var(--font-mono)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
              }}
            >
              3
            </span>
            <span style={{ flex: '1', lineHeight: '1.4' }}>
              <b style={{ fontSize: '14px' }}>เขียนไบโอให้บอกว่าช่องเกี่ยวกับอะไร</b>
              <br />
              <span className="mut" style={{ fontSize: '12px' }}>
                แก้ได้ใน Brand Kit
              </span>
            </span>
          </div>
        </section>
        <div className="mut" style={{ fontSize: '11px', textAlign: 'center' }}>
          ตัวเลขเป็นตัวอย่าง · ดูซ้ำได้ที่ Insight
        </div>
      </div>
      <div className="foot">
        <Link to={screenPath('Onb1C14')} className="btn bl">
          {'เข้าสู่หน้าแรก '}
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
