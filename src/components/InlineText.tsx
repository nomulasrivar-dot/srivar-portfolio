interface InlineTextProps {
  text: string;
}

/**
 * Renders inline backtick-wrapped code tokens as styled monospace <code> spans
 * and **bold** tokens as <strong> spans so text never displays raw markdown syntax.
 */
export function InlineText({ text }: InlineTextProps) {
  if (!text.includes('`') && !text.includes('**') && !text.includes('*')) {
    return <>{text}</>;
  }
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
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
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return <strong key={idx}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return <em key={idx}>{part.slice(1, -1)}</em>;
        }
        return <span key={idx}>{part}</span>;
      })}
    </>
  );
}
