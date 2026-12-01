import React from "react";

function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#0B2545]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function MarkdownContent({ content }: { content: string }) {
  const lines = content.split("\n");
  const blocks: React.ReactNode[] = [];
  let listItems: { ordered: boolean; text: string }[] = [];

  const flushList = (keyPrefix: string) => {
    if (listItems.length === 0) return;
    const isOrdered = listItems[0].ordered;
    if (isOrdered) {
      blocks.push(
        <ol
          key={`${keyPrefix}-ol`}
          className="my-2.5 space-y-1.5 ps-5 list-decimal text-[15px] leading-relaxed text-[#1E3A5F]"
        >
          {listItems.map((item, i) => (
            <li key={i} className="ps-1">
              {renderInlineFormatting(item.text)}
            </li>
          ))}
        </ol>
      );
    } else {
      blocks.push(
        <ul
          key={`${keyPrefix}-ul`}
          className="my-2.5 space-y-1.5 ps-5 list-disc text-[15px] leading-relaxed text-[#1E3A5F]"
        >
          {listItems.map((item, i) => (
            <li key={i} className="ps-1">
              {renderInlineFormatting(item.text)}
            </li>
          ))}
        </ul>
      );
    }
    listItems = [];
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();

    if (!line) {
      flushList(`empty-${index}`);
      return;
    }

    const headingMatch = line.match(/^(#{1,3})\s+(.+)$/);
    if (headingMatch) {
      flushList(`h-${index}`);
      blocks.push(
        <h4
          key={`heading-${index}`}
          className="mt-3.5 mb-1.5 text-[15px] font-semibold text-[#0B2545] first:mt-0"
        >
          {renderInlineFormatting(headingMatch[2])}
        </h4>
      );
      return;
    }

    const ulMatch = line.match(/^[-*•]\s+(.+)$/);
    if (ulMatch) {
      if (listItems.length > 0 && listItems[0].ordered) {
        flushList(`switch-${index}`);
      }
      listItems.push({ ordered: false, text: ulMatch[1] });
      return;
    }

    const olMatch = line.match(/^\d+[.)]\s+(.+)$/);
    if (olMatch) {
      if (listItems.length > 0 && !listItems[0].ordered) {
        flushList(`switch-${index}`);
      }
      listItems.push({ ordered: true, text: olMatch[1] });
      return;
    }

    flushList(`p-${index}`);
    blocks.push(
      <p key={`p-${index}`} className="my-2 text-[15px] leading-[1.65] text-[#1E3A5F] first:mt-0 last:mb-0">
        {renderInlineFormatting(line)}
      </p>
    );
  });

  flushList("end");

  return <div className="space-y-1">{blocks}</div>;
}
