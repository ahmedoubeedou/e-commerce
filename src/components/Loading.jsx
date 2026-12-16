import AutorenewIcon from "@mui/icons-material/Autorenew";

function Loading({ message = "Chargement..." }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-screen w-full items-center justify-center px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex w-full max-w-xs flex-col items-center text-center sm:max-w-sm">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 sm:h-16 sm:w-16 lg:h-20 lg:w-20 dark:bg-slate-800">
          <AutorenewIcon
            className="animate-spin text-slate-700 dark:text-slate-200"
            sx={{ fontSize: { xs: 28, sm: 32, lg: 40 } }}
          />
        </div>

        <p className="text-sm font-medium text-slate-700 sm:text-base lg:text-lg dark:text-slate-200">
          {message}
        </p>
      </div>
    </div>
  );
}
export default Loading;

