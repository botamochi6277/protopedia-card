import {
  Button,
  IconButton,
  List,
  Divider,
  ListItem,
  ListItemIcon,
  FormControlLabel,
  Switch,
  Slider,
  Typography,
  Box,
  Link,
  Stack,
  CircularProgress,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import { Theme, CSSObject, styled } from "@mui/material/styles";
import MuiDrawer from "@mui/material/Drawer";
// icons
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ImageIcon from "@mui/icons-material/Image";
import LabelIcon from "@mui/icons-material/Label";
import NumbersIcon from "@mui/icons-material/Numbers";
import UpdateIcon from "@mui/icons-material/Update";
import VisibilityIcon from "@mui/icons-material/Visibility";
import RuleIcon from "@mui/icons-material/Rule";
import WallpaperIcon from "@mui/icons-material/Wallpaper";
import TwitterIcon from "@mui/icons-material/Twitter";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import GitHubIcon from "@mui/icons-material/GitHub";

// internal
import DrawerHeader from "./DrawerHeader";
import {
  BODY_IMG_MAX_HEIGHT_RANGE,
  TWEET_WIDTH_RANGE,
  FEATURE_IMG_MAX_HEIGHT_RANGE,
} from "./PrintStyles";

const REPOSITORY_URL = "https://github.com/botamochi6277/protopedia-card";

const drawerWidth = 400;

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

type MyDrawerMenuProps = {
  drawerWidth: number;
  theme: Theme;
  open: boolean;
  setOpen: (b: boolean) => void;
  // the data source: the sample (null) or a prototype of ProtoPedia
  prototypeId: number | null;
  fetching: boolean;
  onOpenFetchDialog: () => void;
  featuredImgVisibility: boolean;
  setFeaturedImgVisibility: (b: boolean) => void;
  viewCounterVisibility: boolean;
  setViewCounterVisibility: (b: boolean) => void;
  goodCounterVisibility: boolean;
  setGoodCounterVisibility: (b: boolean) => void;
  viewingRules: ViewingRules;
  setViewingRules: (p: ViewingRules) => void;
  awardVisibility: boolean;
  setAwardVisibility: (b: boolean) => void;
  footerVisibility: boolean;
  setFooterVisibility: (b: boolean) => void;
  pageNumberVisibility: boolean;
  setPageNumberVisibility: (b: boolean) => void;
  featureImgMaxHeight: number;
  setFeatureImgMaxHeight: (n: number) => void;
  bodyImgMaxHeight: number;
  tweetWidth: number;
  setTweetWidth: (n: number) => void;
  setBodyImgMaxHeight: (n: number) => void;
};

type OpenObj = {
  open: boolean;
};

const Drawer = styled(
  MuiDrawer, // component
  {
    shouldForwardProp: (prop) => prop !== "open",
  }, // [options]
)(
  ({ theme }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: "nowrap",
    boxSizing: "border-box",
    variants: [
      {
        props: (obj: OpenObj) => obj.open,
        style: {
          ...openedMixin(theme),
          "& .MuiDrawer-paper": openedMixin(theme),
        },
      },
      {
        props: (obj: OpenObj) => !obj.open,
        style: {
          ...closedMixin(theme),
          "& .MuiDrawer-paper": closedMixin(theme),
        },
      },
    ],
  }), //styles
);

const MyDrawerMenu = (props: MyDrawerMenuProps) => {
  return (
    <Drawer
      variant="permanent"
      anchor="left"
      open={props.open}
      sx={{ displayPrint: "none" }}
    >
      <DrawerHeader
        sx={{
          display: props.open ? "inherit" : "none",
        }}
      >
        {props.open ? (
          <Button
            onClick={() => {
              props.setOpen(false);
            }}
            startIcon={
              props.theme.direction === "ltr" ? (
                <ChevronLeftIcon />
              ) : (
                <ChevronRightIcon />
              )
            }
          >
            Fold
          </Button>
        ) : null}
      </DrawerHeader>
      {/* a line under FOLD while the drawer is open */}
      {props.open ? <Divider /> : null}

      {/* the button to open the drawer, only while it is folded */}
      <List sx={{ display: props.open ? "none" : "block" }}>
        <ListItem key={"open menu"}>
          <IconButton
            onClick={() => {
              props.setOpen(true);
            }}
            sx={{ padding: 0 }}
            color="primary"
          >
            <ChevronRightIcon />
          </IconButton>
        </ListItem>
      </List>

      {!props.open ? <Divider /> : null}

      <List>
        <ListItem key="data source item">
          <ListItemIcon>
            <UpdateIcon />
          </ListItemIcon>
          {props.open ? (
            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
              sx={{ flex: 1, minWidth: 0, pr: 2 }}
            >
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography variant="caption" color="text.secondary">
                  Data
                </Typography>
                <Typography variant="body1" noWrap>
                  {props.fetching
                    ? "Fetching..."
                    : props.prototypeId
                      ? `Prototype #${props.prototypeId}`
                      : "Sample"}
                </Typography>
              </Box>
              <Button
                variant="outlined"
                size="small"
                disabled={props.fetching}
                startIcon={
                  props.fetching ? (
                    <CircularProgress size={16} color="inherit" />
                  ) : undefined
                }
                onClick={props.onOpenFetchDialog}
              >
                Change...
              </Button>
            </Stack>
          ) : null}
        </ListItem>
      </List>

      <Divider />
      <List>
        <ListItem key={"feature image selector"}>
          <ListItemIcon>
            <WallpaperIcon />
          </ListItemIcon>
          <FormControlLabel
            control={
              <Switch
                checked={props.featuredImgVisibility}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  props.setFeaturedImgVisibility(event.target.checked);
                }}
              />
            }
            label={`Feature image`}
          />
        </ListItem>
        {props.open ? (
          <ListItem key={"feature image height"}>
            <ListItemIcon />
            <Box sx={{ flex: 1, minWidth: 0, pr: 2, whiteSpace: "normal" }}>
              <Typography
                variant="body2"
                id="feature-img-height-label"
                color={
                  props.featuredImgVisibility ? "text.primary" : "text.disabled"
                }
              >
                Feature image max height (16:9): {props.featureImgMaxHeight} mm
              </Typography>
              <Slider
                aria-labelledby="feature-img-height-label"
                disabled={!props.featuredImgVisibility}
                value={props.featureImgMaxHeight}
                min={FEATURE_IMG_MAX_HEIGHT_RANGE.min}
                max={FEATURE_IMG_MAX_HEIGHT_RANGE.max}
                step={5}
                onChange={(_, v) => props.setFeatureImgMaxHeight(v as number)}
              />
            </Box>
          </ListItem>
        ) : null}
        {props.open ? (
          <ListItem key={"body image height"}>
            <ListItemIcon>
              <ImageIcon />
            </ListItemIcon>
            <Box sx={{ flex: 1, minWidth: 0, pr: 2, whiteSpace: "normal" }}>
              <Typography variant="body2" id="body-img-height-label">
                Text image max height: {props.bodyImgMaxHeight} mm
              </Typography>
              <Slider
                aria-labelledby="body-img-height-label"
                value={props.bodyImgMaxHeight}
                min={BODY_IMG_MAX_HEIGHT_RANGE.min}
                max={BODY_IMG_MAX_HEIGHT_RANGE.max}
                step={5}
                onChange={(_, v) => props.setBodyImgMaxHeight(v as number)}
              />
            </Box>
          </ListItem>
        ) : null}
        {props.open ? (
          <ListItem key={"tweet width"}>
            <ListItemIcon>
              <TwitterIcon />
            </ListItemIcon>
            <Box sx={{ flex: 1, minWidth: 0, pr: 2, whiteSpace: "normal" }}>
              <Typography variant="body2" id="tweet-width-label">
                Tweet card width: {props.tweetWidth} mm
              </Typography>
              <Slider
                aria-labelledby="tweet-width-label"
                value={props.tweetWidth}
                min={TWEET_WIDTH_RANGE.min}
                max={TWEET_WIDTH_RANGE.max}
                step={5}
                onChange={(_, v) => props.setTweetWidth(v as number)}
              />
              <Typography variant="caption" color="text.secondary">
                Paper size: A4 (210 × 297 mm, margin 12 mm). Printable area: 186
                × 273 mm.
              </Typography>
            </Box>
          </ListItem>
        ) : null}
        <ListItem key={"View counter switch"}>
          <ListItemIcon>
            <VisibilityIcon />
          </ListItemIcon>
          <FormControlLabel
            control={
              <Switch
                checked={props.viewCounterVisibility}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  props.setViewCounterVisibility(event.target.checked);
                }}
              />
            }
            label={`View counter`}
          />
        </ListItem>
        <ListItem key={"Good counter switch"}>
          <ListItemIcon>
            <ThumbUpAltIcon />
          </ListItemIcon>
          <FormControlLabel
            control={
              <Switch
                checked={props.goodCounterVisibility}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  props.setGoodCounterVisibility(event.target.checked);
                }}
              />
            }
            label={`Good counter`}
          />
        </ListItem>
        <ListItem key={"Award switch"}>
          <ListItemIcon>
            <EmojiEventsIcon />
          </ListItemIcon>
          <FormControlLabel
            control={
              <Switch
                checked={props.awardVisibility}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  props.setAwardVisibility(event.target.checked);
                }}
              />
            }
            label={`Awards`}
          />
        </ListItem>
      </List>
      <Divider />
      {/* viewing rules: not in the API, set by hand */}
      <List>
        <ListItem key={"Viewing rules switch"}>
          <ListItemIcon>
            <RuleIcon />
          </ListItemIcon>
          <FormControlLabel
            control={
              <Switch
                checked={props.viewingRules.visible}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  props.setViewingRules({
                    ...props.viewingRules,
                    visible: event.target.checked,
                  });
                }}
              />
            }
            label={`Viewing rules`}
          />
        </ListItem>
        {(
          [
            ["photo", "Photo OK"],
            ["video", "Video OK"],
            ["touch", "Touch"],
            ["try", "Try"],
            ["sns", "SNS share OK"],
          ] as const
        ).map(([key, label]) => (
          <ListItem key={`viewing-rule-${key}`} sx={{ pl: 12 }}>
            {key === "touch" || key === "try" ? (
              // OK / ask staff / NG
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 0.5,
                  ml: "7px",
                }}
              >
                {/* the label is above the control, as in the sliders */}
                <Typography
                  variant="body2"
                  color={
                    props.viewingRules.visible
                      ? "text.primary"
                      : "text.disabled"
                  }
                >
                  {label}
                </Typography>
                <ToggleButtonGroup
                  exclusive
                  size="small"
                  disabled={!props.viewingRules.visible}
                  value={props.viewingRules[key]}
                  onChange={(_, v) => {
                    if (v) {
                      props.setViewingRules({
                        ...props.viewingRules,
                        [key]: v,
                      });
                    }
                  }}
                >
                  <ToggleButton value="ok">OK</ToggleButton>
                  <ToggleButton value="ask">ask staff</ToggleButton>
                  <ToggleButton value="ng">NG</ToggleButton>
                </ToggleButtonGroup>
              </Box>
            ) : (
              <FormControlLabel
                sx={{ ml: 0 }}
                disabled={!props.viewingRules.visible}
                control={
                  <Switch
                    size="small"
                    checked={props.viewingRules[key]}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                      props.setViewingRules({
                        ...props.viewingRules,
                        [key]: event.target.checked,
                      });
                    }}
                  />
                }
                label={label}
              />
            )}
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        <ListItem key="fetch data item">
          <ListItemIcon>
            <LabelIcon />
          </ListItemIcon>
          <FormControlLabel
            control={
              <Switch
                checked={props.footerVisibility}
                onChange={() =>
                  props.setFooterVisibility(!props.footerVisibility)
                }
              />
            }
            label={"footer"}
          />
        </ListItem>
        <ListItem key="page number item">
          <ListItemIcon>
            <NumbersIcon />
          </ListItemIcon>
          <FormControlLabel
            control={
              <Switch
                checked={props.pageNumberVisibility}
                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                  props.setPageNumberVisibility(event.target.checked);
                }}
              />
            }
            label={"page number"}
          />
        </ListItem>
      </List>

      <Divider />
      {/* link to the source code; the text is hidden when the drawer is folded */}
      <List>
        <ListItem key="github repository">
          <ListItemIcon>
            <Link
              href={REPOSITORY_URL}
              target="_blank"
              rel="noopener noreferrer"
              color="inherit"
              aria-label="GitHub repository"
              sx={{ display: "flex" }}
            >
              <GitHubIcon />
            </Link>
          </ListItemIcon>
          {props.open ? (
            <Link
              href={REPOSITORY_URL}
              target="_blank"
              rel="noopener noreferrer"
              underline="hover"
            >
              GitHub repository
            </Link>
          ) : null}
        </ListItem>
      </List>
    </Drawer>
  );
};

export default MyDrawerMenu;
