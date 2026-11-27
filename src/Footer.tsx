import { Box, Toolbar, Typography } from "@mui/material";
import AppBar from "@mui/material/AppBar";

import { useLang } from "./i18n";

const Footer = () => {
  const { t } = useLang();
  return (
    <Box sx={{ display: "flex" }}>
      <AppBar position="static" color="primary" sx={{ top: "auto", bottom: 0 }}>
        <Toolbar variant="dense">
          <Typography fontSize={"small"}>{t("card.footer")}</Typography>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Footer;
