import React from "react";
import styles from "../../styles/Testimonials.module.css";
import Image from "next/image";
import videoThumbnail from "../../app/assets/testimonial/Frame.png";
import avatar from "../../app/assets/testimonial/Frame (1).png";
const Testimonials = () => {
  return (
    <div className={styles.container}>
      <div className={styles.heroSection}>
        <div className={styles.badge}>TESTIMONIALS</div>
        <h3 className={styles.heading}>
          Trusted by Creators
          <br />& Proven by Results.
        </h3>
        <p className={styles.subtitle}>
          See how others grow with Growhubs — real stories, real success.
        </p>
      </div>

      <div className={styles.cardsWrapper}>
        <div className={styles.cardsScroller}>
          {[1, 2, 3].map((i) => (
            <div className={styles.testimonialCard} key={i}>
              <div className={styles.videoSection}>
                <Image
                  src={videoThumbnail}
                  alt="Video thumbnail"
                  className={styles.videoThumbnail}
                  width={454}
                  height={487}
                />
                {/* <div className={styles.playButton}>
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                    <circle
                      cx="20"
                      cy="20"
                      r="20"
                      fill="rgba(255,255,255,0.9)"
                    />
                    <path d="M16 12L28 20L16 28V12Z" fill="#4A1942" />
                  </svg>
                </div> */}
              </div>

              <div className={styles.contentSection}>
                <div className={styles.header}>
                  <div className={styles.profileInfo}>
                    <Image
                      src={avatar}
                      alt="Iva Ryan"
                      height={64}
                      width={64}
                      // className={styles.avatar}
                    />
                    <div className={styles.profileText}>
                      <h3 className={styles.name}>Iva Ryan</h3>
                      <p className={styles.role}>
                        Marketing manager at{" "}
                        <span className={styles.company}>Adobe</span>
                      </p>
                    </div>
                  </div>
                  <div className={styles.rating}>
                    <span className={styles.star}>★</span>
                    <span className={styles.star}>★</span>
                    <span className={styles.star}>★</span>
                    <span className={styles.starEmpty}>★</span>
                    <span className={styles.starEmpty}>★</span>
                  </div>
                </div>

                <div className={styles.tags}>
                  <span className={styles.tag}>Content Creator</span>
                  <span className={styles.tag}>Youtuber</span>
                  <span className={styles.tag}>Growth Expert</span>
                </div>

                <div className={styles.testimonialText}>
                  <p>
                    I recently had the opportunity to use the platform, and I
                    must say, the feature that allows you to set your own
                    commission is a game changer!
                  </p>
                </div>

                <div className={styles.stats}>
                  <div className={styles.amount}>$2M</div>
                  <div className={styles.statsLabel}>EARNED IN HELENUIL</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
