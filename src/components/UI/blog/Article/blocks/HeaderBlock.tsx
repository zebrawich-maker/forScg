import { HeaderBlock as Block } from "@/@/../types/Blog";
import styles from "../ArticleContentRenderer.module.css"

export default function HeaderBlock({ block }: { block: Block }) {
  const level = block.data.level;

  switch (level) {
    case 1:
      return <h1 className={`article-heading level-${block.data.level}`} dangerouslySetInnerHTML={{ __html: block.data.text }} />;
    case 2:
      return <h2 className={`article-heading level-${block.data.level}`} dangerouslySetInnerHTML={{ __html: block.data.text }} />;
    case 3:
      return <h3 className={`article-heading level-${block.data.level}`} dangerouslySetInnerHTML={{ __html: block.data.text }} />;
    case 4:
      return <h4 className={`article-heading level-${block.data.level}`} dangerouslySetInnerHTML={{ __html: block.data.text }} />;
    default:
      return null;
  }
}
