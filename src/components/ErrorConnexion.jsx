import WifiOffIcon from "@mui/icons-material/WifiOff";
import RefreshIcon from "@mui/icons-material/Refresh";
function ErrorConnexion({ onRetry }) {
  return (
    <div
      role="alert"
      className="flex min-h-screen w-full items-center justify-center px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex w-full max-w-xs flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-lg sm:max-w-md sm:p-8 lg:max-w-lg lg:p-10 dark:border-slate-700 dark:bg-slate-800">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-red-50 sm:h-16 sm:w-16 lg:h-20 lg:w-20 dark:bg-red-950">
          <WifiOffIcon className="h-7 w-7 text-red-600 sm:h-8 sm:w-8 lg:h-10 lg:w-10 dark:text-red-400" />
        </div>

        <h2 className="text-lg font-semibold text-slate-900 sm:text-xl lg:text-2xl dark:text-slate-100">
          Erreur de connexion
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          Impossible de joindre le serveur. Vérifiez votre connexion internet,
          puis réessayez.
        </p>

        <button
          type="button"
          onClick={onRetry}
          disabled={!onRetry}
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 sm:w-auto sm:text-base dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-300"
        >
          <RefreshIcon className="h-4 w-4" />
          Réessayer
        </button>
      </div>
    </div>
  );
}
export default ErrorConnexion;
