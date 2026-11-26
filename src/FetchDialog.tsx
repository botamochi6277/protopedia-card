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

import { isValidToken } from "./api";

type FetchDialogProps = {
  open: boolean;
  loading: boolean;
  // result of the last fetch: it is shown right under the button
  error: { severity: "warning" | "error"; msg: string } | null;
  initialToken: string;
  initialPrototypeId: string;
  onSubmit: (token: string, prototypeId: number) => void;
  onClose: () => void; // keep the sample
};

// Asks the access token and the prototype id. The sample card is visible behind it.
const FetchDialog = (props: FetchDialogProps) => {
  const [token, setToken] = React.useState(props.initialToken);
  const [prototypeId, setPrototypeId] = React.useState(
    props.initialPrototypeId,
  );
  const [tokenError, setTokenError] = React.useState("");
  const [idError, setIdError] = React.useState("");

  const submit = () => {
    // input validation
    const tokenOk = isValidToken(token);
    setTokenError(tokenOk ? "" : "token must be 32 letters");
    const id = Number(prototypeId);
    setIdError(id ? "" : "ID must be numbers");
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
      <DialogTitle>Make a caption card of your prototype</DialogTitle>
      <DialogContent>
        <DialogContentText sx={{ mb: 2 }}>
          The card behind this dialog is a sample. To make the card of your
          prototype, enter the access token of ProtoPedia API and the id of the
          prototype.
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
              label="access token"
              value={token}
              error={tokenError.length > 0}
              helperText={
                tokenError || (
                  <>
                    Get it from{" "}
                    <Link
                      href="https://protopedia.net/settings/application"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      the personal setting page
                    </Link>
                    . It is kept only in this browser and sent only to
                    protopedia.net.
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
              label="prototype id"
              value={prototypeId}
              error={idError.length > 0}
              helperText={
                idError || (
                  <>
                    The number in the url:{" "}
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
              {props.loading ? "Fetching..." : "Fetch Data"}
            </Button>
            {props.error ? (
              <Alert severity={props.error.severity}>{props.error.msg}</Alert>
            ) : null}
          </Stack>
        </form>
      </DialogContent>
      <DialogActions>
        <Button onClick={props.onClose} disabled={props.loading}>
          Keep the sample
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FetchDialog;
