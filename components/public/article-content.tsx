import type { ReactNode } from "react";

function inline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**"))
      return <strong key={i} className="font-semibold text-stone-900">{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2)
      return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

export function ArticleContent({ content }: { content: string }) {
  const blocks = content.split(/\n{2,}/);
  return (
    <div className="space-y-5 text-[17px] leading-8 text-stone-700">
      {blocks.map((block, i) => {
        const lines = block.trim().split("\n");
        if (!lines[0]) return null;
        if (lines[0].startsWith("## "))
          return <h2 key={i} className="pt-4 text-3xl leading-snug text-stone-900">{inline(lines[0].slice(3))}</h2>;
        if (lines[0].startsWith("### "))
          return <h3 key={i} className="pt-2 text-2xl leading-snug text-stone-900">{inline(lines[0].slice(4))}</h3>;
        if (lines[0].trim() === "---") return <hr key={i} className="border-stone-200" />;
        const img = lines[0].trim().match(/^!\[([^\]]*)\]\((\/[^)\s]+)\)$/);
        if (img)
          return (
            <figure key={i} className="space-y-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img[2]} alt={img[1]} loading="lazy" className="w-full rounded-xl" />
              {img[1] ? <figcaption className="text-center text-sm text-stone-500">{img[1]}</figcaption> : null}
            </figure>
          );
        if (lines.every((l) => l.trim().startsWith("|"))) {
          const rows = lines.filter((l) => !/^\|[\s:|-]+\|$/.test(l.trim()));
          return (
            <div key={i} className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-[15px]">
                <tbody>
                  {rows.map((row, r) => (
                    <tr key={r} className={r === 0 ? "bg-stone-100 font-semibold text-stone-900" : "border-t border-stone-200"}>
                      {row.trim().replace(/^\||\|$/g, "").split("|").map((cell, c) => (
                        <td key={c} className="px-3 py-2 align-top">{inline(cell.trim())}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (lines.every((l) => l.trim().startsWith("- ")))
          return (
            <ul key={i} className="list-disc space-y-2 pl-6">
              {lines.map((l, j) => <li key={j}>{inline(l.trim().slice(2))}</li>)}
            </ul>
          );
        if (lines.every((l) => /^\d+\.\s/.test(l.trim())))
          return (
            <ol key={i} className="list-decimal space-y-2 pl-6">
              {lines.map((l, j) => <li key={j}>{inline(l.trim().replace(/^\d+\.\s/, ""))}</li>)}
            </ol>
          );
        return <p key={i}>{inline(lines.join(" "))}</p>;
      })}
    </div>
  );
}
