import '../global/global.css';
import GlobalNavbar from '../global/GlobalNavbar';
import GlobalHero from '../global/GlobalHero';
import GlobalPerks from '../global/GlobalPerks';
import GlobalPricing from '../global/GlobalPricing';
import GlobalFinalCta from '../global/GlobalFinalCta';
import GlobalFeedback from '../global/GlobalFeedback';
import GlobalFooter from '../global/GlobalFooter';

export default function GlobalHomePage() {
  return (
    <div className="global-page">
      <GlobalNavbar />
      <main>
        <GlobalHero />
        <GlobalPerks />
        <GlobalPricing />
        <GlobalFinalCta />
        <GlobalFeedback />
      </main>
      <GlobalFooter />
    </div>
  );
}
