import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './IdeaProject.css';

/** I2 · โปรเจกต์ › ไอเดีย (EP) */
export default function IdeaProject() {
  return (
    <Screen id="IdeaProject" height={1120}>
      <header
        style={{
          padding: '18px 16px 8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <IconButton label="กลับ" to={screenPath('IdeaHome')}>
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
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '17px', fontWeight: '700', lineHeight: '1.2' }}>รีวิวคาเฟ่</div>
          <div style={{ fontSize: '12px', color: 'var(--muted)' }}>ซีรีส์ · 3 บอร์ดย่อย · 24 ชิ้น</div>
        </div>
        <IconButton label="ตั้งค่าโปรเจกต์">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#1B1B18">
            <circle cx="5" cy="12" r="1.8" />
            <circle cx="12" cy="12" r="1.8" />
            <circle cx="19" cy="12" r="1.8" />
          </svg>
        </IconButton>
      </header>
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <nav className="seg" aria-label="ส่วนของโปรเจกต์">
          <span className="on" aria-current="page">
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
              <path d="M4 8h16l-1.5 12h-13zM3 8l2-4h14l2 4" />
            </svg>
            {'ไอเดีย '}
            <em>24</em>
          </span>
          <Link to={screenPath('StudioBrief')}>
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
              <path d="M7 3h7l4 4v14H7zM14 3v4h4" />
            </svg>
            {'บรีฟ '}
            <em>1</em>
          </Link>
        </nav>
        <Link
          to={screenPath('HiPresetEdit')}
          style={{
            height: '48px',
            borderRadius: '24px',
            background: '#fff',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '0 8px 0 10px',
            textDecoration: 'none',
            boxShadow: '0 4px 14px rgba(30,30,20,.06)',
          }}
        >
          <span className="tag" style={{ background: 'var(--ink)', color: '#fff' }}>
            KIT
          </span>{' '}
          <span style={{ flex: '1', fontSize: '13px' }}>
            {'Preset ตั้งต้น: '}
            <b>รีวิวร้าน</b>
          </span>{' '}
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
              style={{
                width: '14px',
                height: '14px',
                borderRadius: '7px',
                background: 'var(--tan)',
              }}
            />
          </span>{' '}
          <span
            style={{
              height: '32px',
              padding: '0 12px',
              borderRadius: '16px',
              background: 'var(--surface-2)',
              fontSize: '12px',
              fontWeight: '600',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            เปลี่ยน
          </span>
        </Link>
        <section
          style={{
            borderRadius: '24px',
            border: '1.5px dashed var(--stone-2)',
            padding: '12px 12px 12px 14px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <div style={{ lineHeight: '1.3' }}>
              <div style={{ fontSize: '14px', fontWeight: '700' }}>ยังไม่อยู่ในบอร์ดย่อย · 3</div>
              <div style={{ fontSize: '11px', color: 'var(--muted)' }}>
                อยู่ในโปรเจกต์แล้ว แต่ยังไม่ได้เลือก EP
              </div>
            </div>
            <Link
              to={screenPath('CollectBoard')}
              style={{
                height: '36px',
                padding: '0 14px',
                borderRadius: '18px',
                background: 'var(--ink)',
                color: '#fff',
                fontSize: '12px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              จัดเข้าบอร์ด
            </Link>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
            <span className="lp" style={{ background: 'var(--sage)' }}>
              <span className="lc">tiktok.com</span>
            </span>{' '}
            <span className="lp" style={{ background: 'var(--sand)' }}>
              <span className="lc">รูป</span>
            </span>{' '}
            <span
              className="lp"
              style={{
                background: '#fff',
                border: '1px solid var(--line)',
                padding: '6px',
                fontSize: '10px',
                fontWeight: '600',
                lineHeight: '1.3',
                alignItems: 'flex-start',
              }}
            >
              "ร้านนี้มีแมว"<span className="lc">จดเอง</span>
            </span>{' '}
            <span
              style={{
                flex: '1',
                minWidth: '0',
                alignSelf: 'center',
                fontSize: '11px',
                color: 'var(--muted)',
                lineHeight: '1.35',
              }}
            >
              ลากลงบอร์ดด้านล่าง หรือแตะชิ้นเพื่อเลือก EP
            </span>
          </div>
        </section>
        <section>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              padding: '0 4px 8px',
            }}
          >
            <span style={{ fontSize: '15px', fontWeight: '700' }}>บอร์ดย่อย</span>
            <span style={{ fontSize: '12px', color: 'var(--muted)' }}>1 บอร์ด ≈ 1 คอนเทนต์</span>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '12px',
            }}
          >
            <Link
              to={screenPath('CollectBoard')}
              className="bd"
              style={{ boxShadow: '0 0 0 2px var(--ink), 0 8px 24px rgba(30,30,20,.06)' }}
            >
              <div className="mini">
                <span
                  style={{
                    left: '12px',
                    top: '14px',
                    width: '46px',
                    height: '64px',
                    background: 'var(--olive)',
                    transform: 'rotate(-6deg)',
                  }}
                />
                <span
                  style={{
                    left: '66px',
                    top: '8px',
                    width: '52px',
                    height: '44px',
                    background: 'var(--sand)',
                    transform: 'rotate(5deg)',
                  }}
                />
                <span
                  style={{
                    left: '74px',
                    top: '60px',
                    width: '60px',
                    height: '40px',
                    background: '#fff',
                    transform: 'rotate(-3deg)',
                  }}
                />
                <span
                  style={{
                    left: '28px',
                    top: '82px',
                    width: '40px',
                    height: '30px',
                    background: 'var(--moss)',
                    transform: 'rotate(4deg)',
                  }}
                />
              </div>
              <div style={{ padding: '8px 4px 4px' }}>
                <div style={{ fontSize: '14px', fontWeight: '600' }}>คาเฟ่ลับหลังมอ</div>
                <div style={{ display: 'flex', gap: '4px', marginTop: '6px' }}>
                  <span className="st" style={{ background: 'var(--lime)' }}>
                    โพสต์แล้ว · 1.8x
                  </span>
                </div>
              </div>
            </Link>
            <div className="bd">
              <div className="mini">
                <span
                  style={{
                    left: '16px',
                    top: '18px',
                    width: '50px',
                    height: '66px',
                    background: 'var(--sage)',
                    transform: 'rotate(4deg)',
                  }}
                />
                <span
                  style={{
                    left: '76px',
                    top: '26px',
                    width: '48px',
                    height: '48px',
                    background: 'var(--tan)',
                    transform: 'rotate(-5deg)',
                  }}
                />
              </div>
              <div style={{ padding: '8px 4px 4px' }}>
                <div style={{ fontSize: '14px', fontWeight: '600' }}>คาเฟ่ขอนแก่น</div>
                <div style={{ display: 'flex', gap: '4px', marginTop: '6px' }}>
                  <span className="st" style={{ background: 'var(--surface-2)' }}>
                    เก็บไอเดีย · 5
                  </span>
                </div>
              </div>
            </div>
            <div className="bd">
              <div className="mini">
                <span
                  style={{
                    left: '40px',
                    top: '30px',
                    width: '54px',
                    height: '56px',
                    background: '#D7E2B0',
                    transform: 'rotate(-4deg)',
                  }}
                />
              </div>
              <div style={{ padding: '8px 4px 4px' }}>
                <div style={{ fontSize: '14px', fontWeight: '600' }}>คาเฟ่นั่งทำงาน</div>
                <div style={{ display: 'flex', gap: '4px', marginTop: '6px' }}>
                  <span
                    className="st"
                    style={{
                      background: '#fff',
                      border: '1px dashed var(--lime-deep)',
                      color: 'var(--lime-ink)',
                    }}
                  >
                    สร้างจาก Insight
                  </span>
                </div>
              </div>
            </div>
            <button
              style={{
                border: '1.5px dashed var(--stone-2)',
                borderRadius: '22px',
                background: 'transparent',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                font: '600 13px var(--font-sans)',
                color: 'var(--ink)',
                minHeight: '196px',
              }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#1B1B18"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
              บอร์ดย่อยใหม่
              <span style={{ fontSize: '11px', fontWeight: '400', color: 'var(--muted)' }}>
                EP.4
              </span>
            </button>
          </div>
        </section>
        <section
          style={{
            background: '#fff',
            borderRadius: '24px',
            padding: '14px 16px',
            boxShadow: '0 8px 24px rgba(30,30,20,.06)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span className="lbl">ของประจำซีรีส์</span>
            <span style={{ fontSize: '11px', color: 'var(--muted)' }}>ทุก EP ดึงไปใช้ได้</span>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '10px', overflow: 'hidden' }}>
            <div className="as">
              <div
                className="asm"
                style={{
                  background: 'var(--sand)',
                  display: 'flex',
                  alignItems: 'flex-end',
                  gap: '3px',
                  padding: '8px',
                }}
              >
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
                    background: 'var(--tan)',
                  }}
                />
              </div>
              <div style={{ fontSize: '11px', marginTop: '4px' }}>Mood ซีรีส์</div>
            </div>
            <div className="as">
              <div
                className="asm"
                style={{
                  background: 'var(--ink)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#DDF35B">
                  <path d="M7 4l13 8-13 8z" />
                </svg>
              </div>
              <div style={{ fontSize: '11px', marginTop: '4px' }}>Intro ซีรีส์ 2 วิ</div>
            </div>
            <div className="as">
              <div
                className="asm"
                style={{
                  background: 'var(--surface-2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1B1B18"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M9 18V5l11-2v13" />
                  <circle cx="6" cy="18" r="3" />
                  <circle cx="17" cy="16" r="3" />
                </svg>
              </div>
              <div style={{ fontSize: '11px', marginTop: '4px' }}>เพลงประจำ</div>
            </div>
            <div className="as">
              <div
                className="asm"
                style={{
                  background: '#fff',
                  border: '1px solid var(--line)',
                  padding: '8px',
                  fontSize: '11px',
                  fontWeight: '600',
                  lineHeight: '1.35',
                }}
              >
                "ตามมาดูคาเฟ่ลับกัน"
              </div>
              <div style={{ fontSize: '11px', marginTop: '4px' }}>ประโยคเปิด</div>
            </div>
          </div>
        </section>
      </div>
      <div
        style={{
          position: 'absolute',
          left: '16px',
          right: '16px',
          bottom: '22px',
          display: 'flex',
          gap: '10px',
        }}
      >
        <Link
          to={screenPath('IdeaSave')}
          style={{
            flex: '1',
            height: '60px',
            borderRadius: '30px',
            background: '#fff',
            boxShadow: '0 10px 30px rgba(30,30,20,.14)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            fontSize: '14px',
            fontWeight: '600',
            textDecoration: 'none',
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1B1B18"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          จดไอเดีย
        </Link>
      </div>
    </Screen>
  );
}
