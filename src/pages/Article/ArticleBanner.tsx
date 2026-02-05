// ArticleBanner.tsx
import React, { memo } from 'react'; // import memo
import styles from './ArticleBanner.module.css';
import { ArticleData } from './data';

interface ArticleBannerProps {
  data: ArticleData;
}

// ใช้ memo ครอบ Component ไว้
const ArticleBanner: React.FC<ArticleBannerProps> = memo(({ data }) => {
  return (
    <div className={styles.bannerContainer}>
      {/* ใช้ loading="lazy" ช่วยลดภาระถ้าโหลดรูปเยอะ */}
      <img
        src={data.image}
        alt={data.title}
        className={styles.bgImage}
        loading="lazy" 
      />
      <div className={styles.overlay}></div>

      <div className={styles.contentWrapper}>
        <h1 className={styles.title}>{data.title}</h1>
        <p className={styles.description}>
          {data.description}
        </p>
        <button
          className={styles.readMoreBtn}
          onClick={(e) => {
            e.stopPropagation();
            window.location.href = "#";
          }}
        >
          อ่านต่อ
        </button>
      </div>
    </div>
  );
});

export default ArticleBanner;