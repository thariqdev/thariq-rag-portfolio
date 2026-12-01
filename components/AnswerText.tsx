// Shows an assistant answer with clickable links. A line written "Name: link" becomes a tappable card.
// The text stays plain React text (no HTML is injected). Only web links and email addresses become anchors.

// What counts as a link. The corpus writes some addresses without "https://".
const END = String.raw`[^\s<>()\[\]"']`; // characters that can continue an address
const EMAIL = String.raw`[\w.+-]+@[\w-]+(?:\.[\w-]+)+`;
const TARGET = [
  EMAIL,
  String.raw`(?:https?:\/\/|(?:www\.)?(?:github|linkedin)\.com\/)${END}+`,
  String.raw`[\w\u2010-\u2015-]+\.vercel\.app${END}*`,
].join("|");
const LINK = new RegExp(`(${TARGET})`, "g");
const LINK_LINE = new RegExp(String.raw`^\s*(?:[-*•]\s*)?(.{1,60}?):\s*(${TARGET})\s*$`);
const IS_EMAIL = new RegExp(`^${EMAIL}$`);

// Splits "https://site.com/." into the link and the full stop after it.
function trimLink(raw: string) {
  const link = raw.replace(/[.,;:!?*]+$/, "");
  return { link, rest: raw.slice(link.length) };
}

// Everything an anchor needs. Email opens the mail app, web links open in a new tab.
function linkProps(link: string) {
  // Models sometimes type look-alike dashes, which would break the address.
  const clean = link.replace(/[\u2010-\u2015\u2212]/g, "-");
  if (IS_EMAIL.test(clean)) return { href: `mailto:${clean}` };
  const href = clean.startsWith("http") ? clean : `https://${clean}`;
  return { href, target: "_blank", rel: "noopener noreferrer" };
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
        <a className="font-medium text-primary underline underline-offset-2" {...linkProps(link)}>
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
              {...linkProps(link)}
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
