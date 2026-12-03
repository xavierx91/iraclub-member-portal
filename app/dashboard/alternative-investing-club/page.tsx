import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "../../../lib/supabase/server";

export default async function AlternativeInvestingClubPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("membership_status")
    .eq("id", user.id)
    .single();

  if (profile?.membership_status !== "active") redirect("/dashboard");

  return (
    <div className="pro-dashboard service-page">
      <header className="service-header">
        <div className="pro-shell service-header-inner">
          <Link href="/dashboard" className="service-brand">
            <img src="/member-assets/ira-club-logo.png" alt="IRA Club" />
            <span>Investor&apos;s Pro</span>
          </Link>
          <Link href="/dashboard" className="service-back">← Back to Dashboard</Link>
        </div>
      </header>

      <main className="pro-shell service-content">
        <section className="service-intro">
          <div>
            <img className="service-capital-logo" src="/member-assets/alternative-investing-club.png" alt="Alternative Investing Club" />
            <div><a href="https://alternativeinvestingclub.com/" target="_blank" rel="noopener noreferrer">alternativeinvestingclub.com</a></div>
          </div>
          <button className="service-outline-button" disabled>VIEW WEBINAR — COMING SOON</button>
        </section>

        <section className="service-overview">
          <h2>Company Overview</h2>
          {["Alternative Investing Club is an active community on a mission to empower 10,000 families to achieve financial freedom through passive private market investments\u2014without taking unnecessary gambles. By combining our community\u2019s collective purchasing power with rigorous group due diligence and a data-driven underwriting framework, we help investors navigate private markets with confidence. We prioritize downside protection, transparent communication, and risk-adjusted returns, focusing on asset-backed strategies like private debt and cash-flowing commercial real estate to secure strong income while capturing long-term upside."].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>

        <section className="service-overview">
          <h2>How Alternative Investing Club Supports IRA Club Members</h2>
          <ul>{["Expand access to private market investments through collective purchasing power and institutional-level investment opportunities.", "Strengthen your due diligence with collaborative research evaluating sponsors, assets, financial structures, and potential risks.", "Explore diversification beyond traditional markets through private debt, cash-flowing commercial real estate, and other asset-backed investments."].map((point) => <li key={point}>{point}</li>)}</ul>
        </section>

        <section className="service-rate-panel">
          <h2>Member Rate Details</h2>
          <div className="service-rate-row"><span>Standard Rate</span><strong>Details coming soon</strong></div>
          <div className="service-rate-row"><span>Investor&apos;s Pro Rate</span><strong className="service-blue">Details coming soon</strong></div>
          <div className="service-rate-row">
            <span>Redeem</span>
            <span className="service-pending">Member benefit details coming soon</span>
          </div>

        </section>

        <section className="service-contact">
          <h2>Connect with Alternative Investing Club</h2>
          <div className="service-contact-inner">
            <img src="/member-assets/aic-micy.jpg" alt="Micy Liu" style={{ width: "200px", maxWidth: "100%", height: "200px", objectFit: "cover" }} />
            <div>
              <h3>Micy Liu</h3>
              <p>Partner, Alternative Investing Club</p><p><a href="tel:+14793328775">479-332-8775</a></p><p><a href="mailto:micy@alternativeinvestingclub.com">micy@alternativeinvestingclub.com</a></p>
              <a href="mailto:micy@alternativeinvestingclub.com" className="service-contact-button">
                CONNECT WITH MICY
              </a>

            </div>
          </div>
        </section>
      </main>


    </div>
  );
}
