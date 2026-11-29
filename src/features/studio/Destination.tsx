import { useStore } from '../../store/store';
import type { DestinationValue } from './destinationValue';

interface DestinationSelectProps {
  id?: string;
  value: DestinationValue;
  onChange: (value: DestinationValue) => void;
  className?: string;
  ariaLabel?: string;
}

/** Select of every place an idea can live: unfiled, a project, or one of its EP boards. */
export function DestinationSelect({
  id,
  value,
  onChange,
  className = 'input',
  ariaLabel,
}: DestinationSelectProps) {
  const projects = useStore((s) => s.projects);
  const boards = useStore((s) => s.boards);
  return (
    <select
      id={id}
      className={className}
      aria-label={ariaLabel}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="">ไอเดียรวม (ยังไม่ลงโปรเจกต์)</option>
      {projects.map((p) => (
        <optgroup key={p.id} label={p.name}>
          <option value={`p:${p.id}`}>{p.kind === 'series' ? `${p.name} · ยังไม่ลงบอร์ด` : p.name}</option>
          {boards
            .filter((b) => b.projectId === p.id)
            .map((b) => (
              <option key={b.id} value={`b:${b.id}`}>
                {p.name} › {b.name}
              </option>
            ))}
        </optgroup>
      ))}
    </select>
  );
}
