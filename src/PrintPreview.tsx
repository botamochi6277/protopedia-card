import * as React from "react";
import { Box } from "@mui/material";

import { useLang } from "./i18n";
import PrototypeCard from "./PrototypeCard";
import SystemStructureCard from "./SystemStructureCard";
import StoryCard from "./StoryCard";
import { PAGE_GAP, PAGE_HEIGHT, PAGE_MARGIN, PAGE_WIDTH } from "./PrintStyles";
import { usePageBreaks } from "./usePageBreaks";

type PrintPreviewProps = {
  prototypeData: PrototypeData;
  featuredImgVisibility: boolean;
  viewCounterVisibility: boolean;
  goodCounterVisibility: boolean;
  awardVisibility: boolean;
  viewingRules: ViewingRules;
  footerVisibility: boolean;
  cardDate: string;
  pageNumberVisibility: boolean;
  featureImgMaxHeight: number; // mm
  bodyImgMaxHeight: number; // mm
  tweetWidth: number; // mm
  pageNumber: number; // the page to scroll to
  onTotalPages: (n: number) => void;
};

// full A4 size and the distance between the tops of two papers
const PAPER_HEIGHT = `calc(${PAGE_HEIGHT} + ${PAGE_MARGIN} * 2)`;
const PAPER_PERIOD = `calc(${PAPER_HEIGHT} + ${PAGE_GAP})`;

// A section (card) of the print. It is split into A4 papers: `pages` papers
// are drawn behind the content, which is laid out by usePageBreaks.
// The real print ignores the papers and uses the rules in PrintStyles.
const Sheet = (props: {
  children: React.ReactNode;
  deps: unknown[];
  firstPage: number; // page number of its first paper
  totalPages: number;
  pageNumberVisibility: boolean;
  onPages: (pages: number) => void;
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const [pages, setPages] = React.useState(1);
  usePageBreaks(ref, props.deps, setPages);

  const { onPages } = props;
  React.useEffect(() => onPages(pages), [pages, onPages]);

  return (
    <Box
      className="print-sheet"
      sx={{
        position: "relative",
        boxSizing: "content-box",
        width: PAGE_WIDTH,
        minHeight: PAGE_HEIGHT,
        padding: PAGE_MARGIN,
        margin: `0 auto ${PAGE_GAP}`,
      }}
    >
      {/* papers: white background of each page */}
      {Array.from({ length: pages }, (_, k) => (
        <Box
          className="print-paper"
          key={`paper-${k}`}
          id={`print-page-${props.firstPage + k}`}
          sx={{
            position: "absolute",
            boxSizing: "border-box",
            left: 0,
            top: `calc(${PAPER_PERIOD} * ${k})`,
            width: `calc(${PAGE_WIDTH} + ${PAGE_MARGIN} * 2)`,
            height: PAPER_HEIGHT,
            backgroundColor: "#ffffff",
            boxShadow: 3,
            scrollMarginTop: PAGE_GAP,
          }}
        />
      ))}
      <Box ref={ref} sx={{ position: "relative" }}>
        {props.children}
      </Box>
      {/* the cards are drawn in one piece across the pages: hide the part between two pages */}
      {Array.from({ length: pages - 1 }, (_, k) => (
        <Box
          className="print-paper"
          key={`gap-${k}`}
          sx={(theme) => ({
            position: "absolute",
            left: 0,
            width: `calc(${PAGE_WIDTH} + ${PAGE_MARGIN} * 2)`,
            top: `calc(${PAGE_MARGIN} + ${PAPER_PERIOD} * ${k} + ${PAGE_HEIGHT})`,
            height: `calc(${PAGE_MARGIN} * 2 + ${PAGE_GAP})`,
            pointerEvents: "none",
            // white (bottom margin) / gap / white (top margin of the next page)
            backgroundImage: `linear-gradient(to bottom, #ffffff ${PAGE_MARGIN}, ${theme.palette.background.default} ${PAGE_MARGIN}, ${theme.palette.background.default} calc(${PAGE_MARGIN} + ${PAGE_GAP}), #ffffff calc(${PAGE_MARGIN} + ${PAGE_GAP}))`,
          })}
        />
      ))}
      {/* page numbers: above the content */}
      {props.pageNumberVisibility
        ? Array.from({ length: pages }, (_, k) => (
            <Box
              className="print-paper"
              key={`label-${k}`}
              sx={{
                position: "absolute",
                left: 0,
                width: `calc(${PAGE_WIDTH} + ${PAGE_MARGIN} * 2)`,
                top: `calc(${PAPER_PERIOD} * ${k} + ${PAPER_HEIGHT} - ${PAGE_MARGIN})`,
                height: PAGE_MARGIN,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                color: "text.secondary",
                pointerEvents: "none",
              }}
            >
              {`${props.firstPage + k} / ${props.totalPages}`}
            </Box>
          ))
        : null}
    </Box>
  );
};

// all cards as the papers of the print; empty sections are omitted like in the print
const PrintPreview = (props: PrintPreviewProps) => {
  const { lang } = useLang();
  const d = props.prototypeData;
  // layout inputs: the preview is paginated again when one of them changes
  const deps = [
    d,
    props.featuredImgVisibility,
    props.viewCounterVisibility,
    props.goodCounterVisibility,
    props.awardVisibility,
    props.viewingRules,
    props.footerVisibility,
    props.cardDate,
    props.featureImgMaxHeight,
    props.bodyImgMaxHeight,
    props.tweetWidth,
    lang,
  ];

  const sections = [
    {
      key: "prototype",
      node: (
        <PrototypeCard
          prototypeData={d}
          featuredImgVisibility={props.featuredImgVisibility}
          viewCounterVisibility={props.viewCounterVisibility}
          goodCounterVisibility={props.goodCounterVisibility}
          awardVisibility={props.awardVisibility}
          viewingRules={props.viewingRules}
          footerVisibility={props.footerVisibility}
          cardDate={props.cardDate}
        />
      ),
    },
    ...(d.system_description
      ? [{ key: "system", node: <SystemStructureCard prototypeData={d} /> }]
      : []),
    ...(d.free_comment
      ? [{ key: "story", node: <StoryCard prototypeData={d} /> }]
      : []),
  ];

  // pages of each section -> page number of each section
  const [pageCounts, setPageCounts] = React.useState<{
    [key: string]: number;
  }>({});
  const counts = sections.map((s) => pageCounts[s.key] ?? 1);
  const totalPages = counts.reduce((a, b) => a + b, 0);

  const { onTotalPages } = props;
  React.useEffect(() => onTotalPages(totalPages), [totalPages, onTotalPages]);

  // jump to the selected page
  React.useEffect(() => {
    document
      .getElementById(`print-page-${props.pageNumber}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [props.pageNumber]);

  let firstPage = 1;
  return (
    <Box
      sx={{
        py: 2,
        overflowX: "auto",
        "@media print": { overflow: "visible", py: 0 },
      }}
    >
      {sections.map((s, i) => {
        const sheet = (
          <Sheet
            key={s.key}
            deps={deps}
            firstPage={firstPage}
            totalPages={totalPages}
            pageNumberVisibility={props.pageNumberVisibility}
            onPages={(n) =>
              setPageCounts((prev) =>
                prev[s.key] === n ? prev : { ...prev, [s.key]: n },
              )
            }
          >
            {s.node}
          </Sheet>
        );
        firstPage += counts[i];
        return sheet;
      })}
    </Box>
  );
};

export default PrintPreview;
