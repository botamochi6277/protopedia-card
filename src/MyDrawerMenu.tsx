import {
  Button,
  IconButton,
  FormControl,
  FormLabel,
  Radio,
  RadioGroup,
  List,
  Divider,
  ListItem,
  ListItemIcon,
  FormControlLabel,
  Switch,
  Pagination,
  Alert,
  Checkbox,
} from "@mui/material";
import { Theme, Breakpoint, CSSObject, styled } from "@mui/material/styles";
import MuiDrawer from "@mui/material/Drawer";
// icons
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import HeightIcon from "@mui/icons-material/Height";
import ImageIcon from "@mui/icons-material/Image";
import LabelIcon from "@mui/icons-material/Label";
import PrintIcon from "@mui/icons-material/Print";
import UpdateIcon from "@mui/icons-material/Update";
import ArticleIcon from "@mui/icons-material/Article";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import InfoIcon from "@mui/icons-material/Info";

// internal
import DrawerHeader from "./DrawerHeader";
import MyForm from "./MyForm";

const ApiAlert = (props: { notification: NotificationItem }) => {
  if (200 <= props.notification.status && props.notification.status < 300) {
    return <Alert security="success">{props.notification.msg}</Alert>;
  }
  if (400 <= props.notification.status) {
    return <Alert security="warning">{props.notification.msg}</Alert>;
  }
};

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
  containerWidth: Breakpoint;
  setContainerWidth: (bp: Breakpoint) => void;
  featuredImgVisibility: boolean;
  setFeaturedImgVisibility: (b: boolean) => void;
  viewCounterVisibility: boolean;
  setViewCounterVisibility: (b: boolean) => void;
  goodCounterVisibility: boolean;
  setGoodCounterVisibility: (b: boolean) => void;
  footerVisibility: boolean;
  setFooterVisibility: (b: boolean) => void;
};

type OpenObj = {
  open: boolean;
};

const Drawer = styled(
  MuiDrawer, // component
  {
    shouldForwardProp: (prop) => prop !== "open",
  } // [options]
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
  }) //styles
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
            count={3}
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
      {/* Card width radio */}
      <List>
        <ListItem key="card width item">
          <ListItemIcon>
            <HeightIcon sx={{ transform: "rotate(90deg)" }} />
          </ListItemIcon>

          <FormControl
            sx={{
              display: props.open ? "inherit" : "none",
            }}
          >
            <FormLabel>Card width</FormLabel>
            <RadioGroup
              row
              value={props.containerWidth}
              onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                props.setContainerWidth(event.target.value as Breakpoint);
              }}
            >
              <FormControlLabel value={"xs"} control={<Radio />} label="xs" />
              <FormControlLabel value={"sm"} control={<Radio />} label="sm" />
              <FormControlLabel value={"md"} control={<Radio />} label="md" />
            </RadioGroup>
          </FormControl>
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
      </List>
    </Drawer>
  );
};

export default MyDrawerMenu;
