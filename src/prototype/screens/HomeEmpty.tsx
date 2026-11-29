import { Link } from 'react-router-dom';
import { PlaceholderLink } from '../components/PlaceholderLink';
import { Screen } from '../components/Screen';
import { TabBar } from '../components/TabBar';
import { screenPath } from './paths';
import './HomeEmpty.css';

/** P0 · Home ยังไม่เชื่อมแอค */
export default function HomeEmpty() {
  return (
    <Screen id="HomeEmpty" height={844}>
      <header
        style={{ padding: '20px 16px 8px', display: 'flex', alignItems: 'center', gap: '12px' }}
      >
        <span
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '22px',
            background: 'var(--stone)',
            border: '3px solid #fff',
          }}
        />
        <div>
          <div style={{ fontSize: '13px', color: 'var(--muted)' }}>ยินดีต้อนรับ [ชื่อ]</div>
          <div style={{ fontSize: '20px', fontWeight: '700', lineHeight: '1.2' }}>
            มาดูช่องของคุณกัน
          </div>
        </div>
      </header>
      <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <section className="card" style={{ background: 'var(--lime)', padding: '20px' }}>
          <span className="lbl" style={{ color: 'var(--lime-ink)' }}>
            ออดิทแอคฟรี · ~1 นาที
          </span>
          <div style={{ fontSize: '22px', fontWeight: '700', lineHeight: '1.3', marginTop: '6px' }}>
            ช่องของคุณตอนนี้
            <br />
            แข็งแรงแค่ไหน?
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
            <Link
              to={screenPath('HiScan')}
              className="btn"
              style={{ background: 'var(--ink)', color: '#fff' }}
            >
              <span className="fav" style={{ background: '#C13584' }}>
                I
              </span>
              เชื่อม Instagram
            </Link>{' '}
            <Link to={screenPath('HiScan')} className="btn" style={{ background: '#fff' }}>
              <span className="fav" style={{ background: '#111' }}>
                T
              </span>
              เชื่อม TikTok
            </Link>
          </div>
          <PlaceholderLink
            style={{ display: 'block', marginTop: '12px', fontSize: '13px', fontWeight: '600' }}
          >
            ยังไม่พร้อมเชื่อม? ออดิทจากชื่อแอคสาธารณะ ›
          </PlaceholderLink>
          <div style={{ fontSize: '11px', color: 'var(--lime-ink)', marginTop: '6px' }}>
            ต้องเป็นแอค Creator / Business ถึงจะดึงตัวเลขรายโพสต์ได้ · ไม่โพสต์อะไรแทนคุณ
          </div>
        </section>
        <section className="card">
          <span className="lbl">ออดิทแล้วจะได้</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
            <div className="li">
              <span className="n">1</span>
              <span>
                <b>คะแนน 5 ด้าน</b>
                {' ความสม่ำเสมอ · ฮุก · โปรไฟล์ · ภาพรวมฟีด · engagement'}
              </span>
            </div>
            <div className="li">
              <span className="n">2</span>
              <span>
                <b>วัน-เวลาที่คนดูคุณเยอะ</b>
                {' ใส่ปฏิทินให้เลย'}
              </span>
            </div>
            <div className="li">
              <span className="n">3</span>
              <span>
                <b>3 อย่างที่ควรทำก่อน</b>
                {' กดแล้วพาไปทำทันที'}
              </span>
            </div>
          </div>
        </section>
        <Link
          to={screenPath('CollectBoard')}
          className="card"
          style={{ display: 'flex', gap: '12px', alignItems: 'center', textDecoration: 'none' }}
        >
          <span
            className="ic"
            style={{
              background: 'var(--lime-wash)',
              width: '44px',
              height: '44px',
              borderRadius: '22px',
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B1B18"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 21V4M5 4h11l-2 4 2 4H5" />
            </svg>
          </span>
          <div style={{ flex: '1' }}>
            <div className="lbl">มิชชันแรก</div>
            <div style={{ fontSize: '14px', fontWeight: '600' }}>เก็บ 3 ไอเดียลงถัง</div>
          </div>
          <span style={{ font: '600 12px var(--font-mono)' }}>0/3</span>
        </Link>
        <div
          className="card"
          style={{
            display: 'flex',
            gap: '12px',
            alignItems: 'center',
            background: '#F6F6F3',
            boxShadow: 'none',
            border: '1.5px dashed var(--stone)',
          }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#6A6A64"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
          <div style={{ fontSize: '12px', color: 'var(--muted-2)', lineHeight: '1.4' }}>
            <b style={{ color: 'var(--ink)' }}>Insight สัปดาห์นี้</b>
            <br />
            จะขึ้นเมื่อเชื่อมแอค + มีโพสต์อย่างน้อย 1 ชิ้น
          </div>
        </div>
      </div>
      <TabBar active="home" homeScreen="HomeEmpty" insightLocked />
    </Screen>
  );
}
