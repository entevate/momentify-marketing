import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

const URL = "https://momentifyapp.com/news/texas-legends";
const HEADLINE =
  "Texas Legends and Momentify Team Up to Put Every Fan in the Moment at Fifth Third Arena";
const DEK =
  "This 2026-27 season, fans at Fifth Third Arena will be able to scan, snap and share a Legends-branded photo, see it live in the arena, and get it by text and email before they're back in their seats.";
const PDF = "/press/texas-legends-momentify-press-release.pdf";

export const metadata: Metadata = {
  title: "Texas Legends and Momentify Partnership",
  description: DEK,
  alternates: { canonical: URL },
  openGraph: {
    title: HEADLINE,
    description: DEK,
    url: URL,
    type: "article",
    images: [{ url: "/press/texas-legends/share-card.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: HEADLINE,
    description: DEK,
    images: ["/press/texas-legends/share-card.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  headline: HEADLINE,
  description: DEK,
  datePublished: "2026-12-11",
  url: URL,
  image: ["https://momentifyapp.com/press/texas-legends/share-card.jpg"],
  author: { "@type": "Organization", name: "Momentify" },
  publisher: {
    "@type": "Organization",
    name: "Momentify",
    logo: { "@type": "ImageObject", url: "https://momentifyapp.com/Momentify-Icon.svg" },
  },
};

const STEPS = [
  { label: "Scan", body: "Legends-branded codes on concourse pillars, Party Plaza high-tops, suite TVs and the video board. Every zone has its own gallery." },
  { label: "Snap", body: "Take a photo or pick one from the camera roll, framed in Legends branding." },
  { label: "Share", body: "A few taps and it's done, so fans are back to the game fast." },
  { label: "Big screen", body: "Shared photos appear live in the arena on the video board and digital panels." },
  { label: "Delivered", body: "Every fan gets their photo by text and email to keep and post." },
];

const font = "var(--font-inter)";
const ink = "#0B1530";
const body = "#3B4A63";

const p: React.CSSProperties = {
  fontFamily: font,
  fontWeight: 300,
  fontSize: "17px",
  lineHeight: 1.7,
  color: body,
  marginBottom: "22px",
  textWrap: "pretty",
};
const h2: React.CSSProperties = {
  fontFamily: font,
  fontWeight: 500,
  fontSize: "26px",
  letterSpacing: "-0.01em",
  color: ink,
  margin: "48px 0 18px",
};
const caption: React.CSSProperties = {
  fontFamily: font,
  fontWeight: 400,
  fontSize: "13px",
  color: "#6B7A93",
  marginTop: "10px",
};

function Quote({ children, who }: { children: React.ReactNode; who: string }) {
  return (
    <blockquote
      style={{
        margin: "32px 0",
        padding: "4px 0 4px 24px",
        borderLeft: "3px solid #00BBA5",
      }}
    >
      <p style={{ ...p, fontSize: "19px", color: ink, marginBottom: "10px" }}>{children}</p>
      <footer style={{ fontFamily: font, fontWeight: 500, fontSize: "14px", color: "#00BBA5" }}>
        {who}
      </footer>
    </blockquote>
  );
}

function DownloadButton() {
  return (
    <a
      href={PDF}
      target="_blank"
      rel="noopener"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "10px",
        padding: "13px 22px",
        borderRadius: "999px",
        background: "linear-gradient(135deg, #00BBA5, #1A56DB)",
        color: "#fff",
        fontFamily: font,
        fontWeight: 500,
        fontSize: "15px",
        textDecoration: "none",
      }}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 2v8m0 0L4.5 6.5M8 10l3.5-3.5M2.5 13.5h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Download the press release (PDF)
    </a>
  );
}

export default function TexasLegendsNewsPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navigation />

      {/* Hero */}
      <section
        style={{
          backgroundImage: "linear-gradient(135deg, #040E28 0%, #0B1F5C 55%, #0B3B8C 100%)",
          paddingTop: "140px",
          paddingBottom: "72px",
        }}
      >
        <div className="mx-auto max-w-5xl px-6 lg:px-12">
          <div className="flex items-center gap-4" style={{ marginBottom: "28px" }}>
            <img src="/press/texas-legends/texas-legends-badge.png" alt="Texas Legends" style={{ height: "64px", width: "auto" }} />
            <span style={{ color: "rgba(255,255,255,0.35)", fontSize: "20px" }}>×</span>
            <img src="/Momentify-Logo_White.svg" alt="Momentify" style={{ height: "30px", width: "auto" }} />
          </div>
          <p
            style={{
              fontFamily: font,
              fontWeight: 600,
              fontSize: "11px",
              color: "#5FD9C2",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            Press release · December 11, 2026
          </p>
          <h1
            style={{
              fontFamily: font,
              fontWeight: 500,
              fontSize: "clamp(30px, 4.4vw, 50px)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              color: "#fff",
              maxWidth: "900px",
              marginBottom: "22px",
              textWrap: "balance",
            }}
          >
            {HEADLINE}
          </h1>
          <p
            style={{
              fontFamily: font,
              fontWeight: 300,
              fontSize: "18px",
              lineHeight: 1.55,
              color: "rgba(255,255,255,0.72)",
              maxWidth: "760px",
              marginBottom: "32px",
              textWrap: "pretty",
            }}
          >
            {DEK}
          </p>
          <DownloadButton />
        </div>
      </section>

      {/* Video */}
      <section style={{ background: "#F4F6FA", padding: "56px 0" }}>
        <div className="mx-auto max-w-5xl px-6 lg:px-12">
          <video
            controls
            playsInline
            preload="metadata"
            poster="/press/texas-legends/video-poster.jpg"
            style={{ width: "100%", borderRadius: "16px", background: "#000", boxShadow: "0 18px 50px rgba(11,21,48,0.18)" }}
          >
            <source src="/media/legends-partnership.mp4" type="video/mp4" />
          </video>
          <p style={caption}>
            Partnership video. Also available{" "}
            <a href="/media/legends-partnership-vertical.mp4" style={{ color: "#1A56DB" }}>
              in vertical (9:16)
            </a>
            .
          </p>
        </div>
      </section>

      {/* Release */}
      <article className="mx-auto max-w-3xl px-6 lg:px-0" style={{ padding: "64px 24px 24px" }}>
        <figure style={{ margin: "0 0 36px" }}>
          <img src="/press/texas-legends/concourse-sign.jpg" alt="A fan scans a Party Plaza sign on the concourse" style={{ width: "100%", borderRadius: "14px" }} />
          <figcaption style={caption}>A fan scans a Party Plaza sign on the concourse. Concept rendering.</figcaption>
        </figure>

        <p style={p}>
          <b style={{ fontWeight: 500, color: ink }}>FRISCO, Texas (December 11, 2026):</b> The Texas Legends, the NBA G
          League affiliate of the Dallas Mavericks, today announced a partnership with Momentify, the engagement
          intelligence platform that turns in-person moments into measurable outcomes. Momentify will power a new way for
          fans to capture and share their game night at Fifth Third Arena during the 2026-27 season, and help the Legends
          get to know the people who fill the building.
        </p>

        <h2 style={h2}>What fans will see</h2>
        <ul style={{ listStyle: "none", padding: 0, margin: "0 0 28px" }}>
          {STEPS.map((s) => (
            <li
              key={s.label}
              style={{ display: "flex", gap: "16px", padding: "14px 0", borderBottom: "1px solid #E3E8F0" }}
            >
              <span style={{ fontFamily: font, fontWeight: 500, fontSize: "16px", color: "#00BBA5", minWidth: "104px" }}>
                {s.label}
              </span>
              <span style={{ ...p, marginBottom: 0, fontSize: "16px" }}>{s.body}</span>
            </li>
          ))}
        </ul>

        <figure style={{ margin: "0 0 12px" }}>
          {/* Each image grows in proportion to its aspect ratio, so all three share one height. */}
          <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
            {[
              { src: "pillar-sign.jpg", alt: "A concourse pillar sign", ratio: 600 / 900 },
              { src: "photo-frame.jpg", alt: "The Legends-branded photo frame", ratio: 416 / 900 },
              { src: "live-gallery.jpg", alt: "The Live Gallery on the video board", ratio: 1100 / 618 },
            ].map((img) => (
              <img
                key={img.src}
                src={`/press/texas-legends/${img.src}`}
                alt={img.alt}
                style={{ flex: `${img.ratio} 1 0`, minWidth: 0, width: "100%", aspectRatio: `${img.ratio}`, borderRadius: "10px" }}
              />
            ))}
          </div>
          <figcaption style={caption}>
            Left to right: a concourse pillar sign, the Legends-branded photo frame, and the Live Gallery on the video board.
          </figcaption>
        </figure>

        <h2 style={h2}>A real connection with every fan</h2>
        <p style={p}>
          For the Legends, every shared moment is more than a photo. With each fan&apos;s permission, Momentify turns those
          moments into real contacts the front office can welcome back, along with a clear view of which zones and game
          nights spark the most engagement. The result is a fan experience that feels personal in the arena and a
          relationship that keeps going after the final buzzer.
        </p>

        <Quote who="Andrea Wright, Vice President of Business Development, Texas Legends">
          &ldquo;Our fans make Fifth Third Arena one of the best nights out in Frisco, and now every one of them can be part
          of the game. Momentify gives us a new way to celebrate the people who fill this building every night and to stay
          connected with each of them long after the final buzzer.&rdquo;
        </Quote>

        <Quote who="Jake Hamann, President & CEO, Momentify">
          &ldquo;We&apos;re thrilled to be partnering with the Texas Legends. This is an organization that puts its fans
          first, and Fifth Third Arena on game night is exactly what we built Momentify for: a packed, loud building full of
          moments worth keeping. Now every fan gets to take theirs home, and the Legends get to know the people who make all
          that noise.&rdquo;
        </Quote>

        <figure style={{ margin: "36px 0" }}>
          <img src="/press/texas-legends/party-plaza-hightop.jpg" alt="Scan-for-your-photo stickers on the Party Plaza high-tops" style={{ width: "100%", borderRadius: "14px" }} />
          <figcaption style={caption}>Scan-for-your-photo stickers on the Party Plaza high-tops. Concept rendering.</figcaption>
        </figure>

        <h2 style={{ ...h2, fontSize: "15px", letterSpacing: "0.12em", textTransform: "uppercase" }}>About the Texas Legends</h2>
        <p style={p}>
          The Texas Legends are the NBA G League affiliate of the Dallas Mavericks. The Legends are committed to providing
          exciting and family-friendly entertainment. For more information on partnerships and season tickets with the
          Legends contact <a href="mailto:info@texlegends.com" style={{ color: "#1A56DB" }}>info@texlegends.com</a> or call
          214-469-0822.
        </p>

        <h2 style={{ ...h2, fontSize: "15px", letterSpacing: "0.12em", textTransform: "uppercase" }}>About Momentify</h2>
        <p style={p}>
          Momentify is an engagement intelligence platform that helps teams turn in-person moments into measurable
          outcomes. From arena concourses to trade show floors, Momentify captures every interaction, delivers personal
          follow-up, and measures the experience with ROX, its Return on Experience framework. Momentify is operated by
          Entevate, Inc.
        </p>

        <h2 style={{ ...h2, fontSize: "15px", letterSpacing: "0.12em", textTransform: "uppercase" }}>Media contacts</h2>
        <div className="grid gap-6 sm:grid-cols-2" style={{ marginBottom: "40px" }}>
          <p style={{ ...p, marginBottom: 0, fontSize: "15px", whiteSpace: "nowrap" }}>
            <b style={{ fontWeight: 500, color: ink }}>Texas Legends</b>
            <br />
            Andrea Wright
            <br />
            Vice President of Business Development
            <br />
            <a href="mailto:awright@texlegends.com" style={{ color: "#1A56DB" }}>awright@texlegends.com</a>
          </p>
          <p style={{ ...p, marginBottom: 0, fontSize: "15px", whiteSpace: "nowrap" }}>
            <b style={{ fontWeight: 500, color: ink }}>Momentify / Entevate</b>
            <br />
            Jake Hamann
            <br />
            President &amp; CEO
            <br />
            <a href="mailto:jake@entevate.com" style={{ color: "#1A56DB" }}>jake@entevate.com</a>
          </p>
        </div>

        <div style={{ borderTop: "1px solid #E3E8F0", paddingTop: "32px", marginBottom: "64px" }}>
          <DownloadButton />
        </div>
      </article>

      <Footer />
    </main>
  );
}
