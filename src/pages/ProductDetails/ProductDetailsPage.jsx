import { useParams, Link } from "react-router-dom";
import { products } from "../../data/products";

import ProductGallery from "./components/ProductGallery";
import ProductInfo from "./components/ProductInfo";
import ProductSpecs from "./components/ProductSpecs";
import CuratedPairings from "./components/CuratedPairings";

export default function ProductDetailsPage({ setCart }) {
  const { id } = useParams();

  const selectedProduct = products.find(
    (product) => String(product.id) === String(id),
  );

  function addToCart(item) {
    setCart((prev) => {
      const existingItemIndex = prev.findIndex(
        (cartItem) =>
          cartItem.id === item.id &&
          cartItem.size === item.size &&
          cartItem.color === item.color,
      );

      if (existingItemIndex !== -1) {
        const updatedCart = [...prev];

        updatedCart[existingItemIndex] = {
          ...updatedCart[existingItemIndex],
          quantity: updatedCart[existingItemIndex].quantity + item.quantity,
        };

        return updatedCart;
      }

      return [...prev, item];
    });
  }

  if (!selectedProduct) {
    return (
      <main className="flex min-h-[70vh] flex-col items-center justify-center gap-4 bg-white px-5 text-center">
        <h1 className="text-2xl font-extrabold text-slate-900">
          Product Not Found
        </h1>

        <p className="text-sm text-slate-500">
          The product you're looking for doesn't exist.
        </p>

        <Link
          to="/collections"
          className="rounded-lg bg-slate-900 px-6 py-3 text-xs font-bold text-white transition-colors hover:bg-blue-600"
        >
          BACK TO COLLECTIONS
        </Link>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-900">
      <main className="mx-auto grid w-full max-w-[1440px] grid-cols-[minmax(0,600px)_minmax(340px,1fr)] gap-10 px-5 py-12 md:px-10 max-md:grid-cols-1">
        <ProductGallery product={selectedProduct} />

        <ProductInfo product={selectedProduct} onAddToCart={addToCart} />
      </main>

      <ProductSpecs product={selectedProduct} />

      <CuratedPairings />
    </div>
  );
}
