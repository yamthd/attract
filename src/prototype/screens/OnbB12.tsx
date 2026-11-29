import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import onbB12Image from '../assets/onboarding-b/OnbB12.png';
import './OnbB12.css';

/** B12 · รู้จักตัวเอง 3/3 · แนวทาง */
export default function OnbB12() {
  return (
    <Screen id="OnbB12" height={844} background="paper">
      <img
        src={onbB12Image}
        alt="รู้จักตัวเอง 3/3 — แนวทาง & ประสบการณ์ (จาก Figma)"
        style={{ display: 'block', width: '390px', height: '844px' }}
      />{' '}
      <Link
        to={screenPath('OnbB13')}
        aria-label="ดูผลลัพธ์"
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
