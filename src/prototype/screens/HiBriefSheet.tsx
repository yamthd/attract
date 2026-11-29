import { Screen } from '../components/Screen';
import './HiBriefSheet.css';

/** R3x · บรีฟ หน้า 1 — brief menu (ภาพรวม) */
export default function HiBriefSheet() {
  return (
    <Screen id="HiBriefSheet" height={880} width={1280} background="none" className="paper">
      <div
        style={{
          position: 'absolute',
          left: '60px',
          right: '60px',
          top: '44px',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '18px' }}>
          <span style={{ fontSize: '58px', fontWeight: '400', letterSpacing: '-.03em' }}>the</span>
          <span style={{ font: '400 76px var(--font-script)', lineHeight: '.9' }}>Khon Kaen</span>
          <span style={{ fontSize: '58px', fontWeight: '400', letterSpacing: '-.03em' }}>
            brief menu
          </span>
        </div>
        <div
          className="mono"
          style={{
            fontSize: '11px',
            lineHeight: '1.7',
            textAlign: 'right',
            color: 'var(--muted-2)',
          }}
        >
          EP.2 · รีวิวคาเฟ่
          <br />
          TikTok · Reels · ~40 วิ
          <br />
          เป้า: ยอดฟอล · ถ่าย 24 ต.ค.
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: '60px',
          right: '60px',
          top: '170px',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <div className="col">
          <div className="pr">
            <span className="clip" style={{ top: '-15px' }} />
            <div className="im" style={{ background: 'var(--olive)' }}>
              <span className="cap">[frame จากคลิปอ้างอิง 0:03]</span>
            </div>
          </div>
          <div className="tag">#hook</div>
          <div className="txt2">
            "ทายสิ ร้านนี้เมนูละเท่าไหร่?"
            <br />
            พูดหน้ากล้อง ยิงคำถามใน 2 วิแรก ห้ามมีอินโทรยาว
          </div>
        </div>
        <div className="col">
          <div className="pr">
            <span className="clip" style={{ top: '-15px' }} />
            <div className="im" style={{ background: 'var(--tan)' }}>
              <span
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '10px',
                  display: 'flex',
                  gap: '4px',
                }}
              >
                <i
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '11px',
                    background: 'var(--sand)',
                    border: '2px solid #fff',
                  }}
                />
                <i
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '11px',
                    background: 'var(--olive)',
                    border: '2px solid #fff',
                  }}
                />
                <i
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '11px',
                    background: '#8C7B66',
                    border: '2px solid #fff',
                  }}
                />
              </span>
              <span className="cap" style={{ color: 'rgba(27,27,24,.6)' }}>
                [ภาพ mood แสงบ่าย 3]
              </span>
            </div>
          </div>
          <div className="tag">#mood</div>
          <div className="txt2">อบอุ่น แสงธรรมชาติจากกระจก โทนครีม-เขียวมะกอก ไม่ใส่ฟิลเตอร์จัด</div>
        </div>
        <div className="col">
          <div className="pr">
            <span className="clip" style={{ top: '-15px' }} />
            <div className="im" style={{ background: 'var(--sand)' }}>
              <span className="cap" style={{ color: 'rgba(27,27,24,.6)' }}>
                [แคปป้ายร้าน]
              </span>
            </div>
          </div>
          <div className="tag">#must</div>
          <div className="txt2">
            ☐ ขออนุญาตร้านก่อนถ่าย
            <br />☐ ป้ายร้านชัด ๆ<br />☐ ราคาเมนู (ไม่เกิน 100)
            <br />☐ ป้าย + ราคาตาม KIT
          </div>
        </div>
        <div className="col">
          <div className="pr">
            <span className="clip" style={{ top: '-15px' }} />
            <div className="im" style={{ background: 'var(--ink)' }}>
              <span className="cap">KIT · เพลงประจำช่อง</span>
            </div>
          </div>
          <div className="tag">#sound</div>
          <div className="txt2">เปิดด้วยเพลงประจำช่อง แล้วต่อ [ชื่อเพลง] จากคลิปอ้างอิง ตัดตามจังหวะ</div>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: '60px',
          right: '60px',
          top: '608px',
          display: 'flex',
          gap: '28px',
        }}
      >
        <div style={{ flex: '2.3', minWidth: '0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontSize: '21px', fontWeight: '500' }}>#shotlist</span>
            <span className="mono" style={{ fontSize: '11px', color: 'var(--muted)' }}>
              สรุป · รายละเอียดเต็มหน้า 2 ›
            </span>
          </div>
          <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
            <div className="fr">
              <div className="im2" style={{ background: 'var(--ink)' }}>
                <span className="no2">01</span>
              </div>
              <b>Intro ประจำช่อง</b>
              <span>0–2 วิ</span>
            </div>
            <div className="fr">
              <div className="im2" style={{ background: 'var(--olive)' }}>
                <span className="no2">02</span>
              </div>
              <b>ฮุก: ให้ทายราคา</b>
              <span>2–5 วิ</span>
            </div>
            <div className="fr">
              <div className="im2" style={{ background: 'var(--sage)' }}>
                <span className="no2">03</span>
              </div>
              <b>ป้ายร้าน + ทางเข้า</b>
              <span>5–10 วิ</span>
            </div>
            <div className="fr">
              <div className="im2" style={{ background: 'var(--sand)' }}>
                <span className="no2">04</span>
              </div>
              <b>เมนูขึ้นชื่อ close-up</b>
              <span>10–14 วิ · ≤4 วิ</span>
            </div>
            <div className="fr">
              <div
                className="im2"
                style={{ background: 'var(--paper)', border: '1.5px dashed var(--stone-2)' }}
              >
                <span className="no2">05</span>
              </div>
              <b>มุมกระจก แสงบ่าย 3</b>
              <span>ต้องถ่ายเพิ่ม</span>
            </div>
            <div className="fr">
              <div className="im2" style={{ background: 'var(--ink)' }}>
                <span className="no2">06</span>
              </div>
              <b>Outro + CTA</b>
              <span>36–40 วิ</span>
            </div>
          </div>
        </div>
        <div style={{ flex: '1', minWidth: '0' }}>
          <span style={{ fontSize: '21px', fontWeight: '500' }}>#caption</span>
          <div
            style={{
              marginTop: '12px',
              padding: '14px',
              border: '1px solid var(--border)',
              background: '#fff',
              fontSize: '13px',
              lineHeight: '1.6',
              minHeight: '150px',
            }}
          >
            [แคปชันคลิปนี้]
            <br />
            <br />
            [CTA ประจำ]
            <br />
            <span className="mono" style={{ fontSize: '12px', color: 'var(--muted-2)' }}>
              #[แท็ก1] #[แท็ก2] #[แท็ก3]
            </span>
          </div>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: '0',
          right: '0',
          bottom: '26px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '14px',
        }}
      >
        <span
          style={{
            height: '34px',
            padding: '0 22px',
            border: '1.2px solid var(--ink)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            font: '500 15px var(--font-sans)',
          }}
        >
          @[ชื่อช่อง]
        </span>{' '}
        <span className="mono" style={{ fontSize: '10px', color: 'var(--faint-2)' }}>
          made in Attract · v1 · 18 ต.ค. · 1 / 2
        </span>
      </div>
    </Screen>
  );
}
