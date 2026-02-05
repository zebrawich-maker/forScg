import React from "react";
import styles from "./AboutSection.module.css";
import aboutImg from "../../../assets/images/aboutus.png"; // ปรับ path ตามโปรเจกต์ของคุณ

export default function AboutSection() {
  return (
    <section className={styles.aboutSection} style={{marginBottom: "12rem"}}>
      <div className={styles.contentWrapper}>
        <div className={styles.textColumn}>
          <h3 className={styles.title}>About NS Life Sciences</h3>
          <p className={styles.description}>
            NS Life Sciences combines scientific research with modern
            manufacturing to deliver high-quality nutraceuticals and cosmetic
            ingredients. Our R&D and production adhere to strict quality
            controls and global standards.
          </p>
          <a href="/about" className={styles.readMoreBtn}>
            Read more
          </a>
        </div>

        <div className={styles.imageColumn}>
          <img src={aboutImg} alt="about" className={styles.image} />
        </div>
      </div>
    </section>
  );
}