import React from "react";
import styles from "./ProductCard.module.css";
import { Product } from "../../../../types/Product";
import { motion } from "framer-motion";
import Skeleton from "../../common/Skeleton/Skeleton";
import cn from "classnames";
import useBreakpoint from "../../../../hooks/useBreakpoint";
import { ModeContext } from "../../../../contexts/ModeContext";
import { Clock, CalendarDays, ArrowRight } from "lucide-react";

type Size = "compact" | "large";
type Device = "auto" | "desktop" | "mobile";

interface Props {
  product?: Product | null;
  deviceOverride?: "desktop" | "mobile";
  sizeOverride?: Size;
  onView?: (id: number) => void;
  onRequestSample?: (id: number) => void;
  className?: string;
  isLoading?: boolean;
}

const cardVariants = {
  offscreen: { opacity: 0, y: 12, scale: 0.995 },
  onscreen: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: [0.2, 0.8, 0.2, 1] },
  },
  hover: { scale: 1.01, y: -6, transition: { duration: 0.12 } },
};

export default function ProductCard({
  product,
  deviceOverride,
  sizeOverride,
  onView,
  onRequestSample,
  className,
  isLoading = false,
}: Props) {
  const ctx = React.useContext(ModeContext);
  const bp = useBreakpoint(); // "mobile" | "desktop"

  const resolvedDevice: "mobile" | "desktop" = deviceOverride
    ? deviceOverride
    : ctx.device === "auto"
    ? bp
    : (ctx.device as "mobile" | "desktop");

  const resolvedSize: Size = sizeOverride ?? ctx.size ?? "large";
  const variantKey = `${resolvedDevice}${
    resolvedSize.charAt(0).toUpperCase() + resolvedSize.slice(1)
  }`; // e.g. desktopLarge

  const shouldReduce = false;
  const ref = React.useRef<HTMLElement | null>(null);
  const inView = true;

  if (isLoading || !product) {
    const mediaH = resolvedSize === "compact" ? 120 : 220;
    return (
      <article
        className={cn(
          styles.card,
          styles.container,
          styles[variantKey],
          className
        )}
        aria-hidden
      >
        <Skeleton
          width="100%"
          height={mediaH}
          className={styles.skeletonMedia}
          pulse
        />
        <div className={styles.body}>
          <Skeleton width="55%" height={22} className={styles.skeletonTitle} />
          <Skeleton className={styles.skeletonSummary} />
          <div className={styles.meta}>
            <Skeleton className={styles.skeletonPrice} />
            <div className={styles.actions}>
              <Skeleton className={styles.skeletonBtn} />
              <Skeleton className={styles.skeletonBtn} />
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <motion.article
      ref={ref as any}
      className={cn(
        styles.card,
        styles.container,
        styles[variantKey],
        className
      )}
      aria-labelledby={`prod-${product.id}-title`}
      role="article"
      {...({
        initial: "offscreen",
        animate: inView && !shouldReduce ? "onscreen" : "onscreen",
        whileHover: !shouldReduce ? "hover" : undefined,
        variants: cardVariants,
      } as any)}
      onKeyDown={(e) => {
        if (e.key === "Enter") onView?.(product.id);
      }}
      tabIndex={0}
    >
      <div className={styles.media}>
        <motion.img
          src={product.image ?? "/assets/placeholder-product.jpg"}
          alt={product.name}
          className={styles.mediaImg}
          {...({} as any)}
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.04 }}
          loading="lazy"
        />
      </div>

      <div className={styles.body}>
        {/* badge over image */}
        <div className={cn(styles.topBox)}>
        {product?.category &&
          (() => {
            const catClass = `badge-${product.category}`;
            return (
              <span className={cn(styles.badge, styles[catClass])}>
                {product.category}
              </span>
            );
          })()}           
          <span className={cn(styles.date)}><CalendarDays size={14} />{product.date}</span>
        </div>  
        <h3 id={`prod-${product.id}-title`} className={styles.title}>
          {product.name}
        </h3>
        {product.summary && (
          <p className={styles.subtitle}>{product.summary}</p>
        )}
        
        <div className={styles.meta}>
          <div className={styles.leftMeta}>
            {product.price !== undefined && (
              <span className={styles.price}>
                ฿ {product.price.toLocaleString()}
              </span>
            )}
          </div>

          <div className={styles.actions}>
            <button
              className={cn(styles.btnView,"btn")}
              onClick={() => onView?.(product.id)}
              aria-label={`View ${product.name}`}
            >
              View
            </button>
            
          </div>
        </div>
      </div>

      {/* subtle overlay that slides up on hover (only covers text area) */}
      <span aria-hidden className={styles.overlay} />
    </motion.article>
  );
}
