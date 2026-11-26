import {
  Button,
  IconButton,
  List,
  Divider,
  ListItem,
  ListItemIcon,
  FormControlLabel,
  Switch,
  Pagination,
  Alert,
  Checkbox,
  Slider,
  Typography,
  Box,
  Link,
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
import PrintIcon from "@mui/icons-material/Print";
import UpdateIcon from "@mui/icons-material/Update";
import ArticleIcon from "@mui/icons-material/Article";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import TwitterIcon from "@mui/icons-material/Twitter";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import InfoIcon from "@mui/icons-material/Info";
import GitHubIcon from "@mui/icons-material/GitHub";

// internal
import DrawerHeader from "./DrawerHeader";
import MyForm from "./MyForm";
import {
  BODY_IMG_MAX_HEIGHT_RANGE,
  TWEET_WIDTH_RANGE,
  FEATURE_IMG_MAX_HEIGHT_RANGE,
} from "./PrintStyles";

const ApiAlert = (props: { notification: NotificationItem }) => {
  if (200 <= props.notification.status && props.notification.status < 300) {
    return <Alert security="success">{props.notification.msg}</Alert>;
  }
  if (400 <= props.notification.status) {
    return <Alert security="warning">{props.notification.msg}</Alert>;
  }
};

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
  pageNumber: number;
  setPageNumber: (n: number) => void;
  setPrototypeData: (data: any) => void;
  notification: NotificationItem;
  setNotification: (obj: NotificationItem) => void;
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
  totalPages: number;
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

      {/* List of actions */}
      <List>
        <ListItem
          key={"open menu"}
          sx={{
            display: props.open ? "none" : "inherit",
          }}
        >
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
        <ListItem key={"print"}>
          <ListItemIcon>
            <IconButton color="primary" sx={{ padding: 0 }}>
              <PrintIcon />
            </IconButton>
          </ListItemIcon>
          <Button
            startIcon={<PrintIcon />}
            onClick={window.print}
            variant="contained"
          >
            Print
          </Button>
        </ListItem>
        <ListItem>
          <ListItemIcon>
            <ArticleIcon />
          </ListItemIcon>
          <Pagination
            count={props.totalPages}
            page={props.pageNumber}
            onChange={(_, v) => props.setPageNumber(v)}
            sx={{
              display: props.open ? "inherit" : "none",
            }}
          />
        </ListItem>
      </List>

      <Divider />

      <List>
        {props.notification.msg.length > 0 ? (
          <ListItem>
            <ListItemIcon>
              <InfoIcon />
            </ListItemIcon>
            <ApiAlert notification={props.notification} />
          </ListItem>
        ) : null}
        <ListItem key="fetch data item">
          <ListItemIcon>
            <UpdateIcon />
          </ListItemIcon>
          {props.open ? (
            <MyForm
              setPrototypeData={props.setPrototypeData}
              setNotification={props.setNotification}
            />
          ) : null}
        </ListItem>
      </List>

      <Divider />
      <List>
        <ListItem key={"feature image selector"}>
          <ListItemIcon>
            <ImageIcon />
          </ListItemIcon>
          <FormControlLabel
            control={
              <Checkbox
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
              <Typography variant="body2" id="feature-img-height-label">
                Feature image max height (16:9): {props.featureImgMaxHeight} mm
              </Typography>
              <Slider
                aria-labelledby="feature-img-height-label"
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
            <CameraAltIcon />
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
          <ListItem key={`viewing-rule-${key}`} sx={{ pl: 9 }}>
            {key === "touch" || key === "try" ? (
              // OK / ask staff / NG
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Typography
                  variant="body1"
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
