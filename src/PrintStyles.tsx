import { GlobalStyles } from "@mui/material";

// A4 print layout shared by the on-screen "print preview" and the real print.
// Page margin is given by @page; the preview sheet draws the same margin as padding.
export const PAGE_WIDTH = "186mm"; // 210mm - 12mm * 2
export const PAGE_HEIGHT = "273mm"; // 297mm - 12mm * 2
export const PAGE_MARGIN = "12mm";
export const PAGE_GAP = "32px"; // gap between the papers in the preview

// blocks that must not be split by a page break
export const PAGE_UNIT_SELECTOR =
  "p, li, h1, h2, h3, h4, h5, h6, img, pre, blockquote, table, .tweet-print, .MuiCardMedia-root";

// image size limits in mm (the paper is A4: the content is 186mm x 273mm)
export const FEATURE_IMG_ASPECT = "16 / 9";
export const FEATURE_IMG_MAX_HEIGHT_RANGE = { min: 30, max: 105 }; // 186mm / (16/9) = 104.6mm
export const BODY_IMG_MAX_HEIGHT_RANGE = { min: 30, max: 273 };
// the text of a card is 177mm wide on A4 (186mm - the padding of the card), so 177 is the full width
export const TWEET_WIDTH_RANGE = { min: 60, max: 177 };

const PrintStyles = (props: {
  pageNumberVisibility: boolean;
  featureImgMaxHeight: number; // mm
  bodyImgMaxHeight: number; // mm
  tweetWidth: number; // mm, width of the tweet cards
}) => (
  <GlobalStyles
    styles={{
      // code: monospace (Noto Sans JP for the japanese letters in it)
      "code, pre, kbd, samp": {
        fontFamily:
          '"Roboto Mono", "Noto Sans JP", ui-monospace, "Courier New", monospace',
      },
      // markdown tables: horizontal rules (a thicker one under the header)
      ".print-sheet table": {
        borderCollapse: "collapse",
        width: "100%",
        marginBottom: "1em",
      },
      ".print-sheet th, .print-sheet td": {
        borderBottom: "1px solid #bdbdbd",
        padding: "4px 8px",
        textAlign: "left",
        verticalAlign: "top",
      },
      ".print-sheet thead th": {
        borderBottom: "2px solid #616161",
      },
      // main image: fixed 16:9 (cropped), shrunk as a whole when the height limit is small
      "img.feature-img": {
        aspectRatio: FEATURE_IMG_ASPECT,
        objectFit: "cover",
        width: `min(100%, calc(${props.featureImgMaxHeight}mm * 16 / 9))`,
        height: "auto",
        maxHeight: `${props.featureImgMaxHeight}mm`,
        marginLeft: "auto",
        marginRight: "auto",
      },
      // tweet cards (the static ones of the preview and the print): narrower, centered
      ".print-sheet .tweet-print": {
        display: "block",
        boxSizing: "border-box",
        maxWidth: `${props.tweetWidth}mm`,
        marginLeft: "auto",
        marginRight: "auto",
      },
      // page break marker of the story ("---"): nothing to see
      ".page-break": { height: "1px", margin: 0 },
      // links of the markdown text: the same blue before and after a visit, so the print
      // (and the preview) does not depend on the browser history. The color is written
      // as a value, not as the keyword LinkText, which is a little different from the
      // default link color. The links of MUI (class="MuiLink-root") have their own color.
      ".print-sheet a:not([class]), .print-sheet a:not([class]):visited": {
        color: "#0000ee",
        textDecorationColor: "#0000ee",
      },
      // images in the markdown text: keep the aspect ratio, limit the height
      "img.body-img": {
        objectFit: "contain",
        maxWidth: "100%",
        width: "auto",
        maxHeight: `${props.bodyImgMaxHeight}mm`,
        marginLeft: "auto",
        marginRight: "auto",
      },

      // twitter: widget on the screen, static card in the preview and the print
      ".tweet-print": { display: "none" },
      ".print-sheet .tweet-embed": { display: "none" },

      "@page": {
        size: "A4",
        margin: PAGE_MARGIN,
        // page numbers, same as the labels of the preview
        ...(props.pageNumberVisibility
          ? {
              "@bottom-center": {
                content: 'counter(page) " / " counter(pages)',
                fontSize: "8pt",
                color: "#757575",
              },
            }
          : {}),
      },

      "@media print": {
        ".tweet-embed": { display: "none" },
        ".tweet-print": { display: "block" },
        "html, body": { background: "#ffffff !important" },
        "*": {
          WebkitPrintColorAdjust: "exact",
          printColorAdjust: "exact",
        },
        // keep media and headings from being split across pages
        [PAGE_UNIT_SELECTOR]: { breakInside: "avoid" },
        "img, .MuiCardMedia-root": {
          maxHeight: PAGE_HEIGHT,
          objectFit: "contain",
        },
        // "---" in the story: the next block starts on a new page
        ".page-break": { breakAfter: "page" },
        // a tooltip stays open while the print dialog is shown (the mouse is on the button)
        ".MuiTooltip-popper": { display: "none !important" },
        ".pb-spacer, .print-paper": { display: "none !important" },
        "h1, h2, h3, h4, h5, h6": { breakAfter: "avoid" },
        "p, li": { orphans: 3, widows: 3 },
        ".print-sheet": {
          width: "auto !important",
          minHeight: "0 !important",
          padding: "0 !important",
          margin: "0 !important",
          boxShadow: "none !important",
          breakAfter: "page",
        },
        ".print-sheet:last-of-type": { breakAfter: "auto" },
      },
    }}
  />
);

export default PrintStyles;
