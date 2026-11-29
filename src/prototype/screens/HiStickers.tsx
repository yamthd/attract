import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './HiStickers.css';

/** H5 · โหมดแปะสติกเกอร์ (หลายชิ้น / กลุ่ม) */
export default function HiStickers() {
  return (
    <Screen id="HiStickers" height={844}>
      <div className="hd">
        <IconButton label="กลับ" to={screenPath('CollectBoard')}>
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
        <div className="ht" style={{ textAlign: 'center' }}>
          <b>EP.2 คาเฟ่ขอนแก่น</b>
          <span>โหมดแปะสติกเกอร์</span>
        </div>
        <Link
          to={screenPath('CollectBoard')}
          className="mini bd"
          style={{ height: '44px', borderRadius: '22px', padding: '0 16px', fontSize: '14px' }}
        >
          เสร็จ
        </Link>
      </div>
      <div
        style={{
          margin: '0 16px',
          height: '44px',
          borderRadius: '22px',
          background: '#fff',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '0 12px',
          boxShadow: '0 4px 14px rgba(30,30,20,.06)',
        }}
      >
        <span className="sm mut">รวมเข้าบรีฟ</span>
        <span className="tg hook">HOOK 1</span>
        <span className="tg must">MUST 3</span>
        <span className="tg hl">HIGH 2</span>
        <span
          className="tg txt"
          style={{ border: '1px dashed var(--stone-2)', background: '#fff' }}
        >
          ไม่มีแท็ก 1
        </span>
      </div>
      <div style={{ position: 'absolute', left: '0', right: '0', top: '140px', height: '470px' }}>
        <div
          style={{
            position: 'absolute',
            left: '14px',
            top: '16px',
            width: '226px',
            height: '228px',
            borderRadius: '22px',
            border: '2px dashed #A9BCF5',
            background: 'rgba(220,229,255,.35)',
          }}
        >
          <span
            className="tg must"
            style={{ position: 'absolute', left: '14px', top: '-12px', height: '24px' }}
          >
            MUST HAVE · กลุ่ม
          </span>
        </div>
        <div
          className="it"
          style={{ left: '28px', top: '36px', width: '100px', transform: 'rotate(-3deg)' }}
        >
          <div className="m" style={{ height: '118px', background: 'var(--sage)' }} />
          <div style={{ fontSize: '11px', padding: '4px 2px 0' }}>ป้ายร้าน</div>
        </div>
        <div
          className="it"
          style={{ left: '134px', top: '44px', width: '96px', transform: 'rotate(3deg)' }}
        >
          <div className="m" style={{ height: '84px', background: 'var(--sand)' }} />
          <div style={{ fontSize: '11px', padding: '4px 2px 0' }}>เมนูขึ้นชื่อ</div>
        </div>
        <div
          className="it"
          style={{
            left: '136px',
            top: '156px',
            width: '94px',
            padding: '9px',
            fontSize: '11px',
            fontWeight: '600',
            lineHeight: '1.35',
            transform: 'rotate(-2deg)',
          }}
        >
          "ราคาไม่เกิน 100"
        </div>
        <div
          className="it"
          style={{ left: '252px', top: '18px', width: '124px', transform: 'rotate(3deg)' }}
        >
          <div className="m" style={{ height: '160px', background: 'var(--olive)' }} />
          <div style={{ fontSize: '11px', padding: '4px 2px 0' }}>ฮุก: ลองทายราคา</div>
          <span
            className="tg hook"
            style={{ right: '-8px', top: '-10px', transform: 'rotate(8deg)' }}
          >
            HOOK
          </span>
        </div>
        <div
          className="it"
          style={{
            left: '24px',
            top: '270px',
            width: '150px',
            padding: '10px',
            fontSize: '12px',
            lineHeight: '1.4',
            transform: 'rotate(-1.5deg)',
          }}
        >
          ถ่ายตอนบ่าย 3 แสงเข้ากระจก
          <span
            className="mono"
            style={{ display: 'block', fontSize: '9px', color: 'var(--faint)', marginTop: '4px' }}
          >
            ไม่มีแท็ก
          </span>
        </div>
        <div className="it" style={{ left: '196px', top: '236px', width: '176px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '3px',
            }}
          >
            <span className="m" style={{ height: '60px', background: 'var(--tan)' }} />
            <span className="m" style={{ height: '60px', background: '#A9B87A' }} />
            <span className="m" style={{ height: '60px', background: '#D7E2B0' }} />
          </div>
          <div style={{ fontSize: '11px', padding: '4px 2px 0' }}>เฟรมบรรยากาศ</div>
          <span
            style={{
              position: 'absolute',
              inset: '-5px',
              border: '2.5px solid var(--ink)',
              borderRadius: '19px',
            }}
          />
        </div>
        <span
          className="tg hl"
          style={{
            position: 'absolute',
            left: '292px',
            top: '312px',
            height: '28px',
            transform: 'rotate(-10deg) scale(1.15)',
            boxShadow: '0 10px 20px rgba(0,0,0,.22)',
          }}
        >
          HIGHLIGHT
        </span>{' '}
        <span
          className="sm"
          style={{
            position: 'absolute',
            left: '196px',
            top: '360px',
            background: 'var(--ink)',
            color: '#fff',
            padding: '6px 10px',
            borderRadius: '10px',
          }}
        >
          ปล่อยบนการ์ด = แท็กชิ้นนั้น
        </span>
      </div>
      <section
        className="sheet"
        style={{ top: '620px', boxShadow: '0 -10px 30px rgba(30,30,20,.08)' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <b style={{ fontSize: '15px' }}>ลากสติกเกอร์ไปแปะ</b>
          <span className="sm mut">ปล่อยที่ว่าง = สร้างกลุ่ม</span>
        </div>
        <div style={{ display: 'flex', gap: '6px', marginTop: '10px' }}>
          <button className="big hook">HOOK</button>
          <button
            className="big hl"
            style={{ opacity: '.45', border: '1.5px dashed var(--highlight-ink)' }}
          >
            HIGHLIGHT
          </button>
          <button className="big must">MUST</button>
          <button className="big txt" style={{ fontFamily: 'var(--font-sans)' }}>
            มุมกล้อง
          </button>
        </div>
        <Link to={screenPath('HiPresetPick')} className="btn bl" style={{ marginTop: '12px' }}>
          ทำบรีฟจาก EP นี้
        </Link>
      </section>
    </Screen>
  );
}
