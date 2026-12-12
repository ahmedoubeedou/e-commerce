import { Snackbar } from "@mui/material";

export default function AppSnackbar({ message, onClose }) {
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