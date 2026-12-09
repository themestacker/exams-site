export function MarkdownRenderer({ content }: { content: string }) {
  const blocks = (content || "").split(/\n\n+/);

  return (
    <div className="space-y-6 text-[#334155] leading-relaxed">
      {blocks.map((block, idx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith("## ")) {
          return (
            <h2
              key={idx}
              className="text-xl font-bold text-[#0F172A] font-display pt-5 border-t border-[#DCE5F2] first:border-t-0 first:pt-0"
            >
              {trimmed.replace(/^##\s+/, "")}
            </h2>
          );
        }

        if (trimmed.startsWith("### ")) {
          return (
            <h3 key={idx} className="text-lg font-bold text-[#172554] font-display">
              {trimmed.replace(/^###\s+/, "")}
            </h3>
          );
        }

        const lines = trimmed.split("\n");
        const isList = lines.every((l) => l.trim().startsWith("- "));
        if (isList) {
          return (
            <ul key={idx} className="list-disc pl-6 space-y-2 text-sm sm:text-base marker:text-[#4F46E5]">
              {lines.map((l, i) => (
                <li key={i}>{l.trim().replace(/^-\s+/, "")}</li>
              ))}
            </ul>
          );
        }

        return (
          <p key={idx} className="text-sm sm:text-base whitespace-pre-line">
            {trimmed}
          </p>
        );
      })}
    </div>
  );
}
