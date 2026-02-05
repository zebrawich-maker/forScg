import React from "react";
import { QuoteBlock as QuoteBlockType } from "@/@/../types/Blog";
import styles from "../ArticleContentRenderer.module.css"

export const QuoteBlock: React.FC<{ block: QuoteBlockType }> = ({ block }) => {
  return (
    <blockquote className={styles.articleQuote}>
      <p>{block.data.text}</p>
      {block.data.author && <cite>— {block.data.author}</cite>}
      {block.data.caption && (
        <footer className={styles.articleQuoteFooter}>
          — {block.data.caption}
        </footer>
      )}
    </blockquote>
  );
};
