import { ParsedBlock } from "./types";

const KNOWN_TYPES = [
  "question", "point", "evidence",
  "technique", "explanation", "relevance",
];

export function parseBlocks(rawText: string): ParsedBlock[] {
  return rawText
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line, index) => {
      const colonIndex = line.indexOf(":");
      if (colonIndex === -1) {
        return { type: "other", content: line, display_order: index };
      }

      const beforeColon = line.slice(0, colonIndex).trim();
      const afterColon = line.slice(colonIndex + 1).trim();
      const firstWord = beforeColon.split(/\s+/)[0].toLowerCase();

      // Known type word before colon
      if (KNOWN_TYPES.includes(firstWord)) {
        return { type: firstWord, content: afterColon, display_order: index };
      }

      // Single unknown word before colon — treat as a custom type
      if (!beforeColon.includes(" ")) {
        return { type: beforeColon.toLowerCase(), content: afterColon, display_order: index };
      }

      // Multi-word text before colon — treat whole line as content
      return { type: "other", content: line, display_order: index };
    });
}
