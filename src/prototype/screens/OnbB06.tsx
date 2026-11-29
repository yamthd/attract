import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import onbB06Image from '../assets/onboarding-b/OnbB06.png';
import './OnbB06.css';

/** B06 · แนะนำแอป 1/4 · เก็บไอเดีย */
export default function OnbB06() {
  return (
    <Screen id="OnbB06" height={844} background="paper">
      <img
        src={onbB06Image}
        alt="แนะนำแอป 1/4 — เก็บไอเดีย (จาก Figma)"
        style={{ display: 'block', width: '390px', height: '844px' }}
      />{' '}
      <Link
        to={screenPath('OnbB07')}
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
