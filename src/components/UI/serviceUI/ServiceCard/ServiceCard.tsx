import React from "react";
import styles from "./ServiceCard.module.css";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";
import cn from "classnames";
import { Service } from "../../../../types/Service";

export type Variant = "default" | "compact" | "highlight" | "list";

interface Props {
  service: Service;
  variant?: Variant;
  onRead?: (id: number) => void;
  className?: string;
}

export default function ServiceCard({
  service,
  variant = "default",
  onRead,
  className,
}: Props) {
  return (
    <article
      className={cn(styles.card, styles[variant], className)}
      aria-labelledby={`svc-${service.id}`}
    >
      {/* --- HERO IMAGE --- */}
      <div className={styles.hero}>
        {service.image ? (
          <img
            src={service.image}
            alt={service.title}
            className={styles.heroImg}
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
      </div>

      {/* --- BODY --- */}
      <div className={styles.content}>
        <header className={styles.header}>
          <h3 id={`svc-${service.id}`} className={styles.title}>
            {service.title}
          </h3>
        </header>

        <p className={styles.detail}>{service.detail}</p>

        {service.excerpt && (
          <p className={styles.excerpt}>{service.excerpt}</p>
        )}

        <div className={styles.metaRow}>
          <button
            className={styles.cta}
            onClick={() => onRead?.(service.id)}
          >
            Read
            <HiOutlineArrowNarrowRight className={styles.ctaIcon} />
          </button>
        </div>
      </div>
    </article>
  );
}
