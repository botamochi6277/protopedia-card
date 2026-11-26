import { Card, CardContent, Typography } from "@mui/material";

import Markdown from "./Markdown";
import MyAppBar from "./MyAppBar";
import { PAGE_HEIGHT } from "./PrintStyles";

const StoryCard = (props: { prototypeData: PrototypeData }) => {
  return (
    // fills the page even if the content is short (a bit shorter than the printable
    // height so that it never spills to the next page); long content just grows
    <Card variant="outlined" sx={{ minHeight: `calc(${PAGE_HEIGHT} - 4mm)` }}>
      <MyAppBar />
      <CardContent>
        <Typography variant="h5" component="div">
          ストーリー
        </Typography>
        <Markdown md={props.prototypeData.free_comment} pageBreakOnRule />
      </CardContent>
    </Card>
  );
};

export default StoryCard;
