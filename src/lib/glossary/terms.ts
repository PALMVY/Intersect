/** Termos da Casa 1 que ganham dica (definição curta) no texto. */
export const GLOSSARY: Record<string, string> = {
  cosmogonia:
    "Narrativa mítica sobre como o universo nasceu a partir do caos, pela genealogia dos deuses (o trabalho de Hesíodo).",
  physis:
    "A natureza em sua totalidade: não só árvores e rios, mas a realidade física inteira e as leis que a governam.",
  arkhé:
    "O princípio fundamental, o \"ingrediente primário\" do qual todas as coisas da Physis são feitas (para Tales, a água).",
  logos:
    "Razão, discurso lógico ou lei universal que organiza o mundo, em oposição às explicações baseadas só em mitos.",
  ontologia:
    "Ramo da filosofia que estuda o \"Ser\": o que realmente existe de forma permanente por trás das aparências (o foco de Parmênides).",
  devir:
    "O fluxo constante de mudança das coisas; a ideia de que nada permanece igual por dois instantes seguidos (o foco de Heráclito).",
};

export type TextSegment = { text: string; definition?: string };

// Sem \b porque ele não entende letras acentuadas (o "é" de Arkhé).
const TERM_PATTERN = new RegExp(`(?<!\\p{L})(${Object.keys(GLOSSARY).join("|")})(?!\\p{L})`, "giu");

/** Quebra o texto em trechos; só a primeira ocorrência de cada termo vira dica, para não poluir a leitura. */
export const splitByGlossary = (text: string): TextSegment[] => {
  const segments: TextSegment[] = [];
  const seen = new Set<string>();
  let cursor = 0;
  for (const match of text.matchAll(TERM_PATTERN)) {
    const key = match[0].toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    if (match.index > cursor) segments.push({ text: text.slice(cursor, match.index) });
    segments.push({ text: match[0], definition: GLOSSARY[key] });
    cursor = match.index + match[0].length;
  }
  if (cursor < text.length) segments.push({ text: text.slice(cursor) });
  return segments;
};
