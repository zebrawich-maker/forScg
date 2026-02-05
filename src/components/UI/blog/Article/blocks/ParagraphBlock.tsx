import { ParagraphBlock as Block } from "@/@/../types/Blog";
import styles from "../ArticleContentRenderer.module.css"

export default function ParagraphBlock({ block }: { block: Block }) {
  return (
    <p className={styles.articleParagraph} dangerouslySetInnerHTML={{ __html: block.data.text }} />
  );
}
