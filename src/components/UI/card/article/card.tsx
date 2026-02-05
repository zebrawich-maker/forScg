import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/UI/shadcn/card";
import { Button } from "@/components/UI/shadcn/button";
import styles from "./Card.module.css";
import { Blog } from "../../../../types/Blog";
import clsx from "clsx";
import { Clock, CalendarDays, ArrowRight } from "lucide-react"; // ใช้ Icon เพื่อความพรีเมียม
import { twMerge } from "tailwind-merge";

export type Variant = "default" | "compact" | "highlight" | "list";

interface Props {
  blog: Blog;
  variant?: Variant;
  onRead?: (id: number) => void;
  className?: string;
}

export function PremiumPastelCard({
  blog,
  variant = "default",
  onRead,
  className,
}: Props) {
  // --- ข้อมูลตายตัว (Hardcoded) ---
  // -----------------------------
  const pathImg = "/images/";
  const cardRef = useRef<HTMLDivElement | null>(null);
  const descRef = useRef<HTMLDivElement | null>(null);
  // layout state
  const [layout, setLayout] = useState<"column" | "row">("column");
  const [descMode, setDescMode] = useState<
    "narrow" | "compact" | "normal" | "wide" | "verywide" | "small" | "big" | "verySmall"
  >("normal");

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const ratio = width / height;

      // 🔥 ปรับ threshold ได้ตาม design
      if (ratio >= 1.9) setLayout("row");
      else if (ratio <= 1.9) setLayout("column");

    });

    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!descRef.current) return;

    const desc = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const descRatio = width / height;
      if (descRatio >= 3.5) setDescMode("verywide");
      else if (descRatio >= 2.8 && descRatio < 3.5) setDescMode("wide");
      else if (descRatio > 1.3 && descRatio < 2.8) setDescMode("normal");
      else if (descRatio > 0.75 && descRatio <= 1.3) setDescMode("compact");
      else if (descRatio <= 0.75) setDescMode("narrow");
      // 🧠 ตัดสินจากพื้นที่จริงที่ข้อความอยู่

      if ((height < 90)) setDescMode("verySmall");
      else if ((width < 290) && (height < 130)) setDescMode("small");
      else if ((width > 540 ) && (height > 220)) setDescMode("big");
      
    });

    desc.observe(descRef.current);
    return () => desc.disconnect();
  }, []);

  return (
    <Link className={styles.linkCard} to={`/articles/${blog.slug}`}>
    <div
      ref={cardRef}
      className={clsx(
        styles.cardContainer,
        layout === "row" && styles.cardRow,
        layout === "column" && styles.cardContainer        
      )}
    >
      {/* ส่วนรูปภาพที่มีความเฉียง */}
      <div className={styles.imageWrapper}>
        {blog.image ? (
          <img
            src={pathImg + blog.image}
            alt={blog.title}
            className={styles.cardImage}
          />
        ) : (
          <div className={styles.heroPlaceholder}>
            {blog.icon ? (
              <img src={blog.icon} alt="" className={styles.iconFallback} />
            ) : (
              <span className={styles.iconEmoji}>🔬</span>
            )}
          </div>
        )}
        <div className={styles.overlayGradient}></div>

        {/* Badge ลอยอยู่บนรูป */}
        <span className={styles.floatingBadge}>{blog.tag}</span>
      </div>

      <div  ref={descRef}
            className={clsx(styles.contentWrapper, styles[`desc-${descMode}`])}>
        <div className="p-0 ">
          <p className={styles.cardTitle}>{blog.title}</p>
          <p className={styles.cardDesc}>{blog.excerpt}</p>
          <div className={styles.datetime}>
          {/* ข้อมูล Meta Data (วันที่ / เวลาอ่าน) */}
          <div className={styles.metaData}>
            <div className={styles.metaItem}>
              <CalendarDays size={14} /> {blog.date}
            </div>
            <div className={styles.divider}></div>
            <div className={styles.metaItem}>
              <Clock size={14} /> {blog.readTime}
            </div>
          </div>       
        </div>
        </div>

        <div className={styles.cardBottom}>
          {/* ข้อมูล Meta Data (วันที่ / เวลาอ่าน) */}
          <div className={styles.metaData}>
            <div className={styles.metaItem}>
              <CalendarDays size={14} /> {blog.date}
            </div>
            <div className={styles.divider}></div>
            <div className={styles.metaItem}>
              <Clock size={14} /> {blog.readTime}
            </div>
          </div>
          <div className={twMerge(styles.cardFooter)}>
            <div className={twMerge(styles.premiumButton)}>อ่านต่อ</div>
          </div>
        </div>
        

        <div className={styles.viewMore}>          
        <div className={twMerge(styles.cardFooter)}>
            <div className={twMerge(styles.premiumButton)}>อ่านต่อ</div>
          </div>
        </div>
      </div>
    </div>
    </Link>
  );
}
