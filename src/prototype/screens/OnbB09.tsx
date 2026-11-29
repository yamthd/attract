import { Link } from 'react-router-dom';
import { Screen } from '../components/Screen';
import { screenPath } from './paths';
import onbB09Image from '../assets/onboarding-b/OnbB09.png';
import './OnbB09.css';

/** B09 · แนะนำแอป 4/4 · ลงต่อเนื่อง */
export default function OnbB09() {
  return (
    <Screen id="OnbB09" height={844} background="paper">
      <img
        src={onbB09Image}
        alt="แนะนำแอป 4/4 — ลงต่อเนื่อง (จาก Figma)"
        style={{ display: 'block', width: '390px', height: '844px' }}
      />{' '}
      <Link
        to={screenPath('OnbB10')}
        aria-label="เริ่มทำความรู้จักตัวเอง"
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
