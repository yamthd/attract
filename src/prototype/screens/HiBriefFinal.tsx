import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { PlaceholderLink } from '../components/PlaceholderLink';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './HiBriefFinal.css';

/** R3 · สรุปบรีฟ / ส่งต่อทีม */
export default function HiBriefFinal() {
  return (
    <Screen id="HiBriefFinal" height={1500}>
      <div className="hd">
        <IconButton label="กลับไปแก้บรีฟ" to={screenPath('HiBrief')}>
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
        <div className="ht">
          <b>สรุปบรีฟ</b>
          <span>EP.2 คาเฟ่ขอนแก่น · ไฟนอล v1</span>
        </div>
        <IconButton label="แก้บรีฟ" to={screenPath('HiBrief')}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1B1B18"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 20l4-1 11-11-3-3L5 16z" />
          </svg>
        </IconButton>
      </div>
      <div style={{ padding: '0 16px' }}>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <span className="tg lime" style={{ color: 'var(--ink)' }}>
            พร้อมส่งต่อ
          </span>
          <span className="sm mut">ทุกช่องครบ · 1 ช็อตยังต้องถ่าย</span>
        </div>
        <div
          style={{
            marginTop: '10px',
            background: '#fff',
            borderRadius: '20px',
            padding: '14px 16px',
            boxShadow: '0 8px 24px rgba(30,30,20,.06)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '26px', fontWeight: '400', letterSpacing: '-.02em' }}>
              the
            </span>
            <span style={{ font: 'italic 400 34px var(--font-script)', lineHeight: '1' }}>
              Khon Kaen
            </span>
            <span style={{ fontSize: '26px', fontWeight: '400', letterSpacing: '-.02em' }}>
              brief
            </span>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0,1fr))',
              gap: '6px',
              marginTop: '10px',
            }}
          >
            <div>
              <span className="lbl" style={{ fontSize: '9px' }}>
                ลง
              </span>
              <div className="sm" style={{ fontWeight: '600' }}>
                TikTok
              </div>
            </div>
            <div>
              <span className="lbl" style={{ fontSize: '9px' }}>
                ยาว
              </span>
              <div className="sm" style={{ fontWeight: '600' }}>
                ~40 วิ
              </div>
            </div>
            <div>
              <span className="lbl" style={{ fontSize: '9px' }}>
                เป้า
              </span>
              <div className="sm" style={{ fontWeight: '600' }}>
                ยอดฟอล
              </div>
            </div>
            <div>
              <span className="lbl" style={{ fontSize: '9px' }}>
                ถ่าย
              </span>
              <div className="sm" style={{ fontWeight: '600' }}>
                24 ต.ค.
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          padding: '18px 16px 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
        }}
      >
        <b style={{ fontSize: '15px' }}>brief menu</b>
        <Link to={screenPath('HiBriefSheet')} className="sm" style={{ fontWeight: '600' }}>
          ดูทั้งแผ่น ›
        </Link>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: '30px 12px',
          padding: '24px 16px 0',
        }}
      >
        <Link to={screenPath('HiBriefSheet')} className="pc">
          <span className="clip" />
          <span className="ph" style={{ display: 'block', background: 'var(--olive)' }}>
            <span className="cap">frame 0:03</span>
          </span>
          <div className="ht2">#hook</div>
          <div className="ds">"ทายสิ ร้านนี้เมนูละเท่าไหร่?" พูดหน้ากล้อง 2–5 วิ</div>
        </Link>
        <Link to={screenPath('HiBriefSheet')} className="pc">
          <span className="clip" />
          <span className="ph" style={{ display: 'block', background: 'var(--sage)' }}>
            <span className="cap">6 ช็อต</span>
          </span>
          <div className="ht2">#shotlist</div>
          <div className="ds">~40 วิ · ช็อต 05 มุมกระจกยังต้องถ่าย</div>
        </Link>
        <Link to={screenPath('HiBriefSheet')} className="pc">
          <span className="clip" />
          <span className="ph" style={{ display: 'block', background: 'var(--tan)' }}>
            <span
              style={{
                position: 'absolute',
                right: '6px',
                top: '6px',
                display: 'flex',
                gap: '3px',
              }}
            >
              <i
                style={{
                  width: '14px',
                  height: '14px',
                  borderRadius: '7px',
                  background: 'var(--sand)',
                  border: '1.5px solid #fff',
                }}
              />
              <i
                style={{
                  width: '14px',
                  height: '14px',
                  borderRadius: '7px',
                  background: 'var(--olive)',
                  border: '1.5px solid #fff',
                }}
              />
              <i
                style={{
                  width: '14px',
                  height: '14px',
                  borderRadius: '7px',
                  background: '#8C7B66',
                  border: '1.5px solid #fff',
                }}
              />
            </span>
            <span className="cap" style={{ color: 'rgba(27,27,24,.6)' }}>
              แสงบ่าย 3
            </span>
          </span>
          <div className="ht2">#mood</div>
          <div className="ds">อบอุ่น แสงธรรมชาติ โทนครีม-เขียวมะกอก</div>
        </Link>
        <Link to={screenPath('HiBriefSheet')} className="pc">
          <span className="clip" />
          <span className="ph" style={{ display: 'block', background: 'var(--sand)' }}>
            <span className="cap" style={{ color: 'rgba(27,27,24,.6)' }}>
              ป้ายร้าน
            </span>
          </span>
          <div className="ht2">#must</div>
          <div className="ds">4 ข้อเช็กก่อนถ่าย · ป้ายร้าน ราคาเมนู ขออนุญาตร้าน</div>
        </Link>
        <Link to={screenPath('HiBriefSheet')} className="pc">
          <span className="clip" />
          <span className="ph" style={{ display: 'block', background: 'var(--ink)' }}>
            <span className="cap">KIT</span>
          </span>
          <div className="ht2">#sound</div>
          <div className="ds">เพลงประจำช่อง + [ชื่อเพลง] จากคลิปอ้างอิง</div>
        </Link>
        <Link to={screenPath('HiBriefSheet')} className="pc">
          <span className="clip" />
          <span className="ph" style={{ display: 'block', background: 'var(--moss)' }}>
            <span className="cap" style={{ color: 'rgba(27,27,24,.6)' }}>
              CTA
            </span>
          </span>
          <div className="ht2">#caption</div>
          <div className="ds">[แคปชัน] + CTA ประจำ #[แท็ก1] #[แท็ก2]</div>
        </Link>
      </div>
      <div className="wrap" style={{ marginTop: '20px' }}>
        <section className="card" style={{ paddingBottom: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <b style={{ fontSize: '15px' }}>ส่งต่อให้ใคร</b>
            <PlaceholderLink className="sm" style={{ fontWeight: '600' }}>
              + เชิญ
            </PlaceholderLink>
          </div>
          <div className="sm mut" style={{ marginTop: '2px' }}>
            แต่ละคนเห็นเฉพาะการ์ดที่ต้องใช้
          </div>
          <div className="who" style={{ borderTop: '0', marginTop: '4px' }}>
            <span className="av" style={{ background: 'var(--hook-bg)', color: 'var(--hook-ink)' }}>
              ก
            </span>
            <span style={{ flex: '1', minWidth: '0' }}>
              <b style={{ fontSize: '14px' }}>ช่างภาพ</b> <span className="sm mut">@[ช่างภาพ]</span>
              <br />
              <span style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: '4px' }}>
                <span className="ht3">#shotlist</span>
                <span className="ht3">#must</span>
                <span className="ht3">#mood</span>
              </span>
            </span>
            <input className="ck" type="checkbox" defaultChecked aria-label="ส่งให้ช่างภาพ" />
          </div>
          <div className="who">
            <span className="av" style={{ background: 'var(--must-bg)', color: 'var(--must-ink)' }}>
              ต
            </span>
            <span style={{ flex: '1', minWidth: '0' }}>
              <b style={{ fontSize: '14px' }}>คนตัดต่อ</b> <span className="sm mut">@[คนตัดต่อ]</span>
              <br />
              <span style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: '4px' }}>
                <span className="ht3">#hook</span>
                <span className="ht3">#shotlist</span>
                <span className="ht3">#sound</span>
                <span className="ht3">#caption</span>
              </span>
            </span>
            <input className="ck" type="checkbox" defaultChecked aria-label="ส่งให้คนตัดต่อ" />
          </div>
        </section>
        <div>
          <span className="lbl">ส่งเป็น</span>
          <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
            <button className="fmt on">
              ลิงก์<i>เปิดได้ไม่ต้องมีแอป</i>
            </button>{' '}
            <button className="fmt">
              รูปแผ่นเดียว<i>PNG</i>
            </button>{' '}
            <button className="fmt">
              PDF<i>ปริ้นต์ไปกองถ่าย</i>
            </button>
          </div>
        </div>
        <Link
          to={screenPath('HiAddPost')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 14px',
            borderRadius: '18px',
            border: '1.5px dashed var(--stone-2)',
            fontSize: '13px',
          }}
        >
          <span style={{ flex: '1' }}>
            <b>ต่อไป: ตั้งเวลาโพสต์</b>
            <br />
            <span className="sm mut">ใส่วันลงในปฏิทิน + เตือนเช็กอิน</span>
          </span>
          <span style={{ fontSize: '18px' }}>›</span>
        </Link>
      </div>
      <div
        style={{
          position: 'absolute',
          left: '16px',
          right: '16px',
          bottom: '24px',
          display: 'flex',
          gap: '8px',
        }}
      >
        <Link to={screenPath('HiBriefSheet')} className="btn bs" style={{ flex: '1' }}>
          ดูทั้งแผ่น
        </Link>{' '}
        <button className="btn bd" style={{ flex: '1.3' }}>
          ส่งลิงก์ให้ 2 คน
        </button>
      </div>
    </Screen>
  );
}
