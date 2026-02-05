import React from "react";
import cx from "classnames";
import styles from "./Skeleton.module.css";

type Props = {
  className?: string;
  width?: string | number;    // ex: "50%", "200px", 200
  height?: string | number;   // ex: "18px", 36
  variant?: "rect" | "round" | "text";
  pulse?: boolean;
  role?: string;
  "aria-hidden"?: boolean;
};

export default function Skeleton({
  className = "",
  width,
  height,
  variant = "rect",
  pulse = true,
  role = "status",
  ...rest
}: Props) {
  // inline style for custom sizes
  const style: React.CSSProperties = {};
  if (width !== undefined) style.width = typeof width === "number" ? `${width}px` : width;
  if (height !== undefined) style.height = typeof height === "number" ? `${height}px` : height;

  const classes = cx(
    styles.skeleton,
    { [styles.pulse]: pulse },
    variant === "round" ? styles.round : variant === "rect" ? styles.rect : null,
    className
  );

  // For accessibility: role="status" + aria-hidden if provided
  return <div className={classes} style={style} role={role} {...rest} />;
}
