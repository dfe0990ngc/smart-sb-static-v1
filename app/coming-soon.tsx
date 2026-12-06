import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Coming Soon — SMART-SB',
  description:
    'This section of the SMART-SB public portal of the Sangguniang Bayan of Sta. Cruz, Davao del Sur is coming soon.',
  alternates: { canonical: '/coming-soon' },
  robots: { index: false, follow: true },
};

export default function ComingSoonPage() {
  return (
    <section className="coming-soon-section" aria-labelledby="coming-soon-title">
      <div className="container coming-soon-inner">
        <img src="/images/smart-sb.png" alt="SMART-SB" className="coming-soon-logo" />
        <span className="coming-soon-badge">Coming Soon</span>
        <h1 id="coming-soon-title">
          We&apos;re building something <span className="text-primary">SMARTER</span>
        </h1>
        <p>
          This section of the SMART-SB public portal is still under development. The Sangguniang Bayan of
          Sta. Cruz, Davao del Sur is working to bring it to you soon.
        </p>
        <div className="coming-soon-progress" role="progressbar" aria-label="Under development" aria-valuetext="Under development">
          <span />
        </div>
        {/* <div className="hero-actions">
          <Link className="primary-action" href="/">
            ← Back to Home
          </Link>
          <Link className="secondary-action" href="/documents/">
            Browse Legislations 🗁
          </Link>
        </div> */}
      </div>
    </section>
  );
}
