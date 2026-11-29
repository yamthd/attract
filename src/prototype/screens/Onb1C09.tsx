import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './Onb1C09.css';

/** 09 · ขอเปิดแจ้งเตือน */
export default function Onb1C09() {
  return (
    <Screen id="Onb1C09" height={844}>
      <div style={{ position: 'relative', height: '360px' }}>
        <div
          style={{
            position: 'absolute',
            left: '32px',
            right: '32px',
            top: '150px',
            background: '#fff',
            borderRadius: '20px',
            padding: '12px 14px',
            display: 'flex',
            gap: '10px',
            alignItems: 'center',
            boxShadow: '0 12px 28px rgba(30,30,20,.12)',
            transform: 'rotate(2deg)',
            opacity: '0.6',
          }}
        >
          <span
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'var(--ink)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 24px rgba(30,30,20,.18)',
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="#DDF35B" aria-hidden="true">
              <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
            </svg>
          </span>
          <span style={{ flex: '1', lineHeight: '1.35', minWidth: '0' }}>
            <span className="mono mut" style={{ fontSize: '10px' }}>
              ATTRACT · ตอนนี้
            </span>
            <br />
            <b style={{ fontSize: '13px' }}>พรุ่งนี้มีถ่าย 14:00</b>
            <br />
            <span className="mut" style={{ fontSize: '12px' }}>
              คาเฟ่ขอนแก่น · เปิดบรีฟเตรียมไว้
            </span>
          </span>
        </div>
        <div
          style={{
            position: 'absolute',
            left: '32px',
            right: '32px',
            top: '80px',
            background: '#fff',
            borderRadius: '20px',
            padding: '12px 14px',
            display: 'flex',
            gap: '10px',
            alignItems: 'center',
            boxShadow: '0 12px 28px rgba(30,30,20,.12)',
            transform: 'rotate(-2deg)',
            opacity: '1',
          }}
        >
          <span
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'var(--ink)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 24px rgba(30,30,20,.18)',
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="#DDF35B" aria-hidden="true">
              <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
            </svg>
          </span>
          <span style={{ flex: '1', lineHeight: '1.35', minWidth: '0' }}>
            <span className="mono mut" style={{ fontSize: '10px' }}>
              ATTRACT · ตอนนี้
            </span>
            <br />
            <b style={{ fontSize: '13px' }}>ถึงช่วงปังแล้ว ลงเลยไหม?</b>
            <br />
            <span className="mut" style={{ fontSize: '12px' }}>
              คาเฟ่ลับหลังมอ · 19:00 · TikTok + IG
            </span>
          </span>
        </div>
      </div>
      <div style={{ padding: '0 28px', textAlign: 'center' }}>
        <h1 className="h1">ไม่พลาดวันโพสต์</h1>
        <p className="sub">เตือนก่อนถึงเวลาถ่าย ตัด และโพสต์ ตามจังหวะที่คุณเลือก — ไม่สแปม ปรับได้ในตั้งค่า</p>
      </div>
      <div className="foot">
        <Link to={screenPath('Onb1C10')} className="btn bl">
          เปิดการแจ้งเตือน
        </Link>{' '}
        <Link to={screenPath('Onb1C10')} className="txl">
          ไว้ทีหลัง
        </Link>
      </div>
    </Screen>
  );
}
