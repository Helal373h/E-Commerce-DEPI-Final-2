
import { useParams } from "react-router-dom";
import { products } from "../../data/products";

import ProductGallery from "./components/ProductGallery";
import ProductInfo from "./components/ProductInfo";
import ProductSpecs from "./components/ProductSpecs";
import CuratedPairings from "./components/CuratedPairings";

export default function ProductDetailsPage({ setCart }) {
    const { id } = useParams();

    let selectedProduct = null;

    for (let i = 0; i < products.length; i++) {
        if (products[i].id === Number(id)) {
            selectedProduct = products[i];
            break;
        }
    }

function addToCart(item) {
    setCart((prev) => {
        let existingItemIndex = -1;

        for (let i = 0; i < prev.length; i++) {
            if (
                prev[i].id === item.id &&
                prev[i].size === item.size &&
                prev[i].color === item.color
            ) {
                existingItemIndex = i;
                break;
            }
        }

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
        return <div>Product not found.</div>;
    }

    return (
        <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-900">
            <main className="mx-auto grid w-full max-w-[1440px] grid-cols-[minmax(0,600px)_minmax(340px,1fr)] gap-10 px-5 py-12 md:px-10 max-md:grid-cols-1">

                <ProductGallery product={selectedProduct} />

                <ProductInfo
                    product={selectedProduct}
                    onAddToCart={addToCart}
                />

            </main>

            <ProductSpecs product={selectedProduct} />

            <CuratedPairings />
        </div>
    );
}
