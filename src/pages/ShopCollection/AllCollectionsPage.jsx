import { useEffect, useMemo, useState } from "react";
import {
  AddToCartHandle,
  addToFavHandle,
  formatPrice,
} from "../../services/Functionalities";
import placeholderImg from "/src/assets/placeholder0.png";
import { Link, useLocation } from "react-router-dom";
import { products as PRODUCTS } from "./../../data/products";
import { twMerge } from "tailwind-merge";

// ======================================
// PRODUCTS
// ======================================

const PRODUCTS_WITH_GENDER = PRODUCTS;

// ======================================
// COMPONENTS
// ======================================

function SectionLabel({ children, right }) {
  return (
    <div className="mb-3 flex items-center justify-between text-[10px] font-extrabold tracking-[0.08em] text-slate-700">
      <span>{children}</span>
      {right && (
        <span className="font-bold tracking-normal text-blue-500">{right}</span>
      )}
    </div>
  );
}

// ======================================
// FILTER SIDEBAR
// ======================================

function FilterSidebar({ filters, setFilters }) {
  const handleSelect = (filterId, optionValue) => {
    setFilters((prevFilters) =>
      prevFilters.map((filter) =>
        filter.id === filterId
          ? { ...filter, selectedValue: optionValue }
          : filter,
      ),
    );
  };

  return (
    <aside
      className="h-fit w-full min-w-0 rounded-xl border border-slate-200 bg-white p-4"
      aria-label="Collection filters"
    >
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <h2 className="text-[11px] font-extrabold tracking-wide text-slate-800">
          ☷ FILTERS
        </h2>

        <button
          onClick={() =>
            setFilters((prev) =>
              prev.map((filter) => ({
                ...filter,
                selectedValue: "any",
              })),
            )
          }
          className="text-[9px] font-bold tracking-wide text-slate-400 transition-colors hover:text-slate-600"
        >
          RESET
        </button>
      </div>

      {filters.map((filter) => (
        <div
          key={filter.id}
          className="border-b border-slate-200 py-4 last:border-0"
        >
          {filter.filterName && (
            <SectionLabel right={filter.rightText}>
              {filter.filterName}
            </SectionLabel>
          )}

          {filter.type === "radio-group" && filter.options && (
            <div className="space-y-2.5">
              {filter.options.map((opt) => {
                const isSelected = opt.value === filter.selectedValue;

                return (
                  <label
                    key={opt.value}
                    className={`flex cursor-pointer items-start gap-2 text-[10px] transition-colors ${
                      isSelected
                        ? "font-bold text-blue-600"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <input
                      type="radio"
                      name={filter.id}
                      value={opt.value}
                      checked={isSelected}
                      onChange={() => handleSelect(filter.id, opt.value)}
                      className="mt-[1px] h-3 w-3 shrink-0 cursor-pointer accent-blue-500"
                    />

                    <span className="flex-1 break-words leading-tight">
                      {opt.label}
                    </span>
                  </label>
                );
              })}
            </div>
          )}
        </div>
      ))}
    </aside>
  );
}

// ======================================
// PRODUCT CARD
// ======================================

function ProductCard({ product, onViewDetails }) {
  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-lg">
      <div className="relative">
        <button
          type="button"
          onClick={() => onViewDetails(product)}
          className="relative block w-full text-left"
          aria-label={`View details for ${product.name}`}
        >
          <img
            src={product.image || placeholderImg}
            alt={product.name}
            className="max-h-100 w-full object-cover object-center"
          />

          <div
            className={twMerge("badge absolute top-0 m-2", product.badgeStyle)}
          >
            Primary
          </div>
        </button>

        <span className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-[17px] leading-none text-slate-500">
          <svg
            onClick={() => addToFavHandle(product)}
            className="w-full cursor-pointer overflow-visible fill-black p-1.5 transition-all hover:scale-105 hover:fill-red-600 active:scale-125"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
          >
            <path d="M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z" />
          </svg>
        </span>
      </div>

      <div className="p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[9px] font-bold tracking-wide text-slate-400">
            {product.category}
          </span>

          <span className="flex shrink-0 items-center gap-1">
            {(product.colors || []).map((color) => (
              <i
                key={color.id}
                className="h-2 w-2 rounded-full border border-black/10"
                style={{ backgroundColor: color }}
              />
            ))}
          </span>
        </div>

        <h3 className="mt-1 min-h-[28px] text-[10px] font-extrabold leading-[1.25] text-slate-800">
          {product.name}
        </h3>

        <div className="mb-2 mt-1 flex items-baseline justify-between gap-2 border-t border-slate-100 pt-2">
          <div className="flex items-baseline gap-1">
            <span className="text-[18px] font-extrabold tracking-tight">
              {formatPrice(product.price)}
            </span>
          </div>

          <span className="text-right text-[8px] font-bold tracking-wide text-slate-400">
            {product.rating}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onViewDetails(product)}
          className="w-full rounded-lg bg-slate-900 py-2 text-[9px] font-bold tracking-wider text-white transition-all hover:bg-blue-600 active:scale-[0.98]"
        >
          QUICK VIEW
        </button>
      </div>
    </article>
  );
}

// ======================================
// PRODUCT DETAILS MODAL
// ======================================

function ProductDetailsModal({ product, onClose }) {
  if (!product) return null;

  const handleAddToCart = () => {
    AddToCartHandle(product);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Product details"
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl font-bold text-slate-700 shadow-md transition-all hover:rotate-90 hover:bg-red-500 hover:text-white"
          aria-label="Close product details"
        >
          ×
        </button>

        <div className="grid grid-cols-2 max-md:grid-cols-1">
          <div className="relative min-h-[300px] bg-slate-100">
            <img
              src={product.image || placeholderImg}
              alt={product.name}
              className="h-full max-h-[550px] min-h-[300px] w-full object-cover"
            />

            {product.badgeStyle && (
              <span
                className={twMerge(
                  "badge absolute left-4 top-4",
                  product.badgeStyle,
                )}
              >
                Primary
              </span>
            )}
          </div>

          <div className="flex flex-col justify-center p-7 max-md:p-5">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600">
              {product.category || "COLLECTION"}
            </span>

            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-slate-900">
              {product.name}
            </h2>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="text-2xl font-extrabold text-slate-900">
                {formatPrice(product.price)}
              </span>

              {product.oldPrice !== undefined && (
                <span className="text-sm text-slate-400 line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
            </div>

            {product.rating && (
              <div className="mt-3 text-sm text-amber-500">
                ★ {product.rating}
              </div>
            )}

            <div className="my-6 border-t border-slate-200" />

            {product.description && (
              <div className="mb-5">
                <h3 className="mb-2 text-xs font-extrabold uppercase tracking-wider text-slate-800">
                  Description
                </h3>

                <p className="text-sm leading-6 text-slate-500">
                  {product.description}
                </p>
              </div>
            )}

            {product.colors?.length > 0 && (
              <div className="mb-5">
                <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-slate-800">
                  Available Colors
                </h3>

                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <span
                      key={color}
                      title={color}
                      className="h-7 w-7 rounded-full border border-slate-300 shadow-sm"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            )}

            {product.sizes?.length > 0 && (
              <div className="mb-5">
                <h3 className="mb-3 text-xs font-extrabold uppercase tracking-wider text-slate-800">
                  Available Sizes
                </h3>
<div className="flex flex-wrap gap-2">
    {product.sizes.map((size) => (
        <span
            key={size.name}
            className={`flex h-9 min-w-9 items-center justify-center rounded-lg border px-3 text-xs font-bold ${
                size.available
                    ? "border-slate-200 text-slate-700"
                    : "border-slate-200 text-slate-300 line-through"
            }`}
        >
            {size.name}
        </span>
    ))}
</div>
                  

                </div>
              
            )}

            {product.material && (
              <div className="mb-5">
                <h3 className="mb-1 text-xs font-extrabold uppercase tracking-wider text-slate-800">
                  Material
                </h3>

                <p className="text-sm text-slate-500">{product.material}</p>
              </div>
            )}

            <div className="mt-3 flex flex-col gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full rounded-lg bg-slate-900 py-3 text-xs font-extrabold tracking-widest text-white transition-all hover:bg-blue-600 active:scale-[0.98]"
              >
                ADD TO CART
              </button>

              <Link
                to={`/product/${product.id}`}
                onClick={onClose}
                className="w-full rounded-lg border border-slate-300 py-3 text-center text-xs font-bold tracking-widest text-slate-700 transition-all hover:border-slate-900 hover:bg-slate-50"
              >
                VIEW FULL DETAILS
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ======================================
// MAIN PAGE
// ======================================

export default function AllCollectionsPage() {
  const location = useLocation();

  const [selectedProduct, setSelectedProduct] = useState(null);

  // تحديد المنتجات حسب الرابط
  const baseProducts = useMemo(() => {
    switch (location.pathname) {
      case "/men":
        return PRODUCTS_WITH_GENDER.filter((product) => product.type === "men");

      case "/women":
        return PRODUCTS_WITH_GENDER.filter(
          (product) => product.type === "women",
        );

      case "/shoes":
        return PRODUCTS_WITH_GENDER.filter(
          (product) => product.type === "shoes",
        );

      case "/bags":
        return PRODUCTS_WITH_GENDER.filter((product) =>
          ["VS-5005", "CB-1010"].includes(product.lotNumber),
        );

      case "/new-arrivals":
        return PRODUCTS_WITH_GENDER.filter((product) => product.isNew === true);

      case "/sale":
        return PRODUCTS_WITH_GENDER.filter(
          (product) => product.isSale === true,
        );

      default:
        return PRODUCTS_WITH_GENDER;
    }
  }, [location.pathname]);

  // عناوين الصفحات
  const pageTitles = {
    "/collections": "ALL COLLECTIONS",
    "/new-arrivals": "NEW ARRIVALS",
    "/men": "MEN'S COLLECTION",
    "/women": "WOMEN'S COLLECTION",
    "/sale": "SALE",
    "/shoes": "SHOES COLLECTION",
    "/bags": "BAGS COLLECTION",
  };

  const pageTitle = pageTitles[location.pathname] || "ALL COLLECTIONS";

  const [products, setProducts] = useState(baseProducts);

  const [searchFilters, setSearchFilters] = useState([
    {
      id: "category",
      filterName: "CATEGORY",
      type: "radio-group",
      selectedValue: "any",
      options: [
        { value: "any", label: "Any Category" },
        { value: "OUTERWEAR", label: "Outerwear" },
        { value: "TOPS", label: "Tops & Hoodies" },
        { value: "PANTS", label: "Pants & Cargo" },
        { value: "FOOTWEAR", label: "Footwear" },
        { value: "ACCESSORY", label: "Accessories" },
        { value: "VESTS", label: "Vests" },
      ],
    },
    {
      id: "sizeFit",
      filterName: "SIZE FIT",
      type: "radio-group",
      selectedValue: "any",
      rightText: "Standard Fit",
      options: [
        { value: "any", label: "Any Size" },
        { value: "xs", label: "XS" },
        { value: "s", label: "S" },
        { value: "m", label: "M" },
        { value: "l", label: "L" },
        { value: "xl", label: "XL" },
        { value: "xxl", label: "XXL" },
      ],
    },
    {
      id: "palette",
      filterName: "CHROMATIC PALETTE",
      type: "radio-group",
      selectedValue: "any",
      options: [
        { value: "any", label: "Any Color" },
        { value: "#0f172a", label: "Midnight Navy" },
        { value: "#475569", label: "Slate Gray" },
        { value: "#171717", label: "Near Black" },
        { value: "#111827", label: "Charcoal" },
        { value: "#262626", label: "Graphite" },
        { value: "#525252", label: "Mid Gray" },
        { value: "#374151", label: "Steel Gray" },
        { value: "#d4d4d4", label: "Light Gray" },
      ],
    },
    {
      id: "material",
      filterName: "MATERIAL MATRIX",
      type: "radio-group",
      selectedValue: "any",
      options: [
        { value: "any", label: "Any Material" },
        { value: "GORE-TEX® PRO", label: "GORE-TEX® PRO" },
        { value: "LOOPBACK TERRY", label: "Loopback Terry" },
        { value: "CORDURA® STRETCH", label: "Cordura® Stretch" },
        { value: "CORDURA® 500D", label: "Cordura® 500D" },
        { value: "VIBRAM® MEGAGRIP", label: "Vibram® Megagrip" },
        { value: "PRIMALOFT®", label: "Primaloft®" },
        { value: "X-PAC® VX21", label: "X-Pac® VX21" },
        { value: "TECHNICAL WOOL", label: "Technical Wool" },
      ],
    },
    {
      id: "toggles",
      filterName: "",
      type: "radio-group",
      selectedValue: "any",
      options: [
        { value: "any", label: "Any Availability" },
        { value: "fullPrice", label: "Full Price Only" },
        { value: "onSale", label: "On Sale Only" },
      ],
    },
  ]);

  const [pageSize] = useState(12);
  const [productStartIndex, setProductStartIndex] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const pagesNums = Array.from(
    { length: Math.ceil(products.length / pageSize) },
    (_, i) => i + 1,
  );

  // إغلاق النافذة بزر Escape
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedProduct(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // تطبيق الفلاتر عند تغيير القسم أو الفلاتر
  useEffect(() => {
    handleFilterChange(
      baseProducts,
      setProducts,
      searchFilters,
      setCurrentPage,
      setProductStartIndex,
    );
  }, [searchFilters, baseProducts]);

  // إعادة الفلاتر للوضع الطبيعي عند الانتقال لقسم آخر
  useEffect(() => {
    setSearchFilters((prev) =>
      prev.map((filter) => ({
        ...filter,
        selectedValue: "any",
      })),
    );

    setCurrentPage(1);
    setProductStartIndex(0);
    setSelectedProduct(null);
  }, [location.pathname]);

  return (
    <main className="min-h-screen bg-white font-sans text-slate-900">
      <div className="mx-auto max-w-[1280px] px-5 pb-10 pt-10 md:px-12 md:pt-16">
        {/* PAGE HEADER */}
        <header className="mb-4">
          <div className="text-[9px] font-bold tracking-[0.1em] text-slate-400">
            HOME / {pageTitle}
          </div>

          <div className="mt-1 flex items-baseline gap-3">
            <h1 className="text-[29px] font-extrabold leading-none tracking-[-0.045em] text-slate-900">
              {pageTitle}
            </h1>

            <span className="text-[10px] text-slate-400">
              ({products.length})
            </span>
          </div>
        </header>

        {/* ACTIVE FILTERS */}
        <div className="mb-3 flex min-h-[39px] flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
          <div className="flex flex-wrap items-center gap-2 text-[9px] font-bold tracking-wide">
            <span className="text-slate-400">ACTIVE Filters:</span>

            {searchFilters.map((filter) => {
              if (filter.selectedValue === "any") return null;

              return (
                <span
                  key={filter.id}
                  className="flex items-center justify-around gap-2 rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-blue-500 transition-all hover:scale-110"
                >
                  {filter.selectedValue}

                  <button
                    onClick={() => handleRemoveFilter(filter, setSearchFilters)}
                  >
                    <svg
                      width="6px"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 384 512"
                      className="transition-all hover:scale-110 hover:fill-red-400 active:scale-125"
                    >
                      <path d="M376.6 84.5c11.3-13.6 9.5-33.8-4.1-45.1s-33.8-15.4-45.1 4.1L192 206 56.6 43.5C45.3 29.9 25.1 28.1 11.5 39.4S-3.9 70.9 7.4 84.5L150.3 256 7.4 427.5c-11.3 13.6-9.5 33.8 4.1 45.1s33.8 15.4 45.1 4.1L192 306 327.4 468.5c12.4 9.4 27.6 14.1 43.1 14.1s30.8-4.6 43.1-14.1" />
                    </svg>
                  </button>
                </span>
              );
            })}

            <button
              className="transition-all duration-100 hover:text-blue-900 active:scale-110"
              onClick={() => handleClearFilters(setSearchFilters)}
            >
              CLEAR ALL
            </button>
          </div>

          <span className="text-[9px] font-bold tracking-wide text-slate-400">
            Archival Batch: <strong className="text-slate-700">V25-REV3</strong>
          </span>
        </div>

        {/* CONTENT */}
        <div className="grid grid-cols-[216px_minmax(0,1fr)] items-start gap-8 max-md:grid-cols-1">
          <FilterSidebar
            filters={searchFilters}
            setFilters={setSearchFilters}
          />

          <section aria-label="Collection products" className="min-w-0">
            {/* PRODUCTS GRID */}
            <div className="grid grid-cols-3 gap-4 max-md:grid-cols-1">
              {products
                .slice(productStartIndex, productStartIndex + pageSize)
                .map((product, index) => (
                  <ProductCard
                    key={`${product.name}-${index}`}
                    product={product}
                    onViewDetails={setSelectedProduct}
                  />
                ))}
            </div>

            {/* EMPTY STATE */}
            {products.length === 0 && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-16 text-center">
                <h3 className="text-lg font-bold text-slate-800">
                  No Products Found
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Try changing your filters.
                </p>

                <button
                  onClick={() => handleClearFilters(setSearchFilters)}
                  className="mt-4 rounded-lg bg-blue-600 px-5 py-2 text-xs font-bold text-white hover:bg-blue-700"
                >
                  CLEAR FILTERS
                </button>
              </div>
            )}

            {/* PAGINATION */}
            {products.length > 0 && (
              <div className="mt-5 rounded-xl border border-slate-200 bg-white px-4 py-7 text-center">
                <p className="text-[9px] font-bold tracking-wide text-slate-400">
                  SHOWING{" "}
                  <span className="text-slate-700">
                    {getPageSize(currentPage, products.length, pageSize)}
                  </span>{" "}
                  OF <span className="text-slate-700">{products.length}</span>{" "}
                  SILHOUETTES
                </p>

                <div className="mx-auto mt-2 h-1 w-full max-w-[290px] overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full bg-blue-500 transition-all"
                    style={{
                      width: `${
                        (getPageSize(currentPage, products.length, pageSize) /
                          products.length) *
                        100
                      }%`,
                    }}
                  />
                </div>

                <div className="mt-3 flex justify-center gap-1 text-[9px] font-bold">
                  {pagesNums.map((page) => (
                    <button
                      onClick={() =>
                        handlePageChange(
                          page,
                          pageSize,
                          setCurrentPage,
                          setProductStartIndex,
                        )
                      }
                      key={page}
                      className={`flex h-7 w-7 items-center justify-center rounded-md border transition-all ${
                        page === currentPage
                          ? "border-blue-500 bg-blue-700 text-white"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-blue-500 hover:text-white"
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  {currentPage < pagesNums.length && (
                    <button
                      onClick={() =>
                        handlePageChange(
                          currentPage + 1,
                          pageSize,
                          setCurrentPage,
                          setProductStartIndex,
                        )
                      }
                      className="flex h-7 items-center justify-center rounded-md border border-slate-200 bg-white px-2 text-slate-600 transition-all hover:bg-blue-500 hover:text-white"
                    >
                      NEXT →
                    </button>
                  )}
                </div>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* PRODUCT DETAILS MODAL */}
      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </main>
  );
}

// ======================================
// FUNCTIONS
// ======================================

function handlePageChange(pageNum, pageSize, setCurrentPage, setPageIndex) {
  setCurrentPage(pageNum);
  setPageIndex(pageSize * (pageNum - 1));
  window.scrollTo(0, 0);
}

function getPageSize(pageNumber, productsLength, pageSize) {
  if (pageSize <= 0 || productsLength <= 0) return 0;

  const totalPages = Math.ceil(productsLength / pageSize);

  if (pageNumber < 1 || pageNumber > totalPages) return 0;

  const itemsBefore = (pageNumber - 1) * pageSize;
  const remaining = productsLength - itemsBefore;

  return Math.min(pageSize, remaining);
}

function handleClearFilters(setFilters) {
  setFilters((prev) =>
    prev.map((filter) => ({
      ...filter,
      selectedValue: "any",
    })),
  );
}

function handleRemoveFilter(Removedfilter, setSearchFilters) {
  setSearchFilters((prev) =>
    prev.map((filter) => {
      if (filter.id === Removedfilter.id) {
        return {
          ...filter,
          selectedValue: "any",
        };
      }

      return filter;
    }),
  );
}

function handleFilterChange(
  products,
  setProducts,
  activeFilters,
  setCurrentPage,
  setProductStartIndex,
) {
  const source = Array.isArray(products) ? products : [];
  const filters = Array.isArray(activeFilters) ? activeFilters : [];

  const activeFiltersList = filters.filter(
    (filter) =>
      filter &&
      filter.selectedValue !== undefined &&
      filter.selectedValue !== null &&
      filter.selectedValue !== "any",
  );

  const filteredProducts =
    activeFiltersList.length === 0
      ? source.slice()
      : source.filter((product) =>
          activeFiltersList.every((filter) => {
            const value = filter.selectedValue;

            switch (filter.id) {
              case "category": {
                const productCategory = String(
                  product.categoryLabel || product.category || "",
                )
                  .split(" // ")[0]
                  .toUpperCase();

                const normalizedCategory =
                  productCategory === "ACCESSORIES"
                    ? "ACCESSORY"
                    : productCategory;

                return normalizedCategory === value;
              }

              case "sizeFit":
                return (
                  Array.isArray(product.sizes) && product.sizes.includes(value)
                );

              case "palette":
                return (
                  Array.isArray(product.colors) &&
                  product.colors.includes(value)
                );

              case "material":
                return product.material === value;

              case "toggles":
                if (value === "onSale") {
                  return product.oldPrice !== undefined;
                }

                if (value === "fullPrice") {
                  return product.oldPrice === undefined;
                }

                return true;

              default:
                return true;
            }
          }),
        );

  if (typeof setProducts === "function") {
    setProducts(filteredProducts);
  }

  setCurrentPage(1);
  setProductStartIndex(0);

  return filteredProducts;
}
