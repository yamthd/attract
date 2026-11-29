import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import onbB03Image from '../assets/onboarding-b/OnbB03.png';
import './OnbB03.css';

/** B03 · สมัคร 2/4 · รอยืนยันอีเมล */
export default function OnbB03() {
  return (
    <Screen id="OnbB03" height={844} background="paper">
      <img
        src={onbB03Image}
        alt="สมัครใช้งาน 2/4 — รอยืนยันอีเมล (จาก Figma)"
        style={{ display: 'block', width: '390px', height: '844px' }}
      />{' '}
      <Link
        to={screenPath('OnbB04')}
        aria-label="เปิดแอปอีเมล"
        style={{
          position: 'absolute',
          left: '30px',
          top: '513px',
          width: '330px',
          height: '52px',
          borderRadius: '26px',
        }}
      ></Link>
    </Screen>
  );
}
