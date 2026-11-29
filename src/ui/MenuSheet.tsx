import { Icon, type IconName } from './Icon';
import { Sheet } from './Sheet';

export interface MenuItem {
  label: string;
  icon: IconName;
  danger?: boolean;
  onSelect: () => void;
}

/** "…" menu as a bottom sheet of actions. */
export function MenuSheet({
  open,
  title,
  items,
  onClose,
}: {
  open: boolean;
  title: string;
  items: MenuItem[];
  onClose: () => void;
}) {
  return (
    <Sheet open={open} onClose={onClose} title={title}>
      <div className="menu">
        {items.map((item) => (
          <button
            key={item.label}
            type="button"
            className={`menu__item ${item.danger ? 'menu__item--danger' : ''}`}
            onClick={() => {
              onClose();
              item.onSelect();
            }}
          >
            <Icon name={item.icon} />
            {item.label}
          </button>
        ))}
      </div>
    </Sheet>
  );
}
