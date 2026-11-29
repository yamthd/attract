import { domainOf, sourceBadge } from '../../lib/url';

/** Domain chip with a coloured letter badge; opens the original post. */
export function SourceChip({ url, label, className }: { url: string; label?: string; className?: string }) {
  const badge = sourceBadge(url);
  return (
    <a
      className={['src-chip', className].filter(Boolean).join(' ')}
      href={url}
      target="_blank"
      rel="noreferrer"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      aria-label={`เปิดต้นทาง ${domainOf(url)}`}
    >
      <span className="src-chip__fav" style={{ background: badge.color }} aria-hidden="true">
        {badge.letter}
      </span>
      {label ?? domainOf(url)}
    </a>
  );
}
