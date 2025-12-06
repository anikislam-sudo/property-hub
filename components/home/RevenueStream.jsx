import { useState } from "react";
import styles from "../../styles/RevenueStream.module.css";
import img1 from "../../app/assets/tab/image1.svg";
import img2 from "../../app/assets/tab/image2.svg";
import img3 from "../../app/assets/tab/image3.svg";
import img4 from "../../app/assets/tab/image4.svg";
import img5 from "../../app/assets/tab/image5.svg";
import img6 from "../../app/assets/tab/image6.svg";
import img7 from "../../app/assets/tab/image7.svg";
import img8 from "../../app/assets/tab/DALL·E 2024-08-21 22.58.08 - A realistic image of a virtual coaching session taking place via video call. The scene shows a professional coach on a laptop screen, engaged in a one 1.png";
import Image from "next/image";

function RevenueStream() {
  const [activeTab, setActiveTab] = useState("courses");

  const tabs = [
    { id: "courses", label: "Courses", icon: img1 },
    { id: "communities", label: "Communities", icon: img2 },
    { id: "coaching", label: "Coaching & Consulting", icon: img3 },
    { id: "merchandise", label: "Merchandise", icon: img4 },
    { id: "podcasts", label: "Podcasts", icon: img5 },
    { id: "events", label: "Events", icon: img6 },
    { id: "brokerage", label: "Brokerage", icon: img7 },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.badge}>DIVERSIFY REVENUE STREAM</div>

        <h1 className={styles.heading}>
          Maximise earnings with
          <br />
          limitless revenue streams.
        </h1>

        <p className={styles.subheading}>
          Create and sell courses, consulting services, and communities - with
          Zero
          <br />
          marketing cost and a built-in sales network.
        </p>
      </div>

      <div className={styles.tabsContainer}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`${styles.tab} ${
              activeTab === tab.id ? styles.tabActive : styles.tabInactive
            }`}
            onClick={() => setActiveTab(tab.id)}
          >
            <Image src={tab.icon} className={styles.tabIcon} alt="" />
            <span className={styles.tabLabel}>{tab.label}</span>
          </button>
        ))}
      </div>

      <div className={styles.heroWrapper}>
        <div className={styles.heroContainer}>
          <div className={styles.contentSection}>
            <h3 className={styles.heroTitle}>Courses</h3>

            <p className={styles.heroDescription}>
              Turn your knowledge into structured, sellable products.
            </p>

            <p className={styles.heroDescription}>
              Build online, drip, academic, or challenge-based courses with
              built-in tools for gamification, accountability, and engagement.
            </p>

            <p className={styles.heroDescription}>
              Every course is optimized to deliver value and generate recurring
              income.
            </p>

            <button className={styles.learnMoreBtn}>Learn More</button>
          </div>

          <div className={styles.imageSection}>
            <div className={styles.laptopFrame}>
              <div className={styles.screenContent}>
                {/* <div className={styles.instructorImage}></div> */}
                <Image src={img8} alt="image"></Image>
                <div className={styles.courseCard}>
                  <div className={styles.courseBadge}>PT 01</div>

                  <div className={styles.courseInfo}>
                    <div className={styles.courseTitle}>
                      Lady Dentaa Amoateng MBE
                    </div>

                    <div className={styles.courseMeta}>
                      <span>54 min</span>
                      <span>Oct 17, 2026</span>
                    </div>
                  </div>

                  <div className={styles.playButton}>▶</div>
                </div>
                <div className={styles.subscribeBadgeContainer}>
                  <div className={styles.subscribeBadge}>
                    Subscribe for $5.00/mo
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.deskHand}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RevenueStream;
