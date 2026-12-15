import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Breadcrumbs, Chip, IconButton, Link, Rating } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import AutorenewIcon from "@mui/icons-material/Autorenew";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import { getSinglProduct } from "../../services/productApi";
import Gallery from "./Gallery";
import Reviews from "../../components/Reviews";
import { eur, stockInfo } from "./Utils/format";
import HeaderProduct from "../../components/HeaderProduct";
import SnackBarr from "../../components/SnackBarr";
function ProductPage() {
  const { id } = useParams();
  const [message, setMessage] = useState("");
  // ======== states pour cas d'erurre ou atendue de reponse de api ===
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errur, setErrur] = useState(false);
  // ======== states pour cas d'erurre ou atendue de reponse de api ===
  // ============ calcule stock ===============
  const [nomber_Cart, setNomber_Cart] = useState(0);
  // ============ calcule stock ===============
  // ============ charger des donner ==========
  useEffect(() => {
    let ignore = false;
    async function getOneProduct() {
      setLoading(true);
      setErrur(false);
      setNomber_Cart(0);
      try {
        let response = await getSinglProduct(id);
        if (!ignore) {
          setProduct(response);
        }
      } catch (err) {
        if (!ignore) {
          console.error(err);
          setErrur(true);
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    getOneProduct();
    return () => {
      ignore = true;
    };
  }, [id]);
  // ============ charger des donner ==========
  if (loading)
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-center">Chargement...</p>
      </div>
    );
  if (errur)
    return (
      <div>
        <p className="text-center">Erreur de connexion</p>
      </div>
    );
  if (!product)
    return (
      <div>
        <p className="text-center">Produit introuvable</p>
      </div>
    );
  const finalPrice = product.price * (1 - product.discountPercentage / 100);
  const increase = () => {
    if (nomber_Cart >= product.stock) return;
    setNomber_Cart((c) => c + 1);
    if (nomber_Cart + 1 === product.stock) setMessage(`Stock maximum atteint`);
  };
  const disIncriment = () => {
    setNomber_Cart((c) => Math.max(0, c - 1));
  };
  const stockDisponible = product.stock - nomber_Cart;
  const st = stockInfo(stockDisponible);
  const onClose = () => {
    setMessage("");
  };
  return (
    <div className="min-h-screen bg-fuchsia-50/40 text-gray-900">
      <div className="mx-auto max-w-6xl px-5">
        {/* En-tête */}
        <HeaderProduct nomber_Cart={nomber_Cart} />
        {/* Fil d'Ariane */}
        <Breadcrumbs aria-label="Fil d’Ariane" className="py-4! text-sm!">
          <Link href="/" underline="hover" color="inherit">
            Accueil
          </Link>
          <Link href="/" underline="hover" color="inherit">
            {product.category}
          </Link>
          <span className="text-gray-700">{product.title}</span>
        </Breadcrumbs>
        <div className="grid gap-10 pb-10 md:grid-cols-2 md:gap-12">
          <Gallery product={product} discount={product.discountPercentage} />

          <div>
            <p className="text-gray-500">
              {product.brand} ·{" "}
              <span className="capitalize">{product.category}</span>
            </p>
            <h1 className="mb-3 mt-1 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
              {product.title}
            </h1>
            <div className="flex items-center gap-2 text-gray-500">
              <Rating value={product.rating} precision={0.1} readOnly />
              <strong className="text-gray-900">{product.rating}</strong>
              <span>({product.reviews.length} avis)</span>
            </div>
            <p className="my-5 max-w-prose text-gray-600">
              {product.description}
            </p>
            <div className="mb-6 flex flex-wrap gap-2">
              {product.tags.map((t) => (
                <Chip key={t} label={`#${t}`} size="small" />
              ))}
            </div>
            {/* Prix */}
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-4xl font-extrabold tracking-tight">
                {eur(finalPrice)}
              </span>
              <span className="text-lg text-gray-500 line-through">
                {eur(product.price)}
              </span>
              <span className="font-bold text-emerald-700">
                −{product.discountPercentage} %
              </span>
            </div>
            <p
              className={`mb-5 mt-2 flex items-center gap-2 font-medium ${st.color}`}
            >
              <span className={`h-2.5 w-2.5 rounded-full ${st.dot}`} />
              {st.label}
            </p>
            {/* Achat */}
            <div className="flex flex-wrap gap-3">
              <div className="inline-flex items-center rounded-xl border border-gray-300 bg-white">
                <IconButton
                  onClick={disIncriment}
                  disabled={nomber_Cart < 1}
                  aria-label="Diminuer la quantité"
                >
                  <RemoveIcon />
                </IconButton>
                <output
                  className="min-w-8 text-center font-bold"
                  aria-live="polite"
                >
                  {nomber_Cart}
                </output>
                <IconButton
                  onClick={increase}
                  disabled={stockDisponible <= 0}
                  aria-label="Augmenter la quantité"
                >
                  <AddIcon />
                </IconButton>
              </div>
              <p className="min-w-6 flex items-center justify-center bg-fuchsia-500! p-2! rounded-xl text-black text-[13px]! font-light">
                Total du panier :{eur(finalPrice * nomber_Cart)}
              </p>
            </div>
            <div className="mt-7 grid divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {[
                {
                  icon: <LocalShippingOutlinedIcon />,
                  title: "Livraison",
                  text: product.shippingInformation,
                },
                {
                  icon: <AutorenewIcon />,
                  title: "Retours",
                  text: product.returnPolicy,
                },
                {
                  icon: <VerifiedUserOutlinedIcon />,
                  title: "Garantie",
                  text: product.warrantyInformation,
                },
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
          <h2 className="mb-6 text-2xl font-bold tracking-tight">
            Caractéristiques
          </h2>
          <dl className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Référence (SKU)", product.sku],
              ["Marque", product.brand],
              ["Poids", `${product.weight} g`],
              [
                "Dimensions",
                `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth} cm`,
              ],
              ["Code-barres", product.meta?.barcode],
              ["Quantité minimale", product.minimumOrderQuantity],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex justify-between gap-3 border-b border-gray-200 py-2.5"
              >
                <dt className="text-gray-500">{k}</dt>
                <dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </section>
        <Reviews reviews={product.reviews} />
      </div>
      <SnackBarr message={message} onClose={onClose} />
    </div>
  );
}
export default ProductPage;
