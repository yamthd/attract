import { EmptyState } from '../../ui/EmptyState';

/** Insight needs the IG / TikTok APIs, which aren't connected yet. */
export function InsightPage() {
  return (
    <>
      <header className="page-header">
        <h1 className="page-title">Insight</h1>
      </header>
      <div className="page">
        <EmptyState icon="insight" title="เร็ว ๆ นี้">
          เชื่อมบัญชี IG / TikTok แล้วดูว่าคลิปไหนคนดูจบ ฮุกแบบไหนได้ผล และควรทำอะไรต่อ
        </EmptyState>
      </div>
    </>
  );
}
