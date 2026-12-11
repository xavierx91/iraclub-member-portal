import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "../../../lib/supabase/server";
import "./page.css";

export default async function RobertHallPage() {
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
    <div className="pro-dashboard service-page robert-hall-page">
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

        <section className="service-intro">
          <div className="service-intro-main">
            <div className="robert-hall-logo-block">
              <img
                src="/member-assets/robert-hall-logo.png"
                alt="Robert Hall & Associates"
                className="robert-hall-logo"
              />

              <a
                href="https://roberthalltaxes.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                roberthalltaxes.com
              </a>
            </div>

            <h1>
              Get a Complimentary Tax Strategy Discovery Call
            </h1>
          </div>

          <button className="service-outline-button" disabled>
            VIEW WEBINAR &mdash; COMING SOON
          </button>
        </section>

        <section className="service-overview">
          <div className = "text-content">
            <h2>Company Overview</h2>

            <p>
              Since 1971, Robert Hall &amp; Associates has provided
              high-quality tax preparation and accounting services
              to businesses and residents of California. Founded
              by Robert Hall, who began preparing taxes for fellow
              teachers out of his garage, the firm grew through a
              commitment to personalized service, attention to
              detail, and helping clients navigate their tax needs
              with confidence.
            </p>
          </div>

          <div className="video-content">
            <iframe
              src="https://www.youtube.com/watch?v=UtfQ6pxQgEc"
              title="AIC Overview"
              allowFullScreen
            />
          </div>

        </section>

        <section className="service-overview">
          <h2>
            How Robert Hall &amp; Associates Supports IRA Club Members
          </h2>

          <ul>
            <li>
              Connect with a Client Solutions Advisor through a
              complimentary discovery call to discuss your
              individual tax needs and financial goals.
            </li>

            <li>
              Explore tax preparation, planning, and consulting
              services backed by experience serving real estate
              investors, business owners, and individuals.
            </li>

            <li>
              Identify relevant tax services and potential next
              steps through a personalized conversation about
              your needs.
            </li>
          </ul>
        </section>

        <section className="service-rate-panel robert-hall-rate-panel">
          <h2>Member Rate Details</h2>

          <div className="service-rate-row">
            <span>Investor&apos;s Pro Rate</span>
            <strong className="service-blue">FREE</strong>
          </div>

          <div className="service-rate-row">
            <span>Redeem</span>
            <div>
              <button
                type="button"
                className="robert-hall-redeem-button"
                disabled
              >
                Schedule a Discovery Call
              </button>
            </div>
          </div>
        </section>

        <section className="service-contact">
          <h2>Connect with Robert Hall &amp; Associates</h2>

          <div className="service-contact-inner">
            <img
              src="/member-assets/robert-hall-stephen.png"
              alt="Stephen Hall"
              style={{
                width: "200px",
                maxWidth: "100%",
                height: "200px",
                objectFit: "cover",
                objectPosition: "center top"
              }}
            />

            <div>
              <h3>Stephen Hall</h3>
              <h4>President</h4>

              {/* Title and direct contact details pending */}

              <p className="service-pending">
                Phone: 1(818) 242-4888<br></br>
                Email: <a href="mailto:roberthalltaxes@roberthalltaxes.com" style={{color:'#0066cc'}}> roberthalltaxes@roberthalltaxes.com </a>
              </p>
            </div>
          </div>
        </section>

      </main>

      <footer className="service-footer">
        <div className="pro-shell">
          <p>
            The discovery call does not include personalized
            tax advice, tax preparation, or a tax-planning
            engagement. Any subsequent paid services are
            scoped and priced separately.
          </p>
        </div>
      </footer>
    </div>
  );
}
