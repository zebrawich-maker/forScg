import React from 'react';
import styles from './SocialShare.module.css';

interface SocialShareProps {
  url: string;
  title: string;
}

const SocialIcons = {
  // Facebook
  Facebook: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.icon}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  // X (Twitter)
  X: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.icon}>
      <path d="M4 4l11.733 16h4.267l-11.733-16z" />
      <path d="M4 20l6.768-6.768m2.46-2.46L20 4" />
    </svg>
  ),
  // LinkedIn
  LinkedIn: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.icon}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  // Copy Link
  Link: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.icon}>
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  )
};

const SocialShare: React.FC<SocialShareProps> = ({ url, title }) => {
  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
    linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}`,
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(url);
    alert("Link copied to clipboard!");
  };

  return (
    <div className={styles.socialContainer}>
      <button 
        className={`${styles.iconButton} ${styles.facebook}`} 
        onClick={() => window.open(shareLinks.facebook, '_blank')}
        title="Share on Facebook"
      >
        <SocialIcons.Facebook />
      </button>

      <button 
        className={`${styles.iconButton} ${styles.x}`} 
        onClick={() => window.open(shareLinks.twitter, '_blank')}
        title="Share on X"
      >
        <SocialIcons.X />
      </button>

      <button 
        className={`${styles.iconButton} ${styles.linkedin}`}
        onClick={() => window.open(shareLinks.linkedin, '_blank')}
        title="Share on LinkedIn"
      >
        <SocialIcons.LinkedIn />
      </button>

      <button 
        className={`${styles.iconButton} ${styles.linkButton}`}
        onClick={copyToClipboard}
        title="Copy Link"
      >
        <SocialIcons.Link />
      </button>
    </div>
  );
};

export default SocialShare;