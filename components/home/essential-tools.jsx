import { useEffect, useState } from "react";
import styles from "../../styles/essential-tools.module.css";
import img1 from "../../app/assets/essential/image1.png";
import img2 from "../../app/assets/essential/image2.png";
import img3 from "../../app/assets/essential/image3.png";
import img4 from "../../app/assets/essential/image4.png";
import img5 from "../../app/assets/essential/image5.png";
import img6 from "../../app/assets/essential/image6.png";
import img7 from "../../app/assets/essential/image7.png";
import img8 from "../../app/assets/essential/image8.png";
import Image from "next/image";
function EssentialTools() {
  const [visibleCards, setVisibleCards] = useState([]);
  const [activeIndex, setActiveIndex] = useState(7); // track active card

  const tools = [
    {
      title: "Payments",
      description:
        "Responsibly sourced woods and eco-friendly fabrics for a better tomorrow.",
      icon: img1,
    },
    {
      title: "Analytics",
      description: "Understand your growth with smart, built-in analytics.",
      icon: img2,
    },
    {
      title: "Newsletters",
      description: "build your audience with engaging, branded newsletter.",
      icon: img3,
    },
    {
      title: "Pages",
      description:
        "Showcase your expertise with a personal profile that sells for you.",
      icon: img4,
    },
    {
      title: "Contact",
      description:
        "Organize your contacts and turn them into your most valuable asset., ",
      icon: img5,
    },
    {
      title: "Emails",
      description:
        "Showcase your expertise with a personal profile that sells for you.",
      icon: img6,
    },
    {
      title: "Co-sell network",
      description:
        "Collaborate with others to sell more without ad spend or extra effort.",
      icon: img7,
    },
    {
      title: "Enterprise plan",
      description:
        "Full white-label platform hosted on a dedicated, auto-scaling server. Includes branding freedom, private content protection, and 24/7 service availability.",
      icon: img8,
    },
  ];

  const gradientBackground =
    "linear-gradient(135deg, #4D5D69 0%, #A16A6B 100%)";
  const gradientTextColor =
    "radial-gradient(circle, #FBFD89 60%, #FFD900 100%)";

  const gradientTextStyle = {
    background: gradientTextColor,
    WebkitBackgroundClip: "text",
    colo: "#fff",
    WebkitTextFillColor: "transparent",
    transition: "all 0.4s ease",
  };

  useEffect(() => {
    tools.forEach((_, index) => {
      setTimeout(() => {
        setVisibleCards((prev) => [...prev, index]);
      }, index * 220); // 700ms delay per card for smooth stagger
    });
  }, []);

  return (
    <section className={styles.essentialTools}>
      <div className={styles.essentialToolsContainer}>
        {/* Header */}
        <div className={styles.essentialToolsHeader}>
          <span className={styles.badge}>ESSENTIAL TOOLS</span>
          <h1 className={styles.mainTitle}>
            Essential Tools
            <br />
            Zero Distractions
          </h1>
          <p className={styles.subtitle}>
            Create diverse products on the platform and leverage our powerful
            tools to drive sales within and beyond GrowHubs.
          </p>
        </div>

        {/* Tools Grid */}
        <div className={styles.toolsGrid}>
          {tools.map((tool, index) => {
            const isActive = activeIndex === index;

            return (
              <div
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`${styles.toolCard} ${
                  visibleCards.includes(index) ? styles.visible : ""
                }`}
                style={{
                  background: isActive ? gradientBackground : "#fff", // active background
                  color: isActive ? gradientTextStyle.background : "#1a1a1a", // active text color
                  transitionDelay: `${index * 220}ms`, // stagger fade-in
                }}
                onMouseEnter={(e) => {
                  //   e.currentTarget.style.background = gradientBackground;
                  e.currentTarget.style.color = gradientTextColor;
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.background = "#fff";
                    e.currentTarget.style.color = "#1a1a1a";
                  }
                }}
              >
                <div className={styles.toolHeader}>
                  <h3
                    style={isActive ? gradientTextStyle : {}}
                    className={styles.toolTitle}
                  >
                    {tool.title}
                  </h3>
                  <div className={styles.toolIcon}>
                    <Image
                      height={40}
                      width={40}
                      src={tool.icon}
                      alt="image"
                    ></Image>
                  </div>
                </div>
                <p
                  style={isActive ? { color: "#fff" } : {}}
                  className={styles.toolDescription}
                >
                  {tool.description}
                </p>
                <a
                  className={styles.learnMore}
                  style={isActive ? gradientTextStyle : {}}
                >
                  Learn more{" "}
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <radialGradient
                        id="goldGradient"
                        cx="50%"
                        cy="50%"
                        r="70%"
                      >
                        <stop offset="0%" stopColor="#FBFD89" />
                        <stop offset="100%" stopColor="#FFD900" />
                      </radialGradient>
                    </defs>

                    <path
                      d="M5 12h12M13 6l6 6-6 6"
                      stroke={isActive ? "url(#goldGradient)" : "#9d6906"}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </svg>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default EssentialTools;
