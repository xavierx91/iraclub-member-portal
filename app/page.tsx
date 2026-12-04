import Link from "next/link";
import Header from "../components/Header";
import { benefits } from "./components/benefits-data";

export default function Home() {
  const serviceName = process.env.NEXT_PUBLIC_SERVICE_NAME || "Investor's Pro Membership";
  const priceLabel = process.env.NEXT_PUBLIC_SERVICE_PRICE_LABEL || "$299/year";

  return (
    <>
      <Header />

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow">Investor&apos;s Pro Membership</div>
              <h1>Built for Members Who Want More</h1>
              <p>
                Add hundreds in value to your membership with exclusive tools, expert resources, and more support for your self-directed strategy for only $299/year.
              </p>
              <div className="hero-buttons">
                <Link className="btn btn-primary" href="/signup">Become a Member</Link>
                <Link className="btn btn-outline" href="/login">Member Login</Link>
              </div>
            </div>

            <div className="hero-card">
              <div className="eyebrow">Member Access</div>
              <h3>Everything you need after you enroll.</h3>
              <div className="check"><span className="check-badge">✓</span><span>Secure personal login</span></div>
              <div className="check"><span className="check-badge">✓</span><span>Access activated after payment</span></div>
              <div className="check"><span className="check-badge">✓</span><span>Member-only resources and services</span></div>
              <div className="check"><span className="check-badge">✓</span><span>Easy billing and account management</span></div>
            </div>
          </div>
        </section>

        <section id="benefits" className="section">
          <div className="container">
            <div className="section-title">
              <div className="eyebrow">Featured Benefits</div>
              <h2>Exclusive benefits built for investors.</h2>
              <p>
                Explore a few of the exclusive savings, tools,
                and resources available to Investor&apos;s Pro members.
              </p>
            </div>

            <div className="grid-3 homepage-benefits-grid">
              {benefits.slice(0, 3).map((benefit) => (
                <article
                  className="homepage-benefit-card"
                  key={benefit.name}
                >
                  <div className="homepage-benefit-logo">
                    <img src={benefit.logo} alt={benefit.name} />
                  </div>
                  <h3>{benefit.offer}</h3>
                  <p>{benefit.description}</p>
                </article>
              ))}
            </div>

            <div className="homepage-enroll">
              <Link className="btn btn-primary" href="/signup">
                Enroll to see all benefits
              </Link>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="section soft">
          <div className="container">
            <div className="section-title">
              <div className="eyebrow">How It Works</div>
              <h2>Unlock your benefits in three simple steps.</h2>
            </div>

            <div className="grid-3">
              <div className="step">
                <div className="step-number">1</div>
                <h3>Create your account</h3>
                <p>
                  Sign up for Investor&apos;s Pro by creating
                  your secure personal login.
                </p>
              </div>

              <div className="step">
                <div className="step-number">2</div>
                <h3>Become a member</h3>
                <p>
                  Complete your $299 annual membership
                  payment through our secure checkout.
                </p>
              </div>

              <div className="step">
                <div className="step-number">3</div>
                <h3>Explore your benefits</h3>
                <p>
                  Log in to your member dashboard to discover
                  exclusive savings, resources, and partner benefits.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="section">
          <div className="container">
            <div className="section-title">
              <div className="eyebrow">Membership</div>
              <h2>Built for members who want more.</h2>
              <p>Unlock exclusive services, partner resources and member perks for $299 per year.</p>
            </div>

            <div className="pricing-card">
              <div>
                <div className="eyebrow">Client Service</div>
                <h2>{serviceName}</h2>
                <p className="muted">Includes private member access plus exclusive partner links, resources, savings and member-only perks.</p>
              </div>
              <div>
                <div className="price">{priceLabel}</div>
                <div style={{height: 14}} />
                <Link className="btn btn-primary" href="/signup">Get Started</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="brand"><img src="/member-assets/ira-club-logo.png" alt="IRA Club" className="official-ira-logo" /></div>
          <small>© {new Date().getFullYear()} IRA Club. All rights reserved.</small>
        </div>
      </footer>
    </>
  );
}
