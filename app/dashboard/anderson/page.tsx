import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "../../../lib/supabase/server";

export default async function AndersonPage() {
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
                src="/member-assets/anderson.png"
                alt="Anderson Advisors"
              />
              <div style={{ marginTop: 12, marginBottom: 12 }}>
                <a
                  href="https://www.andersonadvisors.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#02A1DD", fontWeight: 600 }}
                >
                  www.andersonadvisors.com
                </a>
              </div>
            </div>
            <h1>
              Free Strategy Session with an Anderson Advisors Advisor
            </h1>
          </div>
          <button className="service-outline-button" disabled>
            VIEW WEBINAR — COMING SOON
          </button>
        </section>

        <section className="service-overview">
          <h2>Company Overview</h2>
          {["Anderson Advisors is a business planning and consulting firm helping entrepreneurs, investors, and business owners build, structure, and protect their financial futures. Founded in 1999, the firm provides legal, tax, and strategic planning services designed to help clients make informed decisions, protect their assets, and pursue long-term financial success.", "Serving real estate investors, stock traders, solopreneurs, and business owners nationwide, Anderson Advisors combines decades of experience with a nationwide team and global partnerships to deliver personalized planning and support. Its approach centers on helping clients Preserve, Protect, and Prosper."].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>

        <section className="service-overview">
          <h2>How Anderson Advisors Supports IRA Club Members</h2>
          <ul>{["Structure real estate investments and business ventures with strategic LLC formation, entity management, and legal planning.", "Develop proactive tax and asset protection strategies to help minimize tax burdens, manage liability, and safeguard investment assets.", "Build a stronger long-term financial foundation with estate planning, retirement strategies, and ongoing education through workshops and expert guidance."].map((point) => <li key={point}>{point}</li>)}</ul>
        </section>

        <section className="service-rate-panel">
          <h2>Member Rate Details</h2>

          <div className="service-rate-row">
            <span>Standard Rate</span>
            <strong>$0 (Free)</strong>
          </div>

          <div className="service-rate-row">
            <span>Investor&apos;s Pro Rate</span>
            <strong className="service-blue">FREE</strong>
          </div>

          <div className="service-rate-row">
            <span>Discount applies to</span>
            <strong>All Investor&apos;s Pro members</strong>
          </div>

          <div className="service-rate-row">
            <span>Exclusions &amp; Restrictions</span>
            <strong>None</strong>
          </div>
        </section>

        <section className="service-contact">
          <h2>Connect with Anderson Advisors</h2>
          <div className="service-contact-inner">
            <img src="/member-assets/anderson-patti.png" alt="Patti Peery" style={{ width: "200px", maxWidth: "100%", height: "200px", objectFit: "cover" }} />
            <div>
              <h3>Patti Peery</h3>
              <p>Affiliate Program Manager</p><p><a href="tel:+18007064741">1-800-706-4741</a></p>
              <a href="mailto:affiliates@andersonadvisors.com" className="service-contact-button">
                CONNECT WITH PATTI
              </a>

            </div>
          </div>
        </section>
      </main>


    </div>
  );
}
