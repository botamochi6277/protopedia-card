import * as React from "react";
import { Box, Fab, Stack, Tooltip, Typography } from "@mui/material";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import PrintIcon from "@mui/icons-material/Print";

import MyDrawerMenu from "./MyDrawerMenu";
import PrintPreview from "./PrintPreview";
import PrintStyles from "./PrintStyles";
import theme from "./theme";

const App = () => {
  // params
  const [drawerIsOpened, setDrawerIsOpened] = React.useState(true);

  const [pageNumber, setPageNumber] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(1);
  const [notification, setNotification] = React.useState<NotificationItem>({
    status: 0,
    msg: "",
  });

  const [featuredImgVisibility, setFeaturedImgVisibility] =
    React.useState(true); // default show
  const [viewCounterVisibility, setViewCounterVisibility] =
    React.useState(true); // default show
  const [goodCounterVisibility, setGoodCounterVisibility] =
    React.useState(true); // default show

  const [awardVisibility, setAwardVisibility] = React.useState(true); // default show
  const [viewingRules, setViewingRules] = React.useState<ViewingRules>({
    visible: true,
    photo: true,
    video: true,
    touch: "ok",
    try: "ok",
    sns: true,
  });
  const [footerVisibility, setFooterVisibility] = React.useState(false);
  const [pageNumberVisibility, setPageNumberVisibility] = React.useState(true); // default show

  // max image heights [mm]; the main image is 16:9 so 105mm is its natural height on A4
  const [featureImgMaxHeight, setFeatureImgMaxHeight] = React.useState(105);
  const [bodyImgMaxHeight, setBodyImgMaxHeight] = React.useState(120);
  const [tweetWidth, setTweetWidth] = React.useState(177); // mm, the full width of the text

  const [prototypeData, setPrototypeData] = React.useState({
    name: "ｽﾀﾝﾃﾞｨﾝｸﾞ ｽﾀｯｸﾁｬﾝ",
    developing_status: 3,
    summary:
      "飛べる！踊れる！ｽﾀｯｸﾁｬﾝ!! なｽﾀｯｸﾁｬﾝのフィギュアです. The action figure of stackchan can pose flying, dancing, etc.",
    developer: "botamochi6277",
    team: "BotaLab",
    materials: ["M5Stack Core 2"],
    tags: ["3D Printer", "action figure"],
    awards: [] as string[],
    prototype_id: 4203,
    main_img:
      "https://protopedia.net/pic/d20b6eb0-de41-494e-b54a-983691e9957b.png",
    create_at: "2023-10-21T19:33:48+09:00",
    release_at: "2023-10-21T19:33:48+09:00",
    update_at: "2023-10-21T19:33:48+09:00",
    free_comment: "hogehoge",
    system_description: "hogehoge",
    system_image: "",
    good_count: 5,
    view_count: 50,
  });

  const parseProtoTypeRawData = (data: PrototypeRawData[]) => {
    if (data.length == 0) {
      return;
    }
    const data0 = data[0];
    // v2 returns only the main image (no image1-5 / systemImage)
    const main_img = data0.mainUrl ?? "";
    // v2 returns "name@id" as the user
    const developer = data0.users?.split("|")[0]?.split("@")[0];
    const proto: PrototypeData = {
      name: data0.prototypeNm ?? "Awesome Prototype",
      developing_status: data0.status ?? 0,
      summary: data0.summary ?? "",
      developer: developer || "HIRAGA Gennai",
      team: data0.teamNm ?? "",
      materials: data0.materials ? data0.materials.split("|") : [],
      tags: data0.tags ? data0.tags.split("|") : [],
      awards: data0.awards ? data0.awards.split("|") : [],
      prototype_id: data0.id,
      main_img: main_img,
      create_at: data0.createDate,
      release_at: data0.releaseDate ?? "",
      update_at: data0.updateDate,
      free_comment: data0.freeComment ?? "",
      system_description: data0.systemDescription ?? "",
      system_image: "", // not provided by v2
      good_count: data0.goodCount,
      view_count: data0.viewCount,
    };
    setPrototypeData(proto);
  };

  // the page in view: the user may scroll by hand, so ask the page positions
  const [viewPage, setViewPage] = React.useState(1);
  const currentPage = () => {
    const papers = Array.from(
      document.querySelectorAll<HTMLElement>("[id^=print-page-]"),
    );
    const line = window.innerHeight * 0.4;
    let current = 1;
    papers.forEach((el, i) => {
      if (el.getBoundingClientRect().top <= line) {
        current = i + 1;
      }
    });
    return current;
  };
  React.useEffect(() => {
    const update = () => setViewPage(currentPage());
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [totalPages]);

  const goToNeighborPage = (step: number) => {
    const target = Math.min(Math.max(currentPage() + step, 1), totalPages);
    setPageNumber(target);
    // the state may not change (e.g. the user scrolled back by hand)
    document
      .getElementById(`print-page-${target}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const drawerWidth = 400;

  return (
    <Box sx={{ display: "flex" }}>
      <PrintStyles
        pageNumberVisibility={pageNumberVisibility}
        featureImgMaxHeight={featureImgMaxHeight}
        bodyImgMaxHeight={bodyImgMaxHeight}
        tweetWidth={tweetWidth}
      />
      <MyDrawerMenu
        drawerWidth={drawerWidth}
        theme={theme}
        open={drawerIsOpened}
        setOpen={setDrawerIsOpened}
        pageNumber={pageNumber}
        setPageNumber={setPageNumber}
        notification={notification}
        setNotification={setNotification}
        setPrototypeData={parseProtoTypeRawData}
        featuredImgVisibility={featuredImgVisibility}
        setFeaturedImgVisibility={setFeaturedImgVisibility}
        viewCounterVisibility={viewCounterVisibility}
        setViewCounterVisibility={setViewCounterVisibility}
        goodCounterVisibility={goodCounterVisibility}
        setGoodCounterVisibility={setGoodCounterVisibility}
        viewingRules={viewingRules}
        setViewingRules={setViewingRules}
        awardVisibility={awardVisibility}
        setAwardVisibility={setAwardVisibility}
        footerVisibility={footerVisibility}
        setFooterVisibility={(v: boolean) => setFooterVisibility(v)}
        pageNumberVisibility={pageNumberVisibility}
        setPageNumberVisibility={setPageNumberVisibility}
        totalPages={totalPages}
        featureImgMaxHeight={featureImgMaxHeight}
        setFeatureImgMaxHeight={setFeatureImgMaxHeight}
        bodyImgMaxHeight={bodyImgMaxHeight}
        tweetWidth={tweetWidth}
        setBodyImgMaxHeight={setBodyImgMaxHeight}
        setTweetWidth={setTweetWidth}
      />

      <Box component="main" sx={{ flexGrow: 1 }}>
        <PrintPreview
          prototypeData={prototypeData}
          featuredImgVisibility={featuredImgVisibility}
          viewCounterVisibility={viewCounterVisibility}
          goodCounterVisibility={goodCounterVisibility}
          viewingRules={viewingRules}
          awardVisibility={awardVisibility}
          footerVisibility={footerVisibility}
          pageNumberVisibility={pageNumberVisibility}
          featureImgMaxHeight={featureImgMaxHeight}
          bodyImgMaxHeight={bodyImgMaxHeight}
          tweetWidth={tweetWidth}
          pageNumber={pageNumber}
          onTotalPages={setTotalPages}
        />
      </Box>

      {/* page buttons above the print button, bottom right of the screen; not printed */}
      <Stack
        spacing={1}
        alignItems="center"
        sx={{
          position: "fixed",
          right: 24,
          bottom: 24,
          displayPrint: "none",
        }}
      >
        <Tooltip title="Previous page" placement="left">
          <span>
            <Fab
              size="small"
              color="primary"
              aria-label="previous page"
              disabled={totalPages <= 1}
              onClick={() => goToNeighborPage(-1)}
            >
              <KeyboardArrowUpIcon />
            </Fab>
          </span>
        </Tooltip>
        <Typography
          variant="caption"
          sx={{
            px: 1,
            borderRadius: 1,
            bgcolor: "background.paper",
            boxShadow: 1,
          }}
        >
          {viewPage} / {totalPages}
        </Typography>
        <Tooltip title="Next page" placement="left">
          <span>
            <Fab
              size="small"
              color="primary"
              aria-label="next page"
              disabled={totalPages <= 1}
              onClick={() => goToNeighborPage(1)}
            >
              <KeyboardArrowDownIcon />
            </Fab>
          </span>
        </Tooltip>
        {/* keep the print button away from the page buttons: it is not to be pressed by mistake */}
        <Box sx={{ height: 16 }} />
        <Tooltip title="Print" placement="left">
          <Fab
            color="primary"
            aria-label="print"
            onClick={() => window.print()}
          >
            <PrintIcon />
          </Fab>
        </Tooltip>
      </Stack>
    </Box>
  );
};

export default App;
