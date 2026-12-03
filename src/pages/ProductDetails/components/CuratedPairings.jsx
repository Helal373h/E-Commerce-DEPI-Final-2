import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { products } from "../../../data/products";

function getVisible() {
    const width = document.documentElement.clientWidth;

    if (width < 640) return 1;
    if (width < 1024) return 2;
    return 4;
}

export default function CuratedPairings() {
    const [start, setStart] = useState(0);
    const [visible, setVisible] = useState(getVisible);

    useEffect(function () {
        function handleResize() {
            setVisible(getVisible());
        }

        window.addEventListener("resize", handleResize);

        return function cleanup() {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const maxStart = Math.max(0, products.length - visible);
    const safeStart = Math.min(start, maxStart);

    const canPrev = safeStart > 0;
    const canNext = safeStart < maxStart;

    function handlePrev() {
        if (canPrev) {
            setStart(safeStart - 1);
        }
    }

    function handleNext() {
        if (canNext) {
            setStart(safeStart + 1);
        }
    }

    const end = Math.min(safeStart + visible, products.length);

    function displayPairings() {
        const result = [];

        for (let i = safeStart; i < end; i++) {
            const item = products[i];

            result.push(
                <Link
                    to={`/product/${item.id}`}
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                    <div className="relative">
                        <img
                            src={item.gallery[0].image}
                            alt={item.name}
                            className="aspect-[3/4] w-full object-cover"
                        />

                        {item.tag && (
                            <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-slate-700">
                                {item.tag}
                            </span>
                        )}
                    </div>

                    <div className="p-4">
                        {item.category && (
                            <p className="text-[11px] font-bold tracking-wide text-slate-400">
                                {item.category}
                            </p>
                        )}

                        {item.name && (
                            <h3 className="mt-2 text-[20px] font-extrabold leading-snug text-slate-900">
                                {item.name}
                            </h3>
                        )}

                        {item.price && (
                            <div className="mt-4 text-[28px] font-extrabold text-slate-900">
                                {item.price}
                            </div>
                        )}
                    </div>
                </Link>
            );
        }

        return result;
    }

    return (
        <section className="mx-auto w-full max-w-[1440px] px-5 py-16 md:px-8">
            <div className="mb-8 flex items-end justify-between">
                <div>
                    <p className="font-mono text-[12px] font-extrabold tracking-[0.16em] text-blue-600">
                        TACTICAL ENSEMBLE // COMPLETE THE DROP
                    </p>

                    <h2 className="mt-1 text-[30px] font-extrabold tracking-[-0.035em] text-slate-900">
                        CURATED PAIRINGS
                    </h2>
                </div>

                <div className="relative z-50 flex gap-2">
                    <button
                        type="button"
                        aria-label="Previous"
                        onClick={handlePrev}
                        disabled={!canPrev}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-all hover:cursor-pointer hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-slate-500"
                    >
                        ←
                    </button>

                    <button
                        type="button"
                        aria-label="Next"
                        onClick={handleNext}
                        disabled={!canNext}
                        className=" flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-all hover:cursor-pointer hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-slate-500"
                    >
                        →
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-4 gap-4 max-lg:grid-cols-2 max-sm:grid-cols-1">
                {displayPairings()}
            </div>
        </section>
    );
}
