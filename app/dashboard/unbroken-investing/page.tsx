import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "../../../lib/supabase/server";

export default async function UnbrokenInvestingPage() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("membership_status")
    .eq("id", user.id)
    .single();

  if (profile?.membership_status !== "active") {
    redirect("/dashboard");
  }

  return (
    <div className="pro-dashboard service-page">
      <header className="service-header">
        <div className="pro-shell service-header-inner">
          <Link href="/dashboard" className="service-brand">
            <img
              src="/member-assets/ira-club-logo.png"
              alt="IRA Club"
            />
            <span>Investor&apos;s Pro</span>
          </Link>

          <Link href="/dashboard" className="service-back">
            &larr; Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="pro-shell service-content">
        <section
          className="service-intro"
          style={{ borderBottom: "4px solid #EA622F" }}
        >
          <div className="service-intro-main">
            <div style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              flexShrink: 0
            }}>
              <img
                src="/member-assets/unbroken-investing.png"
                alt="Unbroken Investing"
                style={{
                  width: "145px",
                  maxWidth: "100%",
                  height: "auto",
                  objectFit: "contain"
                }}
              />

              <div style={{
                marginTop: 16,
                marginBottom: 16
              }}>
                <a
                  href="https://UnbrokenInvesting.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "#EA622F",
                    fontWeight: 600
                  }}
                >
                  UnbrokenInvesting.com
                </a>
              </div>
            </div>

            <h1 style={{ color: "#EA622F" }}>
              Save $960/Year on Premium <br />
              Wealth-Building Membership
            </h1>
          </div>

          <button className="service-outline-button" disabled>
            VIEW WEBINAR &mdash; COMING SOON
          </button>
        </section>

        <section className="service-overview">
          <h2>Company Overview</h2>

          <p>
            Unbroken Investing helps investors build lasting wealth
            through cash flow, ownership, and meaningful relationships.
            Through its Wealth Creation Council, members gain access to
            experienced investors, business owners, and strategic
            conversations focused on building wealth with intention.
          </p>
        </section>

        <section className="service-overview">
          <h2>
            How Unbroken Investing Supports IRA Club Members
          </h2>

          <ul>
            <li>
              Get personalized 1-on-1 onboarding and a 90-day
              wealth-building blueprint to help put your financial
              goals into action.
            </li>

            <li>
              Join a Wealth Advisor Circle of 8&ndash;10 investors
              who meet twice monthly to share insights, address
              challenges, and make more informed investing decisions.
            </li>

            <li>
              Access private investment opportunities, connect with
              fellow wealth builders, and attend quarterly live events
              to expand your knowledge and network.
            </li>
          </ul>
        </section>

        <section
          className="service-rate-panel unbroken-rate-panel"
          style={{ borderTop: "4px solid #EA622F" }}
        >
          <h2 style={{ color: "#EA622F" }}>
            Member Rate Details
          </h2>

          <div className="service-rate-row">
            <span>Standard Rate</span>
            <strong>$397/month</strong>
          </div>

          <div className="service-rate-row">
            <span>Investor&apos;s Pro Rate</span>
            <strong style={{ color: "#EA622F" }}>
              $317/month
            </strong>
          </div>

          <div className="service-rate-row">
            <span>Discount applies to</span>
            <strong>Standard Membership Price</strong>
          </div>

          <div className="service-rate-row">
            <span>Redeem</span>

            <div>
              <a
                href="https://partner.unbrokeninvesting.com/iraclub"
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
                Access Standard Membership
              </a>
            </div>
          </div>
        </section>

        <section className="service-contact">
          <h2>Connect with Unbroken Investing</h2>

          <div className="service-contact-inner">
            <img
              src="/member-assets/unbroken-steve-lawson.png"
              alt="Steve Lawson"
              style={{
                width: "200px",
                maxWidth: "100%",
                height: "200px",
                objectFit: "cover",
                objectPosition: "center top"
              }}
            />

            <div>
              <h3>Steve Lawson</h3>

              <p>Founder</p>

              <p style={{
                fontSize: "13px",
                lineHeight: 1.6,
                maxWidth: "420px",
                marginBottom: 16
              }}>
                Best-Selling Author, 2026 Author of the Year in
                Finance &amp; Money from the International Impact
                Book Awards
              </p>

              <p>
                <a href="tel:+13174466026">
                  317-446-6026
                </a>
              </p>

              <a
                href="mailto:Steve@UnbrokenInvesting.com"
                className="service-contact-button"
              >
                CONNECT WITH STEVE
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
