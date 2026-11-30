import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { GlossaryText } from "@/components/GlossaryText";
import { GLOSSARY, splitByGlossary } from "@/lib/glossary/terms";

describe("splitByGlossary", () => {
  it("marca os termos com acento e sem diferenciar maiúsculas", () => {
    const segments = splitByGlossary("A Arkhé da physis segundo o Logos.");
    expect(segments.filter((segment) => segment.definition).map((segment) => segment.text)).toEqual([
      "Arkhé",
      "physis",
      "Logos",
    ]);
    expect(segments.map((segment) => segment.text).join("")).toBe("A Arkhé da physis segundo o Logos.");
  });

  it("marca só a primeira ocorrência e ignora palavras que apenas contêm o termo", () => {
    const segments = splitByGlossary("Devir e devir; logística não é Logos.");
    expect(segments.filter((segment) => segment.definition).map((segment) => segment.text)).toEqual([
      "Devir",
      "Logos",
    ]);
  });

  it("devolve o texto inteiro quando não há termos", () => {
    expect(splitByGlossary("Nada aqui.")).toEqual([{ text: "Nada aqui." }]);
  });

  it("cobre os seis termos da Casa 1", () => {
    expect(Object.keys(GLOSSARY).sort()).toEqual(
      ["arkhé", "cosmogonia", "devir", "logos", "ontologia", "physis"],
    );
  });
});

describe("GlossaryText", () => {
  it("o termo é um botão descrito pela definição e abre e fecha pelo teclado", async () => {
    const user = userEvent.setup();
    render(<GlossaryText text="Fundador da ontologia." />);

    const term = screen.getByRole("button", { name: "ontologia" });
    expect(term).toHaveAccessibleDescription(GLOSSARY.ontologia);
    expect(term).toHaveAttribute("aria-expanded", "false");

    await user.tab();
    await user.keyboard("{Enter}");
    expect(term).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{Escape}");
    expect(term).toHaveAttribute("aria-expanded", "false");
  });
});
