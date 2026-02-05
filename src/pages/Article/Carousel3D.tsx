// Carousel3D.tsx
import React, { useState } from 'react';
import styles from './Carousel3D.module.css';
import ArticleBanner from './ArticleBanner';
import { articles } from './data';

const Carousel3D: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % articles.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + articles.length) % articles.length);
  };

  const getCardStyle = (index: number): React.CSSProperties => {
    const total = articles.length;
    let offset = (index - activeIndex);
    
    // Logic Loop
    if (offset > total / 2) offset -= total;
    if (offset < -total / 2) offset += total;

    const absOffset = Math.abs(offset);
    
    // --- Config ปรับความซ้อนและความแคบ ---
    
    // 1. X_OFFSET: ลดลงเหลือ 8% (เดิม 15%) เพื่อบีบให้แคบเข้ามา (Squeeze)
    const X_OFFSET = 8; 
    
    // 2. Z_DEPTH: ลดระยะความลึกให้ถี่ขึ้น เพื่อให้เห็นชั้นชัดๆ
    const Z_DEPTH = -100; 
    
    // 3. SCALE: ย่อลงทีละนิด (5%)
    const SCALE_FACTOR = 0.05; 
    
    // --- คำนวณ ---
    const translateX = offset * X_OFFSET; 
    const translateZ = absOffset * Z_DEPTH;
    const scale = 1 - (absOffset * SCALE_FACTOR);
    const zIndex = 100 - absOffset;

    // 4. VISIBLE: ปรับให้โชว์ถึง 4 ชั้น (เดิม 2)
    const isVisible = absOffset <= 4; 

    return {
      transform: `translate(-50%, -50%) translateX(${translateX}%) translateZ(${translateZ}px) scale(${scale})`,
      zIndex: zIndex,
      opacity: isVisible ? 1 : 0,
      visibility: isVisible ? 'visible' : 'hidden',
    };
  };

  return (
    <div className={styles.scene}>
      <button className={`${styles.navButton} ${styles.prevBtn}`} onClick={handlePrev}>&#10094;</button>
      <button className={`${styles.navButton} ${styles.nextBtn}`} onClick={handleNext}>&#10095;</button>

      {articles.map((item, index) => {
        const cardStyle = getCardStyle(index);
        
        // คำนวณ Dimmer
        let offset = (index - activeIndex);
        if (offset > articles.length / 2) offset -= articles.length;
        if (offset < -articles.length / 2) offset += articles.length;
        const absOffset = Math.abs(offset);
        
        // ปรับความมืด: ยิ่งซ้อนลึก ยิ่งมืดไวขึ้นนิดนึง
        const dimmerOpacity = Math.min(absOffset * 0.25, 0.9); 

        return (
          <div
            key={item.id}
            className={styles.cardWrapper}
            style={cardStyle}
            onClick={() => setActiveIndex(index)}
          >
            <div className={styles.dimmer} style={{ opacity: dimmerOpacity }} />
            <ArticleBanner data={item} />
          </div>
        );
      })}
    </div>
  );
};

export default Carousel3D;