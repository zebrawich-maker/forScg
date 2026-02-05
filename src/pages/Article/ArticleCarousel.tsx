import { useState } from "react";
import Banner from "./FeatureBanner.module.css";
import Carousel from "./ArticleCarousel.module.css";

const articles = [
  { id: 1, title: "SCGJWD", bg: "/img/1.jpg" },
  { id: 2, title: "Logistics Future", bg: "/img/2.jpg" },
  { id: 3, title: "ASEAN Hub", bg: "/img/3.jpg" },
  { id: 4, title: "Smart Supply Chain", bg: "/img/4.jpg" },
  { id: 5, title: "Green Logistics", bg: "/img/5.jpg" },
];

export default function ArticleCarousel() {
  const [active, setActive] = useState(2);

  const prev = () =>
    setActive((v) => (v - 1 + articles.length) % articles.length);

  const next = () =>
    setActive((v) => (v + 1) % articles.length);

  return (
    <div className={Carousel.carouselWrapper}>
      <button className={Carousel.navLeft} onClick={prev}>‹</button>

      <div className={Carousel.carouselTrack}>
        {articles.map((item, index) => {
          const offset = index - active;
          const isActive = index === active;

          return (
            <div
              key={item.id}
              className={`${Carousel.card} ${
                isActive ? Carousel.active : Carousel.inactive
              }`}
              style={{
                "--offset": offset,
                "--abs-offset": Math.abs(offset),
              }}
            >
              <div className={Banner.bannerContainer}>
                <img src={item.bg} className={Banner.bgImage} />
                <div className={Banner.overlay} />
                <div className={Banner.contentWrapper}>
                  <h1 className={Banner.title}>{item.title}</h1>
                  <p className={Banner.description}>
                    บทความโลจิสติกส์เชิงลึกระดับองค์กร
                  </p>
                  <button className={Banner.readMoreBtn}>อ่านต่อ</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <button className={Carousel.navRight} onClick={next}>›</button>
    </div>
  );
}