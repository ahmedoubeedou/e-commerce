import { Snackbar } from "@mui/material";

function AppSnackbar({ message, onClose }) {
  const handleClose = (event, reason) => {
    if (reason === "clickaway") return;
    onClose();
  };

  return (
    <Snackbar
      open={Boolean(message)}
      autoHideDuration={2200}
      onClose={handleClose}
      message={message}
    />
  );
}
export default  Snackbar;