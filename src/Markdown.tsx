import { Box, CardMedia } from "@mui/material";

import { marked } from "marked";
import parse, {
  domToReact,
  DOMNode,
  HTMLReactParserOptions,
  attributesToProps,
  Element,
} from "html-react-parser";

import { Tweet } from "react-twitter-widgets";

import TweetPrintCard from "./TweetPrintCard";
// Set options
marked.use({
  async: false,
});

// pageBreakOnRule: a line of "---" is a page break of the print (not a horizontal rule)
const Markdown = (props: { md: string; pageBreakOnRule?: boolean }) => {
  // ProtoPedia API v2 joins the markdown lines with <br>, so "# title<br><br>text"
  // would be parsed as one heading/paragraph. Restore the line breaks first.
  let md = props.md.replace(/<br\s*\/?>/gi, "\n");
  if (props.pageBreakOnRule) {
    // Own block with blank lines around: "text\n---" would make "text" a heading
    md = md.replace(
      /^[ \t]*-{3,}[ \t]*$/gm,
      '\n<div class="page-break"></div>\n',
    );
  }
  // parse md text to html text
  const html_str = marked.parse(md, { async: false, breaks: true }) as string;
  // html text -> react nodes

  const options: HTMLReactParserOptions = {
    replace(node: DOMNode) {
      if (!node || !(node instanceof Element)) {
        return;
      }

      // page break (see pageBreakOnRule); PrintStyles and usePageBreaks handle it
      if (node.name === "div" && node.attribs.class === "page-break") {
        return <div className="page-break" />;
      }

      // twitter: only a bare URL (its text is the URL itself) becomes a tweet card;
      // a link written as [text](url) stays a plain link
      const linkText = (node.children as DOMNode[])
        .map((c) => ("data" in c ? String(c.data) : ""))
        .join("");
      if (
        node.name === "a" &&
        typeof node.attribs.href === "string" &&
        /^https?:\/\/(www\.|mobile\.)?(twitter|x)\.com\//.test(
          node.attribs.href,
        ) &&
        linkText.trim() === node.attribs.href
      ) {
        console.log(`href: ${node.attribs.href}`);
        const ss = node.attribs.href.split("/");
        const tweet_id =
          node.attribs.href.match(/status\/(\d+)/)?.[1] ?? ss[ss.length - 1];
        console.log(`tweet_id: ${tweet_id}`);
        // the widget is for the screen, the static card is for printing
        return (
          <>
            <Box className="tweet-embed">
              <Tweet tweetId={tweet_id} />
            </Box>
            <TweetPrintCard tweetId={tweet_id} url={node.attribs.href} />
          </>
        );
      }

      // link

      if (node.name === "a" && node.attribs.href) {
        return (
          <a {...attributesToProps(node.attribs)} target="_blank">
            {domToReact(node.children as DOMNode[], options)}
          </a>
        );
      }
      if (node.name === "img" && node.attribs.src) {
        const imgSrc = node.attribs.src.startsWith("http")
          ? node.attribs.src
          : `https://protopedia.net/${node.attribs.src.slice(1)}`;
        console.log(`imgSrc: ${imgSrc}`);
        return (
          <CardMedia className="body-img" component="img" image={imgSrc} />
        );
      }
    },
  };

  // console.debug(html_str);
  const dom = parse(html_str, options);
  // console.debug(dom);
  return dom;
};

export default Markdown;
