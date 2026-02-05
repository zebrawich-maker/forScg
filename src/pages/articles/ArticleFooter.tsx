import React from 'react';
import styles from './ArticleFooter.module.css';

// 1. ระบุ Type ให้กับชุดไอคอน (เป็น React Functional Component)
interface ArticleFooterProps {
    tags: string[];
    clapCount: number;
    onClap?: () => void;      // Optional: ฟังก์ชันเวลาคนกดปรบมือ
    onComment?: () => void;   // Optional: ฟังก์ชันเวลาคนกดคอมเมนต์
    onSave?: () => void;
    onShare?: () => void;
  }

const Icons = {
  Clap: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 21a4.5 4.5 0 0 0 4.5-4.5V9a2 2 0 0 0-2-2 2 2 0 0 0-2 2v3m-3-1V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7m-3-1a2 2 0 0 0-2 2v3a9 9 0 0 0 9 9" />
    </svg>
  ),
  Comment: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  ),
  Save: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
    </svg>
  ),
  Share: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <polyline points="16 6 12 2 8 6" />
      <line x1="12" y1="2" x2="12" y2="15" />
    </svg>
  )
};

const ArticleFooter: React.FC<ArticleFooterProps> = ({ 
    tags, 
    clapCount, 
    onClap, 
    onComment, 
    onSave, 
    onShare 
  }) => {

  return (
    <div className={styles.container}>
      {/* ส่วน Tags */}
      <div className={styles.tagList}>
        {tags.map((tag) => (
          <a key={tag} href="#" className={styles.tag}>#{tag}</a>
        ))}
      </div>

      {/* ส่วน Interaction Bar */}
      <div className={styles.actionBar}>
        <div className={styles.leftActions}>
          <button className={styles.actionItem} type="button">
            <Icons.Clap />
            <span>5</span>
          </button>
          <button className={styles.actionItem} type="button">
            <Icons.Comment />
          </button>
        </div>

        <div className={styles.rightActions}>
          <button className={styles.actionItem} type="button">
            <Icons.Save />
          </button>
          <button className={styles.actionItem} type="button">
            <Icons.Share />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArticleFooter;