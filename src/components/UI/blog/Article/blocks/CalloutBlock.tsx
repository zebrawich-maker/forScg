import { CalloutBlock as Block } from "@/@/../types/Blog";
import styles from "../ArticleContentRenderer.module.css"

export default function CalloutBlock({ block }: { block: Block }) {
  return (
    <div className={styles.articleCallout}>
      {block.data.text}
    </div>
  );
}
