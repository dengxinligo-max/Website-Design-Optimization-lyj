const BLOCK_STARTERS = [/^#{1,6}\s+/, /^>\s?/, /^---+$/, /^([-*]|\d+\.)\s+/, /^!\[[^\]]*]\(([^)]+)\)$/];

function escapeHtml(input: string) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizeMarkdown(markdown: string) {
  const normalized = markdown
    .replace(/\r\n/g, "\n")
    .replace(/\\([\\`*_{}\[\]()#+\-!.])/g, "$1")
    .replace(/\n{3,}/g, "\n\n");

  const lines = normalized.split("\n");
  let firstContentLineIndex = -1;

  for (let index = 0; index < lines.length; index += 1) {
    if (lines[index].trim()) {
      firstContentLineIndex = index;
      break;
    }
  }

  if (firstContentLineIndex >= 0 && /^#\s+/.test(lines[firstContentLineIndex].trim())) {
    lines.splice(firstContentLineIndex, 1);
  }

  return lines.join("\n").trim();
}

function formatInline(text: string) {
  return escapeHtml(text)
    .replace(
      /\[([^\]]+)]\((https?:\/\/[^)]+)\)/g,
      '<a href="$2" target="_blank" rel="noreferrer" style="color:#326bfb;text-decoration:none;">$1</a>',
    )
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

function isBlockStart(line: string) {
  return BLOCK_STARTERS.some((pattern) => pattern.test(line.trim()));
}

export function MarkdownContent({ markdown }: { markdown: string }) {
  const lines = normalizeMarkdown(markdown).split("\n");
  const blocks: JSX.Element[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index].trim();

    if (!line) {
      index += 1;
      continue;
    }

    if (/^---+$/.test(line)) {
      blocks.push(
        <hr
          key={`hr-${index}`}
          style={{ border: 0, borderTop: "1px solid rgba(15,23,42,0.08)", margin: "40px 0" }}
        />,
      );
      index += 1;
      continue;
    }

    const imageMatch = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imageMatch) {
      const alt = imageMatch[1] || "article image";
      const src = imageMatch[2];

      blocks.push(
        <figure key={`image-${index}`} style={{ margin: "0 0 30px" }}>
          <img
            src={encodeURI(src)}
            alt={alt}
            loading="lazy"
            style={{
              display: "block",
              width: "100%",
              height: "auto",
              borderRadius: 24,
              border: "1px solid rgba(15,23,42,0.06)",
              boxShadow: "0 18px 42px rgba(15,23,42,0.08)",
              background: "#fff",
            }}
          />
        </figure>,
      );
      index += 1;
      continue;
    }

    if (/^注：/.test(line)) {
      blocks.push(
        <div
          key={`note-${index}`}
          style={{
            margin: "6px auto 34px",
            maxWidth: 820,
            padding: "16px 18px",
            borderRadius: 18,
            border: "1px solid rgba(50,107,251,0.12)",
            background: "linear-gradient(180deg, rgba(79,125,255,0.07) 0%, rgba(79,125,255,0.03) 100%)",
            color: "#5b6475",
            lineHeight: 1.9,
            fontSize: 15,
          }}
          dangerouslySetInnerHTML={{ __html: formatInline(line) }}
        />,
      );
      index += 1;
      continue;
    }

    if (/^[（(].*[）)]$/.test(line)) {
      blocks.push(
        <p
          key={`caption-${index}`}
          style={{
            margin: "-10px auto 28px",
            maxWidth: 820,
            textAlign: "center",
            color: "#9ca3af",
            fontSize: 14,
            lineHeight: 1.7,
          }}
          dangerouslySetInnerHTML={{ __html: formatInline(line) }}
        />,
      );
      index += 1;
      continue;
    }

    const headingMatch = line.match(/^(#{1,6})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const sizes = [40, 32, 26, 22, 18, 16];

      blocks.push(
        <div
          key={`heading-${index}`}
          style={{
            marginTop: level === 1 ? 0 : 34,
            marginBottom: 16,
            marginLeft: "auto",
            marginRight: "auto",
            maxWidth: 820,
            fontSize: sizes[level - 1],
            lineHeight: level <= 2 ? 1.28 : 1.45,
            fontWeight: level <= 2 ? 600 : 500,
            color: "#111827",
            letterSpacing: level <= 2 ? "-0.02em" : "-0.01em",
          }}
          dangerouslySetInnerHTML={{ __html: formatInline(headingMatch[2]) }}
        />,
      );
      index += 1;
      continue;
    }

    if (/^>\s?/.test(line)) {
      const quoteLines: string[] = [];

      while (index < lines.length && /^>\s?/.test(lines[index].trim())) {
        quoteLines.push(lines[index].trim().replace(/^>\s?/, ""));
        index += 1;
      }

      blocks.push(
        <blockquote
          key={`quote-${index}`}
          style={{
            margin: "0 auto 28px",
            maxWidth: 820,
            padding: "14px 18px",
            borderLeft: "2px solid rgba(50,107,251,0.55)",
            background: "rgba(79,125,255,0.05)",
            color: "#4b5563",
            lineHeight: 1.9,
            fontSize: 16,
          }}
          dangerouslySetInnerHTML={{ __html: formatInline(quoteLines.join("<br />")) }}
        />,
      );
      continue;
    }

    if (/^([-*]|\d+\.)\s+/.test(line)) {
      const items: string[] = [];
      const ordered = /^\d+\./.test(line);

      while (index < lines.length && /^([-*]|\d+\.)\s+/.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(/^([-*]|\d+\.)\s+/, ""));
        index += 1;
      }

      blocks.push(
        ordered ? (
          <ol
            key={`list-${index}`}
            style={{
              margin: "0 auto 28px",
              maxWidth: 820,
              paddingLeft: 24,
              color: "#374151",
              lineHeight: 1.95,
              fontSize: 17,
            }}
          >
            {items.map((item, itemIndex) => (
              <li
                key={`${item}-${itemIndex}`}
                style={{ marginBottom: 6 }}
                dangerouslySetInnerHTML={{ __html: formatInline(item) }}
              />
            ))}
          </ol>
        ) : (
          <ul
            key={`list-${index}`}
            style={{
              margin: "0 auto 28px",
              maxWidth: 820,
              paddingLeft: 22,
              color: "#374151",
              lineHeight: 1.95,
              fontSize: 17,
            }}
          >
            {items.map((item, itemIndex) => (
              <li
                key={`${item}-${itemIndex}`}
                style={{ marginBottom: 6 }}
                dangerouslySetInnerHTML={{ __html: formatInline(item) }}
              />
            ))}
          </ul>
        ),
      );
      continue;
    }

    const paragraphLines: string[] = [];

    while (index < lines.length) {
      const current = lines[index].trim();

      if (!current) {
        index += 1;
        break;
      }

      if (isBlockStart(lines[index]) && paragraphLines.length > 0) {
        break;
      }

      paragraphLines.push(current);
      index += 1;
    }

    if (paragraphLines.length > 0) {
      blocks.push(
        <p
          key={`paragraph-${index}`}
          style={{
            margin: "0 auto 22px",
            maxWidth: 820,
            fontSize: 18,
            lineHeight: 1.95,
            color: "#374151",
            fontWeight: 300,
          }}
          dangerouslySetInnerHTML={{ __html: formatInline(paragraphLines.join("<br />")) }}
        />,
      );
    }
  }

  return <>{blocks}</>;
}
