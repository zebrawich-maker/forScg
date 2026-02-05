import React from "react";
import { Link } from "react-router-dom";
import cn from "classnames";

import styles from "./ArticleList.module.css";
import { PremiumPastelCard } from "../../components/UI/card/article/card";

import useLatestBlogs from "../../hooks/useLatestBlogs";
import useInView from "../../hooks/useInView";

const ArticleList: React.FC = () => {
  const { data: blogs, isLoading } = useLatestBlogs({
    page: 1,
    size: 9,
  });
  const [sectionRef, inView] = useInView({ threshold: 0.15 });

  return (
    <div className={styles.pageWrapper}>
      {/* ===== Hero ===== */}
      <section className={styles.hero}>
        <div className="container">
          <h1>Articles</h1>
          <p>Insights, research, and updates from our team</p>
        </div>
      </section>

      {/* ===== Content ===== */}
      <section
        ref={sectionRef}
        className={cn(styles.listSection, "fade-in", {
          "in-view": inView,
        })}
      >
        <div className={cn(styles.gridContainer, "container")}>
          {isLoading ? (
            <div>Loading articles...</div>
          ) : (
            <div className={cn(styles.artSectionContainer)}>
                  <div className={styles.artServicesGrid}>
                  {blogs?.items.slice(0, 9).map((blog, index) => (
                    <div className={`${styles.card} ${styles[`art${index + 1}`]}`} key={blog.id}>
                      <PremiumPastelCard blog={blog} />
                    </div>
                  ))}
                   </div>
                </div>                       
          )}
        </div>
      </section>
    </div>
  );
};

export default ArticleList;
