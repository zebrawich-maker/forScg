import React from "react";
import { ListBlock as ListBlockType } from "@/@/../types/Blog";
import styles from "../ArticleContentRenderer.module.css"

export const ListBlock: React.FC<{ block: ListBlockType }> = ({ block }) => {
  const ListTag = block.data.style === "ordered" ? "ol" : "ul";

  return (
    <ListTag className={styles.articleList}>
      {block.data.items.map((item, index) => (
        <li
        className={styles.articleListItem}
          key={index}
          dangerouslySetInnerHTML={{ __html: item }}
        />
      ))}
    </ListTag>
  );
};
