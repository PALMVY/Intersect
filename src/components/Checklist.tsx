import { GlossaryText } from "./GlossaryText";

export type ChecklistItem = {
  id: string;
  text: string;
  detail?: string;
  description?: string;
};

type Props = {
  items: ChecklistItem[];
  done: string[];
  onToggle: (itemId: string, done: boolean) => void;
  disabled?: boolean;
};

// A descrição fica fora do <label> para que as dicas do glossário não marquem a caixa ao serem tocadas.
export function Checklist({ items, done, onToggle, disabled = false }: Props) {
  return (
    <ul className="checklist">
      {items.map((item) => (
        <li key={item.id} className={done.includes(item.id) ? "is-done" : undefined}>
          <label>
            <input
              type="checkbox"
              checked={done.includes(item.id)}
              disabled={disabled}
              onChange={(event) => onToggle(item.id, event.target.checked)}
            />
            <span>
              <strong>{item.text}</strong>
              {item.detail && <small> {item.detail}</small>}
            </span>
          </label>
          {item.description && (
            <p className="checklist-description">
              <GlossaryText text={item.description} />
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
