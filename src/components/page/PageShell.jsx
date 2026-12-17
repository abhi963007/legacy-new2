import { SmoothScroll } from "../kit/SmoothScroll";
import Navbar from "../layout/Navbar";
import SiteFooter from "../layout/SiteFooter";
import { ENQUIRE_CTA, NAV_ITEMS, SITE_NAME } from "../../data/site";
import { PAGE_PALETTE } from "./pageStyles";

/** Frame shared by every inner page: navbar, page content, footer. */
export default function PageShell({ children }) {
  return (
    <main
      data-button="outline"
      data-card="frame"
      data-pattern="none"
      style={PAGE_PALETTE}
      className="relative isolate overflow-clip bg-background text-foreground"
    >
      <SmoothScroll />
      <div className="kit-pattern" aria-hidden="true" />
      <Navbar brand={SITE_NAME} navItems={NAV_ITEMS} cta={ENQUIRE_CTA} />
      {children}
      <div id="footer">
        <SiteFooter />
      </div>
    </main>
  );
}
