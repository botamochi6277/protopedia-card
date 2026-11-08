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

const PrintStyles = (props: { pageNumberVisibility: boolean }) => (
  <GlobalStyles
    styles={{
      // twitter: widget on the screen, static card in the preview and the print
      ".tweet-print": { display: "none" },
      ".print-sheet .tweet-embed": { display: "none" },
      ".print-sheet .tweet-print": { display: "block" },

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
