interface InlineTextProps {
  text: string;
}

/**
 * Renders inline backtick-wrapped code tokens as styled monospace <code> spans
 * so technical identifiers never display literal markdown backticks.
 */
export function InlineText({ text }: InlineTextProps) {
  if (!text.includes('`')) {
    return <>{text}</>;
  }
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code key={idx} className="inline-code">
              {part.slice(1, -1)}
            </code>
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </>
  );
}
