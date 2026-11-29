import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { PlaceholderLink } from '../components/PlaceholderLink';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './HiBrief.css';

/** R2 · บรีฟ / storyboard */
export default function HiBrief() {
  return (
    <Screen id="HiBrief" height={1560}>
      <div className="hd">
        <IconButton label="กลับ" to={screenPath('StudioBrief')}>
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
        <div className="ht" />
        <IconButton label="แชร์ให้ทีม" to={screenPath('HiBriefFinal')}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#1B1B18"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6" />
          </svg>
        </IconButton>{' '}
        <IconButton label="เพิ่มเติม">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="#1B1B18">
            <circle cx="5" cy="12" r="1.8" />
            <circle cx="12" cy="12" r="1.8" />
            <circle cx="19" cy="12" r="1.8" />
          </svg>
        </IconButton>
      </div>
      <div style={{ padding: '0 16px' }}>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <span className="lbl">รีวิวคาเฟ่ › EP.2</span>
          <span
            className="tg"
            style={{
              background: '#fff',
              border: '1px solid var(--stone)',
              color: 'var(--muted-2)',
            }}
          >
            ร่าง
          </span>
        </div>
        <h1 style={{ margin: '4px 0 0', fontSize: '26px', fontWeight: '700' }}>คาเฟ่ขอนแก่น</h1>
        <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
          <div className="meta">
            <span className="lbl" style={{ fontSize: '9px' }}>
              แพลตฟอร์ม
            </span>
            <div style={{ fontSize: '13px', fontWeight: '600' }}>TikTok · Reels</div>
          </div>
          <div className="meta">
            <span className="lbl" style={{ fontSize: '9px' }}>
              ความยาว
            </span>
            <div style={{ fontSize: '13px', fontWeight: '600' }}>~40 วิ</div>
          </div>
          <div className="meta">
            <span className="lbl" style={{ fontSize: '9px' }}>
              เป้า
            </span>
            <div style={{ fontSize: '13px', fontWeight: '600' }}>ยอดฟอล</div>
          </div>
        </div>
        <div
          style={{
            marginTop: '8px',
            height: '44px',
            borderRadius: '22px',
            background: '#fff',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '0 8px 0 10px',
            boxShadow: '0 4px 14px rgba(30,30,20,.05)',
          }}
        >
          <span className="tg kit">KIT</span>
          <span className="sm" style={{ flex: '1' }}>
            preset รีวิวร้าน · ใส่มา 6 ชิ้น
          </span>
          <span style={{ display: 'flex', gap: '3px' }}>
            <i
              style={{
                width: '14px',
                height: '14px',
                borderRadius: '7px',
                background: 'var(--olive)',
              }}
            />
            <i
              style={{
                width: '14px',
                height: '14px',
                borderRadius: '7px',
                background: 'var(--sand)',
              }}
            />
            <i
              style={{
                width: '14px',
                height: '14px',
                borderRadius: '7px',
                background: 'var(--tan)',
              }}
            />
          </span>
        </div>
      </div>
      <div className="wrap" style={{ marginTop: '14px' }}>
        <section className="card" style={{ paddingBottom: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span className="tg hook">HOOK · เลือก 1</span>
            <PlaceholderLink className="sm" style={{ fontWeight: '600' }}>
              + เขียนเอง
            </PlaceholderLink>
          </div>
          <label className="hk" style={{ borderTop: '0', marginTop: '4px' }}>
            <input type="radio" name="h" defaultChecked />
            <span style={{ flex: '1' }}>
              <b>"ทายสิ ร้านนี้เมนูละเท่าไหร่?"</b>
              <br />
              <span className="sm mut">จากคลิป tiktok · 0:03</span>
            </span>
            <span className="fav" style={{ background: '#111' }}>
              T
            </span>
          </label>{' '}
          <label className="hk">
            <input type="radio" name="h" />
            <span style={{ flex: '1' }}>
              "คาเฟ่ที่คนขอนแก่นยังไม่รู้"
              <br />
              <span className="sm mut">จาก Insight EP.1 · ฮุกคำถามเวิร์ก</span>
            </span>
          </label>
        </section>
        <section className="card" style={{ paddingBottom: '4px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <b style={{ fontSize: '15px' }}>
              {'Storyboard '}
              <span className="sm mut" style={{ fontWeight: '500' }}>
                6 ช็อต · ~40 วิ
              </span>
            </b>
            <span className="sm mut">ลากเพื่อเรียง</span>
          </div>
          <div className="shot" style={{ borderTop: '0', marginTop: '4px' }}>
            <span className="grip">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="no">01</span>
            <span className="th" style={{ background: 'var(--ink)' }} />
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              <b style={{ fontSize: '14px' }}>Intro ประจำช่อง</b>
              <br />
              <span className="sm mut">0–2 วิ</span>
              <br />
              <span className="tg kit">KIT</span>
            </span>
          </div>
          <div className="shot">
            <span className="grip">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="no">02</span>
            <span className="th" style={{ background: 'var(--olive)' }} />
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              <b style={{ fontSize: '14px' }}>ฮุก: ให้ทายราคา</b>
              <br />
              <span className="sm mut">2–5 วิ · พูดหน้ากล้อง</span>
              <br />
              <span className="tg hook">HOOK</span>
            </span>
          </div>
          <div className="shot">
            <span className="grip">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="no">03</span>
            <span className="th" style={{ background: 'var(--sage)' }} />
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              <b style={{ fontSize: '14px' }}>ป้ายร้าน + ทางเข้า</b>
              <br />
              <span className="sm mut">5–10 วิ</span>
              <br />
              <span className="tg must">MUST</span>
            </span>
          </div>
          <div className="shot">
            <span className="grip">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="no">04</span>
            <span className="th" style={{ background: 'var(--sand)' }} />
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              <b style={{ fontSize: '14px' }}>เมนูขึ้นชื่อ close-up</b>
              <br />
              <span className="sm" style={{ color: '#B4471A' }}>
                10–14 วิ · ไม่เกิน 4 วิ (จาก Insight)
              </span>
              <br />
              <span className="tg must">MUST</span>
            </span>
          </div>
          <div className="shot">
            <span className="grip">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="no">05</span>
            <span
              className="th"
              style={{ background: 'var(--paper)', border: '1.5px dashed var(--stone-2)' }}
            />
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              <b style={{ fontSize: '14px' }}>มุมกระจก แสงบ่าย 3</b>
              <br />
              <span className="sm" style={{ color: 'var(--lime-ink)', fontWeight: '600' }}>
                ยังไม่มีฟุต · ต้องถ่าย
              </span>
              <br />
              <span className="tg hl">HIGHLIGHT</span>
            </span>
          </div>
          <div className="shot">
            <span className="grip">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="no">06</span>
            <span className="th" style={{ background: 'var(--ink)' }} />
            <span style={{ flex: '1', lineHeight: '1.3' }}>
              <b style={{ fontSize: '14px' }}>Outro + CTA กดติดตาม</b>
              <br />
              <span className="sm mut">36–40 วิ</span>
              <br />
              <span className="tg kit">KIT</span>
            </span>
          </div>
          <button
            className="btn bs"
            style={{ width: '100%', height: '44px', fontSize: '13px', margin: '6px 0 10px' }}
          >
            + เพิ่มช็อต / ดึงจากบอร์ด
          </button>
        </section>
        <section className="card" style={{ paddingBottom: '4px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span className="tg must">MUST HAVE · เช็กก่อนถ่าย</span>
            <span className="mono sm">1 / 4</span>
          </div>
          <label className="mh" style={{ borderTop: '0', marginTop: '4px' }}>
            <input className="ck" type="checkbox" defaultChecked />
            <span style={{ textDecoration: 'line-through', color: 'var(--faint)' }}>
              ขออนุญาตร้านถ่าย
            </span>
          </label>{' '}
          <label className="mh">
            <input className="ck" type="checkbox" />
            ป้ายร้านชัด ๆ
          </label>{' '}
          <label className="mh">
            <input className="ck" type="checkbox" />
            ราคาเมนู (ราคาไม่เกิน 100)
          </label>{' '}
          <label className="mh">
            <input className="ck" type="checkbox" />
            <span>
              {'ป้าย + ราคา '}
              <span className="tg kit">KIT</span>
            </span>
          </label>
        </section>
        <section className="card">
          <b style={{ fontSize: '15px' }}>Playlist & แคปชัน</b>
          <div className="mh" style={{ borderTop: '0', marginTop: '4px' }}>
            <span className="tg kit">KIT</span>เพลงประจำช่อง
          </div>
          <div className="mh">
            <span className="tg txt">♪</span>[ชื่อเพลง] · จากคลิปอ้างอิง
          </div>
          <div
            style={{
              padding: '10px 12px',
              borderRadius: '14px',
              background: 'var(--surface-3)',
              fontSize: '13px',
              lineHeight: '1.5',
              marginTop: '6px',
            }}
          >
            [แคปชันคลิปนี้]
            <br />
            <span style={{ background: '#fff', padding: '1px 6px', borderRadius: '6px' }}>
              [CTA ประจำ] #[แท็ก1] #[แท็ก2]
            </span>{' '}
            <span className="tg kit">KIT</span>
          </div>
        </section>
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
        <Link to={screenPath('HiAddPost')} className="btn bs" style={{ flex: '1' }}>
          ตั้งเวลาโพสต์
        </Link>{' '}
        <Link to={screenPath('HiBriefFinal')} className="btn bd" style={{ flex: '1.2' }}>
          ไฟนอลบรีฟ ›
        </Link>
      </div>
    </Screen>
  );
}
