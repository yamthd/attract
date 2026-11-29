import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import onbB05Image from '../assets/onboarding-b/OnbB05.png';
import './OnbB05.css';

/** B05 · สมัคร 4/4 · ยืนยันสำเร็จ */
export default function OnbB05() {
  return (
    <Screen id="OnbB05" height={844} background="paper">
      <img
        src={onbB05Image}
        alt="สมัครใช้งาน 4/4 — ยืนยันสำเร็จ (จาก Figma)"
        style={{ display: 'block', width: '390px', height: '844px' }}
      />{' '}
      <Link
        to={screenPath('OnbB06')}
        aria-label="ไปต่อ"
        style={{
          position: 'absolute',
          left: '24px',
          top: '760px',
          width: '342px',
          height: '52px',
          borderRadius: '26px',
        }}
      ></Link>
    </Screen>
  );
}
