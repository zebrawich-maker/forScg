// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";
import ProductCard from "../../components/UI/product/ProductCard/ProductCard";
import BlogCard from "../../components/UI/blog/BlogCard/BlogCard";
import styles from "./Home.module.css";
import Banner from "../Article/FeatureBanner.module.css";
import cn from "classnames";
import { ServiceCard } from "../../components/UI/card/service-card/card";
import { PremiumPastelCard } from "../../components/UI/card/article/card";
import AboutSection from "../../components/UI/about/AboutCard";
import ArticleCarousel from "../Article/ArticleCarousel";
import Carousel3D from "../Article/Carousel3D"

import useFeaturedProducts from "../../hooks/useFeaturedProducts";
import useServices from "../../hooks/useServices";
import useLatestBlogs from "../../hooks/useLatestBlogs";
import useInView from "../../hooks/useInView";

import bannerImg from "../../assets/images/banner1.jpg";
import banner2Img from "../../assets/images/banner2.jpg";
import banner3Img from "../../assets/images/banner3.jpg";
import banner4Img from "../../assets/images/banner4.jpg";
import bgImage from "../../assets/images/productbanner.png";
import aboutImg from "../../assets/images/ab.jpg";

export default function Home({ device, size }) {
  // react-query hooks
  const { data: featured, isLoading: productsLoading } = useFeaturedProducts();
  const { data: services, isLoading: servicesLoading } = useServices();
  const { data: blogs, isLoading: blogsLoading } = useLatestBlogs();

  console.log("product : ", featured);
  console.log("blog : ", blogs);

  // in-view hooks for sections
  const [aboutRef, aboutInView] = useInView({ threshold: 0.15 });
  const [prodRef, prodInView] = useInView({ threshold: 0.1 });
  const [svcRef, svcInView] = useInView({ threshold: 0.1 });
  const [blogRef, blogInView] = useInView({ threshold: 0.1 });

  return (
    <div>
      {/* Full-width Banner */}
      <section
        className={`${styles.heroFullBleed} `}
        style={{ marginBottom: "10rem" }}
      >
        <div
          id="homeCarousel"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            {/* Slide 1 */}
            <div className="carousel-item active">
              <img src={bannerImg} className={styles.heroImg} alt="hero1" />

              <div
                className={`carousel-caption text-start ${styles.captionWrapper}`}
              >
                <div className={`container ${styles.captionInner}`}>                                
                  <a href="#products"  className={`btn btn-cta ${styles.btnBanner}`}>
                    Explore Products
                  </a>
                </div>
              </div>
            </div>

            {/* Slide 2 */}
            <div className="carousel-item">
              <img src={banner2Img} className={styles.heroImg} alt="hero2" />

              <div
                className={`carousel-caption text-start ${styles.captionWrapper}`}
              >
                <div className={`container ${styles.captionInner}`}>
                  <h2 className="" style={{color: "white", fontSize: "2.5rem"}}>เอสซีจี เจดับเบิ้ลยูดี</h2>
                  <p className="lead text-light">
                  SCGJWD โลกของโลจิสติกส์ไม่เคยมีขีดจำกัด ผู้ให้บริการโลจิสติกส์และซัพพลายเชน อันดับ 1 
                  </p>
                  
                  <a href="#products"  className={`btn btn-cta ${styles.btnBanner}`}>
                    Explore Products
                  </a>
                </div>
              </div>
            </div>

            {/* Slide 3 */}
            <div className="carousel-item">
              <img src={banner3Img} className={styles.heroImg} alt="hero2" />

              <div
                className={`carousel-caption text-start ${styles.captionWrapper}`}
              >
                <div className={`container ${styles.captionInner}`}>
                  <h2 className="text-white">Scientific Excellence</h2>
                  <p className="lead text-light">
                    From lab to production — quality you can trust
                  </p>
                  <a href="#products"  className={`btn btn-cta ${styles.btnBanner}`}>
                    Explore Products
                  </a>
                </div>
              </div>
            </div>

            {/* Slide 4 */}
            <div className="carousel-item">
              <img src={banner4Img} className={styles.heroImg} alt="hero2" />

              <div
                className={`carousel-caption text-start ${styles.captionWrapper}`}
              >
                <div className={`container ${styles.captionInner}`}>
                  <h2 className="text-white">Scientific Excellence</h2>
                  <p className="lead text-light">
                    From lab to production — quality you can trust
                  </p>
                  <a href="#products"  className={`btn btn-cta ${styles.btnBanner}`}>
                    Explore Products
                  </a>
                </div>
              </div>
            </div>
          </div>

          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#homeCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#homeCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>
      </section>

      <section className="fabric-section">
        <div className={cn(styles.mainContainer, "container")}>
          {/* About */}
          <AboutSection />
          {/* Our Services */}
          <section
            id="services"
            ref={svcRef}
            className={`fade-in ${svcInView ? "in-view" : ""}`}
            style={{ marginBottom: "12rem" }}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 style={{ color: "white" }}>Our Services</h4>
              <a href="/about" className={styles.readMoreBtn}>
                ดูทั้งหมด
              </a>
            </div>

            {servicesLoading ? (
              <div>Loading services...</div>
            ) : (
              <div className={cn(styles.sectionContainer)}>
                <div className={styles.servicesGrid}>
                  {services?.slice(0, 8).map((s, index) => (
                    <div
                      key={s.id}
                      className={`${styles.card} ${styles[`pos${index + 1}`]}`}
                    >
                      <ServiceCard service={s} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
          {/* Featured Products */}
          <section
            id="products"
            ref={prodRef}
            className={`mb-12 fade-in ${prodInView ? "in-view" : ""}`}
            style={{ marginBottom: "7rem" }}
          >
            <div className="d-flex justify-content-between align-items-center mb-5">
              <h4
                style={{
                  fontSize: "2rem",
                  color: "white",
                  boxShadow: "0 20px 44px rgba(11,92,75,0.10)",
                }}
              >
                Featured Products
              </h4>
              <a href="/about" className={styles.readMoreBtn}>
                ดูทั้งหมด
              </a>
            </div>
            <Carousel3D/>
            <div className={Banner.bannerContainer}>
              <img
                src={bgImage}
                alt="SCGJWD Banner"
                className={Banner.bgImage}
              />
              <div className={Banner.overlay}></div>

              <div className={Banner.contentWrapper}>
                <h1 className={Banner.title}>เอสซีจี เจดับเบิ้ลยูดี</h1>

                <p className={Banner.description}>
                  <strong>SCGJWD โลกของโลจิสติกส์ไม่เคยมีขีดจำกัด</strong>
                  <br />
                  ผู้ให้บริการโลจิสติกส์และซัพพลายเชน อันดับ 1
                  ครอบคลุมทุกกลุ่มธุรกิจ
                  <br />
                  และอุตสาหกรรม แบบครบวงจรรายใหญ่ที่สุดในภูมิภาคอาเซียน
                </p>

                <button
                  className={Banner.readMoreBtn}
                  onClick={() => (window.location.href = "#")}
                >
                  อ่านต่อ
                </button>
              </div>
            </div>
            
            <div style={{ marginTop: "7rem" }} className="d-flex justify-content-between align-items-center mb-3">
              <div
                style={{
                  marginBottom: "4rem",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "start"
                }}
              >
                <h4
                  style={{
                    fontSize: "2.5rem",
                    color: "red",
                    boxShadow: "0 20px 44px rgba(11,92,75,0.10)",
                  }}
                >
                  Product Directory
                </h4>
                <h6>Highlights สินค้าและบริการ</h6>
              </div>
              <a href="/blog" className="small">
                More Product Directory
              </a>
            </div>
            <div className="row ">
              {productsLoading
                ? Array.from({ length: 6 }).map((_, i) => (
                    <div className="col-12 col-md-4" key={i}>
                      <ProductCard isLoading />
                    </div>
                  ))
                : featured?.map((p) => (
                    <div
                      className="col-12 col-md-3"
                      key={p.id}
                      style={{ padding: ".5rem" }}
                    >
                      <ProductCard product={p} />
                    </div>
                  ))}
            </div>
          </section>

          {/* Latest Blog */}
          <section
            ref={blogRef}
            className={`fade-in ${blogInView ? "in-view" : ""}`}
            style={{ marginBottom: "7rem" }}
          >
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4>Latest Articles</h4>
              <Link to={"/articles"} className="small">
                More articles
              </Link>
            </div>

            {blogsLoading ? (
              <div>Loading articles...</div>
            ) : (
              <div className={cn(styles.artSectionContainer)}>
                <div className={styles.artServicesGrid}>
                {blogs?.slice(0, 9).map((b, index) => (
                  <div className={`${styles.card} ${styles[`art${index + 1}`]}`} key={b.id}>
                    <PremiumPastelCard blog={b} />
                  </div>
                ))}
                 </div>
              </div>
            )}
          </section>
        </div>
      </section>
    </div>
  );
}
