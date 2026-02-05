import { EditorBlock } from "@/@/../types/Blog";
import HeaderBlock from "./blocks/HeaderBlock";
import ParagraphBlock from "./blocks/ParagraphBlock";
import {ImageBlock} from "./blocks/ImageBlock";
import {QuoteBlock} from "./blocks/QuoteBlock";
import {ListBlock} from "./blocks/ListBlock";
import CalloutBlock from "./blocks/CalloutBlock";
import UnsupportedBlock from "./blocks/UnsupportedBlock";

interface Props {
  blocks: EditorBlock[];
}

export default function ArticleContentRenderer({ blocks }: Props) {
  return (
    <div className="article-content">
      {blocks.map((block) => {
        switch (block.type) {
          case "header":
            return <HeaderBlock key={block.id} block={block} />;
          case "paragraph":
            return <ParagraphBlock key={block.id} block={block} />;
          case "image":
            return <ImageBlock key={block.id} block={block} />;
          case "quote":
            return <QuoteBlock key={block.id} block={block} />;
          case "list":
            return <ListBlock key={block.id} block={block} />;
          case "callout":
            return <CalloutBlock key={block.id} block={block} />;
          default:
            return <UnsupportedBlock key={block.id} type={block.type} />;
        }
      })}
    </div>
  );
}
