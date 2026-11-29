import * as React from "react";
import { Card, CardContent, Typography } from "@mui/material";

import Markdown from "./Markdown";
import { useLang } from "./i18n";
import MyAppBar from "./MyAppBar";
import { PAGE_HEIGHT } from "./PrintStyles";

// A line of "---" is a page break: each page is a card of its own
const RULE = /^[ \t]*-{3,}[ \t]*$/m;

const StoryCard = (props: { prototypeData: PrototypeData }) => {
  const { t } = useLang();
  const parts = props.prototypeData.free_comment
    .replace(/<br\s*\/?>/gi, "\n")
    .split(new RegExp(RULE.source, "gm"))
    .filter((part) => part.trim() !== "");
  if (parts.length === 0) {
    parts.push("");
  }
  return (
    <>
      {parts.map((part, i) => (
        <React.Fragment key={i}>
          {i > 0 ? <div className="page-break" /> : null}
          {/* fills the page even if the content is short (a bit shorter than the
              printable height so that it never spills to the next page); long
              content just grows */}
          <Card
            variant="outlined"
            sx={{ minHeight: `calc(${PAGE_HEIGHT} - 4mm)` }}
          >
            <MyAppBar />
            <CardContent>
              {i === 0 ? (
                <Typography variant="h5" component="div">
                  {t("card.story")}
                </Typography>
              ) : null}
              <Markdown md={part} />
            </CardContent>
          </Card>
        </React.Fragment>
      ))}
    </>
  );
};

export default StoryCard;
