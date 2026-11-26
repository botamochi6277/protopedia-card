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

const Markdown = (props: { md: string }) => {
  // ProtoPedia API v2 joins the markdown lines with <br>, so "# title<br><br>text"
  // would be parsed as one heading/paragraph. Restore the line breaks first.
  const md = props.md.replace(/<br\s*\/?>/gi, "\n");
  // parse md text to html text
  const html_str = marked.parse(md, { async: false, breaks: true }) as string;
  // html text -> react nodes

  const options: HTMLReactParserOptions = {
    replace(node: DOMNode) {
      if (!node || !(node instanceof Element)) {
        return;
      }

      //   twitter
      if (
        node.attribs.href &&
        typeof node.attribs.href === "string" &&
        (node.attribs?.href.includes("twitter.com") ||
          node.attribs?.href.includes("x.com"))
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
        return <CardMedia className="body-img" component="img" image={imgSrc} />;
      }
    },
  };

  // console.debug(html_str);
  const dom = parse(html_str, options);
  // console.debug(dom);
  return dom;
};

export default Markdown;
