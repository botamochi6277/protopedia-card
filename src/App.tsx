import * as React from "react";
import { Box, Fab, Stack, Tooltip, Typography } from "@mui/material";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import PrintIcon from "@mui/icons-material/Print";

import {
  type FetchError,
  fetchPrototype,
  isValidToken,
  PROTOTYPE_ID_KEY,
  TOKEN_KEY,
} from "./api";
import FetchDialog from "./FetchDialog";
import { useLang } from "./i18n";
import MyDrawerMenu from "./MyDrawerMenu";
import PrintPreview from "./PrintPreview";
import PrintStyles from "./PrintStyles";
import theme from "./theme";

const safeGet = (key: string) => {
  try {
    return localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
};

// "YYYY-MM-DD" of today in the local time
const today = () => {
  const d = new Date();
  const two = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
};

const App = () => {
  const { t } = useLang();
  // params
  const [drawerIsOpened, setDrawerIsOpened] = React.useState(true);

  const [pageNumber, setPageNumber] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(1);

  // the data source: the sample until a prototype is fetched
  const [prototypeId, setPrototypeId] = React.useState<number | null>(null);
  // the day the card was made: the counters of the card are of that day
  const [cardDate, setCardDate] = React.useState(today);
  const [fetching, setFetching] = React.useState(false);
  const [fetchError, setFetchError] = React.useState<FetchError | null>(null);
  const [fetchDialogOpen, setFetchDialogOpen] = React.useState(false);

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

  // fetch a prototype; the dialog stays open (with the reason) when it fails
  const loadPrototype = async (token: string, id: number) => {
    setFetching(true);
    setFetchError(null);
    const result = await fetchPrototype(token, id);
    setFetching(false);
    if (result.ok) {
      parseProtoTypeRawData(result.results);
      setCardDate(today());
      setPrototypeId(id);
      setFetchDialogOpen(false);
      try {
        localStorage.setItem(TOKEN_KEY, token);
        localStorage.setItem(PROTOTYPE_ID_KEY, String(id));
      } catch {
        // storage is not available: the user just has to type them again
      }
    } else {
      setFetchError({
        severity: result.severity,
        key: result.key,
        params: result.params,
      });
      setFetchDialogOpen(true);
    }
  };

  // at the start: load the last prototype when the token and the id are saved,
  // otherwise ask them (the sample is shown behind the dialog)
  const started = React.useRef(false);
  React.useEffect(() => {
    if (started.current) {
      return; // StrictMode runs effects twice
    }
    started.current = true;
    let token = "";
    let id = 0;
    try {
      token = localStorage.getItem(TOKEN_KEY) ?? "";
      id = Number(localStorage.getItem(PROTOTYPE_ID_KEY));
    } catch {
      // storage is not available
    }
    if (isValidToken(token) && id) {
      void loadPrototype(token, id);
    } else {
      setFetchDialogOpen(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
        prototypeId={prototypeId}
        fetching={fetching}
        onOpenFetchDialog={() => {
          setFetchError(null);
          setFetchDialogOpen(true);
        }}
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
          cardDate={cardDate}
          pageNumberVisibility={pageNumberVisibility}
          featureImgMaxHeight={featureImgMaxHeight}
          bodyImgMaxHeight={bodyImgMaxHeight}
          tweetWidth={tweetWidth}
          pageNumber={pageNumber}
          onTotalPages={setTotalPages}
        />
      </Box>

      <FetchDialog
        open={fetchDialogOpen}
        loading={fetching}
        error={fetchError}
        initialToken={safeGet(TOKEN_KEY)}
        initialPrototypeId={safeGet(PROTOTYPE_ID_KEY) || "4203"}
        onSubmit={(token, id) => void loadPrototype(token, id)}
        onClose={() => setFetchDialogOpen(false)}
      />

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
        <Tooltip title={t("button.previousPage")} placement="left">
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
        <Tooltip title={t("button.nextPage")} placement="left">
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
        <Tooltip title={t("button.print")} placement="left">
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
