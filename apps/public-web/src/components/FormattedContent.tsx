import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface FormattedContentProps {
  content: string;
  className?: string;
}

export function FormattedContent({
  content,
  className = 'space-y-4 text-zinc-700',
}: FormattedContentProps) {
  if (!content) return null;

  // Split content by lines
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];

  let currentList: { title?: string; text: string }[] = [];

  const flushList = (keyPrefix: string) => {
    if (currentList.length > 0) {
      elements.push(
        <div key={`${keyPrefix}-list`} className="space-y-2.5 my-4">
          {currentList.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 text-sm sm:text-base text-zinc-700"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
              <div>
                {item.title && (
                  <strong className="font-semibold text-zinc-950 mr-1.5">
                    {item.title}:
                  </strong>
                )}
                <span>{item.text}</span>
              </div>
            </div>
          ))}
        </div>
      );
      currentList = [];
    }
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();

    // Empty lines
    if (!line) {
      flushList(`empty-${idx}`);
      return;
    }

    // Markdown H3: ### Title
    if (line.startsWith('### ')) {
      flushList(`h3-${idx}`);
      const headingText = line.replace('### ', '').trim();
      elements.push(
        <h3
          key={`h3-${idx}`}
          className="text-lg sm:text-xl font-bold text-zinc-950 mt-6 mb-2 tracking-tight"
        >
          {headingText}
        </h3>
      );
      return;
    }

    // Markdown H2: ## Title
    if (line.startsWith('## ')) {
      flushList(`h2-${idx}`);
      const headingText = line.replace('## ', '').trim();
      elements.push(
        <h2
          key={`h2-${idx}`}
          className="text-xl sm:text-2xl font-bold text-zinc-950 mt-7 mb-3 tracking-tight"
        >
          {headingText}
        </h2>
      );
      return;
    }

    // Bullet points: - **Title:** Description OR - Text
    if (line.startsWith('- ') || line.startsWith('* ')) {
      const bulletContent = line.slice(2).trim();
      // Check for **Title:**
      const boldMatch = bulletContent.match(/^\*\*(.*?)\*\*[:\s-]*(.*)$/);
      if (boldMatch) {
        currentList.push({
          title: boldMatch[1].replace(/:$/, ''),
          text: boldMatch[2],
        });
      } else {
        currentList.push({
          text: bulletContent,
        });
      }
      return;
    }

    // Regular paragraph
    flushList(`p-${idx}`);

    // Parse inline bolding: **bold text**
    const parts = line.split(/(\*\*.*?\*\*)/g);
    elements.push(
      <p
        key={`p-${idx}`}
        className="text-sm sm:text-base text-zinc-600 leading-relaxed"
      >
        {parts.map((part, pIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={pIdx} className="font-semibold text-zinc-950">
                {part.slice(2, -2)}
              </strong>
            );
          }
          return part;
        })}
      </p>
    );
  });

  flushList('final');

  return <div className={className}>{elements}</div>;
}

export default FormattedContent;

