// The SEO case study page. The text is copied from my SEO case study document; change figures only if that document changes.
import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import "../../../components/caseStudy.css";

// Importing the pictures gives Next.js their sizes, so the page does not jump while they load.
import impressions from "../../../public/case-studies/seo/chart-impressions.png";
import position from "../../../public/case-studies/seo/chart-position.png";
import clicks from "../../../public/case-studies/seo/chart-clicks.png";
import newPages from "../../../public/case-studies/seo/chart-new-pages.png";
import shell from "../../../public/case-studies/seo/crawler-shell.png";
import prerendered from "../../../public/case-studies/seo/crawler-prerendered.png";
import home from "../../../public/case-studies/seo/site-home.png";
import article from "../../../public/case-studies/seo/site-new-article.png";
import russian from "../../../public/case-studies/seo/site-russian.png";
import arabic from "../../../public/case-studies/seo/site-arabic.png";

export const metadata: Metadata = {
  title: "SEO case study: hassanhamdancsp.ae — B Mohammed Thariq",
  description: "Technical SEO, content and multilingual pages for a UAE corporate services website, October–November 2026.",
};

const SUMMARY = [
  ["Impressions", "4,407", "7,571", "+72%"],
  ["Clicks", "34.3", "44.6", "+30%"],
  ["Average position", "14.3", "13.6", "0.7 places higher"],
  ["Click-through rate", "0.78%", "0.59%", "−24%"],
];

const WORK = [
  ["Indexing", "Search Console verification, sitemap generated automatically at build time. The sitemap grew from 112 to 184 URLs", "19 Oct onward"],
  ["On-page", "One H1 per page, page language attribute kept in sync, blog pagination, noindex 404 page", "19–20 Oct"],
  ["New content", "41 new English articles on visas, licensing, tax and compliance", "21 Oct – 20 Nov"],
  ["Content refresh", "Existing high-demand posts rewritten, with fees and rules checked against sources", "26 Oct onward"],
  ["Consolidation", "Overlapping and thin posts merged or removed, with 301 redirects (redirect rules went from 3 to 39)", "28 Oct – 26 Nov"],
  ["Multilingual", "Russian and Arabic article URLs, with 9 articles in each language in the sitemap", "from 6 Nov"],
  ["Click-through", "Titles and meta descriptions rewritten for 3 posts with high impressions and few clicks", "20 Nov"],
  ["Crawlability", "Broken internal links fixed; unique titles and canonicals; pre-rendered HTML for the home, service, free zone, hub and top blog pages", "23–26 Nov"],
  ["Accuracy and delivery", "Fact-check reports kept with the code; automatic deployment through GitHub Actions", "from 13 Nov"],
];

const WEEKS = [
  ["18 Oct – 24 Oct", "30,852", "240", "0.78%", "14.3"],
  ["25 Oct – 31 Oct", "33,349", "214", "0.64%", "17.9"],
  ["1 Nov – 7 Nov", "46,080", "1,205 *", "2.62% *", "17.0"],
  ["8 Nov – 14 Nov", "52,332", "254", "0.49%", "15.7"],
  ["15 Nov – 21 Nov", "55,142", "313", "0.57%", "13.0"],
  ["22 Nov – 28 Nov", "55,158", "326", "0.59%", "13.5"],
];

// A picture with its caption. Tapping it opens the full size, which matters for charts on a phone.
function Figure({ src, alt, caption }: { src: StaticImageData; alt: string; caption: string }) {
  return (
    <figure className="cs-figure">
      <a href={src.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full size: ${caption}`}>
        <Image src={src} alt={alt} sizes="(max-width: 896px) 100vw, 848px" />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function SeoCaseStudy() {
  return (
    <>
      <header className="fs cs-bar">
        <div className="fs-wrap">
          <Link href="/#case-study" className="fs-label">
            <span aria-hidden="true">←</span> Back to portfolio
          </Link>
        </div>
      </header>

      <main id="top" className="fs w-full bg-surface">
        <article className="cs-article">
          <span className="fs-no">Case study</span>
          <h1>SEO case study: hassanhamdancsp.ae</h1>
          <div className="cs-meta">
            <p><strong>Client site:</strong> Hassan Hamdan Corporate Services Provider, UAE business setup and visa services</p>
            <p><strong>Period of work:</strong> 19 October – 30 November 2026</p>
            <p><strong>Data:</strong> Google Search Console, web search, 18 October – 1 December 2026</p>
          </div>

          <h2>Summary</h2>
          <p>
            An existing React website received technical SEO fixes, new and rewritten content, and Russian and Arabic article pages. Between the first week of available data and the latest full week, daily search
            impressions rose by 72% and daily clicks by 30%.
          </p>
          <div className="cs-table">
            <table>
              <thead>
                <tr><th>Daily average</th><th>18–24 Oct</th><th>24–30 Nov</th><th>Change</th></tr>
              </thead>
              <tbody>
                {SUMMARY.map(([name, before, after, change]) => (
                  <tr key={name}><td>{name}</td><td>{before}</td><td>{after}</td><td><strong>{change}</strong></td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>Click-through rate fell: impressions grew faster than clicks.</p>

          <h2>Starting point</h2>
          <ul>
            <li>The website already existed, with about 100 blog page components and 112 URLs in its sitemap.</li>
            <li>The sitemap was maintained by hand. Service pages and some articles were missing from it.</li>
            <li>Home, service and free zone pages sent crawlers an almost empty HTML shell before JavaScript ran.</li>
            <li>Search Console data begins on 18 October, one day before the work started, so a longer &ldquo;before&rdquo; period is not available.</li>
          </ul>

          <h2>What was done</h2>
          <div className="cs-table cs-stack">
            <table>
              <thead>
                <tr><th>Area</th><th>Work</th><th>Dates</th></tr>
              </thead>
              <tbody>
                {WORK.map(([area, work, dates]) => (
                  <tr key={area}><td>{area}</td><td>{work}</td><td className="cs-nowrap">{dates}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>The work was AI-assisted, using Claude Code.</p>

          <h2>Results</h2>
          <Figure src={impressions} alt="Line chart of daily search impressions, 18 October to 30 November 2026" caption="Daily search impressions" />
          <Figure src={position} alt="Line chart of daily average position, 18 October to 30 November 2026" caption="Average position in Google" />
          <Figure src={clicks} alt="Line chart of daily search clicks with two spike days marked" caption="Daily clicks, with two unexplained spike days marked" />

          <h3>Week by week</h3>
          <div className="cs-table">
            <table>
              <thead>
                <tr><th>Week</th><th>Impressions</th><th>Clicks</th><th>CTR</th><th>Avg. position</th></tr>
              </thead>
              <tbody>
                {WEEKS.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td key={i} className="cs-nowrap">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>* Includes the two spike days (2 and 4 November). Position got worse in late October and early November before improving.</p>

          <h2>New pages</h2>
          <p>
            38 of the 41 new English articles appeared in Google results. Together they earned <strong>85,218 impressions and 742 clicks</strong>, about 28% of page-level impressions for the period. Page-level
            clicks may include some from the spike days.
          </p>
          <Figure src={newPages} alt="Bar chart of the ten newly published pages with the most impressions" caption="Newly published pages with the most impressions" />
          <p>The translated Russian and Arabic article URLs are at an early stage: 11 of them showed 1,579 impressions and 15 clicks.</p>

          <h2>Technical proof: what a crawler receives</h2>
          <p>Both screenshots show the same free zone page on the live site on 1 December 2026, with JavaScript switched off.</p>
          <p><strong>Without pre-rendering</strong> (what a normal browser request receives before JavaScript runs): a generic title and two lines of text.</p>
          <Figure src={shell} alt="Empty application shell with only a heading and a message to enable JavaScript" caption="Page before JavaScript runs, without pre-rendering" />
          <p><strong>With pre-rendering</strong> (requested with the Googlebot user agent): the page&apos;s own title, canonical URL, H1 and body content.</p>
          <Figure src={prerendered} alt="Fully rendered IFZA free zone page returned to the Googlebot user agent" caption="Same page as served to the Googlebot user agent" />
          <p>
            Google can run JavaScript, so this change makes content available sooner and more reliably; it was not invisible to Google before. It went live in the last week of November, too late to explain the trend
            above.
          </p>

          <h2>Live pages (captured 1 December 2026)</h2>
          <Figure src={home} alt="Website home page" caption="Home page" />
          <Figure src={article} alt="Article about residence visa cancellation in the UAE" caption="A new article" />
          <Figure src={russian} alt="Russian article about UAE visas for Russian citizens" caption="Russian article" />
          <Figure src={arabic} alt="Arabic article shown in right-to-left layout" caption="Arabic article, right-to-left" />

          <h2>Notes on the numbers</h2>
          <ul>
            <li>
              <strong>Spike days.</strong> 2 and 4 November recorded 462 and 571 clicks, against roughly 25–60 on other days, while impressions stayed normal. The cause is not known. They make up 1,033 of the 2,652
              clicks in the period. Neither comparison week includes them.
            </li>
            <li><strong>Short period.</strong> Six weeks is early for SEO. These figures show a trend, not a settled result.</li>
            <li>
              <strong>Cause.</strong> The changes and the growth happened over the same period. Search Console alone cannot show how much of the growth the work caused, as opposed to seasonality or Google&apos;s own
              updates.
            </li>
            <li>
              <strong>Sources.</strong> Traffic figures come from Search Console exports. Work items and counts come from the project&apos;s Git history and the live site. Charts are drawn from the exported data.
            </li>
          </ul>
        </article>
      </main>
    </>
  );
}
