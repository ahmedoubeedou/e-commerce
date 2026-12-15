import { Avatar, LinearProgress, Rating } from "@mui/material";
function Reviews({ reviews }) {
  const avg = reviews.reduce((a, r) => a + r.rating, 0) / (reviews.length || 1);

  return (
    <section className="border-t border-gray-200 py-10">
      <h2 className="mb-6 text-2xl font-bold tracking-tight">Avis clients</h2>

      <div className="grid gap-10 md:grid-cols-[260px_1fr]">
        <div>
          <p className="text-5xl font-extrabold tracking-tight">
            {avg.toFixed(1)}
          </p>
          <Rating value={avg} precision={0.1} readOnly />
          <p className="text-sm text-gray-500">{reviews.length} avis</p>

          <div className="mt-4 space-y-2">
            {[5, 4, 3, 2, 1].map((n) => {
              const count = reviews.filter((r) => r.rating === n).length;
              return (
                <div
                  key={n}
                  className="flex items-center gap-2 text-sm text-gray-600"
                >
                  <span className="w-3">{n}</span>
                  <LinearProgress
                    variant="determinate"
                    value={(count / (reviews.length || 1)) * 100}
                    className="h-2! flex-1 rounded-full!"
                  />
                  <span className="w-3 text-right">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        <ul className="space-y-4">
          {reviews.map((r, i) => (
            <li
              key={i}
              className="rounded-2xl border border-gray-200 bg-white p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Avatar
                    sx={{ bgcolor: "secondary.main", width: 36, height: 36 }}
                  >
                    {r.reviewerName
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </Avatar>
                  <div>
                    <p className="font-semibold leading-tight">
                      {r.reviewerName}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(r.date).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
                <Rating value={r.rating} size="small" readOnly />
              </div>
              <p className="mt-2 text-gray-700">{r.comment}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
export default  Reviews;