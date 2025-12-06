import styles from "../../styles/hero-section.module.css";
import GlowingEllipses from "../glowing-ellipses";

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <GlowingEllipses />

      <div className={styles.content}>
        <div className={styles.textContainer}>
          {/* Header Badge */}
          <div className={styles.badge}>
            <span className={styles.badgeText}>BUILD FOR YOU</span>
          </div>

          {/* Main Heading */}
          <h1 className={styles.heading}>
            Built for Creators.
            <br />
            <span className={styles.highlight}>Powered for Profit</span>
          </h1>

          {/* Subheading */}
          <p className={styles.subheading}>
            Create and sell courses, consulting services, and communities - with
            Zero marketing cost and a built-in sales network.
          </p>

          {/* CTA Section */}
          <div className={styles.ctaContainer}>
            <input
              type="text"
              placeholder="Enter Your Email Here"
              className={styles.emailInput}
            />
            <button className={styles.ctaButton}>
              Start for Free
              <span className={styles.buttonSubtext}>
                No credit card required
              </span>
            </button>
          </div>

          {/* Legal text */}
          <p className={styles.legalText}>
            By proceeding you agree to our Platform terms & Privacy Notice
          </p>
        </div>
        {/* Stats Section */}
        <div className={styles.statsContainer}>
          <div className={styles.statsHeader}>
            <h2 className={styles.statsTitle}>
              Sell from day one - even with zero audience
            </h2>
            <button className={styles.calculatorBtn}>Open calculator</button>
          </div>

          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>CO-SELLERS IN NETWORK</div>
              <div className={styles.statNumber}>21,500+</div>
              <div className={styles.statSubtext}>
                People who can co-promote
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>EXPECTED BUYERS / MONTH</div>
              <div className={styles.statNumber}>86</div>
              <div className={styles.statSubtext}>
                With zero personal audience
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>EST. MRR AT US$/MO</div>
              <div className={styles.statNumber}>US$774</div>
              <div className={styles.statSubtext}>From membership sales</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>EARN W/O A PRODUCT</div>
              <div className={styles.statNumber}>US$300</div>
              <div className={styles.statSubtext}>Just by co-selling</div>
            </div>
          </div>

          {/* Banner */}
          <div className={styles.bannerBox}>
            <p className={styles.bannerText}>
              <span>
                Unlike Kajabi, Teachable, or Skool, Growhubs helps you find and
                convert clients inside the platform so you can sell from day
                one.
              </span>
              <span>
                Unlike Kajabi, Teachable, or Skool, Growhubs helps you find and
                convert clients inside the platform so you can sell from day
                one.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
