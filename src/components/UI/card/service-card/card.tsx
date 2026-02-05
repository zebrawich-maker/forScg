import React, { useEffect, useRef, useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/UI/shadcn/card";
import { Badge } from "@/components/UI/shadcn/badge"; // ถ้ามี component badge
import { Button } from "@/components/UI/shadcn/button";
import { Clock, CalendarDays, ArrowRight } from "lucide-react"; // ใช้ Icon เพื่อความพรีเมียม
import styles from "./Card.module.css";
import { twMerge } from "tailwind-merge";
import clsx from "clsx";
import { Service } from "../../../../types/Service";

export type Variant = "default" | "compact" | "highlight" | "list";

interface Props {
  service: Service;
  variant?: Variant;
  onRead?: (id: number) => void;
  className?: string;
}

export function ServiceCard({
  service,
  variant = "default",
  onRead,
  className,
}: Props) {
  const pathImg = "/images/";
  const cardRef = useRef<HTMLDivElement | null>(null);
  const descRef = useRef<HTMLDivElement | null>(null);
  // layout state
  const [layout, setLayout] = useState<"column" | "row">("column");
  const [descMode, setDescMode] = useState<"narrow" | "compact" | "normal" | "wide" | "verywide">(
    "normal"
  );

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const ratio = width / height;

      // 🔥 ปรับ threshold ได้ตาม design
      if (ratio >= 1.5) setLayout("row");
      else if (ratio <= 1.5) setLayout("column");
    });

    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!descRef.current) return;

    const desc = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const descRatio = width / height;
      if (descRatio >= 1.75) setDescMode("verywide");
      else if (descRatio >= 1.55 && descRatio < 1.75) setDescMode("wide");
      else if (descRatio > 1.3 && descRatio < 1.55) setDescMode("normal");
      else if (descRatio > 0.75 && descRatio <= 1.3) setDescMode("compact");
      else if (descRatio <= 0.75) setDescMode("narrow");
      // 🧠 ตัดสินจากพื้นที่จริงที่ข้อความอยู่
    
    });

    desc.observe(descRef.current);
    return () => desc.disconnect();
  }, []);

  return (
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
        {service.image ? (
          <img
            src={pathImg + service.image}
            alt={service.title}
            className={styles.cardImage}
          />
        ) : (
          <div className={styles.heroPlaceholder}>
            {service.icon ? (
              <img src={service.icon} alt="" className={styles.iconFallback} />
            ) : (
              <span className={styles.iconEmoji}>🔬</span>
            )}
          </div>
        )}
        <div className={styles.overlayGradient}></div>

        {/* Badge ลอยอยู่บนรูป */}
        <span className={styles.floatingBadge}>{service.tag}</span>
      </div>

      <div  ref={descRef}
            className={clsx(styles.contentWrapper, styles[`desc-${descMode}`])}>
        <div className="p-0 ">
          <p className={styles.cardTitle}>{service.title}</p>
          <p className={styles.cardDesc}>{service.excerpt}</p>
          <div className={styles.datetime}>
          {/* ข้อมูล Meta Data (วันที่ / เวลาอ่าน) */}
          <div className={styles.metaData}>
            <div className={styles.metaItem}>
              <CalendarDays size={14} /> {service.date}
            </div>
            <div className={styles.divider}></div>
            <div className={styles.metaItem}>
              <Clock size={14} /> {service.readTime}
            </div>
          </div>       
        </div>
        </div>

        <div className={styles.cardBottom}>
          {/* ข้อมูล Meta Data (วันที่ / เวลาอ่าน) */}
          <div className={styles.metaData}>
            <div className={styles.metaItem}>
              <CalendarDays size={14} /> {service.date}
            </div>
            <div className={styles.divider}></div>
            <div className={styles.metaItem}>
              <Clock size={14} /> {service.readTime}
            </div>
          </div>
          <div className={twMerge(styles.cardFooter)}>
            <div className={twMerge(styles.premiumButton)}>View More</div>
          </div>
        </div>
        

        <div className={styles.viewMore}>          
        <div className={twMerge(styles.cardFooter)}>
            <div className={twMerge(styles.premiumButton)}>View More</div>
          </div>
        </div>
      </div>
    </div>
  );
}
