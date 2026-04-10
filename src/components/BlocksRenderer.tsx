import type { BlockNode } from "@/types/project";

// ── Inline node renderer ──────────────────────────────────────────────────

function Inline({ node }: { node: BlockNode }) {
  if (node.type === "link") {
    return (
      <a
        href={node.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#00F3FF] underline underline-offset-2 hover:text-[#00F3FF]/70 transition-colors"
      >
        {node.children?.map((c, i) => <Inline key={i} node={c} />)}
      </a>
    );
  }

  let content: React.ReactNode = node.text ?? node.children?.map((c, i) => <Inline key={i} node={c} />) ?? null;

  if (node.code)          content = <code className="font-mono text-[#FE00FE] bg-[#FE00FE]/10 px-1 py-0.5 text-[0.85em]">{content}</code>;
  if (node.bold)          content = <strong className="font-bold text-[#e3fdff]">{content}</strong>;
  if (node.italic)        content = <em className="italic">{content}</em>;
  if (node.underline)     content = <u className="underline underline-offset-2">{content}</u>;
  if (node.strikethrough) content = <s className="line-through opacity-60">{content}</s>;

  return <>{content}</>;
}

// ── Block node renderer ───────────────────────────────────────────────────

function Block({ node }: { node: BlockNode }) {
  const inlines = node.children?.map((c, i) => <Inline key={i} node={c} />);

  switch (node.type) {
    case "paragraph":
      return (
        <p className="font-mono text-[12px] text-[#b9cacb]/80 leading-relaxed">
          {inlines}
        </p>
      );

    case "heading": {
      const cls = "font-headline font-black uppercase tracking-tighter text-[#e3fdff]";
      const sizes: Record<number, string> = {
        1: "text-xl",
        2: "text-lg",
        3: "text-base",
        4: "text-sm",
        5: "text-xs",
        6: "text-xs",
      };
      const size = sizes[node.level ?? 1] ?? "text-base";
      return (
        <div className={`${cls} ${size} mt-4 mb-1 border-b border-[#3a494b]/20 pb-1`}>
          {inlines}
        </div>
      );
    }

    case "list": {
      const ordered = node.format === "ordered";
      const Tag = ordered ? "ol" : "ul";
      return (
        <Tag className={`font-mono text-[12px] text-[#b9cacb]/80 leading-relaxed pl-4 space-y-0.5 ${ordered ? "list-decimal" : "list-none"}`}>
          {node.children?.map((item, i) => (
            <li key={i} className={!ordered ? "before:content-['›'] before:text-[#00F3FF]/60 before:mr-2" : ""}>
              {item.children?.map((c, j) => <Inline key={j} node={c} />)}
            </li>
          ))}
        </Tag>
      );
    }

    case "code": {
      const code = node.children?.map((c) => c.text ?? "").join("") ?? "";
      return (
        <pre className="font-mono text-[11px] text-[#00F3FF]/80 bg-[#0e0e10] border border-[#00F3FF]/15 p-3 overflow-x-auto scrollbar-cyan">
          <code>{code}</code>
        </pre>
      );
    }

    case "quote":
      return (
        <blockquote className="border-l-2 border-[#FE00FE]/60 pl-3 font-mono text-[12px] text-[#b9cacb]/60 italic leading-relaxed">
          {inlines}
        </blockquote>
      );

    case "image": {
      const src = (node as unknown as { image?: { url?: string; alternativeText?: string } }).image;
      if (!src?.url) return null;
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src.url}
          alt={src.alternativeText ?? ""}
          className="w-full border border-[#3a494b]/20"
        />
      );
    }

    default:
      return inlines ? <>{inlines}</> : null;
  }
}

// ── Public component ──────────────────────────────────────────────────────

export function BlocksRenderer({ blocks }: { blocks: BlockNode[] | null | undefined }) {
  if (!blocks?.length) return null;
  return (
    <div className="space-y-3">
      {blocks.map((block, i) => (
        <Block key={i} node={block} />
      ))}
    </div>
  );
}
