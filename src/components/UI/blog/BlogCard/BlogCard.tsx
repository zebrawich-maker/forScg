import React from "react";
import styles from "./BlogCard.module.css";
import { Blog } from "../../../../types/Blog";

export type Variant = "default" | "compact" | "highlight" | "list";

interface Props {
  blog: Blog;
  variant?: Variant;
  onRead?: (id: number) => void;
  className?: string;
}

export default function BlogCard({ blog, variant = "default", onRead, className }: Props) {
  return (
    <article className={`${styles.card} ${styles[variant]} ${className ?? ""}`} aria-labelledby={`blog-${blog.id}-title`}>
      <div className={styles.media}>
        <img src={blog.image ?? "/assets/placeholder-blog.jpg"} alt={blog.title} className={styles.mediaImg} />
      </div>

      <div className={styles.body}>
        <h4 id={`blog-${blog.id}-title`} className={styles.title}>{blog.title}</h4>
        <p className={styles.excerpt}>{blog.excerpt}</p>
        <div className={styles.footer}>
          <small className="text-muted">{blog.date ? new Date(blog.date).toLocaleDateString() : ""}</small>
          <button className="btn btn-sm btn-outline-primary" onClick={() => onRead?.(blog.id)}>Read</button>
        </div>
      </div>
    </article>
  );
}
