import React from "react";
import { ImageBlock as ImageBlockType } from "@/@/../types/Blog";
import styles from "../ArticleContentRenderer.module.css"

export const ImageBlock: React.FC<{ block: ImageBlockType }> = ({ block }) => {
  return (
    <figure className={styles.articleImage}>
      <img className={styles.articleImageImg} src={block.data.url} alt={block.data.alt || ""} />
      {block.data.caption && (
        <figcaption className={styles.articleImageCaption}>{block.data.caption}</figcaption>
      )}
    </figure>
  );
};
