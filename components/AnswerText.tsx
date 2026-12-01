// Shows an assistant answer with clickable links. A line written "Name: link" becomes a tappable card.
// The text stays plain React text (no HTML is injected), and only web links are turned into anchors.

// A web link. The corpus also writes GitHub links without "https://".
const LINK = /((?:https?:\/\/|github\.com\/)[^\s<>()[\]"']+)/g;
const LINK_LINE = /^\s*(?:[-*•]\s*)?(.{1,60}?):\s*((?:https?:\/\/|github\.com\/)[^\s<>()[\]"']+)\s*$/;

// Splits "https://site.com/." into the link and the full stop after it.
function trimLink(raw: string) {
  const link = raw.replace(/[.,;:!?*]+$/, "");
  return { link, rest: raw.slice(link.length) };
}

// Models sometimes type look-alike dashes, which would break the address.
function toHref(link: string) {
  const clean = link.replace(/[‐-―−]/g, "-");
  return clean.startsWith("http") ? clean : `https://${clean}`;
}

const shortName = (link: string) => link.replace(/^https?:\/\//, "").replace(/\/$/, "");

// Normal text: any link inside the sentence is clickable.
function Inline({ text }: { text: string }) {
  // split() with a captured group puts the links at the odd positions.
  return text.split(LINK).map((part, i) => {
    if (i % 2 === 0) return part;
    const { link, rest } = trimLink(part);
    return (
      <span key={i}>
        <a className="font-medium text-primary underline underline-offset-2" href={toHref(link)} target="_blank" rel="noopener noreferrer">
          {link}
        </a>
        {rest}
      </span>
    );
  });
}

export default function AnswerText({ text }: { text: string }) {
  return (
    <div className="flex flex-col gap-1.5 font-body-sm text-body-sm leading-relaxed [overflow-wrap:anywhere]">
      {text
        .split("\n")
        .filter((line) => line.trim())
        .map((line, i) => {
          const match = line.match(LINK_LINE);
          if (!match) {
            return (
              <p key={i}>
                <Inline text={line} />
              </p>
            );
          }
          const label = match[1].replace(/\*/g, "").trim();
          const { link } = trimLink(match[2]);
          return (
            <a
              key={i}
              href={toHref(link)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl bg-surface-container-lowest border border-surface-container-highest hover:border-primary-container transition-colors"
            >
              <span className="flex flex-col min-w-0">
                <span className="font-medium text-on-surface">{label}</span>
                <span className="truncate text-primary">{shortName(link)}</span>
              </span>
              <span aria-hidden="true" className="shrink-0 text-primary">↗</span>
            </a>
          );
        })}
    </div>
  );
}
