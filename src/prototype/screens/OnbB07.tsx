import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import onbB07Image from '../assets/onboarding-b/OnbB07.png';
import './OnbB07.css';

/** B07 · แนะนำแอป 2/4 · ทำบรีฟ */
export default function OnbB07() {
  return (
    <Screen id="OnbB07" height={844} background="paper">
      <img
        src={onbB07Image}
        alt="แนะนำแอป 2/4 — ทำบรีฟ (จาก Figma)"
        style={{ display: 'block', width: '390px', height: '844px' }}
      />{' '}
      <Link
        to={screenPath('OnbB08')}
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
