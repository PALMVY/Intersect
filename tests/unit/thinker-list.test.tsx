import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ThinkerList } from "@/components/ThinkerList";

const thinkers = [
  { slug: "tales", name: "Tales", era: "séc. VI a.C.", core_concept: "Arkhé", summary: "A água.", connections: [] },
];

describe("ThinkerList", () => {
  it("não tem mais caixa de leitura: o progresso fica só no roteiro", () => {
    render(<ThinkerList thinkers={thinkers} signals={{}} onToggleFavorite={() => {}} />);
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
  });

  it("favoritar alterna o valor e mostra o estado", async () => {
    const onToggleFavorite = vi.fn();
    const user = userEvent.setup();
    const { rerender } = render(
      <ThinkerList thinkers={thinkers} signals={{}} onToggleFavorite={onToggleFavorite} />,
    );

    const button = screen.getByRole("button", { name: "Favoritar Tales" });
    expect(button).toHaveAttribute("aria-pressed", "false");
    await user.click(button);
    expect(onToggleFavorite).toHaveBeenCalledWith("tales", true);

    rerender(
      <ThinkerList
        thinkers={thinkers}
        signals={{ tales: { read: true, favorite: true, quizPassed: false } }}
        onToggleFavorite={onToggleFavorite}
      />,
    );
    expect(screen.getByRole("button", { name: "Favoritar Tales" })).toHaveAttribute("aria-pressed", "true");
  });
});
