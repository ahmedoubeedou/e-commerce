export function  eur(n){
  return n.toLocaleString("fr-FR", { style: "currency", currency: "EUR" })
}

export function stockInfo(s){
 return  s <= 0
    ? { label: "Rupture de stock", color: "text-gray-500", dot: "bg-gray-400" }
    : s <= 10
    ? { label: `Plus que ${s} en stock`, color: "text-amber-700", dot: "bg-amber-500" }
    : { label: "En stock", color: "text-emerald-700", dot: "bg-emerald-500" };
}
