import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { emailAddress } from "@/content/contact";
import { footerCopy } from "@/content/footer";
import { links } from "@/content/links";
import { palettes } from "@/lib/palettes";

const linkStyle = { display: "inline-flex", alignItems: "center", minHeight: 40, color: "#FFF6E6", textDecoration: "none", fontWeight: 600, overflowWrap: "anywhere" } as const;
const labelStyle = { margin: "0 0 6px", fontFamily: "var(--font-mono)", fontSize: 13, lineHeight: "20px", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--kv-soft)" } as const;
const listStyle = { listStyle: "none", margin: 0, padding: 0 } as const;

interface SiteFooterProps {
  /** On the home page the page supplies the dark band, "Home" is left out and NutriScan is a link within the page. */
  home?: boolean;
}

/**
 * The footer of every page: who this is, the colour of this visit, three short lists of links, the way back up,
 * and the name drawn as large as the page is wide.
 *
 * The colour's name: all ten are in the markup and CSS shows the one that matches `html[data-kv-colour]`
 * (palettes.ts, `paletteLabelCss`). The script in <head> sets that attribute before the first paint, so the right
 * name is there from the first frame and the server and the browser render the same markup.
 */
export function SiteFooter({ home = false }: SiteFooterProps) {
  const footer = (
    <footer className="no-print kv-footer" style={{ maxWidth: 1240, margin: "0 auto", padding: `${home ? 8 : 56}px clamp(16px,4cqi,32px) 0`, overflow: "hidden" }}>
      <div style={{ borderTop: home ? "1px solid var(--kv-shade)" : undefined, paddingTop: home ? 48 : 0, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "36px 56px", fontSize: 16 }}>
        <div style={{ flex: "1 1 300px", maxWidth: 440, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 16 }}>
          <p style={{ margin: 0, fontWeight: 700, fontSize: 17 }}>{footerCopy.identity}</p>
          <p style={{ margin: 0, display: "flex", alignItems: "flex-start", gap: 10, fontSize: 15, lineHeight: "22px", color: "var(--kv-soft)" }}>
            <span aria-hidden="true" style={{ flex: "0 0 24px", width: 24, height: 20, marginTop: 1, borderRadius: "12px 12px 7px 7px", background: "var(--kv-primary)", boxShadow: "0 3px 0 var(--kv-deep)" }} />
            <span>
              {footerCopy.visitBefore}{" "}
              {palettes.map((palette) => (
                <b key={palette.name} className="kv-colour-name" data-colour={palette.name} style={{ color: "#FFF6E6" }}>{palette.label}</b>
              ))}
              . <span className="kv-colour-hint" style={{ whiteSpace: "nowrap" }}>{footerCopy.visitAfter}</span>
            </span>
          </p>
          <a href="#top" className="kv-press" style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 44, padding: "0 18px 0 14px", textDecoration: "none", color: "#FFD23F", fontWeight: 700, border: "2px solid var(--kv-shade)", borderRadius: "22px 22px 14px 14px" }}>
            <Icon size={20} stroke="#FFD23F" strokeWidth={2.4}><path d="M12 19V5" /><path d="M6 11l6-6 6 6" /></Icon>
            <span>{footerCopy.top}</span>
          </a>
        </div>
        <nav aria-label="Footer" className="kv-footer-nav" style={{ flex: "2 1 440px", maxWidth: 620, display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "28px 24px" }}>
          <div>
            <p id="footer-site" style={labelStyle}>{footerCopy.groups.site}</p>
            <ul aria-labelledby="footer-site" style={listStyle}>
              {home ? null : <li><Link href="/" className="kv-link" style={linkStyle}>{footerCopy.site.home}</Link></li>}
              <li>{home ? <a href="#nutriscan" className="kv-link" style={linkStyle}>{footerCopy.site.nutriscan}</a> : <Link href="/#nutriscan" className="kv-link" style={linkStyle}>{footerCopy.site.nutriscan}</Link>}</li>
              <li><Link href={links.work} className="kv-link" style={linkStyle}>{footerCopy.site.work}</Link></li>
              <li><Link href={links.blog} className="kv-link" style={linkStyle}>{footerCopy.site.blog}</Link></li>
              <li><Link href={links.resume} prefetch={false} className="kv-link" style={linkStyle}>{footerCopy.site.resume}</Link></li>
            </ul>
          </div>
          <div>
            <p id="footer-elsewhere" style={labelStyle}>{footerCopy.groups.elsewhere}</p>
            <ul aria-labelledby="footer-elsewhere" style={listStyle}>
              <li><a href={links.linkedin} className="kv-link" style={linkStyle}>LinkedIn</a></li>
              <li><a href={links.github} className="kv-link" style={linkStyle}>GitHub</a></li>
              <li><a href={links.x} className="kv-link" style={linkStyle}>X</a></li>
              <li><a href={links.medium} className="kv-link" style={linkStyle}>Medium</a></li>
            </ul>
          </div>
          <div>
            <p id="footer-contact" style={labelStyle}>{footerCopy.groups.contact}</p>
            <ul aria-labelledby="footer-contact" style={listStyle}>
              <li><a href={links.email} className="kv-link" style={linkStyle}>{emailAddress}</a></li>
            </ul>
          </div>
        </nav>
      </div>
      {/* Halfway between the base colour and its mid tint: the base colour alone is under 3:1 on the ink band, and
          text this large has to reach that. The mix is 3.3:1 or better in all ten colours. */}
      <p aria-hidden="true" className="kv-wordmark" style={{ margin: "30px 0 -0.05em", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(48px,14.8cqi,204px)", lineHeight: 1, letterSpacing: "-0.05em", whiteSpace: "nowrap", color: "color-mix(in srgb, var(--kv-primary), var(--kv-mid))", userSelect: "none" }}>{footerCopy.wordmark}</p>
    </footer>
  );
  return home ? footer : <div className="no-print" style={{ background: "var(--kv-ink)", color: "#FFF6E6", fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.5 }}>{footer}</div>;
}
