"use client";

import { useId, useState } from "react";
import { splitByGlossary } from "@/lib/glossary/terms";

function Term({ term, definition }: { term: string; definition: string }) {
  const [open, setOpen] = useState(false);
  const tipId = useId();
  return (
    <span className="term" data-open={open} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        className="term-trigger"
        aria-expanded={open}
        aria-describedby={tipId}
        onClick={() => setOpen(!open)}
        onBlur={() => setOpen(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
        }}
      >
        {term}
      </button>
      <span role="tooltip" id={tipId} className="term-tip">
        {definition}
      </span>
    </span>
  );
}

/** Texto com dicas de glossário nos termos conhecidos (toque, clique, teclado ou mouse). */
export function GlossaryText({ text }: { text: string }) {
  return (
    <>
      {splitByGlossary(text).map((segment, index) =>
        segment.definition ? (
          <Term key={index} term={segment.text} definition={segment.definition} />
        ) : (
          segment.text
        ),
      )}
    </>
  );
}
