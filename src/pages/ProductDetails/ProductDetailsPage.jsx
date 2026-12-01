import { useParams } from "react-router-dom";
import { products } from "../../data/products";
import ProductGallery from "./components/ProductGallery";
import ProductInfo from "./components/ProductInfo";
import ProductSpecs from "./components/ProductSpecs";
import CuratedPairings from "./components/CuratedPairings";

export default function ProductDetailsPage() {
    const { id } = useParams();

    let selectedProduct = null;

    for (let i = 0; i < products.length; i++) {
        if (products[i].id === Number(id)) {
            selectedProduct = products[i];
            break;
        }
    }


    return (
        <div className="min-h-screen bg-[#f8fafc] font-sans text-slate-900">
            <main className="mx-auto grid w-full max-w-[1440px] grid-cols-[minmax(0,600px)_minmax(340px,1fr)] gap-10 px-5 py-12 md:px-10 max-md:grid-cols-1">
                <ProductGallery product={selectedProduct} />
                <ProductInfo product={selectedProduct} />
            </main>
            <ProductSpecs
        product={selectedProduct}/>
            <CuratedPairings />
        </div>
    );
}