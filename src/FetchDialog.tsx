import * as React from "react";

import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import UpdateIcon from "@mui/icons-material/Update";

import { type FetchError, isValidToken } from "./api";
import { useLang } from "./i18n";

type FetchDialogProps = {
  open: boolean;
  loading: boolean;
  // result of the last fetch: it is shown right under the button
  error: FetchError | null;
  initialToken: string;
  initialPrototypeId: string;
  onSubmit: (token: string, prototypeId: number) => void;
  onClose: () => void; // keep the sample
};

// Asks the access token and the prototype id. The sample card is visible behind it.
const FetchDialog = (props: FetchDialogProps) => {
  const { t } = useLang();
  const [token, setToken] = React.useState(props.initialToken);
  const [prototypeId, setPrototypeId] = React.useState(
    props.initialPrototypeId,
  );
  const [tokenError, setTokenError] = React.useState(false);
  const [idError, setIdError] = React.useState(false);

  const submit = () => {
    // input validation
    const tokenOk = isValidToken(token);
    setTokenError(!tokenOk);
    const id = Number(prototypeId);
    setIdError(!id);
    if (tokenOk && id) {
      props.onSubmit(token.match(/[a-f0-9]{32}/)![0], id);
    }
  };

  return (
    <Dialog
      open={props.open}
      onClose={props.loading ? undefined : props.onClose}
      // the page behind can be scrolled to look at the sample
      disableScrollLock
      fullWidth
      maxWidth="xs"
      // the sample behind the dialog is a part of the explanation
      slotProps={{ backdrop: { sx: { backgroundColor: "rgba(0,0,0,0.3)" } } }}
    >
      <DialogTitle>{t("dialog.title")}</DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ mb: 2 }}>
          {t("dialog.intro")}
        </DialogContentText>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
        >
          <Stack spacing={2}>
            <TextField
              required
              fullWidth
              autoFocus
              id="access-token"
              label={t("dialog.token")}
              value={token}
              error={tokenError}
              helperText={
                tokenError ? (
                  t("dialog.tokenInvalid")
                ) : (
                  <>
                    {t("dialog.tokenHelpBefore")}
                    <Link
                      href="https://protopedia.net/settings/application"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t("dialog.tokenHelpLink")}
                    </Link>
                    {t("dialog.tokenHelpAfter")}
                  </>
                )
              }
              onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                setToken(event.target.value)
              }
            />
            <TextField
              required
              fullWidth
              id="prototype-id"
              label={t("dialog.id")}
              value={prototypeId}
              error={idError}
              helperText={
                idError ? (
                  t("dialog.idInvalid")
                ) : (
                  <>
                    {t("dialog.idHelp")}{" "}
                    <Typography
                      component="span"
                      variant="caption"
                      sx={{ fontFamily: "monospace" }}
                    >
                      protopedia.net/prototype/{"{id}"}
                    </Typography>
                  </>
                )
              }
              onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                setPrototypeId(event.target.value)
              }
            />
            {/* the result is right under the button, where the user is looking at */}
            <Button
              type="submit"
              variant="contained"
              disabled={props.loading}
              startIcon={
                props.loading ? (
                  <CircularProgress size={18} color="inherit" />
                ) : (
                  <UpdateIcon />
                )
              }
            >
              {props.loading ? t("drawer.fetching") : t("dialog.fetch")}
            </Button>
            {props.error ? (
              <Alert severity={props.error.severity}>
                {t(props.error.key, props.error.params)}
              </Alert>
            ) : null}
          </Stack>
        </form>
      </DialogContent>
      <DialogActions>
        <Button onClick={props.onClose} disabled={props.loading}>
          {t("dialog.keepSample")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FetchDialog;
