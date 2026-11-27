import { Card, CardContent, CardMedia, Typography } from "@mui/material";

import Markdown from "./Markdown";
import { useLang } from "./i18n";
import MyAppBar from "./MyAppBar";
import { PAGE_HEIGHT } from "./PrintStyles";

const SystemStructureCard = (props: { prototypeData: PrototypeData }) => {
  const { t } = useLang();
  return (
    // fills the page even if the content is short (a bit shorter than the printable
    // height so that it never spills to the next page); long content just grows
    <Card variant="outlined" sx={{ minHeight: `calc(${PAGE_HEIGHT} - 4mm)` }}>
      <MyAppBar />
      {props.prototypeData.system_image.length > 0 ? (
        <CardMedia component={"img"} image={props.prototypeData.system_image} />
      ) : null}
      <CardContent>
        <Typography variant="h5" component="div" sx={{ fontWeight: "bold" }}>
          {t("card.system")}
        </Typography>
        <Markdown md={props.prototypeData.system_description} />
      </CardContent>
    </Card>
  );
};

export default SystemStructureCard;
