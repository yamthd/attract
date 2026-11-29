import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import onbB11Image from '../assets/onboarding-b/OnbB11.png';
import './OnbB11.css';

/** B11 · รู้จักตัวเอง 2/3 · ปณิธาน */
export default function OnbB11() {
  return (
    <Screen id="OnbB11" height={844} background="paper">
      <img
        src={onbB11Image}
        alt="รู้จักตัวเอง 2/3 — ปณิธาน (จาก Figma)"
        style={{ display: 'block', width: '390px', height: '844px' }}
      />{' '}
      <Link
        to={screenPath('OnbB12')}
        aria-label="ถัดไป"
        style={{
          position: 'absolute',
          left: '20px',
          top: '783px',
          width: '350px',
          height: '45px',
          borderRadius: '26px',
        }}
      ></Link>
    </Screen>
  );
}
