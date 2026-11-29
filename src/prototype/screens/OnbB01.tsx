import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import onbB01Image from '../assets/onboarding-b/OnbB01.png';
import './OnbB01.css';

/** B01 · เข้าสู่ระบบ */
export default function OnbB01() {
  return (
    <Screen id="OnbB01" height={844} background="paper">
      <img
        src={onbB01Image}
        alt="เข้าสู่ระบบ (จาก Figma)"
        style={{ display: 'block', width: '390px', height: '844px' }}
      />{' '}
      <Link
        to={screenPath('OnbB02')}
        aria-label="สมัครใช้งานฟรี"
        style={{
          position: 'absolute',
          left: '180px',
          top: '788px',
          width: '110px',
          height: '40px',
          borderRadius: '26px',
        }}
      ></Link>
    </Screen>
  );
}
