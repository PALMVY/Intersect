import type { Philosopher } from "@/lib/content/schema";
import type { ThinkerSignal } from "@/lib/progress/repository";
import { GlossaryText } from "./GlossaryText";

type Props = {
  thinkers: Philosopher[];
  signals: Record<string, ThinkerSignal>;
  onToggleFavorite: (thinkerId: string, favorite: boolean) => void;
  disabled?: boolean;
};

// O progresso fica só no Roteiro de estudo; aqui o único sinal é o favorito (alimenta o mapa de afinidades).
export function ThinkerList({ thinkers, signals, onToggleFavorite, disabled = false }: Props) {
  return (
    <ul className="thinkers">
      {thinkers.map((thinker) => {
        const favorite = signals[thinker.slug]?.favorite ?? false;
        return (
          <li key={thinker.slug} className="thinker">
            <h3>{thinker.name}</h3>
            <p className="thinker-meta">
              {thinker.era} · <GlossaryText text={thinker.core_concept} />
            </p>
            <p>
              <GlossaryText text={thinker.summary} />
            </p>
            <div className="thinker-actions">
              <button
                type="button"
                aria-pressed={favorite}
                aria-label={`Favoritar ${thinker.name}`}
                disabled={disabled}
                onClick={() => onToggleFavorite(thinker.slug, !favorite)}
              >
                {favorite ? "★ Favorito" : "☆ Favoritar"}
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
