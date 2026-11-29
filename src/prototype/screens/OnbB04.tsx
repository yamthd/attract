import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import onbB04Image from '../assets/onboarding-b/OnbB04.png';
import './OnbB04.css';

/** B04 · สมัคร 3/4 · อีเมลยืนยัน (จำลอง) */
export default function OnbB04() {
  return (
    <Screen id="OnbB04" height={844} background="paper">
      <img
        src={onbB04Image}
        alt="สมัครใช้งาน 3/4 — อีเมลยืนยัน (จำลอง) (จาก Figma)"
        style={{ display: 'block', width: '390px', height: '844px' }}
      />{' '}
      <Link
        to={screenPath('OnbB05')}
        aria-label="ยืนยันอีเมลของฉัน"
        style={{
          position: 'absolute',
          left: '24px',
          top: '422px',
          width: '342px',
          height: '50px',
          borderRadius: '26px',
        }}
      ></Link>
    </Screen>
  );
}
