import React, { useState, useEffect, useRef } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import styles from "./ArticleDetail.module.css";
import layout from "@/components/UI/layout/Layout.module.css";
import { PremiumPastelCard } from "@/components/UI/card/article/card";
import ArticleFooter from "./ArticleFooter";
import SocialShare from "./SocialShare";
import CommentSection from "./CommentSection"
import ArticleContentRenderer from "@/components/UI/blog/Article/ArticleContentRenderer";
import useLatestBlogs from "../../hooks/useLatestBlogs";
import cn from "classnames";

const ArticleDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { data: blogs, isLoading } = useLatestBlogs();

  const [scrollWidth, setScrollWidth] = useState(0);
  const [isSticky, setIsSticky] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const pathImg = "/images/";

  useEffect(() => {
    const handleScroll = () => {
      // 1. คำนวณเปอร์เซ็นต์การอ่าน
      const winScroll = document.documentElement.scrollTop;
      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollWidth(scrolled);

      // 2. เช็คว่าเลื่อนพ้นขอบล่างของ Hero หรือยัง
      if (heroRef.current) {
        const heroBottom = heroRef.current.getBoundingClientRect().bottom;
        // ถ้าเลื่อนจนขอบล่างของ Hero พ้นขอบบนจอ (ให้ติดกับ Navbar)
        setIsSticky(heroBottom <= 0);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const article = blogs?.find((b) => b.slug === slug);
  const featuredArticle = blogs?.filter((b) => b.type === "featured");
  const highlightArticle = blogs?.filter((b) => b.type === "highlight");
  const sidebarBlogs = blogs?.filter((b) => b.slug !== slug).slice(0, 4);
  const relatedBlogs = blogs?.filter((b) => b.slug !== slug).slice(4, 7);

  if (isLoading)
    return (
      <div style={{ textAlign: "center", padding: "100px" }}>
        ⌛ กำลังโหลดเรื่องราวดีๆ...
      </div>
    );
  if (!article)
    return (
      <div style={{ textAlign: "center", padding: "100px" }}>
        <h2>ไม่พบบทความ</h2>
      </div>
    );

  return (
    <div className={styles.wrapper}>
      {/* 1. Reading Progress Bar (Dynamic Sticky) */}
      <div
        className={`${styles.progressBar} ${isSticky ? styles.stickyBar : ""}`}
        style={{ width: `${scrollWidth}%` }}
      />

      {/* Hero Header (Full Width Background) */}
      <header
        ref={heroRef}
        className={styles.heroSection}
        style={{ backgroundImage: `url(${pathImg + article.image})` }}
      >
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <div className={styles.topHeadContent}>
            {/* 5. Smooth Back Button */}
            <button onClick={() => navigate(-1)} className={styles.backBtn}>
              ← กลับหน้าหลัก
            </button>

            {/* 3. Visual Hierarchy: Category & Meta */}
            <div className={styles.categoryTag}>{article.category}</div>
          </div>
          <h1 className={styles.title}>{article.title}</h1>

          <div className={styles.meta}>
            <span>🗓 {article.date}</span>
            <span>•</span>
            <span>☕️ 6 min read</span>
            <span>•</span>
            <span>✍️ By Admin Team</span>
          </div>
          <SocialShare
            url={window.location.href}
            title="แบ่งปันประสบการณ์ Loop Interview กับบริษัท Big Tech"
          />
        </div>
      </header>

      {/* Main Container (1180px) */}
      <div className={styles.container}>
        <div className={styles.mainLayout}>
          <main>
            <h3 className={styles.titleContent}>{article.title}</h3>
            <div className={styles.containerUser}>
              {/* รูป Profile */}
              <img src="" alt="Author Avatar" className={styles.avatar} />

              <div className={styles.authorInfo}>
                <span className={styles.name}>Ruchida Pithaksiripan</span>

                <button className={styles.followBtn}>Follow</button>

                <div className={styles.metaUser}>
                  <span>1 min read</span>
                  <span className={styles.dot}>·</span>
                  <span>Oct 24, 2024</span>
                </div>
              </div>
            </div>
            {/* 4. Content Section (Readability focused) */}
            <article className={styles.articleContent}>
              <ArticleContentRenderer blocks={article.content?.blocks ??[]} />
            </article>
            
            <ArticleFooter
              tags={article?.tags}
              clapCount={24}
              onClap={() => {}}
              onComment={() => alert("Open Comment Sidebar")}
              onSave={() => alert("Saved to bookmarks!")}
              onShare={() => alert("Link copied!")}
            />
            {/* Comment Section (ล่างบทความ) */}
            <CommentSection/>
          </main>

          {/* Sidebar (ข้างบทความ) */}
          <aside className={styles.sidebar}>
            <h3 className={styles.sideHeading}>บทความที่น่าสนใจ ✨</h3>
            {isLoading ? (
              <div>Loading articles...</div>
            ) : (
              <div className={cn(layout.sideArticleContainer)}>
                <div className={layout.sideArticleGrid}>
                  {featuredArticle?.map((blog, index) => (
                    <div
                      className={`${layout[`sideArt${index + 1}`]}`}
                      key={blog.id}
                    >
                      <PremiumPastelCard blog={blog} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* Related Articles (ล่างสุด) */}
        <section className={styles.relatedSection}>
          <h2
            style={{
              fontSize: "2.4rem",
              fontWeight: 900,
              marginBottom: "40px",
            }}
          >
            อ่านอะไรต่อดี?
          </h2>
          {isLoading ? (
              <div>Loading articles...</div>
            ) : (
              <div className={cn(layout.hlArticleContainer)}>
                <div className={layout.hlArticleGrid}>
                  {highlightArticle?.map((blog, index) => (
                    <div                     
                      key={blog.id}
                    >
                      <PremiumPastelCard blog={blog} />
                    </div>
                  ))}
                </div>
              </div>
            )}
        </section>
      </div>
    </div>
  );
};

export default ArticleDetail;
