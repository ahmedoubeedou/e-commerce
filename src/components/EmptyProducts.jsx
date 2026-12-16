import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";

function EmptyProducts({
  title = "Aucun produit",
  message = "Il n'y a pas encore de produits à afficher.",
  action,
}) {
  return (
    <div className="flex min-h-[60vh] w-full items-center justify-center px-4 py-8 sm:px-6 lg:px-8 mt-80!" >
      <div className="mx-auto flex w-full max-w-xs flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center sm:max-w-md sm:p-8 lg:max-w-lg lg:p-10 dark:border-slate-600 dark:bg-slate-800">
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 sm:h-16 sm:w-16 lg:h-20 lg:w-20 dark:bg-slate-700">
          <Inventory2OutlinedIcon
            className="text-slate-500 dark:text-slate-300"
            sx={{ fontSize: { xs: 28, sm: 32, lg: 40 } }}
          />
        </div>

        <h2 className="text-lg font-semibold text-slate-900 sm:text-xl lg:text-2xl dark:text-slate-100">
          {title}
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {message}
        </p>

        {action && <div className="mt-6 w-full sm:w-auto">{action}</div>}
      </div>
    </div>
  );
}
export default EmptyProducts;
