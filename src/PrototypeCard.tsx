import {
  Avatar,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography,
  Box,
  Divider,
} from "@mui/material";

import Footer from "./Footer";
import { useLang } from "./i18n";
import MyAppBar from "./MyAppBar";
import { PAGE_HEIGHT } from "./PrintStyles";

import craft_materials from "./assets/craft-materials.json";

// icons
import TagIcon from "@mui/icons-material/Tag";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import CameraAltIcon from "@mui/icons-material/CameraAltOutlined";
import TouchAppIcon from "@mui/icons-material/TouchAppOutlined";
import PanToolIcon from "@mui/icons-material/PanToolOutlined";
import VideocamIcon from "@mui/icons-material/VideocamOutlined";
import ShareIcon from "@mui/icons-material/ShareOutlined";

// const CardContentNoPadding = styled(CardContent)(`
//     padding-left: 1;
//     padding-right: 1;
//     padding-top: 0;
//     padding-bottom: 0;
//     &:last-child {
//         padding-bottom: 0;
//     }
// `);

const DevelopingStatusBadge = (props: { status: number }) => {
  // （1:アイデア, 2:開発中, 3:完成, 4:供養）
  switch (props.status) {
    case 1:
      return (
        <Box
          component="img"
          sx={{
            objectFit: "cover",
          }}
          alt="Badge"
          src={`https://custom-icon-badges.demolab.com/badge/status-idea-0798A2.svg?logo=light-bulb&logoColor=white&style=flat`}
          key={"status badge"}
        />
      );
      break;
    case 2:
      return (
        <Box
          component="img"
          sx={{
            objectFit: "cover",
          }}
          alt="Badge"
          src={`https://custom-icon-badges.demolab.com/badge/status-developing-0798A2.svg?logo=play&logoColor=white&style=flat`}
          key={"status badge"}
        />
      );
    case 3:
      return (
        <Box
          component="img"
          sx={{
            objectFit: "cover",
          }}
          alt="Badge"
          src={`https://custom-icon-badges.demolab.com/badge/status-completed-0798A2.svg?logo=issue-closed&logoColor=white&style=flat`}
          key={"status badge"}
        />
      );
    case 4:
      return (
        <Box
          component="img"
          sx={{
            objectFit: "cover",
          }}
          alt="Badge"
          src={`https://custom-icon-badges.demolab.com/badge/status-memorial-0798A2.svg?logo=archive&logoColor=white&style=flat`}
          key={"status badge"}
        />
      );

    default:
      return (
        <Box
          component="img"
          sx={{
            objectFit: "cover",
          }}
          alt="Badge"
          src={`https://custom-icon-badges.demolab.com/badge/status-error-0798A2.svg?logo=issue-closed&logoColor=white&style=flat`}
          key={"status badge"}
        />
      );
      break;
  }
};

const ViewCountBadge = (props: { count: number }) => {
  return (
    <Box
      component="img"
      sx={{
        objectFit: "cover",
      }}
      alt="Badge"
      src={`https://custom-icon-badges.demolab.com/badge/view-${props.count}-0798A2.svg?logo=eye&logoColor=white&style=flat`}
      key={"view counter"}
    />
  );
};

const GoodCountBadge = (props: { count: number }) => {
  return (
    <Box
      component="img"
      sx={{
        objectFit: "cover",
      }}
      alt="Badge"
      src={`https://custom-icon-badges.demolab.com/badge/good-${props.count}-0798A2.svg?logo=thumbsup&logoColor=white&style=flat`}
      key={"good counter"}
    />
  );
};

const AwardBadge = (props: { award: string }) => (
  <Chip
    size="small"
    icon={<EmojiEventsIcon />}
    label={props.award}
    sx={{
      color: "#ffffff",
      backgroundColor: "#c28a00",
      "& .MuiChip-icon": { color: "#ffffff" },
    }}
  />
);

// "photo OK" / "touch NG" ...: icon over text, as large as the QR code
// (--s, set by the region the icons are in, shrinks to fit the page).
// green when allowed; red with a slash over the icon when not (also readable in B/W);
// "ask" (ask the staff) is orange without a slash
const ViewingRuleIcon = (props: {
  icon: React.ReactElement;
  name: string;
  status: "ok" | "ng" | "ask";
  // some glyphs are not centered in their 24x24 box (hand, share ...):
  // shift [x, y] in the units of the box to center them in the circle
  shift?: [number, number];
}) => {
  const { t } = useLang();
  const color =
    props.status === "ok"
      ? "success.main"
      : props.status === "ng"
        ? "error.main"
        : "warning.dark";
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        // the gap between the circle and the text (counted in the height reserved below)
        gap: "3mm",
        width: "max(var(--s), 27mm)",
        color,
      }}
    >
      <Box
        sx={{
          position: "relative",
          display: "flex",
          width: "var(--s)",
          height: "var(--s)",
          boxSizing: "border-box",
          // a round sign: the icon in a circle
          border: "1mm solid currentColor",
          borderRadius: "50%",
          padding: "calc(var(--s) * 0.2)",
          "& > svg": {
            width: "100%",
            height: "100%",
            transform: `translate(${((props.shift?.[0] ?? 0) / 24) * 100}%, ${((props.shift?.[1] ?? 0) / 24) * 100}%)`,
          },
          ...(props.status !== "ng"
            ? {}
            : {
                "&::after": {
                  content: '""',
                  position: "absolute",
                  left: "6%",
                  top: "50%",
                  width: "88%",
                  height: "1.5mm",
                  backgroundColor: "currentColor",
                  border: "0.6mm solid #ffffff",
                  boxSizing: "content-box",
                  marginTop: "-1.35mm",
                  transform: "rotate(-45deg)",
                },
              }),
        }}
      >
        {props.icon}
      </Box>
      {/* two lines: what, then OK / ask staff / NG */}
      <Typography
        variant="body2"
        component="div"
        sx={{ fontWeight: 700, lineHeight: 1.2, textAlign: "center" }}
      >
        {props.name}
        <br />
        {props.status === "ok"
          ? "OK"
          : props.status === "ask"
            ? t("rule.ask")
            : "NG"}
      </Typography>
    </Box>
  );
};

const CraftMaterialChip = (props: { material: string }) => {
  const m = craft_materials.craft_materials.find((e) =>
    props.material.includes(e.material),
  );

  // m is undefined -> token icon
  // m.material include .svg -> use it as is
  // else -> use simpleicon
  // https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Operators/Conditional_operator

  const avatar =
    m === undefined ? (
      <Avatar>{props.material[0]}</Avatar>
    ) : m.icon.endsWith(".svg") ? (
      <Avatar
        src={m.icon}
        sx={{ width: 20, height: 20, backgroundColor: "#ffffff" }}
      />
    ) : (
      <Avatar sx={{ width: 20, height: 20, backgroundColor: "#ffffff" }}>
        <Box
          component="img"
          sx={{
            padding: 0.4,
          }}
          src={`https://cdn.simpleicons.org/${m.icon}`}
        />
      </Avatar>
    );

  return (
    <Chip
      label={props.material}
      avatar={avatar}
      color="info"
      variant="outlined"
      key={`material-${props.material}`}
    />
  );
};

function PrototypeCard(props: {
  prototypeData: PrototypeData;
  //   visibility
  featuredImgVisibility: boolean;
  viewCounterVisibility?: boolean;
  goodCounterVisibility?: boolean;
  awardVisibility?: boolean;
  cardDate?: string; // "YYYY-MM-DD": when the card was made (data fetched)
  viewingRules?: ViewingRules;
  footerVisibility?: boolean;
  // imageList row height
}) {
  // notification card
  const prototypeData = props.prototypeData;

  const material_chips = prototypeData.materials.map((material) => (
    <CraftMaterialChip material={material} key={`material-${material}`} />
  ));
  const tag_chips = prototypeData.tags.map((tag) => (
    <Chip
      label={tag}
      icon={<TagIcon />}
      variant="outlined"
      key={`tag-${tag}`}
    />
  ));

  const { t } = useLang();
  const viewingRules = props.viewingRules;

  // QR code at the bottom of the cover (vector, so it stays sharp in print)
  const page_url = `https://protopedia.net/prototype/${prototypeData.prototype_id}`;
  const qr_code_url = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(page_url)}&size=256x256&format=svg&color=1e1e1e&qzone=1`;

  return (
    // the first page is a cover: the card fills the page even if the content is short.
    // A bit shorter than the printable height so that it never spills to a 2nd page.
    <Card
      variant="outlined"
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: `calc(${PAGE_HEIGHT} - 4mm)`,
      }}
    >
      <MyAppBar />

      <CardMedia
        component="img"
        className="feature-img"
        image={prototypeData.main_img}
        title="featured image"
        sx={{
          display:
            props.featuredImgVisibility && prototypeData.main_img
              ? "block"
              : "none",
        }}
      />
      <CardContent
        sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}
      >
        <Typography variant="h5" component="div">
          {prototypeData.name}
        </Typography>
        <Typography gutterBottom variant="subtitle1" color="text.secondary">
          {prototypeData.team ? `${prototypeData.team}/` : ""}
          {prototypeData.developer}
        </Typography>
        <Box sx={{ marginBottom: 1 }}>
          {/* badges */}
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <DevelopingStatusBadge status={prototypeData.developing_status} />
            {props.viewCounterVisibility ? (
              <ViewCountBadge count={props.prototypeData.view_count} />
            ) : null}
            {props.goodCounterVisibility ? (
              <GoodCountBadge count={props.prototypeData.good_count} />
            ) : null}
          </Stack>
        </Box>

        {/* awards: only when the prototype has any */}
        {props.awardVisibility && prototypeData.awards.length > 0 ? (
          <Stack
            direction="row"
            useFlexGap
            flexWrap="wrap"
            spacing={0.5}
            sx={{ mb: 1 }}
          >
            {prototypeData.awards.map((award) => (
              <AwardBadge award={award} key={`award-${award}`} />
            ))}
          </Stack>
        ) : null}

        <Typography variant="body2" color="text.secondary">
          {prototypeData.summary}
        </Typography>

        {/* materials and tags are separate paragraphs */}
        {material_chips.length > 0 ? (
          <Stack
            direction="row"
            useFlexGap
            flexWrap="wrap"
            spacing={1}
            sx={{ mt: 2 }}
          >
            {material_chips}
          </Stack>
        ) : null}
        {tag_chips.length > 0 ? (
          <Stack
            direction="row"
            useFlexGap
            flexWrap="wrap"
            spacing={1}
            sx={{ mt: material_chips.length > 0 ? 1 : 2 }}
          >
            {tag_chips}
          </Stack>
        ) : null}

        {/* viewing rules: they take the space left on the cover (the cover is
            one A4 page) and shrink with it. container-type: size makes the region
            take only the free height, which --s (the icon size) is derived from. */}
        <Box
          sx={{
            flex: "1 1 0",
            // never smaller than the icons at the minimum icon size (12mm + text + padding);
            // when the rest of the cover leaves less room, the cover grows instead of overlapping
            minHeight: viewingRules?.visible ? "calc(12mm + 14mm + 16px)" : 0,
            pt: 2,
            display: "flex",
            alignItems: "flex-end",
            containerType: "size",
            // the icon: at most the size of the QR code, minus the text under it
            // and the gaps between the icons
            "--s": `clamp(12mm, min(32mm, calc(100cqh - 14mm), calc((100cqw - 12mm) / 5)), 32mm)`,
          }}
        >
          {viewingRules?.visible ? (
            <Stack
              direction="row"
              spacing={1}
              alignItems="flex-start"
              justifyContent="space-evenly"
              sx={{ width: "100%" }}
            >
              <ViewingRuleIcon
                icon={<CameraAltIcon />}
                shift={[0, 0.2]}
                name={t("rule.photo")}
                status={viewingRules.photo ? "ok" : "ng"}
              />
              <ViewingRuleIcon
                icon={<VideocamIcon />}
                name={t("rule.video")}
                status={viewingRules.video ? "ok" : "ng"}
              />
              <ViewingRuleIcon
                icon={<PanToolIcon />}
                shift={[-0.8, 0.1]}
                name={t("rule.touch")}
                status={viewingRules.touch}
              />
              <ViewingRuleIcon
                icon={<TouchAppIcon />}
                shift={[0, 0.2]}
                name={t("rule.try")}
                status={viewingRules.try}
              />
              <ViewingRuleIcon
                icon={<ShareIcon />}
                shift={[-0.7, 0]}
                name={t("rule.sns")}
                status={viewingRules.sns ? "ok" : "ng"}
              />
            </Stack>
          ) : null}
        </Box>

        {/* bottom of the cover: QR code to the prototype page, URL and dates */}
        <Box sx={{ pt: 2 }}>
          <Divider sx={{ mb: 2 }} />
          <Stack direction="row" spacing={2} alignItems="flex-end">
            <Box
              component="img"
              alt="QR code to the prototype page"
              src={qr_code_url}
              sx={{ width: "32mm", height: "32mm", flexShrink: 0 }}
            />
            <Box sx={{ minWidth: 0 }}>
              <Typography
                variant="caption"
                color="text.secondary"
                component="div"
              >
                {t("card.qr")}
              </Typography>
              <Typography
                variant="body2"
                component="div"
                sx={{ wordBreak: "break-all" }}
              >
                {page_url}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                component="div"
              >
                {[
                  [t("card.updated"), prototypeData.update_at],
                  [t("card.released"), prototypeData.release_at],
                ]
                  .filter(([, v]) => v)
                  .map(([k, v]) => `${k}: ${v.slice(0, 10)}`)
                  .join(" · ")}
              </Typography>
              {props.cardDate ? (
                <Typography
                  variant="caption"
                  color="text.secondary"
                  component="div"
                >
                  {t("card.cardCreated")}: {props.cardDate}
                </Typography>
              ) : null}
            </Box>
          </Stack>
        </Box>
      </CardContent>

      {props.footerVisibility ? <Footer /> : null}
    </Card>
  );
}

export default PrototypeCard;
