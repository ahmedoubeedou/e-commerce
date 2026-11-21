import { useMemo, useState } from "react";
import {
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  Chip,
  IconButton,
  LinearProgress,
  Link,
  Rating,
  Snackbar,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";

const PRODUCT = {
  id: 1,
  title: "Essence Mascara Lash Princess",
  description:
    "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
  category: "beauty",
  price: 9.99,
  discountPercentage: 7.17,
  rating: 4.94,
  stock: 5,
  tags: ["beauty", "mascara"],
  brand: "Essence",
  sku: "BEA-ESS-ESS-001",
  weight: 2,
  dimensions: { width: 23.17, height: 14.43, depth: 28.01 },
  warrantyInformation: "1 week warranty",
  shippingInformation: "Ships in 1 month",
  availabilityStatus: "Low Stock",
  reviews: [
    { rating: 2, comment: "Very unhappy with my purchase!", date: "2024-05-23T08:56:21.618Z", reviewerName: "John Doe" },
    { rating: 2, comment: "Not as described!", date: "2024-05-23T08:56:21.618Z", reviewerName: "Nolan Gonzalez" },
    { rating: 5, comment: "Very satisfied!", date: "2024-05-23T08:56:21.618Z", reviewerName: "Scarlett Wright" },
  ],
  returnPolicy: "30 days return policy",
  minimumOrderQuantity: 24,
  meta: { barcode: "9164035109868" },
  images: [
    "https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/1.png",
  ],
  thumbnail:
    "https://cdn.dummyjson.com/products/images/beauty/Essence%20Mascara%20Lash%20Princess/thumbnail.png",
};
const eur = (n) =>
  n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });

const stockInfo = (s) =>
  s <= 0
    ? { label: "Rupture de stock", color: "text-gray-500", dot: "bg-gray-400" }
    : s <= 10
    ? { label: `Plus que ${s} en stock`, color: "text-amber-700", dot: "bg-amber-500" }
    : { label: "En stock", color: "text-emerald-700", dot: "bg-emerald-500" };

/* ---------- Galerie ---------- */
function Gallery({ product, discount }) {
  const images = product.images?.length ? product.images : [product.thumbnail];
  const [current, setCurrent] = useState(0);

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-pink-100 to-fuchsia-200">
        {discount > 0 && (
          <Chip
            label={`−${Math.round(discount)} %`}
            color="secondary"
            className="absolute! left-4 top-4 font-bold!"
          />
        )}
        <img
          src={images[current]}
          alt={product.title}
          className="h-full w-full object-contain"
        />
      </div>

      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => setCurrent(i)}
              aria-label={`Image ${i + 1}`}
              className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 bg-white ${
                i === current ? "border-fuchsia-700" : "border-transparent"
              }`}
            >
              <img src={src} alt="" className="h-full w-full object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- Avis ---------- */
function Reviews({ reviews }) {
  const avg = reviews.reduce((a, r) => a + r.rating, 0) / (reviews.length || 1);

  return (
    <section className="border-t border-gray-200 py-10">
      <h2 className="mb-6 text-2xl font-bold tracking-tight">Avis clients</h2>

      <div className="grid gap-10 md:grid-cols-[260px_1fr]">
        <div>
          <p className="text-5xl font-extrabold tracking-tight">{avg.toFixed(1)}</p>
          <Rating value={avg} precision={0.1} readOnly />
          <p className="text-sm text-gray-500">{reviews.length} avis</p>

          <div className="mt-4 space-y-2">
            {[5, 4, 3, 2, 1].map((n) => {
              const count = reviews.filter((r) => r.rating === n).length;
              return (
                <div key={n} className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="w-3">{n}</span>
                  <LinearProgress
                    variant="determinate"
                    value={(count / (reviews.length || 1)) * 100}
                    className="!h-2 flex-1 !rounded-full"
                  />
                  <span className="w-3 text-right">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        <ul className="space-y-4">
          {reviews.map((r, i) => (
            <li key={i} className="rounded-2xl border border-gray-200 bg-white p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Avatar sx={{ bgcolor: "secondary.main", width: 36, height: 36 }}>
                    {r.reviewerName
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </Avatar>
                  <div>
                    <p className="font-semibold leading-tight">{r.reviewerName}</p>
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

/* ---------- Page principale ---------- */
export default function ProductPage() {
  const p = PRODUCT;
  const [qty, setQty] = useState(1);
  const [cart, setCart] = useState(0);
  const [toast, setToast] = useState("");

  const finalPrice = useMemo(
    () => p.price * (1 - p.discountPercentage / 100),
    [p]
  );

  const addToCart = () => {
    setCart((c) => c + qty);
    setToast(`${qty} × ${p.title} ajouté au panier`);
  };

  const increase = () => {
    if (qty < p.stock) setQty(qty + 1);
    else setToast(`Stock limité à ${p.stock} unités`);
  };

  const st = stockInfo(p.stock);

  return (
    <div className="min-h-screen bg-fuchsia-50/40 text-gray-900">
      <div className="mx-auto max-w-6xl px-5">
        {/* En-tête */}
        <header className="flex items-center justify-between border-b border-gray-200 py-4">
          <span className="text-lg font-extrabold tracking-tight">Boutique Dummy</span>
          <IconButton aria-label="Panier">
            <Badge badgeContent={cart} color="secondary" showZero>
              <ShoppingCartOutlinedIcon />
            </Badge>
          </IconButton>
        </header>

        {/* Fil d'Ariane */}
        <Breadcrumbs aria-label="Fil d’Ariane" className="py-4! text-sm!">
          <Link href="/" underline="hover" color="inherit">Accueil</Link>
          <Link href="/" underline="hover" color="inherit">
            {p.category}
          </Link>
          <span className="text-gray-700">{p.title}</span>
        </Breadcrumbs>


        {(
          <>
            <div className="grid gap-10 pb-10 md:grid-cols-2 md:gap-12">
              <Gallery product={p} discount={p.discountPercentage} />

              <div>
                <p className="text-gray-500">
                  {p.brand} · <span className="capitalize">{p.category}</span>
                </p>
                <h1 className="mb-3 mt-1 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
                  {p.title}
                </h1>

                <div className="flex items-center gap-2 text-gray-500">
                  <Rating value={p.rating} precision={0.1} readOnly />
                  <strong className="text-gray-900">{p.rating}</strong>
                  <span>({p.reviews.length} avis)</span>
                </div>

                <p className="my-5 max-w-prose text-gray-600">{p.description}</p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <Chip key={t} label={`#${t}`} size="small" />
                  ))}
                </div>

                {/* Prix */}
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-4xl font-extrabold tracking-tight">
                    {eur(finalPrice)}
                  </span>
                  <span className="text-lg text-gray-500 line-through">{eur(p.price)}</span>
                  <span className="font-bold text-emerald-700">
                    −{p.discountPercentage} %
                  </span>
                </div>

                <p className={`mb-5 mt-2 flex items-center gap-2 font-medium ${st.color}`}>
                  <span className={`h-2.5 w-2.5 rounded-full ${st.dot}`} />
                  {st.label}
                </p>

                {/* Achat */}
                <div className="flex flex-wrap gap-3">
                  <div className="inline-flex items-center rounded-xl border border-gray-300 bg-white">
                    <IconButton onClick={() => setQty(qty - 1)} disabled={qty <= 1} aria-label="Diminuer la quantité">
                      <RemoveIcon />
                    </IconButton>
                    <output className="min-w-8 text-center font-bold" aria-live="polite">
                      {qty}
                    </output>
                    <IconButton onClick={increase} disabled={qty >= p.stock} aria-label="Augmenter la quantité">
                      <AddIcon />
                    </IconButton>
                  </div>

                  <Button
                    variant="contained"
                    color="secondary"
                    size="large"
                    disabled={p.stock <= 0}
                    onClick={addToCart}
                    className="!min-w-48 !flex-1 !rounded-xl !py-3 !font-bold !normal-case"
                  >
                    Ajouter au panier · {eur(finalPrice * qty)}
                  </Button>
                </div>

                {p.minimumOrderQuantity > 1 && (
                  <p className="mt-2 text-sm text-gray-500">
                    Commande minimale : {p.minimumOrderQuantity} unités (lot professionnel).
                  </p>
                )}

                {/* Rassurance */}
                <div className="mt-7 grid divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  {[
                    { icon: <LocalShippingOutlinedIcon />, title: "Livraison", text: p.shippingInformation },
                    { icon: <AutorenewIcon />, title: "Retours", text: p.returnPolicy },
                    { icon: <VerifiedUserOutlinedIcon />, title: "Garantie", text: p.warrantyInformation },
                  ].map((x) => (
                    <div key={x.title} className="flex items-start gap-3 p-4">
                      <span className="text-fuchsia-700">{x.icon}</span>
                      <div>
                        <p className="font-semibold leading-tight">{x.title}</p>
                        <p className="text-sm text-gray-500">{x.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Caractéristiques */}
            <section className="border-t border-gray-200 py-10">
              <h2 className="mb-6 text-2xl font-bold tracking-tight">Caractéristiques</h2>
              <dl className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  ["Référence (SKU)", p.sku],
                  ["Marque", p.brand],
                  ["Poids", `${p.weight} g`],
                  ["Dimensions", `${p.dimensions.width} × ${p.dimensions.height} × ${p.dimensions.depth} cm`],
                  ["Code-barres", p.meta?.barcode],
                  ["Quantité minimale", p.minimumOrderQuantity],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-3 border-b border-gray-200 py-2.5">
                    <dt className="text-gray-500">{k}</dt>
                    <dd className="text-right font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <Reviews reviews={p.reviews} />
          </>
        )}
      </div>

      <Snackbar
        open={Boolean(toast)}
        autoHideDuration={2200}
        onClose={() => setToast("")}
        message={toast}
      />
    </div>
  );
}