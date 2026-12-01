// The card under Projects that links to the SEO case study. Every figure comes from the case study.
import Link from "next/link";
import "./caseStudy.css";

const STATS = [
  { value: "+72%", label: "daily search impressions" },
  { value: "+30%", label: "daily clicks" },
  { value: "41", label: "new articles" },
];
const TAGS = ["Technical SEO", "React", "Content", "Multilingual", "Search Console"];

export default function SeoCard() {
  return (
    <section id="case-study" className="fs-section">
      <div className="fs-wrap">
        <article className="cs-card" data-reveal>
          <span className="fs-no">Case study</span>
          <h2 className="fs-title">SEO for a UAE corporate services website</h2>
          <p>Technical SEO, content and multilingual pages for hassanhamdancsp.ae, October–November 2026</p>
          <ul className="cs-stats">
            {STATS.map((s) => (
              <li key={s.label}>
                <b>{s.value}</b>
                {s.label}
              </li>
            ))}
          </ul>
          <span className="fs-label">Google Search Console, 24–30 Nov compared with 18–24 Oct 2026</span>
          <div className="fs-tags">
            {TAGS.map((t) => (
              <span className="fs-tag" key={t}>{t}</span>
            ))}
          </div>
          <Link className="fs-btn" href="/case-studies/seo">
            Read the case study <span aria-hidden="true">→</span>
          </Link>
        </article>
      </div>
    </section>
  );
}
