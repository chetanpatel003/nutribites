import React from "react";

export function renderMarkdown(content: string) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let key = 0;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      continue;
    }
    if (trimmed === "---") {
      elements.push(
        <hr key={key++} className="my-8 border-terracotta/10" />
      );
    } else if (trimmed.startsWith("### ")) {
      elements.push(
        <h3
          key={key++}
          className="mt-8 mb-3 font-display text-lg font-semibold text-text-primary"
        >
          {trimmed.slice(4)}
        </h3>
      );
    } else if (trimmed.startsWith("## ")) {
      elements.push(
        <h2
          key={key++}
          className="mt-10 mb-4 font-display text-2xl font-bold text-text-primary"
        >
          {trimmed.slice(3)}
        </h2>
      );
    } else if (trimmed.startsWith("- **")) {
      const match = trimmed.match(/^- \*\*(.+?)\*\*:?\s*(.*)$/);
      if (match) {
        elements.push(
          <li key={key++} className="ml-4 mb-2 text-text-secondary">
            <strong className="text-text-primary">{match[1]}</strong>
            {match[2] ? `: ${match[2]}` : ""}
          </li>
        );
      }
    } else if (trimmed.startsWith("- ")) {
      elements.push(
        <li key={key++} className="ml-4 mb-2 text-text-secondary">
          {trimmed.slice(2)}
        </li>
      );
    } else if (trimmed.startsWith("*") && trimmed.endsWith("*")) {
      elements.push(
        <p
          key={key++}
          className="mt-4 text-sm italic text-terracotta leading-relaxed"
        >
          {trimmed.slice(1, -1)}
        </p>
      );
    } else {
      const parts = trimmed.split(/\*\*(.+?)\*\*/g);
      const rendered = parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="text-text-primary">
            {part}
          </strong>
        ) : (
          part
        )
      );
      elements.push(
        <p key={key++} className="mt-4 text-text-secondary leading-relaxed">
          {rendered}
        </p>
      );
    }
  }

  return elements;
}
