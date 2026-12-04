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
          <div className="service-intro-main">
            <div style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              flexShrink: 0
            }}>
              <img
                className="service-capital-logo"
                src="/member-assets/alternative-investing-club.png"
                alt="Alternative Investing Club"
              />
              <div style={{ marginTop: 12, marginBottom: 12 }}>
                <a
                  href="https://alternativeinvestingclub.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#02A1DD", fontWeight: 600 }}
                >
                  alternativeinvestingclub.com
                </a>
              </div>
            </div>
            <h1>
              Get Full Access to Alternative Investing Club (A $588 Value) FREE
            </h1>
          </div>
          <button className="service-outline-button" disabled>
            VIEW WEBINAR — COMING SOON
          </button>
        </section>

        <section className="service-overview">
          <h2>Company Overview</h2>
          {["Alternative Investing Club is an active community on a mission to empower 10,000 families to achieve financial freedom through passive private market investments\u2014without taking unnecessary gambles. By combining our community\u2019s collective purchasing power with rigorous group due diligence and a data-driven underwriting framework, we help investors navigate private markets with confidence. We prioritize downside protection, transparent communication, and risk-adjusted returns, focusing on asset-backed strategies like private debt and cash-flowing commercial real estate to secure strong income while capturing long-term upside."].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>

        <section className="service-overview">
          <h2>How Alternative Investing Club Supports IRA Club Members</h2>
          <ul>
            <li>
              Access 200+ recorded expert sessions, community discussions,
              and a network of trusted financial professionals experienced
              in alternative investments.
            </li>
            <li>
              Explore curated deal flow, participate in deal clinics,
              and connect with other passive investors to evaluate
              potential opportunities.
            </li>
            <li>
              Strengthen your investment research through collaborative
              group due diligence, educational resources, and dedicated
              investor meetings.
            </li>
          </ul>
        </section>

        <section className="service-rate-panel aic-rate-panel">
          <h2>Member Rate Details</h2>

          <div className="service-rate-row">
            <span>Standard Rate</span>
            <strong>$588</strong>
          </div>

          <div className="service-rate-row">
            <span>Investor&apos;s Pro Rate</span>
            <strong className="service-blue">FREE</strong>
          </div>

          <div className="service-rate-row">
            <span>Discount applies to</span>
            <strong>
              Investors who complete the pre-qualification form
              for Premium Membership.
            </strong>
          </div>

          <div className="service-rate-row">
            <span>Redeem</span>
            <strong>Complete pre-qualification form</strong>
          </div>

          <div style={{ marginTop: 20 }}>
            <a
              href="https://alternativeinvestingclub.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="service-contact-button"
              style={{
                backgroundColor: "#111111",
                borderColor: "#111111",
                color: "#ffffff",
                borderRadius: 0,
                textAlign: "center",
                whiteSpace: "normal",
                maxWidth: "100%",
                boxSizing: "border-box"
              }}
            >
              COMPLETE PRE-QUALIFICATION FORM
            </a>
          </div>
        </section>

        <section className="service-contact">
          <h2>Connect with Alternative Investing Club</h2>
          <div className="service-contact-inner">
            <img src="/member-assets/aic-micy.jpg" alt="Micy Liu" style={{ width: "200px", maxWidth: "100%", height: "200px", objectFit: "cover" }} />
            <div>
              <h3>Micy Liu</h3>
              <p>Partner, Alternative Investing Club</p><p><a href="tel:+14793328775">479-332-8775</a></p>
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
