import { useState } from "react";
// ======== composent mui =============
import { Chip } from "@mui/material";
function Gallery({ product, discount = 0 }) {
  const images = product.images?.length ? product.images : [product.thumbnail];
  const [current, setCurrent] = useState(0);
  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-linear-to-br from-pink-100 to-fuchsia-200">
        {discount > 0 && (
          <Chip
            label={`−${Math.round(discount)} %`}
            color="secondary"
            className="absolute! left-4 top-4 font-bold!"
          />
        )}
        <img src={images[current]} alt={product.title} />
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
export default  Gallery;