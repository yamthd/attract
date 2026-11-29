import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import onbB10Image from '../assets/onboarding-b/OnbB10.png';
import './OnbB10.css';

/** B10 · รู้จักตัวเอง 1/3 · จังหวะ */
export default function OnbB10() {
  return (
    <Screen id="OnbB10" height={844} background="paper">
      <img
        src={onbB10Image}
        alt="รู้จักตัวเอง 1/3 — จังหวะการทำงาน (จาก Figma)"
        style={{ display: 'block', width: '390px', height: '844px' }}
      />{' '}
      <Link
        to={screenPath('OnbB11')}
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
