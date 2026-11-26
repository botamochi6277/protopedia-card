import * as React from "react";
import { Box } from "@mui/material";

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

  const drawerWidth = 400;

  return (
    <Box sx={{ display: "flex" }}>
      <PrintStyles
        pageNumberVisibility={pageNumberVisibility}
        featureImgMaxHeight={featureImgMaxHeight}
        bodyImgMaxHeight={bodyImgMaxHeight}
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
        setBodyImgMaxHeight={setBodyImgMaxHeight}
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
          pageNumber={pageNumber}
          onTotalPages={setTotalPages}
        />
      </Box>
    </Box>
  );
};

export default App;
