import { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { allScreens } from '../screens/catalog';
import { screenPath } from '../screens/paths';
import { screenComponents } from '../screens/registry';
import './ScreenViewer.css';

/** Shows one screen at its design size, scaled down to fit narrow viewports. */
export function ScreenViewer() {
  const { id = '' } = useParams();
  const index = allScreens.findIndex((s) => s.id === id);
  const info = allScreens[index];
  const ScreenComponent = screenComponents[id];
  const stageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage || !info) return;
    const fit = () => setScale(Math.min(1, stage.clientWidth / info.width));
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [info]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!info || !ScreenComponent) return <Navigate to="/design" replace />;

  const prev = allScreens[index - 1];
  const next = allScreens[index + 1];

  return (
    <div className="viewer">
      <header className="viewer__bar">
        <Link className="viewer__home" to="/design" aria-label="หน้าจอทั้งหมด">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </Link>
        <div className="viewer__title">
          <span className="viewer__code">{info.code}</span>
          <span className="viewer__name">{info.name}</span>
        </div>
        <nav className="viewer__steps" aria-label="หน้าจอก่อนหน้าและถัดไป">
          {prev ? (
            <Link
              className="viewer__step"
              to={screenPath(prev.id)}
              aria-label={`ก่อนหน้า: ${prev.code}`}
            >
              ‹
            </Link>
          ) : (
            <span className="viewer__step viewer__step--off" aria-hidden="true">
              ‹
            </span>
          )}
          {next ? (
            <Link
              className="viewer__step"
              to={screenPath(next.id)}
              aria-label={`ถัดไป: ${next.code}`}
            >
              ›
            </Link>
          ) : (
            <span className="viewer__step viewer__step--off" aria-hidden="true">
              ›
            </span>
          )}
        </nav>
      </header>

      <div className="viewer__stage" ref={stageRef}>
        <div
          className="viewer__device"
          style={{ width: info.width * scale, height: info.height * scale }}
        >
          <div style={{ transform: `scale(${scale})`, transformOrigin: 'top left' }}>
            <Suspense fallback={<div style={{ width: info.width, height: info.height }} />}>
              <ScreenComponent />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
