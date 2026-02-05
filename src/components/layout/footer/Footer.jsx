import React from "react";
import styles from "./Footer.module.css";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        {/* Column 1: Brand */}
        <div className={styles.col}>
          <div className={styles.brand}>NS Life Sciences</div>
          <div className={styles.desc}>
            Nutraceuticals & Ingredients for Modern Wellness.
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className={styles.col}>
          <div className={styles.colTitle}>Quick Links</div>
          <ul className={styles.list}>
            <li><Link to="/" className={styles.link}>Home</Link></li>
            <li><Link to="/about" className={styles.link}>About</Link></li>
            <li><Link to="/products" className={styles.link}>Products</Link></li>
            <li><Link to="/blog" className={styles.link}>Blog</Link></li>
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div className={styles.col}>
          <div className={styles.colTitle}>Contact Us</div>
          <div className={styles.info}>Email: support@nslife.com</div>
          <div className={styles.info}>Tel: 02-123-4567</div>
          <div className={styles.info}>Bangkok, Thailand</div>
        </div>
      </div>

      <div className={styles.bottom}>
        © {new Date().getFullYear()} NS Life Sciences — All Rights Reserved.
      </div>
    </footer>
  );
}
