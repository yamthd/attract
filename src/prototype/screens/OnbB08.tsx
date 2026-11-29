import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import onbB08Image from '../assets/onboarding-b/OnbB08.png';
import './OnbB08.css';

/** B08 · แนะนำแอป 3/4 · ตั้งเวลาโพสต์ */
export default function OnbB08() {
  return (
    <Screen id="OnbB08" height={844} background="paper">
      <img
        src={onbB08Image}
        alt="แนะนำแอป 3/4 — ตั้งเวลาโพสต์ (จาก Figma)"
        style={{ display: 'block', width: '390px', height: '844px' }}
      />{' '}
      <Link
        to={screenPath('OnbB09')}
        aria-label="ถัดไป"
        style={{
          position: 'absolute',
          left: '24px',
          top: '766px',
          width: '342px',
          height: '52px',
          borderRadius: '26px',
        }}
      ></Link>
    </Screen>
  );
}
