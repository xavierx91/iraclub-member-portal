import { redirect } from "next/navigation";
import Link from "next/link";
import { Merriweather, Open_Sans } from "next/font/google";
import { createClient } from "../../../lib/supabase/server";

const headings = Merriweather({
  subsets: ["latin"],
  weight: "700",
  variable: "--alt-bridge-heading"
});

const body = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--alt-bridge-body"
});

export default async function AltBridgeGroupPage() {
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
    <div className={`pro-dashboard service-page alt-bridge-page ${headings.variable} ${body.variable}`}>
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

        <section className="service-intro alt-bridge-intro">
          <div className="service-intro-main">
            <div className="alt-bridge-logo-block">
              <img
                src="/member-assets/alt-bridge-logo.png"
                alt="Alt Bridge Group"
                className="alt-bridge-logo"
              />

              <a
                href="https://altbridgegroup.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                altbridgegroup.com
              </a>
            </div>

            <h1>
              Get Free Access to Lower-Fee TIC Investment Opportunities
            </h1>
          </div>

          <button className="service-outline-button" disabled>
            VIEW WEBINAR &mdash; COMING SOON
          </button>
        </section>

        <section className="service-overview">
          <h2>Company Overview</h2>

          <p>
            Alt Bridge Group is a Dallas-Fort Worth real estate
            operator specializing in Tenant-in-Common (TIC)
            investments for 1031 exchange investors. Through
            deeded ownership in completed, newly built properties,
            investors can maintain real estate ownership without
            handling day-to-day property management. Alt Bridge
            Group provides in-house leasing, operations,
            maintenance, owner reporting, and eventual property
            sales, with a lower-fee structure than traditional
            DST offerings.
          </p>
        </section>

        <section className="service-overview">
          <h2>
            How Alt Bridge Group Supports IRA Club Members
          </h2>

          <ul>
            <li>
              Explore deeded Tenant-in-Common (TIC) ownership
              in completed, newly built properties, with potential
              eligibility as 1031 exchange replacement property.
            </li>

            <li>
              Reduce day-to-day property responsibilities with
              in-house management covering leasing, operations,
              maintenance, owner reporting, and eventual
              property sales.
            </li>

            <li>
              Evaluate potential replacement properties through
              an individualized process that considers exchange
              equity, debt replacement needs, deadlines, and
              investment goals.
            </li>
          </ul>
        </section>

        <section className="service-rate-panel alt-bridge-rate-panel">
          <h2>Member Rate Details</h2>

          <div className="service-rate-row">
            <span>Investor&apos;s Pro Rate</span>
            <strong>FREE</strong>
          </div>
        </section>

        <section className="service-contact">
          <h2>Connect with Alt Bridge Group</h2>

          <div className="service-contact-inner">
            <img
              src="/images/justice-bowers.jpg"
              alt="Justice Bowers - Real Estate Advisor"
              width={180}
              height={225}
              style={{
                width: "180px",
                maxWidth: "100%",
                height: "auto",
                aspectRatio: "4 / 5",
                objectFit: "cover",
                objectPosition: "center top",
                borderRadius: "8px",
                flexShrink: 0,
              }}
            />

            <div>
              <h3>Justice Bowers</h3>
              <p>Real Estate Advisor</p>

              <p>
                <a href="tel:+18176149418">
                  817-614-9418
                </a>
              </p>

              <a
                href="mailto:Justice@thepeak.group"
                className="service-contact-button alt-bridge-contact-button"
              >
                CONNECT WITH JUSTICE
              </a>
            </div>
          </div>
        </section>

      </main>

      <footer className="service-footer alt-bridge-footer">
        <div className="pro-shell">
          <p>
            This is for informational purposes only and is not
            tax, legal or investment advice. Whether a TIC
            qualifies for an exchange and how it&apos;s taxed
            should be confirmed by the investor&apos;s own tax
            and legal advisors.
          </p>
        </div>
      </footer>
    </div>
  );
}
