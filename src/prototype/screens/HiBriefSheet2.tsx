import { Screen } from '../components/Screen';
import './HiBriefSheet2.css';

/** R3x-2 · บรีฟ หน้า 2 — shot list ละเอียด (เคสช็อตเยอะ) */
export default function HiBriefSheet2() {
  return (
    <Screen id="HiBriefSheet2" height={880} width={1280} background="none" className="paper">
      <div
        style={{
          position: 'absolute',
          left: '60px',
          right: '60px',
          top: '40px',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px' }}>
          <span style={{ fontSize: '44px', fontWeight: '400', letterSpacing: '-.03em' }}>
            #shotlist
          </span>
          <span style={{ font: '400 52px var(--font-script)', lineHeight: '.9' }}>Khon Kaen</span>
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
          EP.2 · รีวิวคาเฟ่ · ถ่าย 24 ต.ค. 13:00–16:00
          <br />
          10 ช็อต · ~40 วิ · 1 ช็อตยังต้องถ่าย
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: '60px',
          right: '60px',
          top: '122px',
          display: 'flex',
          gap: '8px',
          fontSize: '11px',
          color: 'var(--muted-2)',
        }}
      >
        <span>ลำดับถ่ายแนะนำ (ตามสถานที่):</span>
        <b style={{ color: 'var(--ink)' }}>
          หน้าร้าน 03 › ในร้าน 04 06 08 › โต๊ะริมกระจก 02 05 09 › มุมกระจก 07 (รอแสง 15:00)
        </b>
      </div>
      <div style={{ position: 'absolute', left: '60px', right: '60px', top: '160px' }}>
        <table className="tb">
          <thead>
            <tr>
              <th style={{ width: '40px' }}>#</th>
              <th style={{ width: '64px' }}>ภาพ</th>
              <th style={{ width: '270px' }}>ช็อต / มุมกล้อง</th>
              <th>สิ่งที่เกิด / บทพูด</th>
              <th style={{ width: '80px' }}>เวลา</th>
              <th style={{ width: '130px' }}>ที่</th>
              <th style={{ width: '70px' }}>ถ่ายแล้ว</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="n">01</td>
              <td>
                <span className="f" style={{ background: 'var(--ink)' }} />
              </td>
              <td>
                <b>Intro ประจำช่อง</b>
                <span className="tg2" style={{ background: 'var(--ink)', color: '#fff' }}>
                  KIT
                </span>
              </td>
              <td>ใช้ฟุตจาก KIT ไม่ต้องถ่าย</td>
              <td className="t">0–2 วิ</td>
              <td>—</td>
              <td>
                <span className="mono" style={{ fontSize: '10px', color: 'var(--faint-2)' }}>
                  มีแล้ว
                </span>
              </td>
            </tr>
            <tr>
              <td className="n">02</td>
              <td>
                <span className="f" style={{ background: 'var(--olive)' }} />
              </td>
              <td>
                <b>MS หน้ากล้อง · ระดับตา</b>
                <span
                  className="tg2"
                  style={{ background: 'var(--hook-bg)', color: 'var(--hook-ink)' }}
                >
                  HOOK
                </span>
              </td>
              <td>"ทายสิ ร้านนี้เมนูละเท่าไหร่?" ชูแก้วขึ้นมา</td>
              <td className="t">2–5 วิ</td>
              <td>โต๊ะริมกระจก</td>
              <td>
                <span className="sq" />
              </td>
            </tr>
            <tr>
              <td className="n">03</td>
              <td>
                <span className="f" style={{ background: 'var(--sage)' }} />
              </td>
              <td>
                <b>WS ป้ายร้าน → เดินเข้า</b>
                <span
                  className="tg2"
                  style={{ background: 'var(--must-bg)', color: 'var(--must-ink)' }}
                >
                  MUST
                </span>
              </td>
              <td>แพนจากป้ายลงมาที่ประตู เดินเข้าร้าน</td>
              <td className="t">5–8 วิ</td>
              <td>หน้าร้าน</td>
              <td>
                <span className="sq" />
              </td>
            </tr>
            <tr>
              <td className="n">04</td>
              <td>
                <span className="f" style={{ background: '#A9B87A' }} />
              </td>
              <td>
                <b>POV เดินในร้าน</b>
              </td>
              <td>กิมบอล เดินผ่านเคาน์เตอร์ ช้า ๆ</td>
              <td className="t">8–10 วิ</td>
              <td>ในร้าน</td>
              <td>
                <span className="sq" />
              </td>
            </tr>
            <tr>
              <td className="n">05</td>
              <td>
                <span className="f" style={{ background: 'var(--sand)' }} />
              </td>
              <td>
                <b>CU เมนูขึ้นชื่อ · top-down</b>
                <span
                  className="tg2"
                  style={{ background: 'var(--must-bg)', color: 'var(--must-ink)' }}
                >
                  MUST
                </span>
              </td>
              <td>วางจาน → มือหยิบ ไม่เกิน 4 วิ</td>
              <td className="t">10–14 วิ</td>
              <td>โต๊ะริมกระจก</td>
              <td>
                <span className="sq" />
              </td>
            </tr>
            <tr>
              <td className="n">06</td>
              <td>
                <span className="f" style={{ background: 'var(--tan)' }} />
              </td>
              <td>
                <b>ECU ราคาบนเมนู</b>
                <span
                  className="tg2"
                  style={{ background: 'var(--must-bg)', color: 'var(--must-ink)' }}
                >
                  MUST
                </span>
              </td>
              <td>ซูมป้ายราคา + ใส่ text ราคา</td>
              <td className="t">14–17 วิ</td>
              <td>เคาน์เตอร์</td>
              <td>
                <span className="sq" />
              </td>
            </tr>
            <tr>
              <td className="n">07</td>
              <td>
                <span
                  className="f"
                  style={{ background: 'var(--paper)', border: '1.5px dashed var(--stone-2)' }}
                />
              </td>
              <td>
                <b>MS มุมกระจก แสงบ่าย 3</b>
                <span
                  className="tg2"
                  style={{ background: 'var(--highlight-bg)', color: 'var(--highlight-ink)' }}
                >
                  HIGHLIGHT
                </span>
              </td>
              <td>นั่งจิบ หันมองนอกหน้าต่าง</td>
              <td className="t">17–24 วิ</td>
              <td>มุมกระจก</td>
              <td>
                <span
                  className="mono"
                  style={{ fontSize: '10px', color: 'var(--lime-ink)', fontWeight: '600' }}
                >
                  ต้องถ่าย
                </span>
              </td>
            </tr>
            <tr>
              <td className="n">08</td>
              <td>
                <span className="f" style={{ background: 'var(--moss)' }} />
              </td>
              <td>
                <b>B-roll บรรยากาศ 3 ช็อต</b>
              </td>
              <td>คนในร้าน / ต้นไม้ / ไอน้ำกาแฟ</td>
              <td className="t">24–30 วิ</td>
              <td>ทั่วร้าน</td>
              <td>
                <span className="sq" />
              </td>
            </tr>
            <tr>
              <td className="n">09</td>
              <td>
                <span className="f" style={{ background: 'var(--olive)' }} />
              </td>
              <td>
                <b>MS หน้ากล้อง · เฉลย</b>
                <span
                  className="tg2"
                  style={{ background: 'var(--hook-bg)', color: 'var(--hook-ink)' }}
                >
                  HOOK
                </span>
              </td>
              <td>"แก้วละ 65 เท่านั้น!" + รีแอ็ก</td>
              <td className="t">30–36 วิ</td>
              <td>โต๊ะริมกระจก</td>
              <td>
                <span className="sq" />
              </td>
            </tr>
            <tr>
              <td className="n">10</td>
              <td>
                <span className="f" style={{ background: 'var(--ink)' }} />
              </td>
              <td>
                <b>Outro + CTA</b>
                <span className="tg2" style={{ background: 'var(--ink)', color: '#fff' }}>
                  KIT
                </span>
              </td>
              <td>ใช้ฟุต KIT + "กดติดตามไว้ ตอนหน้าไปร้านไหนดี?"</td>
              <td className="t">36–40 วิ</td>
              <td>—</td>
              <td>
                <span className="mono" style={{ fontSize: '10px', color: 'var(--faint-2)' }}>
                  มีแล้ว
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        style={{
          position: 'absolute',
          left: '0',
          right: '0',
          bottom: '26px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 60px',
        }}
      >
        <span className="mono" style={{ fontSize: '10px', color: 'var(--faint-2)' }}>
          made in Attract · v1 · 18 ต.ค.
        </span>{' '}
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
        <span className="mono" style={{ fontSize: '12px', fontWeight: '600' }}>
          2 / 2
        </span>
      </div>
    </Screen>
  );
}
