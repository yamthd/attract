import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import onbB02Image from '../assets/onboarding-b/OnbB02.png';
import './OnbB02.css';

/** B02 · สมัคร 1/4 · กรอกข้อมูล */
export default function OnbB02() {
  return (
    <Screen id="OnbB02" height={844} background="paper">
      <img
        src={onbB02Image}
        alt="สมัครใช้งาน 1/4 — กรอกข้อมูล (จาก Figma)"
        style={{ display: 'block', width: '390px', height: '844px' }}
      />{' '}
      <Link
        to={screenPath('OnbB03')}
        aria-label="สร้างบัญชี"
        style={{
          position: 'absolute',
          left: '24px',
          top: '513px',
          width: '342px',
          height: '51px',
          borderRadius: '26px',
        }}
      ></Link>
    </Screen>
  );
}
