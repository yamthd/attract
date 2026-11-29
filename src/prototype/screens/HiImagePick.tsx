import { Link } from 'react-router-dom';
import { IconButton } from '../components/IconButton';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import './HiImagePick.css';

/** M1 · เลือกรูป */
export default function HiImagePick() {
  return (
    <Screen id="HiImagePick" height={844}>
      <div className="hd">
        <IconButton label="กลับ" to={screenPath('IdeaSave')}>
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
          <b>เลือกรูป</b>
          <span>จาก "เพิ่มไอเดีย" · ลง EP.2 คาเฟ่ขอนแก่น</span>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '6px', padding: '0 16px 12px', overflow: 'hidden' }}>
        <button className="chip on">ทั้งหมด</button>
        <button className="chip">แคปจอ</button>
        <button className="chip">รายการโปรด</button>
        <button className="chip">อัลบั้ม</button>
      </div>
      <div className="gr">
        <span className="on" style={{ background: 'var(--tan)' }}>
          <i className="n" style={{ fontStyle: 'normal' }}>
            1
          </i>
          <i className="sc" style={{ fontStyle: 'normal' }}>
            แคป IG
          </i>
        </span>{' '}
        <span style={{ background: 'var(--moss)' }}>
          <i className="e" />
        </span>{' '}
        <span className="on" style={{ background: 'var(--sand)' }}>
          <i className="n" style={{ fontStyle: 'normal' }}>
            2
          </i>
        </span>{' '}
        <span style={{ background: 'var(--sage)' }}>
          <i className="e" />
          <i className="sc" style={{ fontStyle: 'normal' }}>
            แคป TikTok
          </i>
        </span>{' '}
        <span className="on" style={{ background: 'var(--olive)' }}>
          <i className="n" style={{ fontStyle: 'normal' }}>
            3
          </i>
        </span>{' '}
        <span style={{ background: '#E2C9B6' }}>
          <i className="e" />
        </span>{' '}
        <span style={{ background: '#D7E2B0' }}>
          <i className="e" />
        </span>{' '}
        <span style={{ background: '#A9B87A' }}>
          <i className="e" />
        </span>{' '}
        <span className="on" style={{ background: 'var(--sand)' }}>
          <i className="n" style={{ fontStyle: 'normal' }}>
            4
          </i>
          <i className="sc" style={{ fontStyle: 'normal' }}>
            แคปเว็บ
          </i>
        </span>{' '}
        <span style={{ background: 'var(--tan)' }}>
          <i className="e" />
        </span>{' '}
        <span style={{ background: 'var(--sage)' }}>
          <i className="e" />
        </span>{' '}
        <span style={{ background: 'var(--moss)' }}>
          <i className="e" />
        </span>{' '}
        <span style={{ background: 'var(--olive)' }}>
          <i className="e" />
        </span>{' '}
        <span style={{ background: '#E2C9B6' }}>
          <i className="e" />
        </span>{' '}
        <span style={{ background: '#D7E2B0' }}>
          <i className="e" />
        </span>
      </div>
      <div
        style={{
          position: 'absolute',
          left: '16px',
          right: '16px',
          bottom: '24px',
          height: '72px',
          borderRadius: '36px',
          background: '#fff',
          boxShadow: '0 10px 30px rgba(30,30,20,.14)',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          padding: '0 8px 0 14px',
        }}
      >
        <span
          style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--tan)' }}
        />
        <span
          style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--sand)' }}
        />
        <span
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'var(--olive)',
          }}
        />
        <span
          style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--sand)' }}
        />{' '}
        <span style={{ flex: '1' }} />{' '}
        <Link
          to={screenPath('HiImageSetup')}
          className="btn bd"
          style={{ height: '56px', borderRadius: '28px' }}
        >
          ถัดไป (4)
        </Link>
      </div>
    </Screen>
  );
}
