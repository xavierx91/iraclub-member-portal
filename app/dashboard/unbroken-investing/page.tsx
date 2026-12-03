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
          <div>
            <img
              src="/member-assets/unbroken-investing.png"
              alt="Unbroken Investing"
              style={{
                width: "220px",
                maxWidth: "100%",
                height: "auto",
                objectFit: "contain"
              }}
            />

            <div className="service-pending">
              Website link coming soon
            </div>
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
              Connect with experienced investors and business
              owners to expand your network.
            </li>
            <li>
              Gain new perspectives on wealth-building strategies
              and alternative investments.
            </li>
            <li>
              Make more informed decisions through collaborative
              discussions and shared experience.
            </li>
          </ul>
        </section>

        <section
          className="service-rate-panel"
          style={{ borderTop: "4px solid #EA622F" }}
        >
          <h2>Member Rate Details</h2>

          <div className="service-rate-row">
            <span>Standard Rate</span>
            <strong>Details coming soon</strong>
          </div>

          <div className="service-rate-row">
            <span>Investor&apos;s Pro Rate</span>
            <strong style={{ color: "#EA622F" }}>
              Details coming soon
            </strong>
          </div>

          <div className="service-rate-row">
            <span>Redeem</span>
            <span className="service-pending">
              Member benefit details coming soon
            </span>
          </div>
        </section>

        <section className="service-contact">
          <h2>Connect with Unbroken Investing</h2>
          <p>Partner contact information coming soon.</p>
        </section>
      </main>
    </div>
  );
}